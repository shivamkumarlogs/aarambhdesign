"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";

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
    const frame = requestAnimationFrame(() => setMenuOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.scrollTo(0, scrollY);
    };
  }, [menuOpen]);

  const isHome = pathname === "/";
  const isSolid = !isHome || scrolled || menuOpen;

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isSolid
            ? "bg-brand-surface/95 backdrop-blur-md border-b border-brand-border text-brand-text"
            : "bg-transparent border-b border-transparent text-white"
        }`}
      >
        <div className="container-editorial h-16 sm:h-20 flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="whitespace-nowrap text-xs sm:text-[13px] font-medium uppercase tracking-[0.26em] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
          >
            {siteConfig.name}
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-8 lg:gap-11"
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
                  className={`relative whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-[1px] after:origin-left after:transition-transform after:duration-300 ${linkTone} ${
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

          {/* Right: Desktop CTA + Mobile Toggle */}
          <div className="flex items-center justify-end gap-4">
            <Link
              href={siteConfig.ctaLink.href}
              aria-current={isActive(siteConfig.ctaLink.href) ? "page" : undefined}
              className={`hidden md:inline-flex items-center whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.22em] px-5 py-2.5 border transition-colors duration-300 ${
                isSolid
                  ? isActive(siteConfig.ctaLink.href)
                    ? "bg-brand-primary text-brand-surface border-brand-primary"
                    : "border-brand-text/25 text-brand-text hover:bg-brand-primary hover:text-brand-surface hover:border-brand-primary"
                  : "border-white/45 text-white hover:bg-white hover:text-[#161513] hover:border-white"
              }`}
            >
              {siteConfig.ctaLink.label}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMenuOpen(true)}
              className="md:hidden inline-flex flex-col justify-center items-end gap-1.5 w-11 h-11 -mr-2.5 p-2.5 cursor-pointer"
            >
              <span
                className={`block w-5 h-[1px] transition-colors ${
                  isSolid ? "bg-brand-text" : "bg-white"
                }`}
              />
              <span
                className={`block w-3.5 h-[1px] transition-colors ${
                  isSolid ? "bg-brand-text" : "bg-white"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-In Right Mobile Drawer & Backdrop */}
      {menuOpen ? (
        <div
          id="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 md:hidden"
        >
          {/* Blurred Dark Backdrop */}
          <div
            onClick={() => setMenuOpen(false)}
            onWheel={(e) => e.preventDefault()}
            onTouchMove={(e) => e.preventDefault()}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs animate-fadeIn touch-none select-none"
          />

          {/* Slide-In Right Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-brand-surface text-brand-text z-50 shadow-2xl flex flex-col overflow-hidden animate-slideInRight touch-auto overscroll-contain">
            {/* Drawer Top Bar */}
            <div className="flex items-center justify-between px-6 h-16 border-b border-brand-border shrink-0">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-[11px] font-medium uppercase tracking-[0.24em] text-brand-text"
              >
                {siteConfig.name}
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 -mr-2.5 flex items-center justify-center text-brand-muted hover:text-brand-text transition-colors cursor-pointer"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                >
                  <line x1="4" y1="4" x2="16" y2="16" />
                  <line x1="16" y1="4" x2="4" y2="16" />
                </svg>
              </button>
            </div>

            {/* Navigation Links + Studio Footer */}
            <nav
              aria-label="Mobile"
              className="flex-1 overflow-y-auto px-6 py-10 flex flex-col justify-between overscroll-contain"
            >
              <div className="space-y-8">
                <ul className="space-y-2">
                  {siteConfig.navLinks.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`block py-2.5 font-display text-[28px] leading-tight transition-colors ${
                            active
                              ? "text-brand-accent"
                              : "text-brand-text hover:text-brand-accent"
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <Link
                  href={siteConfig.ctaLink.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(siteConfig.ctaLink.href) ? "page" : undefined}
                  className={`flex items-center justify-center w-full py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] border transition-colors duration-300 ${
                    isActive(siteConfig.ctaLink.href)
                      ? "bg-brand-primary text-brand-surface border-brand-primary"
                      : "border-brand-text/30 text-brand-text hover:bg-brand-primary hover:text-brand-surface hover:border-brand-primary"
                  }`}
                >
                  {siteConfig.ctaLink.label}
                </Link>
              </div>

              <div className="border-t border-brand-border pt-6 space-y-2.5 text-xs text-brand-muted">
                <p className="text-[10px] uppercase tracking-[0.2em] text-brand-accent">
                  {siteConfig.serviceArea}
                </p>
                <div className="flex flex-col gap-1.5">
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
                    Instagram — {siteConfig.instagram.handle}
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </div>
      ) : null}

      {/* Offset spacer on inner routes so content sits below the fixed header */}
      {!isHome ? <div aria-hidden="true" className="h-16 sm:h-20" /> : null}
    </>
  );
}
