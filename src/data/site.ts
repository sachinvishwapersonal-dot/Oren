export const siteConfig = {
  name: "Oren",
  tagline: "Recovery you can check.",
  description:
    "Night Recovery Capsule and Active Recovery chewable tablets in glass bottles. Made with imported Tart Cherry, zero melatonin, and clear per-tablet milligram labels.",
  url: "https://oren.in",
  locale: "en_IN",
  countryCode: "IN",
  currency: "INR",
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

export const trustPoints = [
  { title: "Imported Tart Cherry", detail: "In both formulas" },
  { title: "Zero melatonin", detail: "No next-day grogginess" },
  { title: "Full milligram labels", detail: "No proprietary blends" },
  { title: "Glass bottles", detail: "30 chewable tablets" },
  { title: "Batch lab tested", detail: "Published at launch" },
] as const;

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
    question: "When will both products launch?",
    answer:
      "Night Recovery Capsule and Active Recovery are currently in pre-launch preparation and marked Coming soon. Reach out on the Contact page for launch updates.",
  },
] as const;

export const scienceCards = [
  {
    id: "tart-cherry",
    dose: "100 to 200 mg per tablet",
    title: "Tart Cherry Extract",
    copy: "Imported polyphenol fruit extract that helps ease post-training muscle stress.",
    illustration: "/images/science/science-tart-cherry.jpg",
    alt: "Monochrome botanical ink illustration of tart cherries",
    whereItWorks: "Muscle recovery pathways",
    whatYouFeel: "Less lingering soreness after demanding training days.",
  },
  {
    id: "mg-bisglycinate",
    dose: "150 mg per tablet (22%)",
    title: "Magnesium Bisglycinate",
    copy: "Gentle chelated magnesium that supports relaxed muscles and calm nerves without stomach upset.",
    illustration: "/images/science/science-magnesium.jpg",
    alt: "Monochrome ink illustration of chelated magnesium and muscle fiber",
    whereItWorks: "Nerves and muscle relaxation",
    whatYouFeel: "Muscles that unwind smoothly at night, easy on digestion.",
  },
  {
    id: "ksm66-theanine",
    dose: "100 mg KSM-66 + 50 mg L-Theanine",
    title: "KSM-66 and L-Theanine",
    copy: "Quiets evening stress and prepares your mind for rest without melatonin grogginess.",
    illustration: "/images/science/science-calm-brain.jpg",
    alt: "Monochrome anatomical ink illustration of a brain with calm waves",
    whereItWorks: "Stress response and evening calm",
    whatYouFeel: "A quieter head before sleep with clear mornings.",
  },
  {
    id: "l-glutamine-cofactors",
    dose: "200 mg L-Glutamine + C, Zinc, B6",
    title: "L-Glutamine and active micronutrients",
    copy: "Supports tissue repair, gut resilience, and daily recovery with Vitamin C, Zinc Citrate, and B6 (P-5-P).",
    illustration: "/images/science/science-cell-repair.jpg",
    alt: "Monochrome scientific ink illustration of cellular mitochondrion and repair rings",
    whereItWorks: "Post-session cellular and immune repair",
    whatYouFeel: "Steadier day-to-day readiness across heavy training weeks.",
  },
] as const;

export const magnesiumForms = scienceCards;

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
