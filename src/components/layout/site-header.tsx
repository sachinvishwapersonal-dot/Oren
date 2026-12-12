"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { navigation, siteConfig } from "@/data/site";
import { CloseIcon, SearchIcon } from "@/components/ui/icons";
import { Container } from "@/components/ui/primitives";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [overDarkHero, setOverDarkHero] = useState(isHome);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const searchDialogRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close overlays after client navigation
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- light pages always use dark wordmark
      setOverDarkHero(false);
      return;
    }

    function updateTone() {
      const hero = document.getElementById("hero-section");
      if (!hero) {
        setOverDarkHero(window.scrollY < 480);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setOverDarkHero(rect.bottom > 84);
    }

    updateTone();
    window.addEventListener("scroll", updateTone, { passive: true });
    window.addEventListener("resize", updateTone);
    return () => {
      window.removeEventListener("scroll", updateTone);
      window.removeEventListener("resize", updateTone);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (searchOpen) {
          setSearchOpen(false);
          searchButtonRef.current?.focus();
        } else if (menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
        return;
      }
      if (event.key === "Tab" && searchOpen && searchDialogRef.current) {
        const focusable = searchDialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const query = new FormData(form).get("q");
    if (typeof query === "string" && query.trim()) {
      setSearchOpen(false);
    }
  }

  function isNavItemActive(href: string) {
    if (href.startsWith("/#")) return false;
    if (href.startsWith("/collections")) {
      return pathname.startsWith("/collections") || pathname.startsWith("/products");
    }
    return pathname === href;
  }

  const lightWordmark = overDarkHero && !menuOpen;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[90]">
        <Container>
          <div className="flex items-center justify-between gap-4 pt-4 md:pt-5">
            <Link
              href="/"
              className={`pointer-events-auto inline-flex items-center gap-2.5 text-[18px] font-normal tracking-[0.26em] transition-colors duration-300 md:text-[20px] ${
                lightWordmark
                  ? "text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]"
                  : "text-[#111111]"
              }`}
              aria-label={`${siteConfig.name} home`}
            >
              <span
                aria-hidden="true"
                className={`inline-block h-[11px] w-[22px] rounded-full border-[1.5px] transition-colors duration-300 ${
                  lightWordmark ? "border-white" : "border-[#111111]"
                }`}
              />
              <span>OREN</span>
            </Link>

            <div
              className={`pointer-events-auto flex h-[38px] items-center gap-2 rounded-[2px] px-3 backdrop-blur-md transition-colors duration-300 md:h-[40px] md:gap-6 md:px-6 ${
                lightWordmark
                  ? "border border-white/15 bg-[#1B1C1E]/65 text-white"
                  : "border border-black/5 bg-[#2B2C2F]/80 text-white"
              }`}
            >
              <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
                {navigation.header.map((item) => {
                  const active = isNavItemActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`text-[11px] font-normal uppercase tracking-[0.1em] transition-opacity ${
                        active
                          ? "text-white underline underline-offset-4"
                          : "text-white/90 hover:opacity-65"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <button
                ref={searchButtonRef}
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex h-7 w-7 items-center justify-center text-white/90 transition-opacity hover:opacity-65"
                aria-label="Search products"
              >
                <SearchIcon size={14} />
              </button>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                className="flex h-7 items-center justify-center px-1.5 text-[11px] font-normal uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-65 md:hidden"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                {menuOpen ? "Close" : "Menu"}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[80] flex flex-col bg-white px-6 pb-8 pt-24 text-[var(--color-ink)] md:hidden"
        >
          <nav className="flex flex-1 flex-col justify-center gap-2" aria-label="Mobile navigation">
            {navigation.header.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="mobile-link border-b border-[var(--color-line)] py-5 text-3xl font-light tracking-[-0.04em]"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-between border-t border-[var(--color-line)] pt-6 text-xs uppercase tracking-[0.1em] text-[var(--color-graphite)]">
            <span>{siteConfig.market}</span>
            <span>Pre-launch</span>
          </div>
        </div>
      ) : null}

      {searchOpen ? (
        <div
          className="fixed inset-0 z-[110] flex items-start justify-center bg-[var(--color-ink)]/70 px-4 pt-24 backdrop-blur-md"
          role="presentation"
          onMouseDown={() => {
            setSearchOpen(false);
            searchButtonRef.current?.focus();
          }}
        >
          <div
            ref={searchDialogRef}
            className="w-full max-w-xl border border-[var(--color-line)] bg-white p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                id="search-title"
                className="text-lg font-semibold tracking-[-0.02em] text-[var(--color-ink)]"
              >
                Search formulas
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  searchButtonRef.current?.focus();
                }}
                className="flex h-9 w-9 items-center justify-center hover:bg-[var(--color-mist)]"
                aria-label="Close search"
              >
                <CloseIcon size={18} />
              </button>
            </div>
            <form action="/search" method="get" onSubmit={submitSearch} className="mt-5">
              <label htmlFor="site-search" className="sr-only">
                Search products
              </label>
              <div className="flex items-center gap-3 border-b border-[var(--color-ink)] pb-3">
                <SearchIcon className="text-[var(--color-graphite)]" size={18} />
                <input
                  ref={searchRef}
                  id="site-search"
                  name="q"
                  type="search"
                  placeholder="Night Recovery, Active Recovery, Tart Cherry..."
                  className="min-w-0 flex-1 bg-transparent text-base text-[var(--color-ink)] outline-none placeholder:text-[var(--color-graphite)]"
                />
                <button type="submit" className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-ink)]">
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
