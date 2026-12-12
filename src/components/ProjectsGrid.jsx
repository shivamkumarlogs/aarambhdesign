import Image from "next/image";
import Link from "next/link";

/**
 * Studio McGee-inspired uniform 3-column portrait portfolio grid (21:25 ratio, 24px gap)
 * with bottom-left white overlay titles.
 */
export default function ProjectsGrid({ projects }) {
  return (
    <div>
      {/* Heading */}
      <div className="pb-10 sm:pb-14">
        <h1 className="font-display text-3xl sm:text-[38px] font-normal leading-[1.1] tracking-[-0.015em] text-brand-text">
          Recent Projects
        </h1>
      </div>

      {/* Uniform 3-Column Portrait Grid (24px gap, 0.84 aspect ratio) */}
      {projects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative block aspect-[21/25] w-full overflow-hidden bg-brand-subtle"
            >
              <Image
                src={project.coverImage.src}
                alt={project.coverImage.alt ?? project.title}
                fill
                priority={index < 3}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
              <h2 className="absolute inset-x-4 bottom-5 font-display text-2xl sm:text-[26px] font-normal leading-[1.1] tracking-[-0.015em] text-white">
                {project.title}
              </h2>
            </Link>
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-sm text-brand-muted">
          No projects found yet.
        </p>
      )}
    </div>
  );
}
