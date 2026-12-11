import Button from "@/components/Button";
import InquiryForm from "@/components/InquiryForm";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Inquire",
  description:
    "Start an interior architecture or styling commission with Aarambh Design in Delhi NCR.",
};

export default function InquirePage() {
  const { eyebrow, title, subtitle, ...options } = siteConfig.inquiry;
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.whatsapp.defaultMessage
  )}`;

  return (
    <div className="container-editorial section-padding">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left Column: Heading & Direct Contact Fallback */}
        <Reveal className="lg:col-span-5 space-y-10">
          <SectionHeading
            as="h1"
            title={title}
            subtitle={subtitle}
          />

          <div className="border-t border-brand-border pt-8 space-y-6">
            <div className="space-y-1.5">
              <p className="font-slab text-[11px] uppercase tracking-[0.2em] text-brand-accent">
                Direct Email
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-sm text-brand-text hover:text-brand-accent transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>

            <div className="space-y-1.5">
              <p className="font-slab text-[11px] uppercase tracking-[0.2em] text-brand-accent">
                Service Area
              </p>
              <p className="text-sm text-brand-muted">
                {siteConfig.serviceArea}
              </p>
            </div>

            <div className="pt-2">
              <Button href={whatsappUrl} variant="outline" external>
                Message on WhatsApp
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Right Column: Qualified Intake Form */}
        <Reveal delay={100} className="lg:col-span-7">
          <InquiryForm options={options} />
        </Reveal>
      </div>
    </div>
  );
}
