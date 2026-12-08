"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { OPEN_SERVICE_EVENT, services, type Service, type ServiceAccent } from "@/lib/data";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";
import ServiceModal from "./ServiceModal";

/** "Our Services": teal → cyan → blue gradient split across the two words, with a soft glow. */
const HEADING_GLOW = "[filter:drop-shadow(0_0_24px_rgba(34,211,238,0.35))]";
const servicesHeadline: HeadlineWord[] = [
  { text: "Our", className: `bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent ${HEADING_GLOW}` },
  { text: "Services", className: `bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-500 bg-clip-text text-transparent ${HEADING_GLOW}` },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/** Intro text block: each line fades in and slides up, one after another. */
const introVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const introItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Cards fade up one after another when the grid scrolls into view. */
const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/**
 * Per-service colour classes. Written out in full (not built from strings) so Tailwind
 * includes them in the CSS.
 *  tile  — icon square: tinted fill, border and icon colour
 *  glow  — soft halo around the icon square
 *  hover — card border + outer glow on hover, in the same colour
 *  halo  — blurred colour spot in the card's corner (brightens on hover)
 *  dot   — feature-list bullets
 *  border — the modal's border tint
 *  pill  — "Learn more" button gradient + glow
 */
const ACCENTS: Record<ServiceAccent, { tile: string; glow: string; hover: string; halo: string; dot: string; border: string; pill: string }> = {
  cyan: {
    tile: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
    glow: "shadow-[0_0_28px_-6px_rgba(34,211,238,0.6)]",
    hover: "hover:border-cyan-400/60 hover:shadow-[0_0_48px_-14px_rgba(34,211,238,0.7)]",
    halo: "bg-cyan-400/20",
    dot: "bg-cyan-400",
    border: "border-cyan-400/30",
    pill: "from-teal-500 to-cyan-600 shadow-[0_0_12px_-4px_rgba(34,211,238,0.6)] group-hover:shadow-[0_0_18px_rgba(34,211,238,0.65)]",
  },
  blue: {
    tile: "border-blue-400/30 bg-blue-500/10 text-blue-400",
    glow: "shadow-[0_0_28px_-6px_rgba(59,130,246,0.6)]",
    hover: "hover:border-blue-400/60 hover:shadow-[0_0_48px_-14px_rgba(59,130,246,0.7)]",
    halo: "bg-blue-500/20",
    dot: "bg-blue-400",
    border: "border-blue-400/30",
    pill: "from-sky-500 to-blue-600 shadow-[0_0_12px_-4px_rgba(59,130,246,0.6)] group-hover:shadow-[0_0_18px_rgba(59,130,246,0.65)]",
  },
  fuchsia: {
    tile: "border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-400",
    glow: "shadow-[0_0_28px_-6px_rgba(217,70,239,0.6)]",
    hover: "hover:border-fuchsia-400/60 hover:shadow-[0_0_48px_-14px_rgba(217,70,239,0.7)]",
    halo: "bg-fuchsia-500/20",
    dot: "bg-fuchsia-400",
    border: "border-fuchsia-400/30",
    pill: "from-fuchsia-500 to-purple-600 shadow-[0_0_12px_-4px_rgba(217,70,239,0.6)] group-hover:shadow-[0_0_18px_rgba(217,70,239,0.65)]",
  },
  orange: {
    tile: "border-orange-400/30 bg-orange-500/10 text-orange-400",
    glow: "shadow-[0_0_28px_-6px_rgba(249,115,22,0.6)]",
    hover: "hover:border-orange-400/60 hover:shadow-[0_0_48px_-14px_rgba(249,115,22,0.7)]",
    halo: "bg-orange-500/20",
    dot: "bg-orange-400",
    border: "border-orange-400/30",
    pill: "from-orange-500 to-red-500 shadow-[0_0_12px_-4px_rgba(249,115,22,0.6)] group-hover:shadow-[0_0_18px_rgba(249,115,22,0.65)]",
  },
  indigo: {
    tile: "border-indigo-400/30 bg-indigo-500/10 text-indigo-400",
    glow: "shadow-[0_0_28px_-6px_rgba(99,102,241,0.6)]",
    hover: "hover:border-indigo-400/60 hover:shadow-[0_0_48px_-14px_rgba(99,102,241,0.7)]",
    halo: "bg-indigo-500/20",
    dot: "bg-indigo-400",
    border: "border-indigo-400/30",
    pill: "from-indigo-500 to-violet-600 shadow-[0_0_12px_-4px_rgba(99,102,241,0.6)] group-hover:shadow-[0_0_18px_rgba(99,102,241,0.65)]",
  },
  rose: {
    tile: "border-rose-400/30 bg-rose-500/10 text-rose-400",
    glow: "shadow-[0_0_28px_-6px_rgba(244,63,94,0.6)]",
    hover: "hover:border-rose-400/60 hover:shadow-[0_0_48px_-14px_rgba(244,63,94,0.7)]",
    halo: "bg-rose-500/20",
    dot: "bg-rose-400",
    border: "border-rose-400/30",
    pill: "from-rose-500 to-pink-600 shadow-[0_0_12px_-4px_rgba(244,63,94,0.6)] group-hover:shadow-[0_0_18px_rgba(244,63,94,0.65)]",
  },
  amber: {
    tile: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    glow: "shadow-[0_0_28px_-6px_rgba(245,158,11,0.6)]",
    hover: "hover:border-amber-400/60 hover:shadow-[0_0_48px_-14px_rgba(245,158,11,0.7)]",
    halo: "bg-amber-400/20",
    dot: "bg-amber-300",
    border: "border-amber-400/30",
    pill: "from-amber-500 to-orange-600 shadow-[0_0_12px_-4px_rgba(245,158,11,0.6)] group-hover:shadow-[0_0_18px_rgba(245,158,11,0.65)]",
  },
  emerald: {
    tile: "border-emerald-400/30 bg-emerald-500/10 text-emerald-400",
    glow: "shadow-[0_0_28px_-6px_rgba(16,185,129,0.6)]",
    hover: "hover:border-emerald-400/60 hover:shadow-[0_0_48px_-14px_rgba(16,185,129,0.7)]",
    halo: "bg-emerald-500/20",
    dot: "bg-emerald-400",
    border: "border-emerald-400/30",
    pill: "from-emerald-500 to-teal-600 shadow-[0_0_12px_-4px_rgba(16,185,129,0.6)] group-hover:shadow-[0_0_18px_rgba(16,185,129,0.65)]",
  },
};

/**
 * "Our Services" — intro text, then a grid of 8 equal-height glass cards, each with its own
 * colour. Content comes from `services` in lib/data.ts.
 */
export default function DetailedServices() {
  // The service shown in the modal (null = closed)
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  // The card button that opened the modal, so focus can go back to it on close
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const closeModal = useCallback(() => {
    setSelectedService(null);
    openerRef.current?.focus({ preventScroll: true });
  }, []);

  // The navbar mega menu asks for a service by slug: open its modal 
  useEffect(() => {
    const onOpen = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      const service = services.find((s) => s.slug === slug);
      if (!service) return;
      openerRef.current = null;
      setSelectedService(service);
    };
    window.addEventListener(OPEN_SERVICE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_SERVICE_EVENT, onOpen);
  }, []);

  return (
    <section id="services" className="relative isolate overflow-hidden bg-[#06111F] py-20 md:py-28">
      {/* Background glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_40%_at_0%_20%,rgba(14,165,148,0.14),transparent_70%),radial-gradient(ellipse_50%_40%_at_100%_80%,rgba(37,99,235,0.14),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container">
        {/* ---------- Intro (unchanged text) ---------- */}
        <motion.div
          variants={introVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="flex max-w-3xl flex-col items-start text-left"
        >
          <LoopingHeadline
            words={servicesHeadline}
            className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl"
          />

            <motion.p
              variants={introItem}
              className="mt-4 text-xl font-semibold leading-snug text-gray-300 sm:text-2xl"
            >
              Everything you need to be found, chosen and remembered
            </motion.p>

            <motion.p
              variants={introItem}
              className="mt-5 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg"
            >
              We don&apos;t just offer services; we engineer complete digital growth ecosystems. Whether you need to
            dominate local search results, launch a high-converting website, or run data-driven ad campaigns, our
            in-house team of specialists has you covered. By combining cutting-edge technology with proven marketing
            strategies, we ensure every discipline works together seamlessly to drive measurable ROI for your
            business.
          </motion.p>

            <motion.div variants={introItem} className="mt-8 sm:mt-9">
              {/* Premium button: gradient + glow that intensifies, lift, light sweep, arrow nudge */}
              <a
                href="#contact"
                className="btn group relative overflow-hidden bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-600 px-8 py-4 text-base text-white shadow-[0_0_32px_-6px_rgba(34,211,238,0.6)] ring-1 ring-white/20 hover:-translate-y-1 hover:shadow-[0_0_56px_-4px_rgba(34,211,238,0.9)] active:translate-y-0"
              >
                {/* Light sweep across the button on hover */}
                <span
                  className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]"
                  aria-hidden="true"
                />
                <span className="relative">Discuss your project</span>
                <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </motion.div>
        </motion.div>

        {/* ---------- Service cards: 1 → 2 → 4 columns, every card the same height ---------- */}
        <motion.ul
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:auto-rows-fr lg:grid-cols-4"
        >
          {services.map(({ icon: Icon, title, accent, description, items }, i) => {
            const a = ACCENTS[accent];
            return (
              // Layer 1 (motion.li): staggered entrance. Layer 2 (article): CSS hover lift + glow,
              // on a separate element so the two transforms don't override each other.
              <motion.li key={title} variants={cardVariants} className="h-full">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:bg-white/[0.07] lg:p-6 xl:p-8 ${a.hover}`}
                >
                  {/* Colour spot in the corner — brightens on hover */}
                  <div
                    className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${a.halo}`}
                    aria-hidden="true"
                  />

                  <div className="relative flex items-start justify-between">
                    {/* Icon in a glowing, colour-matched square — scales up on hover */}
                    <span
                      className={`grid h-14 w-14 place-items-center rounded-2xl border transition-transform duration-300 group-hover:scale-110 ${a.tile} ${a.glow}`}
                    >
                      <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-semibold text-white/20" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-7 text-xl font-bold leading-snug text-white">{title}</h3>
                  <p className="relative mb-6 mt-3 text-sm leading-relaxed text-gray-300">{description}</p>

                  {/* Key features, pinned to the bottom so every card lines up */}
                  <ul className="relative mt-auto space-y-2 border-t border-white/10 pt-5" aria-label={`${title} includes`}>
                    {items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-gray-400">
                        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${a.dot}`} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* "Learn more" pill in the card's colour. It comes right after the features list,
                      which is pinned to the bottom (mt-auto), so every pill lines up. It reacts to
                      hovering anywhere on the card, because the whole card is the clickable button. */}
                  <span
                    className={`relative mt-6 inline-flex items-center gap-1.5 self-start rounded-full bg-gradient-to-r px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 transition-all duration-300 group-hover:scale-105 ${a.pill}`}
                    aria-hidden="true"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>

                  {/* Full-card button on top of everything: opens the modal for this service */}
                  <button
                    type="button"
                    onClick={(e) => {
                      openerRef.current = e.currentTarget;
                      setSelectedService(services[i]);
                    }}
                    aria-haspopup="dialog"
                    aria-label={`${title}: learn more`}
                    className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  />
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>

      <ServiceModal
        service={selectedService}
        accent={selectedService ? ACCENTS[selectedService.accent] : null}
        onClose={closeModal}
      />
    </section>
  );
}
