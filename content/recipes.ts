/**
 * Recipes. "Classic Char Siu Pork" is fully written; the rest are placeholders
 * (`draft: true`) — they show in the index with a "Coming soon" label and a
 * stub detail page until the method is written.
 */

export type StepGroup = {
  /** Shown as a heading. Required if `alt` is set (it's the method name). */
  group?: string
  items: string[]
  /** One of several alternative methods (e.g. grill vs oven) — see `Recipe.steps`. */
  alt?: boolean
}

export type Recipe = {
  title: string
  slug: string
  description: string
  image: string
  imageAlt: string
  /** CSS object-position for the card/hero crop — defaults to "center" if unset. */
  imagePosition?: string
  product: ("original" | "chili-oil")[]
  protein: "pork" | "chicken" | "tofu" | "vegetable" | "seafood" | "beef"
  meal: "main" | "side" | "snack" | "breakfast" | "sauce"
  difficulty: "easy" | "medium" | "advanced"
  prepMinutes: number
  cookMinutes: number
  servings: number
  tags: string[]
  intro: string
  ingredients: { group?: string; items: string[] }[]
  /**
   * Method, in one or more groups, numbered continuously (1, 2, 3…) — not
   * restarted per group. Mark alternative methods (e.g. grill vs oven) with
   * `alt: true` on each: consecutive `alt` groups share one step number,
   * suffixed a/b/c…, instead of each taking the next number.
   */
  steps: StepGroup[]
  tips?: string[]
  /** Placeholder — listed but not yet written. */
  draft?: boolean
}

const PLACEHOLDER_IMAGE = "/headline.png"

export const recipes: Recipe[] = [
  {
    title: "Classic Char Siu Pork",
    slug: "classic-char-siu-pork",
    description:
      "Sticky, lacquered Cantonese barbecue pork made at home with just our Charah sauce!",
    image: "/headline.png",
    imageAlt: "Sliced char siu pork with a glossy red glaze over rice",
    product: ["original"],
    protein: "pork",
    meal: "main",
    difficulty: "medium",
    prepMinutes: 10,
    cookMinutes: 45,
    servings: 6,
    tags: ["cantonese", "oven", "make-ahead", "party"],
    intro:
      "This is the recipe Charah was built for. Pork shoulder marinates in the Char Siu BBQ Sauce, then roast in high heat and lastly baste it until the edges char.",
    ingredients: [
      {
        items: [
          "3 lb boneless pork shoulder (butt)",
          "1/2 cup Charah Char Siu BBQ Sauce (save 1 tbsp for basting if doing)",
        ],
      },
    ],
    steps: [
      {
        items: [
          "Cut the pork into long strips that are 2x1 inches thick.",
          "Combine the pork and Char Siu BBQ Sauce in a zip-top bag or container. Marinate 30 minutes in room temperature or overnight in the fridge.",
        ],
      },
      {
        group: "On the grill",
        alt: true,
        items: ["Let grill come up to 450F and grill until cooked through and charred."],
      },
      {
        group: "In the oven",
        alt: true,
        items: [
          "Heat the oven to 400°F. Set a wire rack over a foil-lined sheet pan and add about some water to the pan (this keeps the drippings from burning).",
          "Arrange the pork on the rack with space between pieces. Roast 20 minutes, flip.",
          "Increase temperature to 450. Roast 10 more minutes until the edges are caramelized and slightly charred.",
        ],
      },
      {
        items: [
          "Rest 10 minutes, then slice against the grain.",
          "Serve on rice, noodles, bao, taco or eat as is.",
        ],
      },
    ],
    tips: [
      "Pork shoulder is the perfect cut for this. If you are at a Chinese butcher, ask specifically for pork shoulder butt (梅頭) or the char siu cut.",
      "For best results, let meat come back to room temperature before roasting.",
      "No wire rack? Roast directly on the foil and remove liquid as it goes.",
      "To go the extra mile, brush 1 additional tbsp of sauce then finish under the broiler for 2-3 minutes. Watch closely as it can go from charred to burnt quickly.",
    ],
  },
  {
    title: "Weekday Char Siu Pork",
    slug: "weekday-char-siu-pork",
    description:
      "Air fryer char siu in 25 minutes. No compromise on flavor and you can make it every day.",
    image: "/weekday-char-siu-pork.jpg",
    imageAlt: "Sliced char siu pork on a cutting board, next to a bottle of Charah Char Siu BBQ Sauce",
    imagePosition: "center 78%",
    product: ["original"],
    protein: "pork",
    meal: "main",
    difficulty: "easy",
    prepMinutes: 10,
    cookMinutes: 25,
    servings: 6,
    tags: ["cantonese", "air-fryer", "weeknight", "quick"],
    intro:
      "Classic char siu without heating the oven. Marinated pork shoulder cooks in the air fryer in 25 minutes, with one baste along the way for a sticky glaze. Add a quick blast of high heat at the end if you want it extra charred.",
    ingredients: [
      {
        items: [
          "3 lb boneless pork shoulder (butt)",
          "1/2 cup Charah Char Siu BBQ Sauce (save 1-2 tbsp for basting/brushing)",
        ],
      },
    ],
    steps: [
      {
        items: [
          "Cut the pork into long strips that are 2x1 inches thick.",
          "Combine the pork and Char Siu BBQ Sauce in a zip-top bag or container. Marinate 30 minutes at room temperature or overnight in the fridge.",
          "Preheat the air fryer to 400°F with the empty tray inside.",
          "Once preheated, line the tray with parchment paper and lay the pork on top.",
          "Cook at 380°F for 25 minutes. Around the 12-13 minute mark, pull the tray out, flip the pork and baste with more sauce so it sticks to the meat. Put it back in and finish the cycle.",
          "When the 25 minutes are up, it should look a bit charred. For a stickier, more charred finish (optional), brush on a little more sauce and cook at 400°F for 5 more minutes so the sauce caramelizes and the edges char.",
          "Done! Rest a few minutes, then slice against the grain and serve on rice, noodles, bao or tacos, or eat as is.",
        ],
      },
    ],
    tips: [
      "Pork shoulder is the perfect cut for this. If you are at a Chinese butcher, ask specifically for pork shoulder butt (梅頭) or the char siu cut.",
      "Don't crowd the tray. If the pork doesn't fit in one layer with a little space between pieces, cook it in two batches.",
      "Keep the parchment weighed down by the pork. Loose parchment can lift in the fan and touch the heating element.",
    ],
  },
  {
    title: "Char Siu Pork Ribs",
    slug: "char-siu-pork-ribs",
    description:
      "Baby back ribs with our Charah sauce, roasted in a hot oven and basted twice for a sticky, glossy finish.",
    image: "/char-siu-pork-ribs.jpg",
    imageAlt:
      "Sliced char siu pork ribs with a glossy, charred glaze on a plate, with a bowl of noodles and a jar of Charah chili oil in the background",
    imagePosition: "center 88%",
    product: ["original"],
    protein: "pork",
    meal: "main",
    difficulty: "medium",
    prepMinutes: 10,
    cookMinutes: 60,
    servings: 4,
    tags: ["cantonese", "oven", "party"],
    intro:
      "Baby back ribs rubbed with Charah Char Siu BBQ Sauce then roasted in a hot oven. Two bastes along the way guarantee a sticky, glossy finish.",
    ingredients: [
      {
        items: [
          "3 lb baby back ribs",
          "1/3 cup Charah Char Siu BBQ Sauce (+ 2 tbsp reserved for basting)",
        ],
      },
    ],
    steps: [
      {
        items: [
          "Rub the ribs with 1/3 cup of Char Siu BBQ Sauce. Marinate for at least 2 hours, or overnight in the fridge.",
          "Preheat the oven to 400°F, then roast the ribs for 30 minutes.",
          "Remove the ribs from the oven and baste with some of the reserved sauce. Return to the oven and roast for another 15 minutes.",
          "Flip the ribs and baste with the rest of the reserved sauce. Roast for another 15 minutes.",
          "Rest the ribs for 5 minutes. Slice and serve!",
        ],
      },
    ],
    tips: [
      "For basting, mix some of the liquid left over from marinating into the 2 tbsp of reserved sauce for maximum flavor.",
      "For the best charred result, put the ribs on a rack resting on a baking sheet. Pour 1 cup of water into the pan so the ribs bake in the air and the drippings don't burn.",
    ],
  },
  {
    title: "Char Siu Chicken",
    slug: "char-siu-chicken",
    description:
      "Same deal as our classic char siu pork but on chicken thighs, which are more forgiving and foolproof.",
    image: "/char-siu-chicken.jpg",
    imageAlt: "Char siu chicken thighs glazed and charred on the grill",
    imagePosition: "center 82%",
    product: ["original"],
    protein: "chicken",
    meal: "main",
    difficulty: "easy",
    prepMinutes: 5,
    cookMinutes: 20,
    servings: 4,
    tags: ["cantonese", "grill", "oven", "weeknight", "meal-prep"],
    intro:
      "Same deal as our classic char siu pork but on chicken thighs, which are more forgiving and foolproof. Trust us that this will become a weeknight staple for you.",
    ingredients: [
      {
        items: [
          "2 lbs boneless, skinless chicken thighs",
          "1/3 cup Charah Char Siu BBQ Sauce (save 1 tbsp for basting)",
        ],
      },
    ],
    steps: [
      {
        items: [
          "Combine the chicken and Char Siu BBQ Sauce in a zip-top bag or container. Marinate 30 minutes.",
        ],
      },
      {
        group: "On the grill",
        alt: true,
        items: [
          "Let the grill come up to 450°F.",
          "Grill until sauce looks sticky and clings to the meat. Flip when meat starts to char.",
          "Repeat for the other side.",
          "Baste with extra sauce and grill for one minute each side.",
        ],
      },
      {
        group: "In the oven/ airfryer",
        alt: true,
        items: [
          "Preheat to 400°F.",
          "Roast 15 minutes or until thickest part reaches 165°F.",
          "Increase temperature to 450°F, baste with more sauce and roast for 1-2 minutes each side.",
        ],
      },
      {
        items: ["Serve over rice, on tacos or in noodles."],
      },
    ],
    tips: [
      "You can use bone-in and/or skin-on thighs if you prefer.",
      "Baste with fresh sauce, not the marinade the raw chicken sat in.",
      "For big parties, pre-cut chicken thighs into bite sizes before marinating, and grill a big batch in less than 10 minutes.",
    ],
  },
  {
    title: "Char Siu Salmon",
    slug: "char-siu-salmon",
    description:
      "Salmon fillets glazed in Char Siu BBQ Sauce until sticky and charred at the edges. Dinner in 15 minutes.",
    image: "/char-siu-salmon.jpg",
    imageAlt: "Char siu glazed salmon with rice and sliced avocado, next to a bottle of Charah sauce and a jar of chili oil",
    imagePosition: "center 88%",
    product: ["original", "chili-oil"],
    protein: "seafood",
    meal: "main",
    difficulty: "easy",
    prepMinutes: 5,
    cookMinutes: 10,
    servings: 4,
    tags: ["cantonese", "oven", "weeknight", "quick"],
    intro:
      "It turns out salmon is made for char siu sauce. It caramelizes fast under high heat, so the top chars while the inside stays tender. Serve with grains and greens for an easy dinner treat.",
    ingredients: [
      {
        items: [
          "4 salmon fillets (about 6 oz each), skin on or off",
          "1/4 cup Charah Char Siu BBQ Sauce",
          "Charah chili oil, to serve (optional)",
        ],
      },
    ],
    steps: [
      {
        items: [
          "Add Charah BBQ sauce and salmon fillets in a bowl to mix. Marinate for 5-15 minutes.",
        ],
      },
      {
        group: "In the oven",
        alt: true,
        items: [
          "Line a sheet pan with foil for easy cleaning.",
          "Broil at low setting for 5-7 minutes until the exterior looks cooked/ pale orange.",
          "Switch to broil at high setting for 1-3 minutes and take it out when the sauce looks glossy with a bit of char. (See tips)",
        ],
      },
      {
        group: "In a pan",
        alt: true,
        items: [
          "Heat a nonstick or well-seasoned skillet over medium heat.",
          "Cook the salmon 3-4 minutes per side and let the sauce caramelize.",
        ],
      },
      {
        items: [
          "Serve over grains and some greens (e.g. bok choy/ salad), and a drizzle of Charah chili oil.",
        ],
      },
    ],
    tips: [
      "Don't marinate longer than an hour. The sauce will start to cure the fish.",
      "Pull the salmon when the thickest part is just opaque (about 125°F for medium). It keeps cooking as it rests.",
      "Watch closely under the broiler. It goes from charred to burnt quickly.",
    ],
  },
  {
    title: "Charah Tofu Stir Fry",
    slug: "char-siu-tofu",
    description:
      "Plant-based char siu — Charah sauce and chili oil cling to tofu beautifully. Your every day dinner in less than 30 minutes.",
    image: "/char-siu-tofu.jpg",
    imageAlt: "Diced char siu tofu with scallions in a skillet",
    imagePosition: "center 65%",
    product: ["original", "chili-oil"],
    protein: "tofu",
    meal: "main",
    difficulty: "easy",
    prepMinutes: 5,
    cookMinutes: 25,
    servings: 4,
    tags: ["vegetarian", "vegan", "cantonese", "weeknight", "skillet", "air-fryer"],
    intro:
      "Plant-based char siu — Charah sauce clings to tofu beautifully. Your every day dinner in less than 30 minutes.",
    ingredients: [
      {
        items: [
          "14 oz firm tofu (1 pack), cut into 1/2-inch cubes",
          "1/4 cup Charah Char Siu BBQ Sauce",
          "6 scallions, cut into 1-inch pieces",
          "1 tbsp cornstarch",
          "1 tsp salt",
          "1 tsp black pepper",
          "1 tbsp neutral oil",
          "1 tbsp Charah chili oil (optional but highly recommended)",
        ],
      },
    ],
    steps: [
      {
        items: [
          "Cut tofu into 1/2 inch cubes and press dry.",
          "Toss tofu cubes with 1 tbsp neutral oil.",
          "Add salt, black pepper and cornstarch. Try to sprinkle or dust in cornstarch so it sticks to the tofu instead of clumping together. Toss or mix.",
        ],
      },
      {
        items: [
          "Heat oil in a nonstick or well-seasoned skillet over medium-high heat. Add the tofu in a single layer and sear undisturbed 2 minutes per side, until golden and lightly crisp all over, about 8 minutes total. Alternatively, cook at 400°F in an air fryer for 20 minutes, flip mid-way then cook on stovetop for the following steps.",
          "Add the scallions and cook 1-2 minutes until wilted.",
          "Add Charah sauce in the last minute, tossing until the sauce clings and turns glossy. Add 1 tbsp of water if it starts to burn.",
          "Turn off stovetop. Add Charah chili oil if using.",
        ],
      },
      {
        items: ["Serve over rice/noodles, in lettuce cups, or eat as-is."],
      },
    ],
    tips: [
      "Press tofu and dry well before tossing to make extra crispy.",
      "Extra-firm tofu works as well. Soft or silken will fall apart.",
    ],
  },
  {
    title: "Char Siu Bacon",
    slug: "charah-bacon",
    description:
      "Char siu bacon is the candied bacon you never knew you need. Dangerously addictive at brunch.",
    image: "/charah-bacon.jpg",
    imageAlt: "Char siu candied bacon on an egg and bagel sandwich",
    imagePosition: "center 75%",
    product: ["original"],
    protein: "pork",
    meal: "breakfast",
    difficulty: "easy",
    prepMinutes: 0,
    cookMinutes: 10,
    servings: 4,
    tags: ["breakfast", "brunch", "quick", "3-ingredient"],
    intro: "Char siu bacon is the candied bacon you never knew you need. Dangerously addictive at brunch.",
    ingredients: [
      {
        items: [
          "8 slices thick-cut bacon",
          "2-3 tbsp Charah Char Siu BBQ Sauce",
        ],
      },
    ],
    steps: [
      {
        items: [
          "Pre-heat pan to medium.",
          "Put bacon in the pan in a single layer and cook until some fat is rendered out, about 2-3 minutes.",
          "Add 2-3 tbsp of Char Siu BBQ Sauce.",
          "Continue to cook until bacon is crispy and charred. If it's burning too fast, reduce heat.",
          "Serve in your sandwich or with your favorite brunch dish.",
        ],
      },
    ],
    tips: [
      "Remove some of the rendered fat before you add Charah sauce.",
      "Watch closely; it can go from charred to burnt really fast.",
    ],
  },
  {
    title: "Charah Burger",
    slug: "charah-burger",
    description:
      "Char siu marinade in the patty and brushed on the grill, plus a swipe of chili oil mayo. A Hong Kong diner burger.",
    image: PLACEHOLDER_IMAGE,
    imageAlt: "Char siu beef burger with chili oil mayo",
    product: ["original", "chili-oil"],
    protein: "beef",
    meal: "main",
    difficulty: "easy",
    prepMinutes: 15,
    cookMinutes: 12,
    servings: 4,
    tags: ["grill", "weeknight", "cookout"],
    intro:
      "Char siu marinade worked into the beef and brushed on as it grills, finished with chili oil mayo.",
    ingredients: [],
    steps: [],
    draft: true,
  },
]

export function getRecipe(slug: string): Recipe | undefined {
  return recipes.find((r) => r.slug === slug)
}

export function totalMinutes(r: Recipe): number {
  return r.prepMinutes + r.cookMinutes
}
