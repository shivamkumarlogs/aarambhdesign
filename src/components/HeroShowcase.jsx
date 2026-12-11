import Image from "next/image";
import Link from "next/link";

/**
 * Full-bleed 100svh architectural hero starting at y = 0 behind the
 * transparent header, with bottom-left headline, subtitle, and CTAs.
 */
export default function HeroShowcase({ intro }) {
  return (
    <section className="relative w-full h-[100svh] min-h-[620px] max-h-[980px] overflow-hidden bg-[#161513]">
      <Image
        src={intro.image.src}
        alt={intro.image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Top & Bottom Scrims for Header and Text Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/75" />

      {/* Bottom-Left Editorial Content + Bottom-Right Scroll Cue */}
      <div className="relative z-10 h-full container-editorial flex items-end pb-12 sm:pb-16 lg:pb-20">
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-5">
            
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-light leading-[1.06] tracking-[-0.02em] text-white">
              {intro.title}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-white/85 max-w-xl">
              {intro.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <Link
                href={intro.primaryCta.href}
                className="inline-flex items-center gap-3 bg-white text-[#161513] px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-white/90 transition-colors"
              >
                <span>{intro.primaryCta.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
