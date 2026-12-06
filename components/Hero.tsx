"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, PhoneCall, ShieldCheck, Star } from "lucide-react";
import { heroStats } from "@/lib/data";
import { site } from "@/lib/site";
import { fadeUp } from "./ui/Reveal";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";

/* ---------------------------------------------------------------------------
 * Media files (public/images/)
 * ------------------------------------------------------------------------- */
const MEDIA = {
  image1: { src: "/images/hero-img-1.png", alt: "Agency strategist presenting a growth plan to a client team in a city-view boardroom" },
  image2: { src: "/images/hero-img-2.png", alt: "Marketing specialist reviewing campaign analytics on a laptop with a client" },
  video: { src: "/images/hero-new-video.mp4", poster: "/images/hero-new-video-poster.jpg" },
};

/** Shared easing for entrance animations — fast start, soft landing. */
const EASE = [0.22, 1, 0.36, 1] as const;

/** Hover zoom for every media card. It has its own transition so hovering stays
 *  snappy and isn't affected by the (delayed) entrance animation on the parent. */
const hoverZoom = { scale: 1.05, transition: { duration: 0.5, ease: EASE } };

/* ---------------------------------------------------------------------------
 * Animated headline — word-by-word reveal
 * ------------------------------------------------------------------------- */

/**
 * Headline words. "Data-Driven" is a single word, so it never breaks at the hyphen.
 * Each gradient word holds one part of a teal → cyan → blue ramp, so the phrase reads as one
 * continuous gradient. drop-shadow (not text-shadow) gives the glow: text-shadow would show
 * through the transparent gradient text and muddy it.
 */
const GLOW = "[filter:drop-shadow(0_0_22px_rgba(34,211,238,0.35))]";
const headlineWords: HeadlineWord[] = [
  { text: "Grow", className: "text-white" },
  { text: "faster", className: "text-white" },
  { text: "with", className: "text-white" },
  { text: "Data-Driven", className: `bg-gradient-to-r from-teal-300 via-teal-400 to-cyan-400 bg-clip-text text-transparent ${GLOW}` },
  { text: "Marketing", className: `bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-500 bg-clip-text text-transparent ${GLOW}` },
  { text: "that", className: "text-white" },
  { text: "pays", className: "text-white" },
  { text: "for", className: "text-white" },
  { text: "itself.", className: "text-white" },
];

/** Builds word by word, holds 4s, fades out, loops (see components/ui/LoopingHeadline.tsx). */
function AnimatedHeadline() {
  return (
    <LoopingHeadline
      as="h1"
      words={headlineWords}
      className="mt-6 text-[2.5rem] font-extrabold leading-[1.1] tracking-tight min-[375px]:text-5xl md:text-7xl lg:text-[3.25rem] xl:text-6xl"
    />
  );
}

/** Premium card shell shared by images and video. */
const cardClass = "relative overflow-hidden rounded-2xl shadow-lg ring-1 ring-white/10";

/**
 * Dark high-tech backdrop:
 *  - deep navy base with a cyan/teal radial "spotlight" behind the headline
 *  - a faint grid that fades out toward the edges
 *  - two slow-drifting colour orbs for depth
 */
function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#050B18]" aria-hidden="true">
      {/* Radial mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(34,211,238,0.22),transparent_65%),radial-gradient(ellipse_60%_50%_at_10%_60%,rgba(14,165,148,0.14),transparent_70%),radial-gradient(ellipse_60%_50%_at_90%_70%,rgba(37,99,235,0.16),transparent_70%)]" />
      {/* Faint tech grid, masked so it fades out at the edges */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,197,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      {/* Slow drifting orbs */}
      <motion.div
        className="absolute left-[8%] top-[18%] h-80 w-80 rounded-full bg-teal-500/15 blur-3xl"
        animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[6%] top-[38%] h-96 w-96 rounded-full bg-blue-600/15 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Fade into the next (white) section */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[#050B18]" />
    </div>
  );
}

/**
 * Media grid (right column): 2 images side by side, full-width video underneath.
 * Layers: outer motion.div slides the whole grid in from the right → inner motion.div floats it
 * up and down forever → each card has its own entrance + a hover zoom on an inner layer.
 * Separate layers so the transforms never override each other.
 */
function MediaGrid() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
      className="relative mx-auto w-full max-w-2xl lg:max-w-none"
    >
    {/* Gentle infinite float on the whole grid */}
    <motion.div
      className="relative"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* Glow halo behind the grid */}
      <div
        className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-tr from-teal-500/25 via-cyan-500/10 to-blue-600/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="grid grid-cols-2 gap-4">
        {/* Image 1 — slides in from the left */}
        <motion.div
          initial={{ opacity: 0, x: -48, y: 24 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          className={`${cardClass} aspect-[4/5] sm:aspect-[4/3] lg:aspect-square`}
        >
          <motion.div whileHover={hoverZoom} className="relative h-full w-full">
            <Image
              src={MEDIA.image1.src}
              alt={MEDIA.image1.alt}
              fill
              priority
              sizes="(min-width: 1280px) 290px, (min-width: 1024px) 230px, 50vw"
              className="object-cover object-[58%_50%]"
            />
          </motion.div>
        </motion.div>

        {/* Image 2 — slides in from the right, just after image 1 */}
        <motion.div
          initial={{ opacity: 0, x: 48, y: 24 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
          className={`${cardClass} aspect-[4/5] sm:aspect-[4/3] lg:aspect-square`}
        >
          <motion.div whileHover={hoverZoom} className="relative h-full w-full">
            <Image
              src={MEDIA.image2.src}
              alt={MEDIA.image2.alt}
              fill
              priority
              sizes="(min-width: 1280px) 290px, (min-width: 1024px) 230px, 50vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>

        {/* Video — full width, fades + slides up after the images */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
          className={`${cardClass} col-span-2 aspect-video md:aspect-[2/1] lg:aspect-video`}
        >
          <motion.div whileHover={hoverZoom} className="relative h-full w-full">
            <video
              className="absolute inset-0 h-full w-full object-cover object-[50%_50%]"
              src={MEDIA.video.src}
              poster={MEDIA.video.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050B18]/75 via-transparent to-transparent" />
          </motion.div>

          {/* Glass caption over the video */}
          <div className="pointer-events-none absolute bottom-3 left-1/2 flex w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-md sm:bottom-6 sm:px-5 sm:py-2.5">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300" />
            </span>
            <span className="truncate text-[11px] font-semibold tracking-wide text-white min-[375px]:text-xs sm:text-sm">
              Data-driven strategy, live in every campaign
            </span>
          </div>
        </motion.div>
      </div>

      {/* Floating rating chip, pinned to the grid's left edge on wide screens */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 1.4, ease: EASE }}
        className="absolute -left-8 top-[42%] hidden items-center gap-3 rounded-2xl bg-white p-4 shadow-lift xl:flex"
      >
        <span className="grid h-10 w-10 place-items-center rounded-full bg-coral-50 text-coral-500">
          <Star className="h-5 w-5 fill-current" />
        </span>
        <div className="text-left">
          <p className="font-display text-sm font-bold text-navy-900">4.9 / 5 rating</p>
          <p className="text-xs text-navy-400">from verified clients</p>
        </div>
      </motion.div>
    </motion.div>
    </motion.div>
  );
}

/** Left column: fades in + slides from the left, then its items (badge, headline words, text,
 *  buttons, stats) follow one after another. Same props as initial {opacity:0,x:-50} → whileInView
 *  {opacity:1,x:0}, written as variants so the stagger still flows down to the children. */
const textColumn: Variants = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: EASE, staggerChildren: 0.12 } },
};

export default function Hero() {
  return (
    // pt-[108px] clears the fixed header (top bar 36px + navbar 72px)
    <section id="home" className="relative isolate overflow-hidden pt-[108px]">
      <HeroBackground />

      {/* Stacked on mobile/tablet (text first); two equal columns on desktop */}
      <div className="container grid grid-cols-1 items-center gap-14 py-16 md:py-20 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        {/* ---------- Left column: text ---------- */}
        <motion.div
          variants={textColumn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-start text-left"
        >
          <motion.span variants={fadeUp} className="eyebrow bg-white/10 text-cyan-200 ring-1 ring-white/10">
            <ShieldCheck className="h-3.5 w-3.5" /> Full-service growth agency
          </motion.span>

          <AnimatedHeadline />

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            SEO, paid media, social and high-converting websites working as one growth engine, so you get
            more qualified leads, lower acquisition costs and clear reporting on every dollar.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:flex-wrap">
            {/* Glowing primary CTA */}
            <a
              href="#contact"
              className="btn group relative w-full bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-600 px-8 py-4 xl:px-7 text-base text-white shadow-[0_0_40px_-6px_rgba(34,211,238,0.7)] hover:-translate-y-0.5 hover:shadow-[0_0_56px_-4px_rgba(34,211,238,0.9)] sm:w-auto"
            >
              Claim Your Free Strategy Call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={site.contact.phoneHref} className="btn-ghost w-full px-7 py-4 text-base sm:w-auto xl:px-6">
              <PhoneCall className="h-4 w-4" /> Call {site.contact.phone}
            </a>
          </motion.div>

          {/* Trust / stats line */}
          <motion.dl
            variants={fadeUp}
            className="mt-10 grid w-full max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-5 text-center backdrop-blur-sm"
          >
            {heroStats.map((s) => (
              <div key={s.label} className="px-2">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-xl font-bold text-white sm:text-2xl">{s.value}</dd>
                <dd className="mt-0.5 text-xs text-slate-400 sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* ---------- Right column: media ---------- */}
        <MediaGrid />
      </div>
    </section>
  );
}
