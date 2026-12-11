"use client";

import { useState } from "react";
import Image from "next/image";

const ASPECT_CLASSES = {
  "4/5": "aspect-editorial",
  "3/2": "aspect-landscape",
  "1/1": "aspect-square",
  "16/9": "aspect-video",
};

/**
 * Aspect-ratio image container using next/image with a subtle stone
 * placeholder fallback when local assets are not yet added.
 */
export default function MediaFrame({
  src,
  alt,
  aspectRatio = "4/5",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  hoverZoom = false,
  className = "",
}) {
  const [hasError, setHasError] = useState(false);
  const aspectClass = ASPECT_CLASSES[aspectRatio] ?? "aspect-editorial";

  return (
    <div
      className={`relative w-full overflow-hidden bg-brand-subtle border border-brand-border ${aspectClass} ${className}`}
    >
      {!hasError && src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setHasError(true)}
          className={`object-cover ${
            hoverZoom
              ? "transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              : ""
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <span className="font-slab text-[10px] uppercase tracking-[0.22em] text-brand-accent">
            {aspectRatio} Visual
          </span>
          <p className="mt-2 text-xs text-brand-muted max-w-xs leading-relaxed">
            {alt}
          </p>
        </div>
      )}
    </div>
  );
}
