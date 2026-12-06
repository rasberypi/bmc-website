"use client";

import { motion, type Variants } from "framer-motion";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";
import { pillars } from "@/lib/data";

/** Grid container: reveals its cards one after another. */
const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

/** Each card fades in and slides up. */
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/** ID of the SVG gradient that paints the icon strokes (defined once below). */
const ICON_GRADIENT_ID = "pillar-icon-gradient";

/** "A growth partner, not just a vendor" — "growth partner" carries a teal → cyan gradient
 *  split across its two words so it reads as one ramp; the comma stays white. */
const growthHeadline: HeadlineWord[] = [
  { text: "A", className: "text-white" },
  { text: "growth", className: "bg-gradient-to-r from-teal-400 to-teal-300 bg-clip-text text-transparent" },
  { text: "partner", className: "bg-gradient-to-r from-teal-300 to-cyan-500 bg-clip-text text-transparent", after: "," },
  { text: "not", className: "text-white" },
  { text: "just", className: "text-white" },
  { text: "a", className: "text-white" },
  { text: "vendor", className: "text-white" },
];

/**
 * "Why choose us" — four premium glass cards on a dark background.
 * Icons: Target, Settings2, TrendingUp, LayoutGrid (set in lib/data.ts → pillars).
 */
export default function ServicesOverview() {
  return (
    // overflow-clip (not overflow-hidden) so the sticky left column works — see FAQ.tsx
    <section id="why-us" className="relative isolate overflow-clip bg-[#050B18] py-20 md:py-28">
      {/* Shared gradient for the icon strokes (teal → cyan → blue). Zero-size, invisible. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          {/* userSpaceOnUse = gradient spans the icon's 24×24 grid. The default
              (objectBoundingBox) breaks on perfectly straight lines, which have a
              zero-height box, and makes them invisible (e.g. Settings2's sliders). */}
          <linearGradient id={ICON_GRADIENT_ID} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#2DD4BF" />
            <stop offset="50%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>

      {/* Background: soft radial glows + faint grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_0%,rgba(14,165,148,0.18),transparent_70%),radial-gradient(ellipse_60%_50%_at_85%_100%,rgba(37,99,235,0.18),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,197,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />
      </div>

      {/* Stacked on mobile/tablet; 5 + 7 columns on desktop */}
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* ---------- Left column: heading (sticky on desktop) ---------- */}
        <div className="lg:col-span-5">
        {/* Animated with Framer Motion props only. The cell stretches to the cards' height and this
            block sticks within it; top-32 (128px) clears the fixed header (108px). */}
        <div className="text-left lg:sticky lg:top-32">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="eyebrow bg-white/10 text-cyan-200 ring-1 ring-white/10"
          >
            Why businesses choose us
          </motion.span>

          {/* Builds word by word, holds 4s, fades out, loops (starts when scrolled into view) */}
          <LoopingHeadline
            words={growthHeadline}
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
          />

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="mt-5 max-w-xl text-base leading-relaxed text-gray-300 lg:text-lg"
          >
            At BLUE MOUNTAIN COMPANY LLC, we believe our clients deserve more than just another service
            provider—they deserve a dedicated ally in their corner. For over 15 years, we have immersed ourselves in
            the ever-evolving digital landscape, mastering the art of turning complex data into actionable growth
            strategies. We don&apos;t just run ads or build websites; we architect comprehensive digital ecosystems
            designed to elevate your brand, outpace your competitors, and deliver measurable, long-term results.
            When you partner with us, you gain a team of passionate experts who are as invested in your success as
            you are.
          </motion.p>
        </div>
        </div>

        {/* ---------- Right column: cards (2 × 2) ---------- */}
        <div className="lg:col-span-7">
        <motion.ul
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 sm:grid-cols-2"
        >
          {pillars.map(({ icon: Icon, title, description }, i) => (
            // Layer 1: staggered entrance
            <motion.li key={title} variants={cardVariants} className="h-full">
              {/* Layer 2: gentle infinite float, offset per card so they don't move in sync */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5 + (i % 2) * 0.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
                className="h-full"
              >
              {/* Layer 3: the card, with the CSS hover lift (separate element, so it doesn't fight the float) */}
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-teal-400/50 hover:bg-white/[0.07] hover:shadow-[0_0_0_1px_rgba(45,212,191,0.15),0_20px_50px_-12px_rgba(34,211,238,0.35)]">
                {/* Glow spot that brightens on hover */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-cyan-400/10 blur-3xl transition-opacity duration-500 group-hover:bg-cyan-400/25"
                  aria-hidden="true"
                />
                {/* Top hairline highlight */}
                <div
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between">
                  {/* Premium icon tile */}
                  <div className="relative rounded-2xl border border-teal-500/20 bg-teal-500/10 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 group-hover:scale-105 group-hover:border-teal-400/40 group-hover:shadow-[0_0_24px_-4px_rgba(45,212,191,0.55)]">
                    {/* Gradient stroke via the shared SVG gradient; text-teal-400 is the fallback colour */}
                    <Icon className="h-8 w-8 text-teal-400" stroke={`url(#${ICON_GRADIENT_ID})`} strokeWidth={1.75} />
                  </div>
                  {/* Card number */}
                  <span className="font-display text-sm font-semibold text-white/20 transition-colors duration-300 group-hover:text-teal-300/60">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{description}</p>

                {/* Accent line that grows on hover */}
                <div
                  className="mt-auto pt-7"
                  aria-hidden="true"
                >
                  <div className="h-0.5 w-10 rounded-full bg-gradient-to-r from-teal-400 to-blue-500 transition-all duration-500 group-hover:w-full" />
                </div>
              </article>
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>
        </div>
      </div>
    </section>
  );
}
