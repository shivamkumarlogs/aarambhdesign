import Image from "next/image";
import Link from "next/link";

/**
 * Full-bleed 100svh hero behind the transparent header.
 * Bottom-left headline, subtitle, single CTA, and a scroll cue.
 */
export default function HeroShowcase({ intro }) {
  return (
    <section className="relative w-full h-[100svh] min-h-[620px] max-h-[980px] overflow-hidden bg-[#161513]">
      <Image
  src={intro.image.src}
  alt="Warm living room with lamps and wooden furniture"
  fill
  priority
  sizes="100vw"
  className="object-cover object-[60%_center] motion-safe:animate-hero-zoom"
/>

{/* Halka scrim, photo pehle se dark hai */}
<div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
<div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/20" />

      <div className="relative z-10 h-full container-editorial flex items-end pb-12 sm:pb-16 lg:pb-20">
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-5">
            <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[76px] leading-[1.02] tracking-[-0.015em] text-white motion-safe:animate-fade-up">
              {intro.title}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-white/80 max-w-md motion-safe:animate-fade-up [animation-delay:200ms]">
              {intro.subtitle}
            </p>

            <div className="pt-2 motion-safe:animate-fade-up [animation-delay:400ms]">
              <Link
                href={intro.primaryCta.href}
                className="inline-flex items-center gap-3 bg-white text-[#161513] px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-white/90 transition-colors"
              >
                <span>{intro.primaryCta.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Scroll cue */}
          <div
            className="hidden lg:flex flex-col items-center gap-3 text-white/70"
            aria-hidden="true"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
              Scroll
            </span>
            <span className="block w-px h-14 bg-white/60 origin-top motion-safe:animate-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}