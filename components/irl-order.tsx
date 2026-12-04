"use client"

import { useState } from "react"
import Image from "next/image"
import { Minus, Plus } from "lucide-react"
import { formatUsd, getSellable, priceCart, SHIPPING, type CartLine } from "@/lib/commerce"

/** What the /irl event link starts with (1 sauce + 1 chili oil), and the code it applies up front. */
const START: CartLine[] = [
  { slug: "original", qty: 1 },
  { slug: "chili-oil", qty: 1 },
]
const MAX_QTY = 10
const PROMO = "IRL-FIRST-10"

/**
 * Quick order for people we meet at events and tastings. It starts at one of
 * each, lets them change the quantities, and does not touch the visitor's own
 * cart: it sends this order straight to Stripe with the promotion code already
 * applied.
 */
export function IrlOrder() {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [lines, setLines] = useState<CartLine[]>(START)
  // priceCart treats a quantity of 0 as 1, so price only the lines actually ordered.
  const ordered = lines.filter((l) => l.qty > 0)
  const { subtotalCents, shippingCents } = priceCart(ordered)
  const totalQty = lines.reduce((n, l) => n + l.qty, 0)

  // Add or subtract from the *current* count, so quick repeated taps never get lost.
  function changeQty(slug: string, delta: number) {
    setLines((prev) =>
      prev.map((l) =>
        l.slug === slug ? { ...l, qty: Math.max(0, Math.min(MAX_QTY, l.qty + delta)) } : l,
      ),
    )
  }

  async function checkout() {
    setSubmitting(true)
    setError(null)
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: ordered, promo: PROMO, returnTo: "/irl" }),
      })
      const data = (await res.json()) as { url?: string; error?: string }
      if (!res.ok || !data.url) throw new Error(data.error || "Checkout failed")
      window.location.href = data.url
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong")
      setSubmitting(false)
    }
  }

  return (
    <div className="container py-section">
      <div className="mx-auto max-w-lg">
        <ul className="divide-y divide-charah-hairline border-y border-charah-hairline">
          {lines.map((line) => {
            const s = getSellable(line.slug)
            if (!s) return null
            return (
              <li key={line.slug} className="flex items-center gap-4 py-4">
                <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-white">
                  <Image src={s.image} alt="" fill className="object-cover" sizes="80px" />
                </div>
                <div className="flex-1">
                  <p className="text-body font-medium text-charah-ink">{s.name}</p>
                  <div className="mt-2 flex w-fit items-center rounded-md border border-charah-hairline">
                    <button
                      type="button"
                      onClick={() => changeQty(line.slug, -1)}
                      disabled={line.qty <= 0}
                      className="flex h-8 w-8 items-center justify-center text-charah-ink hover:text-charah-red disabled:opacity-40"
                      aria-label={`Decrease ${s.name} quantity`}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-body-sm tabular-nums" aria-live="polite">
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => changeQty(line.slug, 1)}
                      disabled={line.qty >= MAX_QTY}
                      className="flex h-8 w-8 items-center justify-center text-charah-ink hover:text-charah-red disabled:opacity-40"
                      aria-label={`Increase ${s.name} quantity`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-body font-medium text-charah-ink">
                  {formatUsd(s.priceCents * line.qty)}
                </p>
              </li>
            )
          })}
        </ul>

        <div className="mt-4 space-y-1 text-body">
          <div className="flex justify-between">
            <span className="text-charah-stone">Subtotal</span>
            <span className="font-medium text-charah-ink">{formatUsd(subtotalCents)}</span>
          </div>
          <div className="flex justify-between text-body-sm">
            <span className="text-charah-red">10% off ({PROMO})</span>
            <span className="text-charah-red">Applied at checkout</span>
          </div>
          <div className="flex justify-between text-body-sm">
            <span className="text-charah-stone">Shipping</span>
            <span className="text-charah-stone">
              {shippingCents === 0 ? "Free" : formatUsd(shippingCents)}
            </span>
          </div>
        </div>

        <p className="mt-2 text-body-sm text-charah-stone">{SHIPPING.note}</p>
        <p className="mt-4 text-body-sm text-charah-stone">{SHIPPING.timing}</p>

        {error ? <p className="mt-3 text-body-sm text-charah-red">{error}</p> : null}

        <button
          type="button"
          onClick={checkout}
          disabled={submitting || totalQty === 0}
          className="mt-6 w-full rounded-lg bg-charah-red px-5 py-3 text-body-sm font-semibold text-charah-cream transition-colors hover:bg-charah-red-dark disabled:opacity-60"
        >
          {submitting ? "Taking you to checkout…" : "Continue to checkout"}
        </button>
        <p className="mt-2 text-center text-body-sm text-charah-stone">
          Secure checkout powered by Stripe.
        </p>
      </div>
    </div>
  )
}
