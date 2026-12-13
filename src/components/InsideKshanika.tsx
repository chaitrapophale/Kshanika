"use client";

import { useState } from "react";
import Image from "next/image";

interface ComponentSpec {
  id: string;
  code: string;
  name: string;
  description: string;
  /** Horizontal anchor (%) along the exploded-view render */
  xPercent: number;
  /** Vertical anchor (%) on the exploded-view render */
  yPercent: number;
  /** Whether the desktop callout label sits above or below the render */
  placement: "top" | "bottom";
}

const COMPONENTS: ComponentSpec[] = [
  {
    id: "titanium-exterior",
    code: "01",
    name: "TITANIUM EXTERIOR",
    description: "Sleek, precision-machined luxury body.",
    xPercent: 12,
    yPercent: 50,
    placement: "top",
  },
  {
    id: "temporal-core",
    code: "02",
    name: "TEMPORAL CORE",
    description: "Fictional central energy module.",
    xPercent: 26,
    yPercent: 50,
    placement: "bottom",
  },
  {
    id: "chrono-display",
    code: "03",
    name: "CHRONO DISPLAY",
    description: "Curved OLED-style interface.",
    xPercent: 40,
    yPercent: 48,
    placement: "top",
  },
  {
    id: "temporal-selector",
    code: "04",
    name: "TEMPORAL SELECTOR",
    description: "Precision rotating date and time dial.",
    xPercent: 53,
    yPercent: 50,
    placement: "bottom",
  },
  {
    id: "activation-ring",
    code: "05",
    name: "ACTIVATION RING",
    description: "Illuminated electric-blue control ring.",
    xPercent: 66,
    yPercent: 50,
    placement: "top",
  },
  {
    id: "writing-engine",
    code: "06",
    name: "WRITING ENGINE",
    description: "Precision ink delivery mechanism.",
    xPercent: 79,
    yPercent: 50,
    placement: "bottom",
  },
  {
    id: "signature-nib",
    code: "07",
    name: "SIGNATURE NIB",
    description: "Refined metal writing tip.",
    xPercent: 91,
    yPercent: 50,
    placement: "top",
  },
];

export function InsideKshanika() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="space-y-12">
      {/* 1. Complete KSHANIKA Pen */}
      <div className="glass-panel relative overflow-hidden rounded-3xl p-3 sm:p-5">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#05070B]">
          <Image
            src="/images/kshanika-complete.jpg"
            alt="Complete KSHANIKA brushed titanium smart pen with curved OLED display and electric-blue activation ring"
            fill
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070B]/75 via-transparent to-[#05070B]/20" />
          <div className="font-mono-tech absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-[11px] tracking-[0.2em] text-slate-300 uppercase sm:bottom-6 sm:left-6 sm:right-6">
            <span>KSHANIKA // ASSEMBLED PROFILE</span>
            <span className="text-sky-300">GRADE-5 TITANIUM · MONOLITHIC CHASSIS</span>
          </div>
        </div>
      </div>

      {/* 2. Exploded-View Engineering Breakdown */}
      <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
          <span className="font-mono-tech text-xs tracking-[0.2em] text-sky-400 uppercase">
            Exploded Architecture // 7-Stage Assembly
          </span>
          <span className="text-xs text-slate-400">
            Hover any component label to inspect its position
          </span>
        </div>

        {/* Desktop Exploded View with Technical Callout Lines */}
        <div className="hidden lg:block">
          {/* Top Callout Row */}
          <div className="relative mb-3 grid grid-cols-4 gap-3">
            {COMPONENTS.filter((c) => c.placement === "top").map((comp) => {
              const isActive = activeId === comp.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onMouseEnter={() => setActiveId(comp.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(comp.id)}
                  onBlur={() => setActiveId(null)}
                  className={`rounded-xl border px-3.5 py-3 text-left transition-all ${
                    isActive
                      ? "border-sky-400/60 bg-sky-500/15 shadow-[0_0_24px_rgba(56,189,248,0.18)]"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-sky-400/35"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tech text-[11px] text-sky-400">
                      {comp.code}
                    </span>
                    <span className="font-display text-xs font-semibold tracking-[0.12em] text-white">
                      {comp.name}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-slate-400">
                    {comp.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Exploded Render + Interactive Callout Lines */}
          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-2xl border border-white/[0.06] bg-[#05070B]">
            <Image
              src="/images/kshanika-exploded.jpg"
              alt="Exploded-view engineering render of the KSHANIKA smart pen showing its seven internal and external assemblies"
              fill
              sizes="1120px"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05070B]/30 via-transparent to-[#05070B]/30" />

            {/* SVG Technical Callout Lines */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {COMPONENTS.map((comp) => {
                const cx = comp.xPercent * 10;
                const cy = comp.yPercent * 5;
                const targetY = comp.placement === "top" ? 18 : 482;
                const isActive = activeId === comp.id;

                return (
                  <g key={comp.id}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={cx}
                      y2={targetY}
                      stroke={
                        isActive
                          ? "rgba(56, 189, 248, 0.95)"
                          : "rgba(56, 189, 248, 0.35)"
                      }
                      strokeWidth={isActive ? 2 : 1.1}
                      strokeDasharray={isActive ? undefined : "4 4"}
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isActive ? 6.5 : 4.2}
                      fill={isActive ? "#38BDF8" : "#05070B"}
                      stroke="#38BDF8"
                      strokeWidth={isActive ? 2.5 : 1.6}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Bottom Callout Row */}
          <div className="relative mt-3 grid grid-cols-3 gap-4 px-12">
            {COMPONENTS.filter((c) => c.placement === "bottom").map((comp) => {
              const isActive = activeId === comp.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onMouseEnter={() => setActiveId(comp.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(comp.id)}
                  onBlur={() => setActiveId(null)}
                  className={`rounded-xl border px-3.5 py-3 text-left transition-all ${
                    isActive
                      ? "border-sky-400/60 bg-sky-500/15 shadow-[0_0_24px_rgba(56,189,248,0.18)]"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-sky-400/35"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tech text-[11px] text-sky-400">
                      {comp.code}
                    </span>
                    <span className="font-display text-xs font-semibold tracking-[0.12em] text-white">
                      {comp.name}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-slate-400">
                    {comp.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Exploded View + Clean Component List */}
        <div className="space-y-6 lg:hidden">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.06] bg-[#05070B]">
            <Image
              src="/images/kshanika-exploded.jpg"
              alt="Exploded-view engineering render of the KSHANIKA smart pen showing its seven internal and external assemblies"
              fill
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {COMPONENTS.map((comp) => (
              <div
                key={comp.id}
                className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono-tech text-xs text-sky-400">
                    {comp.code}
                  </span>
                  <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-white">
                    {comp.name}
                  </h3>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {comp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
