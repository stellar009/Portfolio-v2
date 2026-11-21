"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "█▓▒░<>/\\#[]*+=·:;01";

/**
 * Terminal decode/scramble reveal for headings.
 * Runs once when the element scrolls into view.
 */
export function DecodeText({
  text,
  className,
  speed = 2,
}: {
  text: string;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      el.textContent = text;
      return;
    }

    let raf = 0;
    let frame = 0;
    const totalFrames = text.length * speed + 14;

    const run = () => {
      frame += 1;
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const revealAt = i * speed + 8;
        if (text[i] === " ") {
          out += " ";
        } else if (frame >= revealAt) {
          out += text[i];
        } else if (frame >= revealAt - 10) {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        } else {
          out += " ";
        }
      }
      el.textContent = out;
      if (frame < totalFrames) {
        raf = requestAnimationFrame(run);
      } else {
        el.textContent = text;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          raf = requestAnimationFrame(run);
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text, speed]);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {text}
    </span>
  );
}
