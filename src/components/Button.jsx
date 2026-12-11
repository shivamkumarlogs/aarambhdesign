import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "bg-brand-primary text-brand-surface border border-brand-primary hover:bg-brand-primary-hover hover:border-brand-primary-hover",
  outline:
    "bg-transparent text-brand-text border border-brand-primary/25 hover:border-brand-primary hover:bg-brand-primary hover:text-brand-surface",
  ghost:
    "bg-transparent text-brand-text border-b border-brand-primary/35 px-0 py-1.5 hover:border-brand-accent hover:text-brand-accent",
};

/**
 * Editorial CTA button/link supporting primary, outline, and ghost variants.
 */
export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  external = false,
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent";
  const paddingClasses = variant === "ghost" ? "" : "px-7 py-3.5";
  const variantClasses = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary;
  const combined = `${baseClasses} ${paddingClasses} ${variantClasses} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combined}
          {...props}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={combined} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={combined} {...props}>
      {children}
    </button>
  );
}
