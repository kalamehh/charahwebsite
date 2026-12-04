import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { IrlOrder } from "@/components/irl-order"
import { buildMetadata } from "@/lib/seo"

/**
 * Order link for events and tastings (https://www.charah-foods.com/irl): one
 * sauce + one chili oil with the IRL-FIRST-10 code, for people who can't carry
 * bottles home. The code itself lives in the Stripe Dashboard.
 *
 * Don't link to it from the site or add it to the sitemap, and don't rename it:
 * the address is on a printed QR code. Visitors here are counted in Vercel Web
 * Analytics like any other page.
 */
export const metadata: Metadata = {
  ...buildMetadata({
    title: "Your order",
    description: "Order Charah Char Siu BBQ Sauce and Cantonese Chili Oil, shipped to your door.",
    path: "/irl",
  }),
  robots: { index: false, follow: false },
}

export default function IrlPage() {
  return (
    <>
      <PageHeader eyebrow="Event order" title="Your Charah order" />
      <IrlOrder />
    </>
  )
}
