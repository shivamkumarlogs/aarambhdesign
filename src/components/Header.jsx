"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";

/**
 * Sticky architectural header: floats transparently with white text over
 * the full-bleed hero on `/`, and turns solid white on scroll or inner routes.
 */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const isHome = pathname === "/";
  const isSolid = !isHome || scrolled || menuOpen;

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isSolid
            ? "bg-brand-surface/95 backdrop-blur-md text-brand-text"
            : "bg-linear-to-b from-black/45 to-transparent text-white"
        }`}
      >
        <div className="container-editorial h-20 grid grid-cols-2 md:grid-cols-12 items-center">
          {/* Left: Minimal Architectural Mark + Wordmark */}
          <div className="md:col-span-4 flex items-center">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
            >
              <span className="text-[13px] sm:text-sm font-semibold uppercase tracking-[0.22em]">
                {siteConfig.name}
              </span>
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex md:col-span-5 items-center justify-center gap-10"
          >
            {siteConfig.navLinks.map((item) => {
              const active = isActive(item.href);
              const linkTone = isSolid
                ? active
                  ? "text-brand-text after:bg-brand-text"
                  : "text-brand-muted hover:text-brand-text after:bg-brand-text"
                : active
                  ? "text-white after:bg-white"
                  : "text-white/80 hover:text-white after:bg-white";

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:transition-transform after:duration-300 ${linkTone} ${
                    active
                      ? "after:scale-x-100"
                      : "after:scale-x-0 hover:after:scale-x-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Primary CTA + Mobile Toggle */}
          <div className="md:col-span-3 flex items-center justify-end gap-4">
            <Link
              href={siteConfig.ctaLink.href}
              aria-current={isActive(siteConfig.ctaLink.href) ? "page" : undefined}
              className={`hidden md:inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] px-5 py-2.5 border transition-colors duration-300 ${
                isSolid
                  ? isActive(siteConfig.ctaLink.href)
                    ? "bg-brand-primary text-brand-surface border-brand-primary"
                    : "border-brand-border text-brand-text hover:bg-brand-primary hover:text-brand-surface hover:border-brand-primary"
                  : "border-white/45 text-white hover:bg-white hover:text-[#161513] hover:border-white"
              }`}
            >
              <span>{siteConfig.ctaLink.label}</span>
              <span aria-hidden="true" className="text-xs leading-none">
                →
              </span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex flex-col justify-center items-end gap-1.5 w-10 h-10 -mr-2 p-2 cursor-pointer"
            >
              <span
                className={`block h-[1px] transition-all duration-300 ${
                  isSolid ? "bg-brand-text" : "bg-white"
                } ${menuOpen ? "w-6 rotate-45 translate-y-[3.5px]" : "w-6"}`}
              />
              <span
                className={`block h-[1px] transition-all duration-300 ${
                  isSolid ? "bg-brand-text" : "bg-white"
                } ${menuOpen ? "w-6 -rotate-45 -translate-y-[3.5px]" : "w-4"}`}
              />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          id="mobile-drawer"
          aria-hidden={!menuOpen}
          className={`md:hidden fixed inset-x-0 top-20 bottom-0 bg-brand-surface text-brand-text border-t border-brand-border transition-all duration-300 ${
            menuOpen
              ? "opacity-100 pointer-events-auto translate-y-0"
              : "opacity-0 pointer-events-none -translate-y-2"
          }`}
        >
          <nav
            aria-label="Mobile"
            className="container-editorial h-full py-10 flex flex-col justify-between overflow-y-auto"
          >
            <ul className="divide-y divide-brand-border border-y border-brand-border">
              {[...siteConfig.navLinks, siteConfig.ctaLink].map((item, index) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="py-5 flex items-baseline justify-between group"
                    >
                      <span
                        className={`text-2xl font-light tracking-tight transition-colors ${
                          active
                            ? "text-brand-accent"
                            : "text-brand-text group-hover:text-brand-accent"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-brand-muted">
                        0{index + 1}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="pt-8 space-y-3 text-xs text-brand-muted">
              <p className="uppercase tracking-[0.18em] text-brand-accent">
                {siteConfig.serviceArea}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-brand-text transition-colors"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-text transition-colors"
                >
                  {siteConfig.instagram.handle}
                </a>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Offset spacer on inner routes so content sits below the fixed header */}
      {!isHome ? <div aria-hidden="true" className="h-20" /> : null}
    </>
  );
}
