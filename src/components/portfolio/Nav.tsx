"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { clsx } from "clsx";
import { navItems, operative } from "./data";

export function Nav() {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
          scrolled
            ? "border-line bg-ink/90 backdrop-blur-md"
            : "border-transparent bg-transparent"
        )}
      >
        {/* scroll progress */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-ember"
          ref={progressRef}
          style={{ transform: "scaleX(0)" }}
        />

        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
          {/* logo */}
          <a
            href="#top"
            className="group flex items-center gap-3"
            aria-label="Back to top — Dheeraj Vishwakarma"
          >
            <span className="relative flex h-9 w-9 items-center justify-center bg-ember">
              <span className="font-mono text-[13px] font-bold tracking-tighter text-ink">
                DV
              </span>
              <span className="absolute -left-[3px] -top-[3px] h-[6px] w-[6px] border-l-2 border-t-2 border-ember" />
              <span className="absolute -bottom-[3px] -right-[3px] h-[6px] w-[6px] border-b-2 border-r-2 border-ember" />
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="type-wide block font-display text-[13px] font-bold uppercase tracking-[0.14em] text-fog">
                {operative.first} {operative.last}
              </span>
              <span className="block font-mono text-[9px] tracking-[0.3em] text-fog-dim">
                {operative.role}
              </span>
            </span>
          </a>

          {/* desktop links */}
          <nav aria-label="Sections" className="hidden items-center gap-6 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={clsx(
                  "group relative py-1 font-mono text-[11px] tracking-[0.18em] transition-colors",
                  active === item.id
                    ? "text-ember"
                    : "text-fog-dim hover:text-fog"
                )}
              >
                <span className="mr-1 text-[9px] text-fog-faint group-hover:text-ember/70">
                  {item.index}
                </span>
                {item.label}
                <span
                  className={clsx(
                    "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-ember transition-transform duration-300",
                    active === item.id ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            ))}
            <a
              href={operative.resumePdf}
              download="Dheeraj_Vishwakarma_Resume.pdf"
              data-cursor-label="SAVE"
              className="ml-2 border border-ember px-3.5 py-2 font-mono text-[11px] font-bold tracking-[0.18em] text-ember transition-colors hover:bg-ember hover:text-ink"
            >
              RESUME.PDF
            </a>
          </nav>

          {/* mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center border border-line-strong text-fog lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* mobile overlay menu */}
      <div
        className={clsx(
          "fixed inset-0 z-40 flex flex-col justify-between bg-ink/[0.985] px-6 pb-10 pt-28 backdrop-blur-sm transition-all duration-300 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile sections" className="flex flex-col gap-1">
          {navItems.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className={clsx(
                "group flex items-baseline gap-4 border-b border-line py-4 transition-all duration-300",
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              )}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
            >
              <span className="font-mono text-xs text-ember">{item.index}</span>
              <span className="type-display font-display text-3xl font-black uppercase tracking-tight text-fog group-hover:text-ember">
                {item.label}
              </span>
            </a>
          ))}
        </nav>
        <div
          className={clsx(
            "flex flex-col gap-4 transition-all duration-300",
            open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          )}
          style={{ transitionDelay: open ? "420ms" : "0ms" }}
        >
          <a
            href={operative.resumePdf}
            download="Dheeraj_Vishwakarma_Resume.pdf"
            className="flex items-center justify-center border border-ember py-3.5 font-mono text-xs font-bold tracking-[0.2em] text-ember"
          >
            ▶ DOWNLOAD RESUME.PDF
          </a>
          <p className="text-center font-mono text-[10px] tracking-[0.3em] text-fog-faint">
            {operative.status}
          </p>
        </div>
      </div>
    </>
  );
}
