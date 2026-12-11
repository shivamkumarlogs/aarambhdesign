import Link from "next/link";
import MediaFrame from "@/components/MediaFrame";

/**
 * Editorial project card linking to /projects/[slug].
 */
export default function ProjectCard({
  project,
  aspectRatio,
  sizes = "(max-width: 768px) 100vw, 50vw",
  showSummary = true,
  priority = false,
}) {
  const ratio = aspectRatio ?? project.coverImage?.aspectRatio ?? "4/5";

  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <MediaFrame
        src={project.coverImage?.src}
        alt={project.coverImage?.alt ?? project.title}
        aspectRatio={ratio}
        sizes={sizes}
        priority={priority}
        hoverZoom
      />

      <div className="mt-4 space-y-1.5">
        <p className="font-slab text-[11px] uppercase tracking-[0.2em] text-brand-accent">
          {project.category} · {project.location}
        </p>
        <h3 className="font-display text-2xl sm:text-[26px] leading-snug text-brand-text group-hover:text-brand-accent transition-colors duration-200">
          {project.title}
        </h3>
        {showSummary && project.summary ? (
          <p className="text-sm text-brand-muted leading-relaxed line-clamp-2 pt-0.5">
            {project.summary}
          </p>
        ) : null}
      </div>
    </Link>
  );
}
