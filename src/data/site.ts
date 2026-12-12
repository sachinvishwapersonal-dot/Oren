export const siteConfig = {
  name: "Oren",
  tagline: "Recovery you can check.",
  description:
    "Night Recovery Capsule and Active Recovery chewable tablets in glass bottles. Made with imported Tart Cherry, zero melatonin, and clear per-tablet milligram labels.",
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
  { title: "Zero Melatonin", detail: "No next-day grogginess", icon: "moon" },
  { title: "Full Milligram Labels", detail: "No proprietary blends", icon: "shield-check" },
  { title: "Glass Bottles", detail: "Reusable 30-tablet bottles", icon: "bottle" },
  { title: "Chewable Tablets", detail: "No powder to mix", icon: "tablet" },
] as const;

export type TrustPoint = (typeof trustPoints)[number];

export const interventionBenefits = [
  { title: "Non-groggy wind-down", detail: "Zero melatonin, clear mornings", icon: "moon" },
  { title: "Post-session muscle repair", detail: "Tart cherry plus L-glutamine", icon: "repair" },
  { title: "Chelated magnesium absorption", detail: "Gentle bisglycinate, easy digestion", icon: "droplet" },
  { title: "Standardized KSM-66 support", detail: "5% withanolides, evening calm", icon: "leaf" },
  { title: "Chewable convenience", detail: "Measured dose, no mixing", icon: "tablet" },
  { title: "Reusable glass packaging", detail: "30 tablets per bottle", icon: "bottle" },
] as const;

export type InterventionBenefit = (typeof interventionBenefits)[number];

export const faqs = [
  {
    question: "What makes Oren different from regular recovery supplements?",
    answer:
      "Each chewable tablet pairs imported Tart Cherry extract with a complete recovery blend, exact milligram disclosure, and zero melatonin.",
  },
  {
    question: "What is inside Night Recovery Capsule?",
    answer:
      "Each chewable tablet contains 100 mg Tart Cherry Extract, 150 mg Magnesium Bisglycinate 22%, 100 mg KSM-66 Ashwagandha (5% Withanolides), and 50 mg L-Theanine.",
  },
  {
    question: "What is inside Active Recovery?",
    answer:
      "Each chewable tablet contains 200 mg Tart Cherry Extract, 200 mg L-Glutamine, 40 mg Vitamin C, 10 mg Zinc (as Zinc Citrate), and 2 mg Vitamin B6 (Pyridoxal-5-Phosphate).",
  },
  {
    question: "Why is there zero melatonin in Night Recovery?",
    answer:
      "Night Recovery supports calm evening wind-down using Magnesium Bisglycinate, KSM-66 Ashwagandha, L-Theanine, and Tart Cherry rather than synthetic melatonin hormones.",
  },
  {
    question: "Why chewable tablets in glass bottles?",
    answer:
      "Glass bottles protect sensitive botanical extracts, and chewable tablets deliver a measured milligram dose without mixing powders or carrying a shaker.",
  },
  {
    question: "When do I take each formula?",
    answer:
      "Active Recovery is a post-training chewable, and Night Recovery Capsule is an evening chewable for wind-down. Follow the directions on the approved product label at launch.",
  },
  {
    question: "Can I use both products in the same routine?",
    answer:
      "Yes. Active Recovery is taken after training sessions and Night Recovery is taken in the evening. Each is a separate formula with its own declared dose.",
  },
  {
    question: "How many tablets come in a bottle?",
    answer:
      "Each glass bottle contains 30 chewable tablets. Every tablet carries the full milligram amounts declared on its product page.",
  },
  {
    question: "When will both products launch?",
    answer:
      "Night Recovery Capsule and Active Recovery chewable tablets are currently in pre-launch preparation and marked Coming soon. Reach out on the Contact page for launch updates.",
  },
  {
    question: "Can I buy them yet?",
    answer:
      "Not yet. Both products are shown with no pricing while final labels are completed. Contact us or join the newsletter to hear about launch availability.",
  },
] as const;

export type Faq = (typeof faqs)[number];

export const scienceCards = [
  {
    id: "tart-cherry",
    dose: "100 to 200 mg per tablet",
    title: "Tart Cherry Extract",
    copy: "Imported polyphenol fruit extract that helps ease post-training muscle stress.",
    illustration: "/images/science/science-tart-cherry-1024.webp",
    alt: "Monochrome botanical ink illustration of tart cherries",
    whereItWorks: "Muscle recovery pathways",
    whatYouFeel: "Less lingering soreness after demanding training days.",
  },
  {
    id: "mg-bisglycinate",
    dose: "150 mg per tablet (22%)",
    title: "Magnesium Bisglycinate",
    copy: "Gentle chelated magnesium that supports relaxed muscles and calm nerves without stomach upset.",
    illustration: "/images/science/science-magnesium-1024.webp",
    alt: "Monochrome ink illustration of chelated magnesium and muscle fiber",
    whereItWorks: "Nerves and muscle relaxation",
    whatYouFeel: "Muscles that unwind smoothly at night, easy on digestion.",
  },
  {
    id: "ksm66-theanine",
    dose: "100 mg KSM-66 + 50 mg L-Theanine",
    title: "KSM-66 and L-Theanine",
    copy: "Quiets evening stress and prepares your mind for rest without melatonin grogginess.",
    illustration: "/images/science/science-calm-brain-1024.webp",
    alt: "Monochrome anatomical ink illustration of a brain with calm waves",
    whereItWorks: "Stress response and evening calm",
    whatYouFeel: "A quieter head before sleep with clear mornings.",
  },
  {
    id: "l-glutamine-cofactors",
    dose: "200 mg L-Glutamine + C, Zinc, B6",
    title: "L-Glutamine and active micronutrients",
    copy: "Supports tissue repair, gut resilience, and daily recovery with Vitamin C, Zinc Citrate, and B6 (P-5-P).",
    illustration: "/images/science/science-cell-repair-1024.webp",
    alt: "Monochrome scientific ink illustration of cellular mitochondrion and repair rings",
    whereItWorks: "Post-session cellular and immune repair",
    whatYouFeel: "Steadier day-to-day readiness across heavy training weeks.",
  },
] as const;

export const magnesiumForms = scienceCards;

export const industryProblems = [
  {
    number: "01",
    title: "Hidden doses",
    copy: "Proprietary blends group ingredients together, so you never see how many milligrams of anything you actually took.",
  },
  {
    number: "02",
    title: "Melatonin grogginess",
    copy: "Hormone-based sleep aids can leave the next morning foggy. Night Recovery is built for calm without melatonin.",
  },
  {
    number: "03",
    title: "Messy prep",
    copy: "Powders mean shakers, mixing, and guesswork. A single chewable tablet is a measured dose, ready anywhere.",
  },
  {
    number: "04",
    title: "Single-use plastic",
    copy: "Oversized plastic tubs are hard to store and harder to reuse. Oren ships in 30-tablet glass bottles.",
  },
] as const;

export type IndustryProblem = (typeof industryProblems)[number];

export const anatomyIngredients = [
  {
    id: "tart-cherry",
    title: "Tart Cherry",
    dose: "100 mg per night tablet, 200 mg per active tablet",
    copy: "Imported tart cherry extract, declared per tablet in both formulas, to support recovery after demanding training.",
    illustration: "/images/science/science-tart-cherry-1024.webp",
    alt: "Monochrome botanical ink illustration of tart cherries",
    whereItWorks: "Muscle recovery pathways",
    whatYouFeel: "Less lingering soreness after demanding training days.",
  },
  {
    id: "magnesium-bisglycinate",
    title: "Magnesium Bisglycinate",
    dose: "150 mg / tablet (22%)",
    copy: "Chelated magnesium bisglycinate (22%) in Night Recovery to support relaxed muscles and calm nerves in the evening.",
    illustration: "/images/science/science-magnesium-1024.webp",
    alt: "Monochrome ink illustration of chelated magnesium and muscle fiber",
    whereItWorks: "Nerves and muscle relaxation",
    whatYouFeel: "Muscles that unwind smoothly at night, easy on digestion.",
  },
  {
    id: "ksm-66-ashwagandha",
    title: "KSM-66 Ashwagandha",
    dose: "100 mg (5% withanolides) + 50 mg L-theanine",
    copy: "Standardized KSM-66 root extract paired with L-theanine in Night Recovery for a quiet, melatonin-free wind-down.",
    illustration: "/images/science/science-calm-brain-1024.webp",
    alt: "Monochrome anatomical ink illustration of a brain with calm waves",
    whereItWorks: "Stress response and evening calm",
    whatYouFeel: "A quieter head before sleep with clear mornings.",
  },
  {
    id: "l-glutamine-micronutrients",
    title: "L-Glutamine & Micronutrients",
    dose: "200 mg L-glutamine + C, zinc, B6",
    copy: "L-glutamine with vitamin C (40 mg), zinc citrate (10 mg), and vitamin B6 as P-5-P (2 mg) in Active Recovery.",
    illustration: "/images/science/science-cell-repair-1024.webp",
    alt: "Monochrome scientific ink illustration of cellular mitochondrion and repair rings",
    whereItWorks: "Post-session cellular and immune repair",
    whatYouFeel: "Steadier day-to-day readiness across heavy training weeks.",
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
