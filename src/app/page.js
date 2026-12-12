import Button from "@/components/Button";
import HeroShowcase from "@/components/HeroShowcase";
import IntroProof from "@/components/IntroProof";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export default function Home() {
  const { hero, ctaBanner } = siteConfig.home;

  return (
    <div>
      <HeroShowcase intro={hero} />
      <IntroProof intro={siteConfig.home.intro} />

      <section className="container-reading section-padding text-center">
        <Reveal>
          <SectionHeading
            align="center"
            title={ctaBanner.title}
            subtitle={ctaBanner.subtitle}
          />
          <div className="mt-8">
            <Button href={ctaBanner.cta.href} variant="primary">
              {ctaBanner.cta.label}
            </Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
