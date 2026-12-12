import Link from "next/link";
import { siteConfig } from "@/data/site";

/**
 * Editorial footer with studio tagline, Delhi NCR service area,
 * navigation links, Instagram, and email contact.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-subtle border-t border-brand-border text-brand-text">
      <div className="container-editorial py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-block text-sm font-semibold tracking-[0.22em] uppercase"
            >
              {siteConfig.name}
            </Link>
            <p className="text-sm leading-relaxed text-brand-muted max-w-sm">
              {siteConfig.tagline}
            </p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-brand-muted pt-2">
              {siteConfig.serviceArea}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-brand-muted font-medium">
              Studio
            </p>
            <ul className="space-y-2.5 text-sm">
              {[...siteConfig.navLinks, siteConfig.ctaLink].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-brand-text/80 hover:text-brand-text transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-brand-muted font-medium">
              Connect
            </p>
            <div className="space-y-2.5 text-sm">
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-brand-text/80 hover:text-brand-text transition-colors"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-text/80 hover:text-brand-text transition-colors"
                >
                  Instagram — {siteConfig.instagram.handle}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-brand-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-brand-muted">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="tracking-wide">New Delhi, India</p>
        </div>
      </div>
    </footer>
  );
}
