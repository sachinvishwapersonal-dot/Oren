export const siteConfig = {
  name: "Oren",
  tagline: "Recovery you can check.",
  description:
    "Two chewable recovery formulas in glass bottles. Imported tart cherry, zero melatonin, every milligram on the label.",
  url: "https://oren.in",
  locale: "en_IN",
  countryCode: "IN",
  market: "India",
  email: "hello@oren.in",
  social: {
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
    tiktok: "https://www.tiktok.com/",
  },
  snapshotYear: 2026,
} as const;

export const navigation = {
  header: [
    { label: "Shop", href: "/collections/all-products" },
    { label: "The science", href: "/#science" },
    { label: "About us", href: "/pages/about-us" },
    { label: "Contact", href: "/pages/contact" },
  ],
  footer: [
    { label: "Shop all", href: "/collections/all-products" },
    { label: "Night Recovery", href: "/collections/night-recovery" },
    { label: "Active Recovery", href: "/collections/active-recovery" },
    { label: "The science", href: "/#science" },
    { label: "About us", href: "/pages/about-us" },
    { label: "Contact", href: "/pages/contact" },
    { label: "Shipping & delivery", href: "/pages/shipping" },
    { label: "Returns & refunds", href: "/pages/returns" },
    { label: "Privacy policy", href: "/pages/privacy" },
    { label: "Terms of service", href: "/pages/terms" },
    { label: "Disclaimer", href: "/pages/disclaimer" },
  ],
} as const;

/** Homepage block identifiers, in page order. Labels live in `sectionEyebrows`. */
export type BlockId =
  | "hero"
  | "ritual"
  | "range"
  | "trust"
  | "spotlight"
  | "explore"
  | "supporting"
  | "intervention"
  | "story"
  | "problem"
  | "anatomy"
  | "science"
  | "faq"
  | "closing";

/** Mono `▪ LABEL` eyebrow for each homepage block (1–3 words, Oren wording). */
export const sectionEyebrows: Record<BlockId, string> = {
  hero: "CHEWABLE RECOVERY",
  ritual: "DAILY ROUTINE",
  range: "BOTH FORMULAS",
  trust: "FULL DISCLOSURE",
  spotlight: "EVENING FORMULA",
  explore: "FORMULA BREAKDOWN",
  supporting: "AFTER TRAINING",
  intervention: "THE FULL ROUTINE",
  story: "IN DAILY LIFE",
  problem: "RECOVERY GAPS",
  anatomy: "INGREDIENT BY INGREDIENT",
  science: "WHY THESE INGREDIENTS",
  faq: "QUESTIONS, ANSWERED",
  closing: "BEGIN HERE",
};

export const trustPoints = [
  { title: "Imported Tart Cherry", detail: "In both formulas", icon: "cherry" },
  { title: "Zero Melatonin", detail: "No sleep hormone", icon: "moon" },
  { title: "Full Milligram Labels", detail: "No proprietary blends", icon: "shield-check" },
  { title: "Glass Bottles", detail: "30 tablets each", icon: "bottle" },
  { title: "Chewable Tablets", detail: "Nothing to mix", icon: "tablet" },
] as const;

export type TrustPoint = (typeof trustPoints)[number];

export const interventionBenefits = [
  { title: "Melatonin-free evenings", detail: "No sleep hormone", icon: "moon" },
  { title: "Post-training repair", detail: "Tart cherry and L-Glutamine", icon: "repair" },
  { title: "Chelated magnesium", detail: "Bisglycinate form", icon: "droplet" },
  { title: "Standardised KSM-66", detail: "5% withanolides", icon: "leaf" },
  { title: "Chewable", detail: "Nothing to mix", icon: "tablet" },
  { title: "Glass bottles", detail: "30 tablets each", icon: "bottle" },
] as const;

export type InterventionBenefit = (typeof interventionBenefits)[number];

export const faqs = [
  {
    question: "What makes Oren different from regular recovery supplements?",
    answer:
      "Every milligram is on the label, both formulas use imported tart cherry, and neither contains melatonin.",
  },
  {
    question: "What is inside Night Recovery Capsule?",
    answer:
      "Per tablet: 100 mg Tart Cherry Extract, 150 mg Magnesium Bisglycinate 22%, 100 mg KSM-66 Ashwagandha (5% withanolides) and 50 mg L-Theanine.",
  },
  {
    question: "What is inside Active Recovery?",
    answer:
      "Per tablet: 200 mg Tart Cherry Extract, 200 mg L-Glutamine, 40 mg Vitamin C, 10 mg Zinc (as Zinc Citrate) and 2 mg Vitamin B6 (P-5-P).",
  },
  {
    question: "Why is there zero melatonin in Night Recovery?",
    answer:
      "It relies on magnesium, KSM-66, L-Theanine and tart cherry instead of a sleep hormone.",
  },
  {
    question: "Why chewable tablets in glass bottles?",
    answer:
      "Glass protects the extracts. A chewable is one measured dose with nothing to mix.",
  },
  {
    question: "When do I take each formula?",
    answer:
      "Active Recovery after training, Night Recovery Capsule in the evening. Follow the label at launch.",
  },
  {
    question: "Can I use both products in the same routine?",
    answer:
      "Yes. They are separate formulas taken at different times, each with its own declared dose.",
  },
  {
    question: "How many tablets come in a bottle?",
    answer:
      "30 chewable tablets per bottle.",
  },
  {
    question: "When will both products launch?",
    answer:
      "Both are in pre-launch preparation. Contact us for launch updates.",
  },
  {
    question: "Can I buy them yet?",
    answer:
      "Not yet. Final labels are being completed. Join the newsletter for launch news.",
  },
] as const;

export type Faq = (typeof faqs)[number];

export const scienceCards = [
  {
    id: "tart-cherry",
    dose: "100 to 200 mg per tablet",
    title: "Tart Cherry Extract",
    copy: "Imported fruit extract, rich in polyphenols.",
    illustration: "/images/science/science-tart-cherry-1024.webp",
    alt: "Monochrome botanical ink illustration of tart cherries",
    whereItWorks: "Muscle recovery pathways",
    whatYouFeel: "For the days after hard training.",
  },
  {
    id: "mg-bisglycinate",
    dose: "150 mg per tablet (22%)",
    title: "Magnesium Bisglycinate",
    copy: "Magnesium in its chelated bisglycinate form.",
    illustration: "/images/science/science-magnesium-1024.webp",
    alt: "Monochrome ink illustration of chelated magnesium and muscle fiber",
    whereItWorks: "Muscles and nerves",
    whatYouFeel: "For winding down at night.",
  },
  {
    id: "ksm66-theanine",
    dose: "100 mg KSM-66 + 50 mg L-Theanine",
    title: "KSM-66 and L-Theanine",
    copy: "Standardised ashwagandha with L-Theanine, for the evening.",
    illustration: "/images/science/science-calm-brain-1024.webp",
    alt: "Monochrome anatomical ink illustration of a brain with calm waves",
    whereItWorks: "Evening stress response",
    whatYouFeel: "For a quieter evening.",
  },
  {
    id: "l-glutamine-cofactors",
    dose: "200 mg L-Glutamine + C, Zinc, B6",
    title: "L-Glutamine and active micronutrients",
    copy: "L-Glutamine with Vitamin C, Zinc and B6 (P-5-P).",
    illustration: "/images/science/science-cell-repair-1024.webp",
    alt: "Monochrome scientific ink illustration of cellular mitochondrion and repair rings",
    whereItWorks: "Post-training repair",
    whatYouFeel: "For heavy training weeks.",
  },
] as const;

export const magnesiumForms = scienceCards;

export const industryProblems = [
  {
    number: "01",
    title: "Hidden doses",
    copy: "Blends hide how much of each ingredient you take.",
  },
  {
    number: "02",
    title: "Melatonin by default",
    copy: "Many night formulas rely on melatonin. Night Recovery has none.",
  },
  {
    number: "03",
    title: "Messy prep",
    copy: "Powders need a shaker. A chewable is one measured dose.",
  },
  {
    number: "04",
    title: "Plastic tubs",
    copy: "Bulky and hard to reuse. Oren uses 30-tablet glass bottles.",
  },
] as const;

export type IndustryProblem = (typeof industryProblems)[number];

export const anatomyIngredients = [
  {
    id: "tart-cherry",
    title: "Tart Cherry",
    dose: "100 mg per night tablet, 200 mg per active tablet",
    copy: "Imported tart cherry extract, in both formulas.",
    illustration: "/images/science/science-tart-cherry-1024.webp",
    alt: "Monochrome botanical ink illustration of tart cherries",
    whereItWorks: "Muscle recovery pathways",
    whatYouFeel: "For the days after hard training.",
  },
  {
    id: "magnesium-bisglycinate",
    title: "Magnesium Bisglycinate",
    dose: "150 mg / tablet (22%)",
    copy: "Chelated magnesium bisglycinate (22%), in Night Recovery.",
    illustration: "/images/science/science-magnesium-1024.webp",
    alt: "Monochrome ink illustration of chelated magnesium and muscle fiber",
    whereItWorks: "Muscles and nerves",
    whatYouFeel: "For winding down at night.",
  },
  {
    id: "ksm-66-ashwagandha",
    title: "KSM-66 Ashwagandha",
    dose: "100 mg (5% withanolides) + 50 mg L-theanine",
    copy: "Standardised KSM-66 root extract with L-Theanine, in Night Recovery.",
    illustration: "/images/science/science-calm-brain-1024.webp",
    alt: "Monochrome anatomical ink illustration of a brain with calm waves",
    whereItWorks: "Evening stress response",
    whatYouFeel: "For a quieter evening.",
  },
  {
    id: "l-glutamine-micronutrients",
    title: "L-Glutamine & Micronutrients",
    dose: "200 mg L-glutamine + C, zinc, B6",
    copy: "L-Glutamine with Vitamin C, Zinc and B6 (P-5-P), in Active Recovery.",
    illustration: "/images/science/science-cell-repair-1024.webp",
    alt: "Monochrome scientific ink illustration of cellular mitochondrion and repair rings",
    whereItWorks: "Post-training repair",
    whatYouFeel: "For heavy training weeks.",
  },
] as const;

export type AnatomyIngredient = (typeof anatomyIngredients)[number];

export const policyContent = {
  shipping: {
    title: "Shipping & delivery",
    intro: "Delivery information for Oren orders across India.",
    sections: [
      {
        heading: "Service area",
        body: "Delivery coverage and pincode availability will be confirmed at launch.",
      },
      {
        heading: "Delivery options",
        body: "Available delivery methods will be shown at checkout once live.",
      },
      {
        heading: "Order cut-offs",
        body: "Processing times and delivery estimates will be confirmed at launch.",
      },
    ],
  },
  returns: {
    title: "Returns & refunds",
    intro: "Returns and refunds for orders placed with Oren.",
    sections: [
      {
        heading: "Change of mind",
        body: "Sealed, unused glass bottles from a first order can be returned within 30 days of delivery.",
      },
      {
        heading: "Damaged or incorrect items",
        body: "Damaged, faulty or incorrect items are replaced or refunded within 30 days. Contact us with your order number and photos.",
      },
      {
        heading: "Refunds",
        body: "Approved refunds are issued to the original payment method.",
      },
    ],
  },
  privacy: {
    title: "Privacy policy",
    intro: "How Oren collects and uses personal information.",
    sections: [
      {
        heading: "Information we collect",
        body: "We collect contact details, launch enquiry preferences and basic site analytics.",
      },
      {
        heading: "How we use information",
        body: "We use this information to respond to enquiries, share launch updates with consent and improve the site.",
      },
      {
        heading: "Your choices",
        body: "Contact us to access, correct, export or delete your information, or to withdraw consent.",
      },
    ],
  },
  terms: {
    title: "Terms of service",
    intro: "Terms that apply to Oren.",
    sections: [
      {
        heading: "Pre-launch showcase",
        body: "Products shown on this site are in pre-launch preparation and marked Coming soon.",
      },
      {
        heading: "Products and claims",
        body: "Final FSSAI product category, nutrition declaration, RDA values, allergens, and usage precautions appear on the approved product label and product page at launch.",
      },
      {
        heading: "Liability",
        body: "These terms are governed by the laws of India.",
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    intro: "Product, regulatory and health information for Oren.",
    sections: [
      {
        heading: "Not medical advice",
        body: "Content on this site is for general information and is not medical advice. Supplements are not intended to diagnose, treat, cure, or prevent any disease. Consult a qualified health professional if you have a medical condition, are pregnant or take medication.",
      },
      {
        heading: "Pre-launch regulatory review",
        body: "Product names, doses, labels, and permitted claims undergo food-regulatory review under FSSAI Health Supplements & Nutraceuticals and Advertising & Claims regulations prior to commercial release.",
      },
    ],
  },
} as const;

export type PolicySlug = keyof typeof policyContent;
