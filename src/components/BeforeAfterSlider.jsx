"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  placeholder = false, // true = "before" same photo ka dim/grey version
}) {
  const [pos, setPos] = useState(50);
  const [animating, setAnimating] = useState(false);
  const wrapRef = useRef(null);
  const dragging = useRef(false);
  const nudged = useRef(false);

  const updateFromX = useCallback((clientX) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, p)));
  }, []);

  // Ek baar halka nudge jab slider screen par aaye (drag hint)
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || nudged.current || reduce) return;
        nudged.current = true;
        setAnimating(true);
        const steps = [
          [300, 32],
          [1000, 68],
          [1700, 50],
        ];
        steps.forEach(([t, v]) => setTimeout(() => setPos(v), t));
        setTimeout(() => setAnimating(false), 2400);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const onPointerDown = (e) => {
    dragging.current = true;
    setAnimating(false);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromX(e.clientX);
  };
  const onPointerMove = (e) => {
    if (dragging.current) updateFromX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
  };

  const transition = animating ? "transition-all duration-700 ease-in-out" : "";

  return (
    <div
      ref={wrapRef}
      className="relative w-full aspect-[4/3] sm:aspect-[3/2] overflow-hidden select-none cursor-ew-resize bg-brand-subtle touch-pan-y"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {/* AFTER (neeche) */}
      <Image
        src={after.src}
        alt={after.alt}
        fill
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="object-cover pointer-events-none"
        draggable={false}
      />

      {/* BEFORE (upar, clipped) */}
      <div
        className={`absolute inset-0 ${transition}`}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={before.src}
          alt={before.alt}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className={`object-cover pointer-events-none ${
            placeholder ? "grayscale brightness-75 contrast-90" : ""
          }`}
          draggable={false}
        />
      </div>

      {/* Labels */}
      <span className="absolute top-4 left-4 bg-black/55 text-white text-[10px] uppercase tracking-[0.25em] px-3 py-1.5 backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="absolute top-4 right-4 bg-white/90 text-[#161513] text-[10px] uppercase tracking-[0.25em] px-3 py-1.5">
        {afterLabel}
      </span>

      {/* Divider + handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
        className={`absolute top-0 bottom-0 w-px bg-white outline-none ${transition}`}
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white shadow-lg flex items-center justify-center text-[#161513] text-sm">
          ⟷
        </span>
      </div>
    </div>
  );
}