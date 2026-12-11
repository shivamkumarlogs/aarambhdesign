import Button from "@/components/Button";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function Home() {
  return (
    <div className="container-editorial section-padding space-y-16">
      <Reveal>
        <SectionHeading
          as="h1"
          eyebrow="Delhi NCR · Interior Architecture"
          title="Residential architecture, custom millwork, and interiors built to age well."
          subtitle="Aarambh Design works with homeowners and architects across New Delhi and Gurugram on full-home interiors, bespoke furniture, and spatial styling."
        />
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Button href="/projects" variant="primary">
            View Projects
          </Button>
          <Button href="/inquire" variant="outline">
            Start an Inquiry
          </Button>
          <Button href="/services" variant="ghost">
            Our Process
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
