export type ProductTone = "mint" | "lilac" | "peach" | "sky" | "sand" | "rose";

export type PurchaseType = "once" | "monthly" | "quarterly";

export type ProductMediaItem = {
  id: string;
  type: "image" | "reel";
  label: string;
  src: string;
  poster?: string;
  alt: string;
};

export type FormulaIngredient = {
  name: string;
  amount: string;
  benefit: string;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  oneLineLabel: string;
  whenToUseTag: string;
  productType: "Chewable tablets";
  packaging: "Glass bottle";
  price: number;
  compareAtPrice?: number;
  available: boolean;
  tone: ProductTone;
  badge?: string;
  image: string;
  hoverImage: string;
  gallery: ProductMediaItem[];
  servingWeight: string;
  servings: number;
  keyDose: string;
  keyStats: { label: string; value: string }[];
  formulaTableUnit: "Mg/Tab" | "Mg/Tablet";
  formulaBreakdown: FormulaIngredient[];
  flavour: string;
  useCases: string[];
  whenToUse: string;
  whenNotNeeded: string;
  description: string;
  longDescription: string;
  highlights: string[];
  ingredients: string[];
  collections: string[];
  subscriptionEligible: boolean;
};

export type Collection = {
  handle: string;
  title: string;
  eyebrow: string;
  description: string;
  products: string[];
  tone: ProductTone;
};

export const products: Product[] = [
  {
    id: "night-recovery",
    handle: "night-recovery",
    title: "Night Recovery Capsule",
    subtitle: "Chewable tablets for evening wind-down and overnight recovery.",
    oneLineLabel:
      "100 mg Tart Cherry, 150 mg Magnesium Bisglycinate 22%, 100 mg KSM-66 Ashwagandha (5%), and 50 mg L-Theanine. Zero melatonin.",
    whenToUseTag: "Bedside evening routine",
    productType: "Chewable tablets",
    packaging: "Glass bottle",
    price: 0,

    available: false,
    tone: "mint",
    image: "/images/products/night-recovery-bottle-1024.webp",
    hoverImage: "/images/lifestyle/lifestyle-recovery-1200.webp",
    gallery: [
      {
        id: "night-pack",
        type: "image",
        label: "Glass bottle",
        src: "/images/products/night-recovery-bottle-1024.webp",
        alt: "Night Recovery Capsule chewable tablets glass bottle",
      },
      {
        id: "night-lifestyle",
        type: "image",
        label: "Bedside table",
        src: "/images/lifestyle/lifestyle-recovery-1200.webp",
        alt: "Night Recovery bottle on a bedside table next to a fitness watch",
      },
      {
        id: "night-system",
        type: "image",
        label: "Both bottles",
        src: "/images/hero/hero-dual-bottles-1280.webp",
        alt: "Oren Night Recovery and Active Recovery glass bottles alongside a fitness tracker",
      },
      {
        id: "night-science",
        type: "image",
        label: "Tart Cherry",
        src: "/images/science/science-tart-cherry-1024.webp",
        alt: "Botanical ink illustration of Tart Cherry",
      },
    ],
    servingWeight: "400 mg actives",
    servings: 30,
    keyDose: "100 mg Tart Cherry, 150 mg Magnesium Bisglycinate, 100 mg KSM-66, 50 mg L-Theanine",
    keyStats: [
      { label: "Magnesium Bisglycinate 22%", value: "150 mg" },
      { label: "KSM-66 Ashwagandha (5%)", value: "100 mg" },
    ],
    formulaTableUnit: "Mg/Tab",
    formulaBreakdown: [
      {
        name: "Tart Cherry Extract (Generic)",
        amount: "100 mg",
        benefit: "Imported fruit extract to help ease post-training muscle stress.",
      },
      {
        name: "Magnesium Bisglycinate 22%",
        amount: "150 mg",
        benefit: "Gentle chelated magnesium for calm muscles and nerves.",
      },
      {
        name: "KSM-66 Ashwagandha Extract (5% Withanolides)",
        amount: "100 mg",
        benefit: "Standardised root extract for evening stress recovery.",
      },
      {
        name: "L-Theanine",
        amount: "50 mg",
        benefit: "Supports quiet evening calm without melatonin grogginess.",
      },
    ],
    flavour: "Tart Cherry",
    useCases: ["Bedside routine", "Zero melatonin", "Overnight recovery"],
    whenToUse:
      "Chew one tablet in the evening after demanding training days to support calm wind-down, stress recovery, and overnight rest without melatonin.",
    whenNotNeeded:
      "If your sleep schedule, evening nutrition, and training load are already light, consistent sleep habits come first.",
    description:
      "Chewable tablet in a glass bottle with 100 mg Tart Cherry Extract, 150 mg Magnesium Bisglycinate 22%, 100 mg KSM-66 Ashwagandha (5% Withanolides), and 50 mg L-Theanine.",
    longDescription:
      "An evening chewable tablet in a glass bottle pairing imported Tart Cherry Extract, chelated Magnesium Bisglycinate 22%, KSM-66 Ashwagandha, and L-Theanine. Zero melatonin and zero proprietary blends.",
    highlights: [
      "100 mg Tart Cherry Extract",
      "150 mg Magnesium Bisglycinate 22%",
      "100 mg KSM-66 (5%) and 50 mg L-Theanine",
      "Zero melatonin",
    ],
    ingredients: [
      "Tart Cherry Extract (Generic), 100 mg/Tab",
      "Magnesium Bisglycinate 22%, 150 mg/Tab",
      "KSM-66 Ashwagandha Extract (5% Withanolides), 100 mg/Tab",
      "L-Theanine, 50 mg/Tab",
    ],
    collections: ["night-recovery", "all-products"],
    subscriptionEligible: false,
  },
  {
    id: "active-recovery",
    handle: "active-recovery",
    title: "Active Recovery",
    subtitle: "Chewable tablets for post-session muscle and micronutrient support.",
    oneLineLabel:
      "200 mg Tart Cherry, 200 mg L-Glutamine, 40 mg Vitamin C, 10 mg Zinc Citrate, and 2 mg Vitamin B6 (P-5-P).",
    whenToUseTag: "Gym bag post-training routine",
    productType: "Chewable tablets",
    packaging: "Glass bottle",
    price: 0,

    available: false,
    tone: "lilac",
    image: "/images/products/active-recovery-bottle-1024.webp",
    hoverImage: "/images/lifestyle/active-lifestyle-1200.webp",
    gallery: [
      {
        id: "active-pack",
        type: "image",
        label: "Glass bottle",
        src: "/images/products/active-recovery-bottle-1024.webp",
        alt: "Active Recovery chewable tablets glass bottle",
      },
      {
        id: "active-lifestyle",
        type: "image",
        label: "Gym bag",
        src: "/images/lifestyle/active-lifestyle-1200.webp",
        alt: "Active Recovery glass bottle beside a black gym pouch and sports watch",
      },
      {
        id: "active-system",
        type: "image",
        label: "Both bottles",
        src: "/images/hero/hero-dual-bottles-1280.webp",
        alt: "Oren Night Recovery and Active Recovery glass bottles alongside a fitness tracker",
      },
      {
        id: "active-science",
        type: "image",
        label: "Cell repair",
        src: "/images/science/science-cell-repair-1024.webp",
        alt: "Scientific ink illustration of cellular recovery",
      },
    ],
    servingWeight: "452 mg actives",
    servings: 30,
    keyDose: "200 mg Tart Cherry, 200 mg L-Glutamine, 40 mg Vitamin C, 10 mg Zinc, 2 mg B6",
    keyStats: [
      { label: "Tart Cherry Extract", value: "200 mg" },
      { label: "L-Glutamine", value: "200 mg" },
    ],
    formulaTableUnit: "Mg/Tablet",
    formulaBreakdown: [
      {
        name: "Tart Cherry Extract (Generic)",
        amount: "200 mg",
        benefit: "Imported fruit extract for post-session recovery.",
      },
      {
        name: "L-Glutamine",
        amount: "200 mg",
        benefit: "Supports muscle tissue repair and gut resilience.",
      },
      {
        name: "Vitamin C (Ascorbic Acid)",
        amount: "40 mg",
        benefit: "Antioxidant support for immune and tissue recovery.",
      },
      {
        name: "Zinc (as Zinc Citrate)",
        amount: "10 mg",
        benefit: "Bioavailable zinc citrate for daily recovery pathways.",
      },
      {
        name: "Vitamin B6 (Pyridoxal-5-Phosphate)",
        amount: "2 mg",
        benefit: "Active coenzyme B6 (P-5-P) for protein metabolism.",
      },
    ],
    flavour: "Tart Cherry",
    useCases: ["Gym bag carry", "Post-training recovery", "Active micronutrients"],
    whenToUse:
      "Chew after training sessions or during dense training weeks for measured Tart Cherry Extract, L-Glutamine, Vitamin C, Zinc Citrate, and P-5-P with no shaker required.",
    whenNotNeeded:
      "On rest weeks or light-activity days where whole meals already cover your daily vitamin C, zinc, and B6 needs, you can skip it.",
    description:
      "Chewable tablet in a glass bottle with 200 mg Tart Cherry Extract, 200 mg L-Glutamine, 40 mg Vitamin C, 10 mg Zinc (as Zinc Citrate), and 2 mg Vitamin B6 (P-5-P).",
    longDescription:
      "Five declared recovery ingredients in a single chewable tablet housed in a glass bottle: 200 mg imported Tart Cherry Extract, 200 mg L-Glutamine, 40 mg Vitamin C, 10 mg Zinc Citrate, and 2 mg active Vitamin B6 (P-5-P).",
    highlights: [
      "200 mg Tart Cherry Extract",
      "200 mg L-Glutamine per tablet",
      "40 mg Vitamin C, 10 mg Zinc Citrate, 2 mg P-5-P",
      "No shaker or mixing required",
    ],
    ingredients: [
      "Tart Cherry Extract (Generic), 200 mg/Tablet",
      "L-Glutamine, 200 mg/Tablet",
      "Vitamin C (Ascorbic Acid), 40 mg/Tablet",
      "Zinc (as Zinc Citrate), 10 mg/Tablet",
      "Vitamin B6 (Pyridoxal-5-Phosphate), 2 mg/Tablet",
    ],
    collections: ["active-recovery", "all-products"],
    subscriptionEligible: false,
  },
];

export const collections: Collection[] = [
  {
    handle: "night-recovery",
    title: "Night Recovery",
    eyebrow: "",
    description:
      "100 mg Tart Cherry Extract, 150 mg Magnesium Bisglycinate 22%, 100 mg KSM-66 Ashwagandha (5% Withanolides), and 50 mg L-Theanine per chewable tablet, in a glass bottle.",
    products: ["night-recovery"],
    tone: "mint",
  },
  {
    handle: "all-products",
    title: "All products",
    eyebrow: "",
    description:
      "Night Recovery Capsule and Active Recovery chewable tablets in glass bottles with exact milligram breakdowns per tablet.",
    products: ["night-recovery", "active-recovery"],
    tone: "sand",
  },
  {
    handle: "active-recovery",
    title: "Active Recovery",
    eyebrow: "",
    description:
      "200 mg Tart Cherry Extract, 200 mg L-Glutamine, 40 mg Vitamin C, 10 mg Zinc (as Zinc Citrate), and 2 mg Vitamin B6 (P-5-P) per chewable tablet, in a glass bottle.",
    products: ["active-recovery"],
    tone: "lilac",
  },
];

export type ExploreSystemRow = {
  /** Product handle — only `night-recovery` or `active-recovery`. */
  handle: string;
  title: string;
  eyebrow: string;
  /** Plain-English recovery summary (1–2 sentences). */
  summary: string;
  /** Per-tablet dosage stat pills, exact mg from the formula label. */
  stats: { label: string; value: string }[];
  /** 3–4 "When to use" occasion chips. */
  whenToUse: string[];
  dosageUnit: "Mg/Tab" | "Mg/Tablet";
  image: string;
  imageAlt: string;
  href: string;
};

export const exploreSystemRows: ExploreSystemRow[] = [
  {
    handle: "night-recovery",
    title: "Night Recovery Capsule",
    eyebrow: "EVENING FORMULA",
    summary:
      "One chewable tablet in the evening for calm wind-down and overnight recovery, combining tart cherry, chelated magnesium, KSM-66, and L-theanine with zero melatonin.",
    stats: [
      { label: "Tart Cherry Extract", value: "100 mg" },
      { label: "Magnesium Bisglycinate 22%", value: "150 mg" },
      { label: "KSM-66 Ashwagandha (5%)", value: "100 mg" },
      { label: "L-Theanine", value: "50 mg" },
    ],
    whenToUse: [
      "Evening wind-down",
      "After heavy training days",
      "Bedside routine",
      "Melatonin-free nights",
    ],
    dosageUnit: "Mg/Tab",
    image: "/images/products/night-recovery-bottle-1024.webp",
    imageAlt: "Night Recovery Capsule chewable tablets glass bottle",
    href: "/products/night-recovery",
  },
  {
    handle: "active-recovery",
    title: "Active Recovery",
    eyebrow: "POST-SESSION FORMULA",
    summary:
      "One chewable tablet after training for post-session repair, combining tart cherry and L-glutamine with vitamin C, zinc, and active B6. No shaker or mixing required.",
    stats: [
      { label: "Tart Cherry Extract", value: "200 mg" },
      { label: "L-Glutamine", value: "200 mg" },
      { label: "Vitamin C", value: "40 mg" },
      { label: "Zinc (as Zinc Citrate)", value: "10 mg" },
      { label: "Vitamin B6 (P-5-P)", value: "2 mg" },
    ],
    whenToUse: [
      "After training sessions",
      "Dense training weeks",
      "Gym bag carry",
      "No shaker needed",
    ],
    dosageUnit: "Mg/Tablet",
    image: "/images/products/active-recovery-bottle-1024.webp",
    imageAlt: "Active Recovery chewable tablets glass bottle",
    href: "/products/active-recovery",
  },
];

/** Alias matching the OC-02 task name (`exploreSystemData`). */
export const exploreSystemData = exploreSystemRows;

export function getProduct(handle: string) {
  return products.find((product) => product.handle === handle);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function getCollection(handle: string) {
  return collections.find((collection) => collection.handle === handle);
}

export function getProductsForCollection(handle: string) {
  const collection = getCollection(handle);
  if (!collection) return [];
  return collection.products
    .map((productHandle) => getProduct(productHandle))
    .filter((product): product is Product => Boolean(product));
}

export function getSubscriptionDiscountPercent(_purchaseType: PurchaseType): number {
  void _purchaseType;
  return 0;
}

export function getUnitPrice(price: number, purchaseType: PurchaseType = "once"): number {
  const discount = getSubscriptionDiscountPercent(purchaseType);
  if (discount === 0) return price;
  return Math.round((price * (100 - discount)) / 100);
}

export function getPerServingPrice(
  price: number,
  servings: number,
  purchaseType: PurchaseType = "once",
): number {
  const unitPrice = getUnitPrice(price, purchaseType);
  return Math.round(unitPrice / Math.max(1, servings));
}

export function formatPrice(_value?: number) {
  void _value;
  return "Coming soon";
}
