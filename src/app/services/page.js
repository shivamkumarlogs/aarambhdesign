import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Services & Process",
  description:
    "Full-service residential interior architecture, boutique hospitality, furnishing, and our 5-step client journey.",
};

export default function ServicesPage() {
  const { title, subtitle, tiers, process } = siteConfig.services;

  return (
    <div>
      {/* Service Tiers */}
      <section className="container-editorial section-padding">
        <Reveal className="mb-14">
          <SectionHeading
            as="h1"
            title={title}
            subtitle={subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <Reveal
              key={tier.id}
              delay={index * 80}
              className="bg-brand-card border border-brand-border p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <p className="font-slab text-[11px] uppercase tracking-[0.2em] text-brand-accent">
                  0{index + 1}
                </p>
                <h2 className="font-display text-2xl text-brand-text">
                  {tier.title}
                </h2>
                <p className="text-sm leading-relaxed text-brand-muted">
                  {tier.summary}
                </p>
              </div>
              <p className="pt-4 border-t border-brand-border text-xs text-brand-muted">
                {tier.idealFor}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5-Step Client Journey */}
      <section className="bg-brand-subtle border-y border-brand-border">
        <div className="container-reading section-padding">
          <Reveal className="mb-14">
            <SectionHeading
              title="From first walkthrough to final installation."
            />
          </Reveal>

          <ol className="divide-y divide-brand-border border-y border-brand-border">
            {process.map((item, index) => (
              <Reveal
                key={item.step}
                as="li"
                delay={index * 60}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
              >
                <span className="md:col-span-2 font-slab text-xs uppercase tracking-[0.2em] text-brand-accent">
                  Step {item.step}
                </span>
                <h3 className="md:col-span-4 font-display text-2xl text-brand-text">
                  {item.title}
                </h3>
                <p className="md:col-span-6 text-sm leading-relaxed text-brand-muted">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Inquiry CTA */}
      <section className="container-reading section-padding text-center">
        <Reveal>
          <SectionHeading
            align="center"
            title="Have a floor plan or site ready to discuss?"
            subtitle="Share your timeline and project scope so we can recommend the right engagement model."
          />
          <div className="mt-8">
            <Button href="/inquire" variant="primary">
              Start an Inquiry
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
