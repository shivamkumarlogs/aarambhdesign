import { notFound } from "next/navigation";
import MediaFrame from "@/components/MediaFrame";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="pb-8">
      {/* Header & Metadata */}
      <section className="container-editorial pt-10 pb-12 sm:pt-14 sm:pb-16">
        <Reveal>
          <SectionHeading
            as="h1"
            title={project.title}
            subtitle={project.summary}
          />
        </Reveal>
      </section>

      {/* Cover Visual */}
      <section className="container-editorial mb-16 sm:mb-24">
        <Reveal>
          <MediaFrame
            src={project.coverImage?.src}
            alt={project.coverImage?.alt ?? project.title}
            aspectRatio="16/9"
            sizes="100vw"
            priority
          />
        </Reveal>
      </section>

      {/* Editorial Narrative */}
      <section className="container-reading mb-16 sm:mb-24">
        <Reveal className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <p className="font-slab text-[11px] uppercase tracking-[0.22em] text-brand-accent">
              Design Narrative
            </p>
          </div>
          <div className="md:col-span-8 space-y-6">
            {project.narrative.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-brand-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Full + 2-Column Gallery */}
      <section className="container-editorial mb-20 sm:mb-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {project.gallery.map((item, index) => {
            const isFull = item.layout === "full";
            return (
              <Reveal
                key={item.src}
                delay={index * 70}
                className={isFull ? "md:col-span-2" : "md:col-span-1"}
              >
                <MediaFrame
                  src={item.src}
                  alt={item.alt}
                  aspectRatio={item.aspectRatio ?? (isFull ? "3/2" : "4/5")}
                  sizes={isFull ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                />
              </Reveal>
            );
          })}
        </div>
      </section>
    </article>
  );
}
