"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, type Variants } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock, Heart, Rocket, type LucideIcon } from "lucide-react";
import { aboutPoints } from "@/lib/data";
import { site } from "@/lib/site";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------------- */
/* Stats shown on the right                                                  */
/* ------------------------------------------------------------------------- */
/**
 * Each card has its own colour. Class strings are written out in full so Tailwind includes them.
 *  iconWrap — round, softly glowing tinted background + bright icon colour (scales up on hover)
 *  card     — border + outer glow on hover, in the same colour
 */
type Stat = {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
  detail: string;
  iconWrap: string;
  card: string;
};

const aboutStats: Stat[] = [
  {
    icon: Clock,
    value: 15,
    suffix: "+",
    label: "Years",
    detail: "of Industry Experience",
    iconWrap: "bg-teal-500/20 text-cyan-300 ring-teal-400/30 shadow-[0_0_28px_-4px_rgba(45,212,191,0.6)]",
    card: "hover:border-teal-400/60 hover:shadow-[0_0_44px_-10px_rgba(45,212,191,0.65)]",
  },
  {
    icon: Rocket,
    value: 500,
    suffix: "+",
    label: "",
    detail: "Successful Campaigns",
    iconWrap: "bg-orange-500/20 text-amber-300 ring-orange-400/30 shadow-[0_0_28px_-4px_rgba(249,115,22,0.6)]",
    card: "hover:border-orange-400/60 hover:shadow-[0_0_44px_-10px_rgba(249,115,22,0.65)]",
  },
  {
    icon: Heart,
    value: 100,
    suffix: "%",
    label: "",
    detail: "Client-Centric Approach",
    iconWrap: "bg-rose-500/20 text-pink-300 ring-rose-400/30 shadow-[0_0_28px_-4px_rgba(244,63,94,0.6)]",
    card: "hover:border-rose-400/60 hover:shadow-[0_0_44px_-10px_rgba(244,63,94,0.65)]",
  },
];

/** "Fifteen years of turning clicks into customers" — "Fifteen years" in a teal → blue gradient
 *  (split across the two words so it reads as one ramp), the rest white. */
const HEADING_GLOW = "[filter:drop-shadow(0_0_24px_rgba(34,211,238,0.4))]";
const aboutHeadline: HeadlineWord[] = [
  { text: "Fifteen", className: `bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent ${HEADING_GLOW}` },
  { text: "years", className: `bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent ${HEADING_GLOW}` },
  { text: "of", className: "text-white" },
  { text: "turning", className: "text-white" },
  { text: "clicks", className: "text-white" },
  { text: "into", className: "text-white" },
  { text: "customers", className: "text-white" },
];

/* ------------------------------------------------------------------------- */
/* Animation variants                                                        */
/* ------------------------------------------------------------------------- */

/** Left column: heading, paragraph, checklist and button appear one after another. */
const textGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.14 } } };
const textItem: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

/** Right column: cards slide in one after another (starting slightly after the text). */
const cardGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } } };
const cardItem: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: EASE } },
};

/* ------------------------------------------------------------------------- */
/* Count-up number                                                           */
/* ------------------------------------------------------------------------- */
function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 2, delay: 0.4, ease: EASE, onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------------- */
/* Section                                                                   */
/* ------------------------------------------------------------------------- */
export default function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden bg-[#071225] py-24 md:py-32">
      {/* Background: glows + faint grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_0%_20%,rgba(14,165,148,0.18),transparent_70%),radial-gradient(ellipse_50%_50%_at_100%_80%,rgba(37,99,235,0.2),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,197,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.045)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />
        <motion.div
          className="absolute right-[18%] top-[20%] h-80 w-80 rounded-full bg-cyan-400/10 blur-[90px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="container grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* ---------------- Left: heading + text ---------------- */}
        <motion.div variants={textGroup} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
          <motion.span variants={textItem} className="eyebrow bg-white/5 text-cyan-200 ring-1 ring-white/10">
            Who we are
          </motion.span>

          {/* Builds word by word, holds 4s, fades out, loops (starts when scrolled into view) */}
          <LoopingHeadline
            words={aboutHeadline}
            className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          />

          <motion.p variants={textItem} className="mt-7 text-lg leading-relaxed text-slate-300">
            At <strong className="font-semibold text-white">{site.legal.name}</strong>, we don&apos;t just run
            campaigns; we build growth engines. For over 15 years, we&apos;ve partnered with US businesses to transform
            their digital presence. Our team of experts combines data-driven strategies with creative brilliance to
            ensure every click turns into a loyal customer. We are your dedicated growth partners, committed to your
            long-term success.
          </motion.p>

          <motion.ul variants={textItem} className="mt-8 space-y-3">
            {aboutPoints.map((point) => (
              <li key={point} className="flex items-start gap-3 text-slate-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                {point}
              </li>
            ))}
          </motion.ul>

          <motion.div variants={textItem} className="mt-10">
            <a
              href="#contact"
              className="btn group bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-600 px-7 py-3.5 text-base text-white shadow-[0_0_32px_-6px_rgba(34,211,238,0.6)] hover:-translate-y-0.5 hover:shadow-[0_0_48px_-4px_rgba(34,211,238,0.85)]"
            >
              Talk to a strategist
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>

        {/* ---------------- Right: floating stats cards ---------------- */}
        <motion.ul
          variants={cardGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="relative flex flex-col gap-5"
        >
          {/* Glow behind the cards */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 m-auto h-3/4 w-3/4 rounded-full bg-gradient-to-tr from-teal-500/20 to-blue-600/20 blur-3xl"
            aria-hidden="true"
          />

          {aboutStats.map(({ icon: Icon, value, suffix, label, detail, iconWrap, card }, i) => (
            // Outer layer: entrance animation. Middle card is offset on desktop for a staggered look.
            <motion.li key={detail} variants={cardItem} className={i === 1 ? "lg:ml-14" : "lg:mr-14"}>
              {/* Inner layer: gentle infinite float (separate layer so it doesn't fight the entrance) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}
              >
                {/* Card: on hover the border + glow take on the icon's colour */}
                <div
                  className={`group relative flex items-center gap-5 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-300 hover:bg-white/[0.08] ${card}`}
                >
                  {/* Hairline highlight */}
                  <div
                    className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    aria-hidden="true"
                  />
                  {/* Coloured icon in a soft glowing circle — scales up on hover */}
                  <span
                    className={`shrink-0 rounded-full p-3 ring-1 transition-transform duration-300 group-hover:scale-110 ${iconWrap}`}
                  >
                    <Icon className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                      <span className="bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent">
                        <CountUp to={value} suffix={suffix} />
                      </span>
                      {label && <span className="ml-2 text-xl font-bold text-white sm:text-2xl">{label}</span>}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-400">{detail}</p>
                  </div>
                </div>
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
