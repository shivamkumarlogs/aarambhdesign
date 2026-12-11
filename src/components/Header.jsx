"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";

/**
 * Sticky editorial header that transitions from transparent at the top
 * of the home page to a solid surface bar on scroll or inner routes.
 */
export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  const isSolid = scrolled || pathname !== "/" || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-brand-surface/95 backdrop-blur-md border-b border-brand-border"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-editorial h-20 flex items-center justify-between">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="font-display text-xl sm:text-2xl tracking-[0.1em] uppercase text-brand-text"
        >
          {siteConfig.name}
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-10"
        >
          {siteConfig.navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[11px] uppercase tracking-[0.2em] transition-colors duration-200 ${
                  active
                    ? "text-brand-text border-b border-brand-text pb-0.5"
                    : "text-brand-muted hover:text-brand-text"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={siteConfig.ctaLink.href}
            className="text-[11px] uppercase tracking-[0.2em] px-5 py-2.5 border border-brand-primary/25 text-brand-text hover:bg-brand-primary hover:text-brand-surface hover:border-brand-primary transition-colors duration-300"
          >
            {siteConfig.ctaLink.label}
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex flex-col justify-center items-end gap-1.5 w-10 h-10 -mr-2 p-2 text-brand-text"
        >
          <span
            className={`block h-[1px] bg-brand-text transition-all duration-300 ${
              menuOpen ? "w-6 rotate-45 translate-y-[3.5px]" : "w-6"
            }`}
          />
          <span
            className={`block h-[1px] bg-brand-text transition-all duration-300 ${
              menuOpen ? "w-6 -rotate-45 -translate-y-[3.5px]" : "w-4"
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-drawer"
        aria-hidden={!menuOpen}
        className={`md:hidden fixed inset-x-0 top-20 bottom-0 bg-brand-surface border-t border-brand-border transition-all duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-2"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="container-editorial h-full py-12 flex flex-col justify-between"
        >
          <ul className="flex flex-col gap-7">
            {[...siteConfig.navLinks, siteConfig.ctaLink].map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-display text-3xl tracking-tight transition-colors ${
                      active
                        ? "text-brand-accent"
                        : "text-brand-text hover:text-brand-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-brand-border pt-6 space-y-2 text-xs text-brand-muted">
            <p className="uppercase tracking-[0.18em]">{siteConfig.serviceArea}</p>
            <p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-brand-text transition-colors"
              >
                {siteConfig.email}
              </a>
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
