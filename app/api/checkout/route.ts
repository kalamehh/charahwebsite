import { NextResponse } from "next/server"
import Stripe from "stripe"
import { priceCart, type CartLine } from "@/lib/commerce"
import { site } from "@/content/site"

export const runtime = "nodejs"

function resolveOrigin(req: Request): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL
  if (fromEnv) return fromEnv.replace(/\/$/, "")
  const origin = req.headers.get("origin")
  if (origin) return origin
  const host = req.headers.get("host")
  if (host) return `${host.startsWith("localhost") ? "http" : "https"}://${host}`
  return site.url
}

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) {
    return NextResponse.json(
      { error: "Checkout isn't configured yet. Set STRIPE_SECRET_KEY." },
      { status: 500 },
    )
  }

  let lines: CartLine[]
  let returnTo = "/shop"
  // A promotion code to apply up front (the /irl event page sends one). It is
  // the same as the shopper typing the code into Stripe's box, just pre-filled.
  let promo: string | undefined
  try {
    const body = (await req.json()) as { lines?: CartLine[]; returnTo?: string; promo?: string }
    lines = Array.isArray(body.lines) ? body.lines : []
    if (typeof body.promo === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(body.promo)) {
      promo = body.promo
    }
    // Only accept a same-origin relative path so canceling returns the shopper
    // to the page they left. Reject protocol-relative ("//evil.com") and absolute URLs.
    if (typeof body.returnTo === "string" && /^\/(?!\/)/.test(body.returnTo)) {
      returnTo = body.returnTo
    }
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }

  const { items, subtotalCents, shippingCents } = priceCart(lines)
  if (items.length === 0) {
    return NextResponse.json({ error: "Your cart is empty." }, { status: 400 })
  }

  const origin = resolveOrigin(req)
  const allowImages = origin.startsWith("https://")
  const stripe = new Stripe(key)

  try {
    // Sales tax via Stripe Tax, calculated from the shipping address. Gated on an
    // env flag because it errors until Stripe Tax is set up in the Dashboard
    // (Settings → Tax: origin address + nexus-state registrations). Flip
    // STRIPE_TAX_ENABLED=true once that's done — no deploy needed.
    const taxEnabled = process.env.STRIPE_TAX_ENABLED === "true"

    // Pre-apply the code if it exists and is still valid. Stripe won't take
    // `discounts` together with `allow_promotion_codes`, so a pre-applied
    // session has no code box. If the code can't be found we fall back to the
    // normal box (and log it) rather than blocking the order.
    let promotionCodeId: string | undefined
    if (promo) {
      const found = await stripe.promotionCodes.list({ code: promo, active: true, limit: 1 })
      promotionCodeId = found.data[0]?.id
      if (!promotionCodeId) console.warn(`[checkout] Promotion code not found or inactive: ${promo}`)
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      // Pinned in code (not just the Dashboard's default payment method
      // configuration) so it can't silently drift. Apple Pay / Google Pay
      // still show automatically as wallet options under "card" on eligible
      // devices — this isn't a separate payment_method_types entry.
      payment_method_types: ["card"],
      automatic_tax: { enabled: taxEnabled },
      // Stripe's own "Add promotion code" box on its payment page. Codes are
      // created in the Stripe Dashboard (Product catalog -> Coupons) and Stripe
      // enforces their limits (expiry, max redemptions, minimum order,
      // first-order-only). It can't enforce "once per email" for a reusable code.
      ...(promotionCodeId
        ? { discounts: [{ promotion_code: promotionCodeId }] }
        : { allow_promotion_codes: true }),
      line_items: items.map(({ sellable, qty }, index) => ({
        quantity: qty,
        price_data: {
          currency: "usd",
          unit_amount: sellable.priceCents,
          // Price is pre-tax; tax is added on top. The tax category comes from
          // the account default set in Stripe (Settings → Tax) — for a bottled
          // condiment use "General - Tangible Goods", not a food/grocery code
          // (groceries are tax-exempt in many states).
          tax_behavior: "exclusive",
          product_data: {
            name: sellable.name,
            // Read back in the webhook (expanded via line_items.data.price.product)
            // to map each line item back to a slug -- e.g. for Shippo's required
            // order weight, without fragile matching on the display name.
            metadata: { slug: sellable.slug, sku: sellable.sku },
            // One shared photo (both bottles) on Stripe's order summary instead of
            // a picture per product. Only the first line carries it, so a
            // two-item cart doesn't show the same thumbnail twice.
            ...(allowImages && index === 0 ? { images: [`${origin}/checkout-photo.jpg`] } : {}),
          },
        },
      })),
      // Domestic US only — Stripe blocks any non-US shipping address.
      shipping_address_collection: { allowed_countries: ["US"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: shippingCents === 0 ? "Free shipping" : "Standard shipping",
            fixed_amount: { amount: shippingCents, currency: "usd" },
            tax_behavior: "exclusive",
            tax_code: "txcd_92010001",
            delivery_estimate: {
              minimum: { unit: "business_day", value: 3 },
              maximum: { unit: "business_day", value: 5 },
            },
          },
        },
      ],
      metadata: {
        subtotal_cents: String(subtotalCents),
        shipping_cents: String(shippingCents),
      },
      // Order details on the *payment* (what Stripe's Payments list, CSV
      // exports and bookkeeping integrations read) -- Checkout line items alone
      // live only on the session. Description is shown in the Dashboard; the
      // metadata is selectable as columns in exports: "items" is a readable
      // summary and "qty_<SKU>" is one numeric column per product for summing.
      payment_intent_data: {
        description: `Charah order: ${items.map((i) => `${i.qty} x ${i.sellable.name} (${i.sellable.sku})`).join(", ")}`,
        metadata: {
          items: items.map((i) => `${i.sellable.sku} x${i.qty}`).join("; "),
          ...Object.fromEntries(items.map((i) => [`qty_${i.sellable.sku}`, String(i.qty)])),
        },
      },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${returnTo}`,
    })

    return NextResponse.json({ url: session.url })
  } catch (e) {
    console.error("[checkout] Stripe error:", e)
    return NextResponse.json({ error: "Could not start checkout. Try again." }, { status: 502 })
  }
}
