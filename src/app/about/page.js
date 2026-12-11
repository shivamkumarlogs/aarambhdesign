import Button from "@/components/Button";
import MediaFrame from "@/components/MediaFrame";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "About",
  description:
    "Meet Aarambh Design - an interior architecture and styling practice serving New Delhi, Gurugram, and Delhi NCR.",
};

export default function AboutPage() {
  const { eyebrow, title, lead, paragraphs, portrait, principles } =
    siteConfig.about;

  return (
    <div>
      {/* Studio Story & Portrait */}
      <section className="container-editorial section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5 space-y-3">
            <MediaFrame
              src={portrait.src}
              alt={portrait.alt}
              aspectRatio="4/5"
              sizes="(max-width: 1024px) 100vw, 42vw"
              priority
            />
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7 space-y-7">
            <SectionHeading
              as="h1"
              title={title}
              subtitle={lead}
            />

            <div className="space-y-5 pt-2">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-brand-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button href="/inquire" variant="outline">
                Start an Inquiry
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
