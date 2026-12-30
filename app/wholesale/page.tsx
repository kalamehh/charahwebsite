import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { Section } from "@/components/section"
import { buildMetadata } from "@/lib/seo"
import { WHOLESALE_EMAIL, marketplaces } from "@/content/wholesale"

export const metadata = buildMetadata({
  title: "Wholesale",
  description:
    "Stock Charah's Char Siu BBQ Sauce and Cantonese Chili Oil in your shop. Order wholesale on Faire or Airgoods, or email us directly.",
  path: "/wholesale",
})

export default function WholesalePage() {
  return (
    <>
      <PageHeader eyebrow="Wholesale" title="Put Charah on your shelves">
        {/* One sentence per line on desktop; flows as a normal paragraph below that. */}
        <p className="max-w-2xl text-body text-charah-stone lg:max-w-none">
          <span className="lg:block">
            Please order through the links below instead of searching for us on the platforms.
          </span>{" "}
          <span className="lg:block">
            It helps a small brand like ours avoid marketplace commission, and you still get every
            new-customer offer.
          </span>
        </p>
      </PageHeader>

      <Section>
        <div className="divide-y divide-charah-hairline border-y border-charah-hairline">
          {marketplaces.map((m) => (
            <div key={m.name} className="grid gap-6 py-10 md:grid-cols-[1fr_1.4fr_auto] md:gap-12">
              <div>
                <h2 className="flex h-9 items-center">
                  <Image
                    src={m.logo.src}
                    alt={m.name}
                    width={m.logo.width}
                    height={m.logo.height}
                  />
                </h2>
              </div>
              <div>
                <ul className="space-y-2 text-body text-charah-ink">
                  {m.offers.map((offer) => (
                    <li key={offer}>{offer}</li>
                  ))}
                </ul>
                <p className="mt-4 text-body-sm text-charah-stone">{m.finePrint}</p>
              </div>
              <a
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 self-center rounded-lg bg-charah-red-dark px-5 py-3 text-body-sm font-semibold text-charah-cream transition-colors hover:bg-charah-ink md:w-56"
              >
                Use our {m.name} link
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <h2 className="font-serif text-h2 text-charah-ink">Rather talk to us?</h2>
        <p className="mt-3 max-w-2xl text-body-lg text-charah-stone">
          We&rsquo;re happy to work with you directly. Tell us about your shop or restaurant, where
          you are, and what you&rsquo;re looking for.
        </p>
        <a
          href={`mailto:${WHOLESALE_EMAIL}`}
          className="mt-5 inline-block text-body-lg font-medium text-charah-red-dark underline underline-offset-4 hover:text-charah-ink"
        >
          {WHOLESALE_EMAIL}
        </a>
      </Section>
    </>
  )
}
