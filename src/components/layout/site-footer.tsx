import Link from "next/link";
import { navigation, siteConfig } from "@/data/site";
import { NewsletterForm } from "@/components/layout/newsletter-form";
import { Container } from "@/components/ui/primitives";

const hasRealSocial = [siteConfig.social.instagram, siteConfig.social.linkedin].every(
  (url) => new URL(url).pathname.replace(/\/+$/, "") !== "",
);

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white text-[var(--color-ink)]">
      <Container>
        <div className="grid gap-12 py-14 md:grid-cols-[1.1fr_1.4fr_1.3fr] md:py-16">
          <div>
            <Link href="/" className="font-wordmark text-lg text-[var(--color-ink)]">
              OREN
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-5 text-[var(--color-graphite)]">
              Night Recovery Capsule and Active Recovery chewable tablets in glass bottles.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <ul className="space-y-1">
              {navigation.footer.slice(0, 6).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-xs uppercase tracking-[0.06em] text-[var(--color-graphite)] transition-colors hover:text-[var(--color-ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-1">
              {navigation.footer.slice(6).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-1 text-xs uppercase tracking-[0.06em] text-[var(--color-graphite)] transition-colors hover:text-[var(--color-ink)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-[var(--color-ink)]">
              Join the community
            </p>
            <p className="mt-1 text-xs text-[var(--color-graphite)]">
              Pre-launch formula notes and release updates.
            </p>
            <div className="mt-4 max-w-sm">
              <NewsletterForm compact />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-[12px] text-[var(--color-graphite)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.snapshotYear} {siteConfig.name}. All rights reserved.</p>
          {/* Hidden until real Oren handles replace the bare domains in siteConfig.social. */}
          {hasRealSocial ? (
          <div className="flex gap-5">
            <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer" className="hover:text-[var(--color-ink)]">
              Instagram
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--color-ink)]">
              LinkedIn
            </a>
          </div>
          ) : null}
        </div>
      </Container>
    </footer>
  );
}
