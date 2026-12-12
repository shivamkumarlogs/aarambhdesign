/**
 * Editorial section heading with display title and optional subtitle.
 */
export default function SectionHeading({
  title,
  subtitle,
  align = "left",
  as: HeadingTag = "h2",
  className = "",
}) {
  const alignment =
    align === "center" ? "text-center mx-auto max-w-2xl" : "text-left max-w-2xl";

  return (
    <div className={`${alignment} ${className}`}>
      <HeadingTag className="font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.12] text-brand-text">
        {title}
      </HeadingTag>
      {subtitle ? (
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-brand-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
