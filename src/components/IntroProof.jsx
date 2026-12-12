import Link from "next/link";
import BeforeAfterSlider from "./BeforeAfterSlider";

export default function IntroProof({ intro }) {
  return (
    <section className="section-padding bg-brand-surface">
      <div className="container-editorial grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Text */}
        <div className="lg:col-span-5">
          <h2 className="font-serif font-light text-4xl sm:text-5xl leading-[1.1] text-brand-text">
            {intro.title}
          </h2>

          <p className="mt-6 text-base leading-relaxed text-brand-muted max-w-md">
            {intro.body}
          </p>
        </div>

        {/* Proof */}
        <div className="lg:col-span-7">
          <BeforeAfterSlider
            before={intro.slider.before}
            after={intro.slider.after}
            placeholder={intro.slider.placeholder}
          />
          <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-brand-muted">
            <span>{intro.slider.caption}</span>
            <span className="hidden sm:inline">Drag to compare</span>
          </div>
        </div>
      </div>
    </section>
  );
}