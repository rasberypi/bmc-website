"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { stats } from "@/lib/data";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Heading block fades up first; stat blocks follow one after another. */
const groupVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.15 } } };
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/** "What Makes Us Different" — "Different" in a teal → orange gradient, the rest white. */
const differenceHeadline: HeadlineWord[] = [
  { text: "What", className: "text-white" },
  { text: "Makes", className: "text-white" },
  { text: "Us", className: "text-white" },
  {
    text: "Different",
    className:
      "bg-gradient-to-r from-teal-300 via-cyan-300 to-orange-400 bg-clip-text text-transparent [filter:drop-shadow(0_0_22px_rgba(45,212,191,0.45))]",
  },
];

/**
 * One colour per stat (same order as `stats` in lib/data.ts). Classes are written out in full so
 * Tailwind includes them.
 *  circle — glowing tinted circle + bright icon colour
 *  card   — border + glow on hover, in the same colour
 */
const STAT_COLORS = [
  {
    // Global Partners — teal / cyan
    circle: "bg-teal-500/20 text-cyan-300 ring-teal-400/40 shadow-[0_0_15px_rgba(20,184,166,0.5)] group-hover:shadow-[0_0_30px_rgba(20,184,166,0.75)]",
    card: "hover:border-teal-300/50 hover:shadow-[0_0_50px_-12px_rgba(20,184,166,0.6)]",
  },
  {
    // Success Stories — gold / yellow
    circle: "bg-amber-500/20 text-yellow-300 ring-amber-400/40 shadow-[0_0_15px_rgba(245,158,11,0.5)] group-hover:shadow-[0_0_30px_rgba(245,158,11,0.75)]",
    card: "hover:border-amber-300/50 hover:shadow-[0_0_50px_-12px_rgba(245,158,11,0.6)]",
  },
  {
    // Tech Experts — purple / indigo
    circle: "bg-indigo-500/20 text-violet-300 ring-indigo-400/40 shadow-[0_0_15px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_30px_rgba(99,102,241,0.75)]",
    card: "hover:border-indigo-300/50 hover:shadow-[0_0_50px_-12px_rgba(99,102,241,0.6)]",
  },
] as const;

/** Counts from 0 to `to` (Framer Motion `animate`) once the number scrolls into view. */
function CountUp({ to, suffix = "", delay = 0 }: { to: number; suffix?: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 2.2,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, delay]);

  return (
    // tabular-nums keeps digit widths equal so the number doesn't jiggle while counting
    <span ref={ref} className="tabular-nums" aria-label={`${to}${suffix}`}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

/**
 * "What Makes Us Different" — stats over a full-bleed background video.
 * Layers (back → front): video → black/70 overlay + tint → edge fades → content (z-10).
 */
export default function StatsCounters() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="difference" aria-label="Company statistics" className="relative overflow-hidden py-28 md:py-36">
      {/* 1. Background video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/images/stats-bg.mp4"
        poster="/images/stats-bg-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      {/* 2. Dark overlay so white text and coloured icons pop, plus a faint brand tint and a
            vignette that darkens the sides a little more */}
      <div className="absolute inset-0 bg-black/70" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-br from-teal-900/25 via-transparent to-blue-950/35" aria-hidden="true" />
      {/* Edge fades blend into the dark sections above and below */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#071225] to-transparent" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-gray-900 to-transparent" aria-hidden="true" />

      {/* 3. Foreground content */}
      <motion.div
        variants={groupVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="container relative z-10"
      >
        <motion.div variants={itemVariants} className="mx-auto max-w-2xl text-center">
          <span className="eyebrow bg-white/10 text-teal-200 ring-1 ring-white/15 backdrop-blur-sm">By the numbers</span>
          {/* Builds word by word, holds 4s, fades out, loops (starts when scrolled into view) */}
          <LoopingHeadline
            words={differenceHeadline}
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl"
          />
          <p className="mt-4 text-base leading-relaxed text-gray-200 drop-shadow-lg sm:text-lg">
            The partnerships we build and the people behind every result.
          </p>
        </motion.div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-3 lg:gap-6">
          {stats.map(({ icon: Icon, value, suffix, label }, i) => {
            const color = STAT_COLORS[i % STAT_COLORS.length];
            return (
              // Layer 1: staggered entrance. Layer 2 (div): CSS hover lift + coloured glow.
              <motion.div key={label} variants={itemVariants}>
                <div
                  className={`group h-full rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-10 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 ${color.card}`}
                >
                  {/* Icon floats gently forever (own layer); the circle scales on hover */}
                  <motion.div
                    animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                    transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                    className="flex justify-center"
                  >
                    <span
                      className={`inline-flex rounded-full p-4 ring-1 transition-all duration-300 group-hover:scale-110 ${color.circle}`}
                    >
                      <Icon className="h-10 w-10" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </motion.div>
                  <p className="mt-7 font-display text-6xl font-black leading-none text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-7xl">
                    <CountUp to={value} suffix={suffix} delay={0.3 + i * 0.18} />
                  </p>
                  <p className="mt-4 text-sm font-bold uppercase tracking-wider text-gray-200 drop-shadow-lg">{label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
