"use client";

import { Corners, Divider, Section, SectionHeader, Tag } from "./hud";
import { Reveal } from "./Reveal";
import { aboutStats, specializations } from "./data";

export function About() {
  return (
    <Section id="profile">
      <SectionHeader
        index="// 01"
        code="OPERATIVE FILE"
        title="Operative Profile"
        bracket="FILE 001 — D. VISHWAKARMA"
      />

      <div className="grid gap-6 lg:grid-cols-[1.25fr,1fr]">
        {/* summary dossier */}
        <Reveal className="relative border border-line bg-panel">
          <Corners />
          <div className="hatch-dark h-2 w-full border-b border-line" aria-hidden />
          <div className="p-6 md:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                DOSSIER // PROFESSIONAL SUMMARY
              </span>
              <Tag variant="outline">2026</Tag>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-fog-dim md:text-[15px]">
              Unity Game Developer specializing in{" "}
              <span className="text-fog">performance optimization</span>,{" "}
              <span className="text-fog">technical art</span>, and{" "}
              <span className="text-fog">rendering pipelines (URP/HDRP)</span>.
              Shipped 3 Unity projects — including a 3D sci-fi puzzle game with
              major stability gains from VRAM optimization, material-system
              rebuilds, and dynamic quality scaling — alongside titles spanning
              2D platformer and WebGL.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-fog-dim md:text-[15px]">
              Unity Junior Programmer certified. Currently seeking an
              entry-level Unity developer role — bring the same optimization
              discipline to a production team.
            </p>

            <div className="mt-7 border-t border-line pt-5">
              <span className="font-mono text-[10px] tracking-[0.3em] text-fog-faint">
                SPECIALIZATION FIELDS
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {specializations.map((s) => (
                  <span
                    key={s}
                    className="border border-line-strong bg-panel-2 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-fog-dim transition-colors hover:border-ember/60 hover:text-ember"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 font-mono text-[10px] tracking-[0.14em] text-fog-faint">
              *FULL RECORD ATTACHED — RESUME.PDF IN NAV BAR
            </p>
          </div>
        </Reveal>

        {/* stat block */}
        <Reveal delay={120} className="relative border border-line bg-panel">
          <Corners />
          <div className="hatch-ember h-2 w-full border-b border-line" aria-hidden />
          <div className="grid grid-cols-2">
            {aboutStats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col justify-between gap-6 p-5 md:p-6 ${
                  i % 2 === 0 ? "border-r border-line" : ""
                } ${i < 2 ? "border-b border-line" : ""}`}
              >
                <span className="font-mono text-2xl font-bold tracking-tight text-ember md:text-[28px]">
                  {s.value}
                </span>
                <div>
                  <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-fog">
                    {s.label}
                  </div>
                  <div className="mt-1 font-mono text-[9px] tracking-[0.1em] text-fog-faint">
                    {s.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-line px-5 py-3 md:px-6">
            <span className="font-mono text-[9px] tracking-[0.3em] text-fog-faint">
              DATA VERIFIED // RESUME 2026
            </span>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-ember" />
              <span className="h-1.5 w-1.5 bg-fog/40" />
              <span className="h-1.5 w-1.5 bg-fog/20" />
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={80}>
        <Divider />
      </Reveal>
    </Section>
  );
}
