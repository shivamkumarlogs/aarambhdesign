import Image from "next/image";
import ProjectsGrid from "@/components/ProjectsGrid";
import { projects } from "@/data/projects";

export const metadata = {
  title: "Portfolio",
  description:
    "Selected residential, hospitality, and interior styling commissions across Delhi NCR by Aarambh Design.",
};

export default function ProjectsPage() {
  const heroProject = projects[0];

  return (
    <div>
      {/* Full-Bleed Top Hero Banner (no text overlay) */}
      {heroProject ? (
        <section className="relative w-full h-[52vh] sm:h-[68vh] lg:h-[78vh] overflow-hidden bg-brand-subtle">
          <Image
            src={heroProject.coverImage.src}
            alt={heroProject.coverImage.alt ?? heroProject.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </section>
      ) : null}

      {/* Portfolio Grid Section */}
      <section className="container-editorial py-10 sm:py-16">
        <ProjectsGrid projects={projects} />
      </section>
    </div>
  );
}
