"use client";

import { useEffect, useState } from "react";
import { animate, motion, type Variants } from "framer-motion";
import { Activity, Code, Megaphone, Search, Share2, Target, TrendingUp, type LucideIcon } from "lucide-react";
import { successRatios } from "@/lib/data";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";

const EASE = [0.22, 1, 0.36, 1] as const;
/** How long a bar takes to fill (the counter uses the same duration so they stay in sync). */
const FILL_SECONDS = 1.8;
/** Shared scroll trigger: animate once, when 40% of the element is visible. */
const VIEWPORT = { once: true, amount: 0.4 } as const;

/* ------------------------------------------------------------------------- */
/* Per-service icon + colours                                                */
/* ------------------------------------------------------------------------- */

/**
 * Keyed by the label in lib/data.ts `successRatios`. Classes are written out in full so Tailwind
 * includes them.
 *  tile — small rounded icon background + icon colour
 *  bar  — progress fill gradient + glow
 *  tip  — glowing dot at the end of the bar
 *  pct  — colour of the "%" sign
 */
type BarStyle = { icon: LucideIcon; tile: string; bar: string; tip: string; pct: string };

const BAR_STYLES: Record<string, BarStyle> = {
  SEO: {
    icon: Search,
    tile: "bg-teal-500/20 text-teal-300 ring-teal-400/30 shadow-[0_0_14px_-2px_rgba(20,184,166,0.55)]",
    bar: "from-teal-500 to-teal-300 shadow-[0_0_18px_rgba(20,184,166,0.6)]",
    tip: "bg-teal-300 shadow-[0_0_14px_4px_rgba(45,212,191,0.7)]",
    pct: "text-teal-300",
  },
  "Social Media Marketing": {
    icon: Share2,
    tile: "bg-fuchsia-500/20 text-fuchsia-300 ring-fuchsia-400/30 shadow-[0_0_14px_-2px_rgba(217,70,239,0.55)]",
    bar: "from-purple-500 to-fuchsia-400 shadow-[0_0_18px_rgba(217,70,239,0.6)]",
    tip: "bg-fuchsia-300 shadow-[0_0_14px_4px_rgba(232,121,249,0.7)]",
    pct: "text-fuchsia-300",
  },
  "Lead Generation": {
    icon: Target,
    tile: "bg-orange-500/20 text-orange-300 ring-orange-400/30 shadow-[0_0_14px_-2px_rgba(249,115,22,0.55)]",
    bar: "from-orange-500 to-amber-400 shadow-[0_0_18px_rgba(249,115,22,0.6)]",
    tip: "bg-amber-300 shadow-[0_0_14px_4px_rgba(251,146,60,0.7)]",
    pct: "text-orange-300",
  },
  "Web Development": {
    icon: Code,
    tile: "bg-blue-500/20 text-blue-300 ring-blue-400/30 shadow-[0_0_14px_-2px_rgba(59,130,246,0.55)]",
    bar: "from-blue-600 to-sky-400 shadow-[0_0_18px_rgba(59,130,246,0.6)]",
    tip: "bg-sky-300 shadow-[0_0_14px_4px_rgba(96,165,250,0.7)]",
    pct: "text-blue-300",
  },
  "Paid Ads": {
    icon: Megaphone,
    tile: "bg-red-500/20 text-red-300 ring-red-400/30 shadow-[0_0_14px_-2px_rgba(239,68,68,0.55)]",
    bar: "from-red-600 to-rose-400 shadow-[0_0_18px_rgba(239,68,68,0.6)]",
    tip: "bg-rose-300 shadow-[0_0_14px_4px_rgba(248,113,113,0.7)]",
    pct: "text-red-300",
  },
};
/** Fallback for any label not listed above */
const DEFAULT_STYLE: BarStyle = { ...BAR_STYLES.SEO, icon: TrendingUp };

/** "Our success ratio speaks for itself" — "success ratio" in a teal → cyan gradient. */
const HEADING_GLOW = "[filter:drop-shadow(0_0_24px_rgba(34,211,238,0.4))]";
const successHeadline: HeadlineWord[] = [
  { text: "Our", className: "text-white" },
  { text: "success", className: `bg-gradient-to-r from-teal-300 to-teal-400 bg-clip-text text-transparent ${HEADING_GLOW}` },
  { text: "ratio", className: `bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent ${HEADING_GLOW}` },
  { text: "speaks", className: "text-white" },
  { text: "for", className: "text-white" },
  { text: "itself", className: "text-white" },
];

/* ------------------------------------------------------------------------- */
/* Count-up hook                                                             */
/* ------------------------------------------------------------------------- */

/** Counts from 0 to `target` once `start` becomes true. */
function useCountUp(target: number, start: boolean, delay = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const controls = animate(0, target, {
      duration: FILL_SECONDS,
      delay,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [start, target, delay]);
  return value;
}

/* ------------------------------------------------------------------------- */
/* Progress bar row                                                          */
/* ------------------------------------------------------------------------- */

function MetricBar({ label, value, index }: { label: string; value: number; index: number }) {
  const [started, setStarted] = useState(false);
  const delay = index * 0.15;
  const count = useCountUp(value, started, delay);
  const style = BAR_STYLES[label] ?? DEFAULT_STYLE;
  const Icon = style.icon;

  return (
    <div className="group">
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="flex min-w-0 items-center gap-3">
          {/* Coloured icon tile — scales up a touch on hover */}
          <span
            className={`shrink-0 rounded-lg p-2 ring-1 transition-transform duration-300 group-hover:scale-110 ${style.tile}`}
            aria-hidden="true"
          >
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
          </span>
          <span className="font-display text-sm font-semibold text-white sm:text-base">{label}</span>
        </span>
        {/* Counter — tabular digits stop the number "jiggling" as it counts */}
        <span className="font-display text-xl font-bold tabular-nums text-white sm:text-2xl">
          {count}
          <span className={`ml-0.5 text-base ${style.pct}`}>%</span>
        </span>
      </div>

      {/* Track — the scroll trigger lives here (full width, so it's reliably detected;
          the fill itself starts at 0 width). The "show" variant flows down to the fill,
          and onViewportEnter starts the counter at the exact same moment. */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        onViewportEnter={() => setStarted(true)}
        className="relative h-3 rounded-full bg-white/[0.06] ring-1 ring-inset ring-white/[0.06]"
        role="progressbar"
        aria-label={`${label} success rate`}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {/* Fill — grows from 0% to its target */}
        <motion.div
          variants={{
            hidden: { width: "0%" },
            show: { width: `${value}%`, transition: { duration: FILL_SECONDS, delay, ease: EASE } },
          }}
          className={`relative h-full rounded-full bg-gradient-to-r ${style.bar}`}
        >
          {/* Light sheen that sweeps along the bar forever */}
          <div className="absolute inset-0 overflow-hidden rounded-full">
            <motion.div
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              animate={{ x: ["-120%", "320%"] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: FILL_SECONDS + delay, repeatDelay: 1.2 }}
            />
          </div>
          {/* Glowing tip */}
          <span className={`absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 translate-x-1/2 rounded-full border-2 border-white ${style.tip}`} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Radial gauge (overall average)                                            */
/* ------------------------------------------------------------------------- */

function AverageGauge({ value }: { value: number }) {
  const [started, setStarted] = useState(false);
  const count = useCountUp(value, started);
  const R = 70;
  const CIRCUMFERENCE = 2 * Math.PI * R;

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="relative h-44 w-44">
        <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90 overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="gauge-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2DD4BF" />
              <stop offset="50%" stopColor="#22D3EE" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <circle cx="80" cy="80" r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="12" />
          <motion.circle
            cx="80"
            cy="80"
            r={R}
            fill="none"
            stroke="url(#gauge-gradient)"
            strokeWidth="12"
            strokeLinecap="round"
            // Ring draws itself: the dash offset shrinks from "fully hidden" to the target share
            strokeDasharray={CIRCUMFERENCE}
            initial={{ strokeDashoffset: CIRCUMFERENCE }}
            whileInView={{ strokeDashoffset: CIRCUMFERENCE * (1 - value / 100) }}
            viewport={VIEWPORT}
            onViewportEnter={() => setStarted(true)}
            transition={{ duration: FILL_SECONDS, ease: EASE }}
            style={{ filter: "drop-shadow(0 0 8px rgba(34,211,238,0.6))" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-4xl font-extrabold tabular-nums text-white">
            {count}
            <span className="text-2xl text-cyan-300">%</span>
          </span>
          <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Average</span>
        </div>
      </div>
      <p className="mt-5 max-w-[14rem] text-sm leading-relaxed text-slate-400">
        Of projects met or beat the targets agreed at kickoff.
      </p>
      <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-teal-400/10 px-3 py-1 text-xs font-semibold text-teal-300 ring-1 ring-teal-400/20">
        <TrendingUp className="h-3.5 w-3.5" /> Consistent year over year
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Section                                                                   */
/* ------------------------------------------------------------------------- */

const headingGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const headingItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function SuccessBars() {
  const average = Math.round(successRatios.reduce((sum, r) => sum + r.value, 0) / successRatios.length);

  return (
    <section
      id="results"
      // overflow-clip (not overflow-hidden) so the sticky left column works — see FAQ.tsx
      className="relative isolate overflow-clip bg-gradient-to-br from-gray-900 via-[#0a192f] to-black py-24 md:py-32"
    >
      {/* ---------- Background: mesh glow, grid, floating orbs ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(34,211,238,0.16),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,197,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />
        <motion.div
          className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-teal-500/20 blur-[100px]"
          animate={{ x: [0, 60, 0], y: [0, -40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-blue-600/20 blur-[110px]"
          animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[90px]"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Stacked on mobile/tablet; 5 + 7 columns on desktop */}
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* ---------- Left column: heading (sticky on desktop) ---------- */}
        <div className="lg:col-span-5">
          {/* The cell stretches to the dashboard's height; this block sticks within it.
              top-32 (128px) clears the fixed header (108px). */}
          <motion.div
            variants={headingGroup}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="text-left lg:sticky lg:top-32"
          >
          <motion.span
            variants={headingItem}
            className="eyebrow bg-white/5 text-cyan-200 ring-1 ring-white/10"
          >
            <Activity className="h-3.5 w-3.5" /> Proven track record
          </motion.span>
          {/* Builds word by word, holds 4s, fades out, loops (starts when scrolled into view) */}
          <LoopingHeadline
            words={successHeadline}
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl"
          />
          <motion.p variants={headingItem} className="mt-6 max-w-xl text-base leading-relaxed text-gray-300 lg:text-lg">
            We don&apos;t just claim to be the best; our numbers do the talking. Over the years, we have meticulously
            refined our strategies to deliver exceptional results across every digital channel. Whether it&apos;s
            dominating search engine rankings, generating high-quality leads, or scaling social media presence, our
            proven track record speaks volumes. We measure our success by your growth, and these metrics are a
            testament to our unwavering commitment to excellence.
          </motion.p>
          </motion.div>
        </div>

        {/* ---------- Right column: dashboard panel ---------- */}
        <div className="lg:col-span-7">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl"
        >
          {/* Top hairline highlight */}
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent" aria-hidden="true" />

          {/* Panel header — dashboard chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-4 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-display text-sm font-semibold text-white">Performance overview</span>
            </div>
            <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-slate-400 ring-1 ring-white/10">
              Last 36 months
            </span>
          </div>

          {/* Gauge + bars */}
          {/* Gauge sits beside the bars on tablets (full width) and above them in the narrower desktop column */}
          <div className="grid gap-10 p-6 sm:p-8 md:grid-cols-[240px_1fr] md:gap-12 md:p-10 lg:grid-cols-1 lg:gap-9">
            <div className="md:border-r md:border-white/10 md:pr-10 lg:border-b lg:border-r-0 lg:pb-9 lg:pr-0">
              <AverageGauge value={average} />
            </div>
            <div className="flex flex-col justify-center gap-7">
              {successRatios.map((r, i) => (
                <MetricBar key={r.label} label={r.label} value={r.value} index={i} />
              ))}
            </div>
          </div>
        </motion.div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Share of projects in each discipline that met or exceeded their agreed targets.
        </p>
        </div>
      </div>
    </section>
  );
}
