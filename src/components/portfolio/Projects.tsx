"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";
import { Corners, CrossMark, Section, SectionHeader, Tag } from "./hud";
import { Reveal } from "./Reveal";
import { projects, type Project } from "./data";

function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <Reveal delay={index * 90}>
      <article
        className="group relative border border-line bg-panel transition-colors duration-300 hover:border-line-strong"
        aria-label={`${project.name} — project file`}
      >
        <Corners />
        <CrossMark className="-right-[7px] -top-[7px] bg-ink text-ember" />

        {/* header */}
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line p-5 md:p-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Tag>{project.fileId}</Tag>
              <Tag variant={project.status === "SHIPPED" ? "fog" : "outline"}>
                {project.status}
              </Tag>
              <span className="font-mono text-[10px] tracking-[0.2em] text-fog-faint">
                {project.role}
              </span>
            </div>
            <h3 className="type-display mt-3 font-display text-3xl font-black uppercase leading-none tracking-tight text-fog transition-colors group-hover:text-ember md:text-5xl">
              {project.name}
            </h3>
            <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-fog-dim">
              {project.subtitle}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5 text-right">
            <span className="border border-line bg-ink px-2.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-fog">
              {project.date}
            </span>
            <span className="font-mono text-[9px] tracking-[0.16em] text-fog-faint">
              {project.event}
            </span>
          </div>
        </header>

        {/* summary */}
        <p className="border-b border-line p-5 text-sm leading-relaxed text-fog-dim md:p-7 md:text-[15px]">
          {project.summary}
        </p>

        {/* stat HUD */}
        <div className="grid grid-cols-2 border-b border-line lg:grid-cols-4">
          {project.stats.map((s, i) => (
            <div
              key={s.label}
              className={clsx(
                "flex flex-col gap-1.5 p-4 md:p-5",
                i === 0 && "border-r border-b border-line lg:border-b-0",
                i === 1 && "border-b border-line lg:border-b-0 lg:border-r",
                i === 2 && "border-r border-line",
                i === 3 && "lg:border-r-0"
              )}
            >
              <span className="font-mono text-xl font-bold tracking-tight text-ember md:text-2xl">
                {s.value}
              </span>
              <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-fog">
                {s.label}
              </span>
              <span className="font-mono text-[9px] tracking-[0.08em] text-fog-dim">
                {s.note}
              </span>
            </div>
          ))}
        </div>

        {/* debrief toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          data-cursor-label={open ? "CLOSE" : "OPEN"}
          className="flex w-full items-center justify-between px-5 py-3.5 font-mono text-[11px] font-bold tracking-[0.22em] text-fog-dim transition-colors hover:bg-panel-2 hover:text-ember md:px-7"
        >
          <span>[ {open ? "CLOSE" : "OPEN"} FULL DEBRIEF ]</span>
          <span className="flex items-center gap-3">
            <span className="text-[9px] tracking-[0.2em] text-fog-faint">
              {open ? "—" : "+"} {project.debrief.length} ENTRIES
            </span>
            <ChevronDown
              size={15}
              className={clsx(
                "transition-transform duration-300",
                open && "rotate-180"
              )}
            />
          </span>
        </button>

        {/* debrief body — grid-rows accordion */}
        <div
          className={clsx(
            "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <div className="overflow-hidden" style={{ visibility: open ? "visible" : "hidden" }}>
            <div className="grid gap-8 border-t border-line bg-panel-2/60 p-5 md:grid-cols-[1.5fr,1fr] md:p-7">
              {/* bullets */}
              <ul className="space-y-4">
                {project.debrief.map((d) => (
                  <li key={d.slice(0, 24)} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-[3px] shrink-0 font-mono text-[10px] text-ember"
                    >
                      ▶
                    </span>
                    <p className="text-[13px] leading-relaxed text-fog-dim md:text-sm">
                      {d}
                    </p>
                  </li>
                ))}
              </ul>

              {/* tech + links */}
              <div>
                <span className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                  TECH STACK
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-ember/40 bg-ember/[0.07] px-2 py-1 font-mono text-[10px] tracking-[0.1em] text-ember/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <span className="mt-6 block font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                  LINKS
                </span>
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={project.playUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="ITCH"
                    className="group/link flex items-center justify-between border border-line-strong px-3.5 py-2.5 font-mono text-[11px] font-bold tracking-[0.16em] text-fog transition-colors hover:border-ember hover:bg-ember hover:text-ink"
                  >
                    ▶ {project.playLabel}
                    <span aria-hidden>↗</span>
                  </a>
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor-label="CODE"
                    className="group/link flex items-center justify-between border border-line-strong px-3.5 py-2.5 font-mono text-[11px] font-bold tracking-[0.16em] text-fog-dim transition-colors hover:border-ember hover:text-ember"
                  >
                    ◆ SOURCE ON GITHUB
                    <span aria-hidden>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section id="missions">
      <SectionHeader
        index="// 02"
        code="MISSION LOG"
        title="Project Archive"
        bracket="3 OPERATIONS ON RECORD"
        note="SORTED A → Z"
      />

      <div className="relative space-y-10">
        <CrossMark className="left-1/2 -top-5 hidden -translate-x-1/2 bg-ink md:block" />
        {projects.map((p, i) => (
          <ProjectPanel key={p.fileId} project={p} index={i} />
        ))}
      </div>

      <Reveal className="mt-8 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.24em] text-fog-faint">
          END OF ARCHIVE — 03 FILES INDEXED
        </span>
        <span className="font-mono text-[10px] tracking-[0.24em] text-fog-faint">
          ▶ NEXT DEPLOYMENT: TBA
        </span>
      </Reveal>
    </Section>
  );
}
