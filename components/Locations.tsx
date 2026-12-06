"use client";

import { motion, type Variants } from "framer-motion";
import { MapPin } from "lucide-react";
import { locations } from "@/lib/data";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Cards fade up one after another once the grid scrolls into view. */
const cityList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.2 } },
};
const cityItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** "Proudly serving businesses across the country" — soft white → teal on every word, with
 *  "the country" leaning further into teal/cyan. */
const SOFT = "bg-gradient-to-b from-white to-teal-100 bg-clip-text text-transparent";
const TEAL = "bg-gradient-to-r from-teal-200 to-cyan-300 bg-clip-text text-transparent";
const GLOW = "[filter:drop-shadow(0_0_18px_rgba(45,212,191,0.3))]";
const locationsHeadline: HeadlineWord[] = [
  { text: "Proudly", className: `${SOFT} ${GLOW}` },
  { text: "serving", className: `${SOFT} ${GLOW}` },
  { text: "businesses", className: `${SOFT} ${GLOW}` },
  { text: "across", className: `${SOFT} ${GLOW}` },
  { text: "the", className: `${TEAL} ${GLOW}` },
  { text: "country", className: `${TEAL} ${GLOW}` },
];

/**
 * Pin colours, cycled card by card (teal → blue → purple → orange …). Each sets the pin colour
 * and the hover border + glow. Classes are written out in full so Tailwind includes them.
 */
const PIN_THEMES = [
  {
    pin: "text-teal-300 drop-shadow-[0_0_8px_rgba(45,212,191,0.7)]",
    card: "hover:border-teal-400/60 hover:shadow-[0_0_30px_-6px_rgba(45,212,191,0.55)]",
  },
  {
    pin: "text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.7)]",
    card: "hover:border-blue-400/60 hover:shadow-[0_0_30px_-6px_rgba(96,165,250,0.55)]",
  },
  {
    pin: "text-purple-400 drop-shadow-[0_0_8px_rgba(192,132,252,0.7)]",
    card: "hover:border-purple-400/60 hover:shadow-[0_0_30px_-6px_rgba(192,132,252,0.55)]",
  },
  {
    pin: "text-orange-400 drop-shadow-[0_0_8px_rgba(251,146,60,0.7)]",
    card: "hover:border-orange-400/60 hover:shadow-[0_0_30px_-6px_rgba(251,146,60,0.55)]",
  },
] as const;

/**
 * "Proudly serving businesses across the country" — looping heading over a grid of numbered
 * city cards (from `locations` in lib/data.ts). Each card links to the consultation form.
 */
export default function Locations() {
  return (
    <section id="locations" className="relative isolate overflow-hidden border-y border-white/10 bg-[#0a0f18] py-20 md:py-24">
      {/* Background: soft centre glow + faint grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_50%_40%,rgba(34,211,238,0.08),transparent_70%),radial-gradient(ellipse_40%_50%_at_85%_90%,rgba(168,85,247,0.07),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,197,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />
      </div>

      <div className="container">
        {/* Builds word by word, holds 4s, fades out, loops (starts when scrolled into view) */}
        <LoopingHeadline
          words={locationsHeadline}
          className="mx-auto max-w-4xl text-center text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
        />
        <p className="mx-auto mt-4 max-w-2xl text-center text-base leading-relaxed text-gray-400 sm:text-lg">
          From coast to coast, our team helps local businesses in {locations.length} major US hubs get found and
          chosen.
        </p>

        {/* City cards */}
        <motion.ul
          variants={cityList}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5"
        >
          {locations.map(({ name, detail }, i) => {
            const theme = PIN_THEMES[i % PIN_THEMES.length];
            // 15 cards: the 2-column phone layout would leave the last one alone, so it spans
            // both columns there (3- and 5-column layouts already fill every row).
            const lastAlone = locations.length % 2 === 1 && i === locations.length - 1;
            return (
              // Layer 1 (li): staggered entrance. Layer 2 (a): CSS hover lift + coloured glow.
              <motion.li key={name} variants={cityItem} className={lastAlone ? "col-span-2 md:col-span-1" : ""}>
                <a
                  href="#contact"
                  aria-label={`Get a free consultation in ${name}`}
                  className={`group flex h-full flex-col rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${theme.card}`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text font-display text-xl font-bold tabular-nums text-transparent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <MapPin
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110 ${theme.pin}`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-3 font-display text-sm font-semibold leading-snug text-white sm:text-base">{name}</span>
                  <span className="mt-0.5 text-xs leading-snug text-gray-400">{detail}</span>
                </a>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
