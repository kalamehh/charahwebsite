/**
 * Copy and links for /wholesale.
 *
 * The offers are set by Faire and Airgoods, not by us. They mirror what our two
 * landing pages show (open the hrefs below to compare), so update them here if
 * either marketplace changes its terms.
 */

export const WHOLESALE_EMAIL = "wholesale@charah-foods.com"

export type Marketplace = {
  name: string
  /** Official logo file in /public, with its display size in pixels. */
  logo: { src: string; width: number; height: number }
  /** Our own direct link, not a marketplace search page. */
  href: string
  offers: string[]
  finePrint: string
}

export const marketplaces: Marketplace[] = [
  {
    name: "Faire",
    logo: { src: "/faire-logo.svg", width: 160, height: 20 },
    href: "https://charah.faire.com",
    offers: [
      "50% off your first order, up to $150*",
      "Free shipping on Charah for a year*",
      "60-day payment terms for eligible shops",
      "Free returns on your first order",
    ],
    finePrint: "*For shops new to Faire. Expires 7 days after you sign up.",
  },
  {
    name: "Airgoods",
    logo: { src: "/airgoods-logo.svg", width: 174, height: 31 },
    href: "https://airgoods.com/u/charah-foods",
    offers: [
      "$50 to spend on your first order*",
      "Free shipping for a year*",
      "Buy now, pay 60 days later",
      "Samples, so you can taste before you order",
    ],
    finePrint: "*For shops new to Airgoods. $50 minimum order.",
  },
]
