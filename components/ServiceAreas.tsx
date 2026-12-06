"use client";

import { motion, type Variants } from "framer-motion";
import { Clock, Globe2, MapPin } from "lucide-react";
import { regions } from "@/lib/data";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";

/** "Local insight, global reach" — "global reach" carries a teal → cyan gradient (split across
 *  the two words so it reads as one ramp); the comma after "insight" stays white. */
const HEADING_GLOW = "[filter:drop-shadow(0_0_20px_rgba(45,212,191,0.35))]";
const areasHeadline: HeadlineWord[] = [
  { text: "Local", className: "text-white" },
  { text: "insight", className: "text-white", after: "," },
  { text: "global", className: `bg-gradient-to-r from-teal-300 to-teal-400 bg-clip-text text-transparent ${HEADING_GLOW}` },
  { text: "reach", className: `bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent ${HEADING_GLOW}` },
];

const EASE = [0.22, 1, 0.36, 1] as const;
/** Both columns trigger together; the map waits MAP_DELAY so the text lands first. */
const VIEWPORT = { once: true, amount: 0.25 } as const;
const MAP_DELAY = 0.25;

/** Region tiles fade up one after another, after the left column has slid in. */
const regionList: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } } };
const regionItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** Small orange dot with a soft, smooth pulse (eased scale/opacity, not a hard "ping"). */
function PulseDot({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex h-2.5 w-2.5 ${className}`} aria-hidden="true">
      <motion.span
        className="absolute inset-0 rounded-full bg-coral-400"
        animate={{ scale: [1, 2.6], opacity: [0.6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
      />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-coral-400 shadow-[0_0_10px_rgba(255,122,69,0.9)]" />
    </span>
  );
}

/** Coverage section: copy + region list on the left, animated coverage-map video on the right. */
export default function ServiceAreas() {
  return (
    <section id="service-areas" className="relative isolate scroll-mt-28 overflow-hidden bg-[#0a0f18] py-24 md:py-32">
      {/* ---------- Background: glows, grid, drifting shapes ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_10%_30%,rgba(14,165,148,0.16),transparent_70%),radial-gradient(ellipse_55%_50%_at_90%_60%,rgba(255,122,69,0.1),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,197,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,black,transparent)]" />
        <motion.div
          className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-teal-500/15 blur-[100px]"
          animate={{ x: [0, 50, 0], y: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-coral-400/10 blur-[110px]"
          animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {/* ---------------- Left: text + cards (slides in from the left) ---------------- */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="eyebrow bg-white/5 text-coral-200 ring-1 ring-white/10">
            <Globe2 className="h-3.5 w-3.5 text-coral-400" /> Service areas
          </span>
          {/* Builds word by word, holds 4s, fades out, loops (starts when scrolled into view) */}
          <LoopingHeadline
            words={areasHeadline}
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
          />
          <p className="mt-5 text-lg leading-relaxed text-gray-300">
            Whether you serve a single postcode or customers across several countries, we build campaigns around the
            people you actually want to reach. Our distributed team works across time zones, so your project keeps
            moving while you sleep.
          </p>

          {/* 24/7 support card */}
          <div className="group mt-8 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-all duration-300 hover:border-coral-400/40 hover:bg-white/10">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-coral-400/30 bg-coral-400/15 text-coral-400 shadow-[0_0_24px_-6px_rgba(255,122,69,0.6)] transition-transform duration-300 group-hover:scale-110">
              <Clock className="h-6 w-6" />
            </span>
            <div>
              <p className="font-display font-semibold text-white">24/7 support, real humans</p>
              <p className="mt-1 text-sm leading-relaxed text-gray-300">
                Urgent issue with a campaign or your website? Reach our support line any time of day — no ticket
                queues, no bots.
              </p>
            </div>
          </div>

        </motion.div>

        {/* ---------------- Right: map video (slides in from the right, just after the text) ---------------- */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.9, delay: MAP_DELAY, ease: EASE }}
          className="relative"
        >
          {/* Inner layer floats forever (separate from the slide-in so they don't conflict) */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Glow behind the card */}
            <div
              className="pointer-events-none absolute -inset-5 -z-10 rounded-[2rem] bg-gradient-to-tr from-coral-400/25 via-cyan-400/10 to-teal-400/25 blur-2xl"
              aria-hidden="true"
            />

            {/* 16:9 frame matches the video, so nothing is cropped at any screen size */}
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-navy-950 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
              <video
                className="absolute inset-0 h-full w-full rounded-2xl object-cover"
                src="/images/map-animation.mp4"
                poster="/images/map-animation-poster.jpg"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-hidden="true"
              />
              {/* Bottom fade keeps the caption readable */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a0f18]/80 to-transparent" />

              <div className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-4 sm:py-2">
                <PulseDot />
                Serving clients in 12+ countries
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ---------------- Service hub cards: full width under both columns ---------------- */}
          <motion.ul
            variants={regionList}
            initial="hidden"
            whileInView="show"
            viewport={VIEWPORT}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:col-span-2 lg:grid-cols-3"
          >
            {regions.map((r, i) => (
              // Layer 1 (motion.li): staggered entrance. Layer 2 (div): CSS hover — separate
              // elements so the hover lift isn't overridden by the entrance animation.
              // Odd count: the last card spans 2 columns, which fills the last row in both the 2-column
              // (md) and 3-column (lg) layouts — e.g. 11 cards → 3+3+3+(1+2) on desktop
              <motion.li
                key={r.name}
                variants={regionItem}
                className={`h-full ${regions.length % 2 === 1 && i === regions.length - 1 ? "md:col-span-2" : ""}`}
              >
                <div className="group flex h-full items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-400/40 hover:bg-white/10 hover:shadow-[0_0_28px_-10px_rgba(249,115,22,0.5)]">
                  {/* Gradient number — scales up and glows on hover. drop-shadow (not text-shadow)
                      makes the glow follow the gradient-clipped digits. */}
                  <span
                    className="inline-block w-9 shrink-0 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text font-display text-2xl font-bold tabular-nums text-transparent transition-all duration-300 group-hover:scale-110 group-hover:[filter:drop-shadow(0_0_10px_rgba(249,115,22,0.7))]"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 border-l border-white/10 pl-4">
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-white">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-orange-400 drop-shadow-[0_0_6px_rgba(249,115,22,0.6)] transition-transform duration-300 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      {r.name}
                    </span>
                    <span className="mt-0.5 block pl-[1.375rem] text-xs text-gray-400">{r.detail}</span>
                  </span>
                </div>
              </motion.li>
            ))}
          </motion.ul>
      </div>
    </section>
  );
}
