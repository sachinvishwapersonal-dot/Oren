import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/product/add-to-cart";
import { MagnesiumTabs } from "@/components/home/magnesium-tabs";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductCard } from "@/components/product/product-card";
import { StickyProductBar } from "@/components/product/sticky-product-bar";
import { TrustStrip } from "@/components/home/trust-strip";
import { JsonLd } from "@/components/ui/json-ld";
import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";
import {
  ArrowIcon,
  BottleIcon,
  CherryIcon,
  FlaskIcon,
  MoonIcon,
  ShieldCheckIcon,
  BoltIcon,
} from "@/components/ui/icons";
import { getProduct, products } from "@/data/products";
import { siteConfig } from "@/data/site";

type PageProps = { params: Promise<{ handle: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ handle: product.handle }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) return {};
  return {
    title: product.title,
    description: product.description,
    alternates: { canonical: `/products/${product.handle}` },
    openGraph: {
      type: "website",
      title: product.title,
      description: product.description,
      url: `/products/${product.handle}`,
      images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: product.title }],
    },
  };
}

const pdpBenefits = [
  { label: "Imported Tart Cherry", Icon: CherryIcon },
  { label: "Zero melatonin", Icon: MoonIcon },
  { label: "Full milligram label", Icon: ShieldCheckIcon },
  { label: "Chewable tablets", Icon: BoltIcon },
  { label: "Glass bottle", Icon: BottleIcon },
  { label: "Batch lab tested", Icon: FlaskIcon },
];

export default async function ProductPage({ params }: PageProps) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();

  const related = products
    .filter(
      (item) =>
        item.id !== product.id &&
        item.collections.some((collection) => product.collections.includes(collection)),
    )
    .slice(0, 4);
  const fallbackRelated = products.filter((item) => item.id !== product.id).slice(0, 4);
  const relatedProducts = related.length ? related : fallbackRelated;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${siteConfig.url}/products/${product.handle}#product`,
    name: product.title,
    description: product.description,
    image: [`${siteConfig.url}${product.image}`],
    sku: product.id,
    brand: { "@type": "Brand", name: siteConfig.name },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "All products",
        item: `${siteConfig.url}/collections/all-products`,
      },
      { "@type": "ListItem", position: 3, name: product.title },
    ],
  };

  return (
    <main id="main-content" className="pt-[88px] md:pt-[96px]">
      <JsonLd data={[productJsonLd, breadcrumbJsonLd]} />
      <section className="bg-[var(--color-paper)] py-10 md:py-16">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[var(--color-graphite)]"
          >
            <Link href="/" className="hover:text-[var(--color-ink)]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/collections/all-products"
              className="hover:text-[var(--color-ink)]"
            >
              All products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--color-ink)]">{product.title}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <ProductGallery product={product} />

            <div>
              <h1 className="text-balance text-4xl font-bold leading-[1.02] tracking-[-0.045em] md:text-6xl">
                {product.title}
              </h1>
              <p className="mt-4 text-lg text-[var(--color-graphite)]">
                {product.subtitle}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <span
                  className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-white"
                  style={{ backgroundColor: product.accentHex }}
                >
                  Coming soon
                </span>
                <span className="text-sm text-[var(--color-graphite)]">
                  {product.servings} chewable tablets in a glass bottle
                </span>
              </div>

              <div className="mt-6 border border-[var(--color-line)] bg-[var(--color-mist)] px-4 py-3.5">
                <p className="text-xs font-semibold text-[var(--color-graphite)]">
                  Inside each tablet
                </p>
                <p className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                  {product.oneLineLabel}
                </p>
              </div>

              <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--color-graphite)] md:text-base md:leading-7">
                {product.longDescription}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {pdpBenefits.map(({ label, Icon }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2.5 border border-[var(--color-line)] bg-white px-3 py-2.5"
                  >
                    <Icon size={15} className="shrink-0 text-[var(--color-ink)]" />
                    <span className="text-xs font-medium text-[var(--color-ink)]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <AddToCart product={product} />
            </div>
          </div>
        </Container>
      </section>

      <TrustStrip />

      <section className="bg-[var(--color-ink)] py-20 text-white md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20">
            <div>
              <h2 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-5xl">
                When to use it, and when to skip it.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/75">
                {product.whenToUse}
              </p>
              <div className="mt-6 border border-white/15 bg-white/5 p-5">
                <p className="text-xs font-semibold text-white/65">
                  When you do not need this
                </p>
                <p className="mt-2 text-sm leading-6 text-white/85">
                  {product.whenNotNeeded}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {product.useCases.map((useCase) => (
                  <span
                    key={useCase}
                    className="border border-white/20 px-3 py-1 text-xs text-white/85"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {product.keyStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-white/15 bg-white/5 p-6"
                >
                  <p className="text-xs text-white/65">{stat.label}</p>
                  <p className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
                    {stat.value}
                  </p>
                </div>
              ))}
              <div
                className="p-6 text-white"
                style={{ backgroundColor: product.accentHex }}
              >
                <p className="text-xs text-white/90">Tablets per bottle</p>
                <p className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
                  {product.servings}
                </p>
              </div>
              <div className="border border-white/15 bg-white/5 p-6">
                <p className="text-xs text-white/65">Packaging</p>
                <p className="mt-4 text-xl font-semibold tracking-[-0.02em]">
                  {product.packaging}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-paper)] py-20 md:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <SectionHeading
                title="What is inside."
                copy={`Exact active ingredients declared in ${product.formulaTableUnit} for ${product.title}.`}
              />
              <div className="mt-8 border border-[var(--color-line)] bg-[var(--color-mist)] p-5">
                <div className="flex items-center gap-2.5">
                  <FlaskIcon size={16} className="text-[var(--color-ink)]" />
                  <p className="text-xs font-semibold text-[var(--color-ink)]">
                    Batch lab reports
                  </p>
                </div>
                <p className="mt-2 text-xs leading-5 text-[var(--color-graphite)]">
                  Independent accredited batch Certificates of Analysis (COA) will be published here for every commercial batch at launch.
                </p>
              </div>
            </div>

            <div>
              <div className="overflow-hidden border border-[var(--color-line)] bg-white">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[var(--color-line)] bg-[var(--color-mist)]">
                      <th className="p-4 font-semibold">Ingredients</th>
                      <th className="p-4 text-right text-xs font-semibold">
                        {product.formulaTableUnit}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.formulaBreakdown.map((row) => (
                      <tr
                        key={row.name}
                        className="border-b border-[var(--color-line)] last:border-0"
                      >
                        <td className="p-4">
                          <p className="font-medium text-[var(--color-ink)]">{row.name}</p>
                          <p className="mt-0.5 text-xs text-[var(--color-graphite)]">
                            {row.benefit}
                          </p>
                        </td>
                        <td className="p-4 text-right font-semibold text-[var(--color-ink)]">
                          {row.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <details className="mt-6 border border-[var(--color-line)] bg-white">
                <summary className="flex cursor-pointer items-center justify-between p-4 text-sm font-semibold text-[var(--color-ink)]">
                  <span>Additional regulatory and packaging information</span>
                  <span className="text-sm text-[var(--color-graphite)]">+</span>
                </summary>
                <div className="border-t border-[var(--color-line)] px-4 pb-4 text-sm">
                  <div className="grid grid-cols-2 gap-4 border-b border-[var(--color-line)] py-3">
                    <span className="text-[var(--color-graphite)]">Format</span>
                    <span className="text-right font-medium">{product.productType}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-b border-[var(--color-line)] py-3">
                    <span className="text-[var(--color-graphite)]">Packaging</span>
                    <span className="text-right font-medium">{product.packaging}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-b border-[var(--color-line)] py-3">
                    <span className="text-[var(--color-graphite)]">Count</span>
                    <span className="text-right font-medium">
                      {product.servings} chewable tablets ({product.servingWeight} per tablet)
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-b border-[var(--color-line)] py-3">
                    <span className="text-[var(--color-graphite)]">Country of origin</span>
                    <span className="text-right font-medium">India</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 border-b border-[var(--color-line)] py-3">
                    <span className="text-[var(--color-graphite)]">Melatonin</span>
                    <span className="text-right font-medium">Zero melatonin</span>
                  </div>
                  <p className="pt-3 text-xs leading-5 text-[var(--color-graphite)]">
                    Pre-launch specification: final FSSAI category, RDA percentages, excipients, allergens, licence details and HSN tax rate will appear on the approved glass-bottle label at commercial release.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </Container>
      </section>

      <MagnesiumTabs />

      <section className="bg-white py-20 md:py-28">
        <Container>
          <Link
            href="/pages/about-us"
            className="grid overflow-hidden border border-[var(--color-line)] bg-[var(--color-ink)] text-white lg:grid-cols-[0.8fr_1.2fr]"
          >
            <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-[var(--color-ink)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={product.hoverImage}
                alt={product.title}
                loading="lazy"
                className="h-full w-full object-cover opacity-90"
              />
            </div>
            <div className="flex flex-col justify-between p-7 md:p-10">
              <div>
                <h2 className="text-balance text-3xl font-semibold tracking-[-0.035em] md:text-5xl">
                  See how Oren formats each label.
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-6 text-white/75">
                  Imported Tart Cherry, zero melatonin, declared milligrams per tablet, and glass bottle packaging.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white">
                Explore the story <ArrowIcon size={15} />
              </span>
            </div>
          </Link>
        </Container>
      </section>

      <section className="bg-[var(--color-mist)] py-20 md:py-28">
        <Container>
          <SectionHeading title="Compare both formulas." />
          <div
            className="mt-10 overflow-x-auto border border-[var(--color-line)] bg-white"
            role="region"
            aria-label="Product comparison table"
            tabIndex={0}
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-line)]">
                  <th className="p-5 font-semibold">Product</th>
                  <th className="p-5 font-semibold">Format</th>
                  <th className="p-5 font-semibold">Key actives per tablet</th>
                  <th className="p-5 font-semibold">Status</th>
                  <th className="p-5 font-semibold">Best for</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item) => (
                  <tr
                    key={item.id}
                    className={`border-b border-[var(--color-line)] last:border-0 ${
                      item.id === product.id ? "bg-[var(--color-mist)]" : ""
                    }`}
                  >
                    <td className="p-5 font-medium">{item.title}</td>
                    <td className="p-5">
                      {item.productType}, {item.packaging.toLowerCase()}
                    </td>
                    <td className="p-5">{item.keyDose}</td>
                    <td
                      className="p-5 text-xs font-semibold"
                      style={{ color: item.accentHex }}
                    >
                      Coming soon
                    </td>
                    <td className="p-5 text-[var(--color-graphite)]">
                      {item.useCases[0]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-paper)] py-20 md:py-28">
        <Container>
          <div className="flex items-end justify-between gap-6">
            <SectionHeading title="The other half of the routine." />
            <ButtonLink href="/collections/all-products" variant="outline">
              Shop all
            </ButtonLink>
          </div>
          <div className="mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </Container>
      </section>

      <StickyProductBar product={product} />
    </main>
  );
}
