"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Endfield-style targeting reticle cursor.
 * - amber center dot + crosshair ticks, lerp-smoothed
 * - rotating dashed ring appears over interactive elements
 * - optional mono label via data-cursor-label on hovered elements
 * - desktop (pointer:fine) only; native cursor restored elsewhere
 */
export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = rootRef.current;
    if (!fine || reduced || !root) return;

    root.style.display = "block";
    document.documentElement.classList.add("has-cursor");

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let scale = 1;
    let targetScale = 1;
    let visible = false;
    let down = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (reticleRef.current) reticleRef.current.style.opacity = "1";
      }
    };

    const onLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (reticleRef.current) reticleRef.current.style.opacity = "0";
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const hit = target?.closest("a, button, [data-cursor]") ?? null;
      targetScale = hit ? 1.65 : 1;
      const nextLabel = hit?.getAttribute("data-cursor-label") ?? null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onDown = () => {
      down = true;
    };
    const onUp = () => {
      down = false;
    };

    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      scale += (targetScale * (down ? 0.82 : 1) - scale) * 0.18;
      const transform = `translate3d(${x}px, ${y}px, 0)`;
      if (reticleRef.current) {
        reticleRef.current.style.transform = `${transform} scale(${scale.toFixed(3)})`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = transform;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = targetScale > 1.2 ? "1" : "0";
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${x + 22}px, ${y + 16}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mousedown", onDown);
    document.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div
      aria-hidden
      ref={rootRef}
      style={{ display: "none" }}
      className="pointer-events-none fixed inset-0 z-[9999]"
    >
      {/* reticle: crosshair ticks box */}
      <div
        ref={reticleRef}
        className="absolute left-0 top-0 opacity-0 transition-opacity duration-200 will-change-transform"
      >
        <div className="relative -ml-[15px] -mt-[15px] h-[30px] w-[30px]">
          <span className="absolute left-1/2 top-0 h-[7px] w-px -translate-x-1/2 bg-ember" />
          <span className="absolute bottom-0 left-1/2 h-[7px] w-px -translate-x-1/2 bg-ember" />
          <span className="absolute left-0 top-1/2 h-px w-[7px] -translate-y-1/2 bg-ember" />
          <span className="absolute right-0 top-1/2 h-px w-[7px] -translate-y-1/2 bg-ember" />
          <span className="absolute left-1/2 top-1/2 h-[9px] w-px -translate-x-1/2 -translate-y-1/2 bg-ember/35" />
          <span className="absolute left-1/2 top-1/2 h-px w-[9px] -translate-x-1/2 -translate-y-1/2 bg-ember/35" />
          {/* corner brackets around the reticle */}
          <span className="absolute -left-[5px] -top-[5px] h-[5px] w-[5px] border-l border-t border-fog/50" />
          <span className="absolute -right-[5px] -top-[5px] h-[5px] w-[5px] border-r border-t border-fog/50" />
          <span className="absolute -bottom-[5px] -left-[5px] h-[5px] w-[5px] border-b border-l border-fog/50" />
          <span className="absolute -bottom-[5px] -right-[5px] h-[5px] w-[5px] border-b border-r border-fog/50" />
        </div>
      </div>

      {/* center dot */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 opacity-0 transition-opacity duration-200 will-change-transform"
      >
        <div className="-ml-[2.5px] -mt-[2.5px] h-[5px] w-[5px] bg-ember" />
      </div>

      {/* hover ring */}
      <div
        ref={ringRef}
        className="anim-spin-slow absolute left-0 top-0 opacity-0 transition-opacity duration-200 will-change-transform"
      >
        <div className="-ml-[21px] -mt-[21px] h-[42px] w-[42px] rounded-full border border-dashed border-ember/70" />
      </div>

      {/* contextual label */}
      {label && (
        <div
          ref={labelRef}
          className="absolute left-0 top-0 will-change-transform"
        >
          <span className="border border-ember/50 bg-ink/90 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.2em] text-ember">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
