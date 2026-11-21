"use client";

import { RegMarks } from "./hud";
import { operative } from "./data";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center bg-ember font-mono text-[10px] font-bold tracking-tighter text-ink">
            DV
          </span>
          <span className="font-mono text-[10px] tracking-[0.22em] text-fog-faint">
            © 2026 {operative.first} {operative.last} — BUILT WITH NEXT.JS
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://stellar009-portfolio.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[0.22em] text-fog-faint transition-colors hover:text-ember"
          >
            V1 ARCHIVE ↗
          </a>
          <RegMarks />
          <a
            href="#top"
            data-cursor-label="TOP"
            className="font-mono text-[10px] tracking-[0.22em] text-fog-dim transition-colors hover:text-ember"
          >
            ▲ BACK TO TOP
          </a>
        </div>
      </div>
    </footer>
  );
}
