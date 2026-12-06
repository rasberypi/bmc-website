"use client";

import { motion, type Variants } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Heading block: label, title and intro fade up in sequence. */
const headingGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const headingItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Review cards appear one by one. */
const cardGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } } };
const cardItem: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]" : "text-white/20"
          }`}
        />
      ))}
    </div>
  );
}

/** Generic review-platform style badge (placeholder — link it to your real review profile). */
function ReviewBadge() {
  return (
    <div className="mt-10 inline-flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-md sm:flex-row sm:gap-4">
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="grid h-7 w-7 place-items-center rounded-[4px] bg-gradient-to-br from-amber-400 to-orange-500">
            <Star className="h-4 w-4 fill-white text-white" />
          </span>
        ))}
      </div>
      <div className="text-center sm:text-left">
        <p className="font-display text-sm font-bold text-white">Rated Excellent · 4.9 / 5</p>
        <p className="text-xs text-gray-400">Based on 200+ verified reviews (placeholder)</p>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative isolate overflow-hidden bg-[#0a0f18] py-24 md:py-32">
      {/* Background: hairline divider from the section above, soft glows, faint grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(249,115,22,0.1),transparent_70%),radial-gradient(ellipse_45%_45%_at_10%_90%,rgba(45,212,191,0.1),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,197,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.04)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_50%,black,transparent)]" />
      </div>

      <div className="container text-center">
        {/* ---------- Heading (fades in + slides up on scroll) ---------- */}
        <motion.div
          variants={headingGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="mx-auto flex max-w-2xl flex-col items-center"
        >
          <motion.span variants={headingItem} className="eyebrow bg-white/5 text-orange-200 ring-1 ring-white/10">
            Client stories
          </motion.span>
          <motion.h2
            variants={headingItem}
            className="mt-5 bg-gradient-to-r from-orange-300 via-white to-teal-300 bg-clip-text pb-1 text-4xl font-extrabold leading-tight tracking-tight text-transparent sm:text-5xl"
          >
            Don&apos;t take our word for it
          </motion.h2>
          <motion.p variants={headingItem} className="mt-4 text-base leading-relaxed text-gray-300 sm:text-lg">
            Here&apos;s what a few of the businesses we work with have to say.
          </motion.p>
          <motion.div variants={headingItem}>
            <ReviewBadge />
          </motion.div>
        </motion.div>

        {/* ---------- Review cards ---------- */}
        <motion.div
          variants={cardGroup}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-6 text-left lg:max-w-none lg:grid-cols-3"
        >
          {testimonials.map((t, i) => (
            // Layer 1: staggered entrance
            <motion.div key={t.name} variants={cardItem} className="h-full">
              {/* Layer 2: gentle infinite float (offset per card so they don't move in sync) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
                className="h-full"
              >
                {/* Layer 3: the card (CSS hover lift — separate element, so it doesn't fight the float) */}
                <figure className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/50 hover:bg-white/[0.07] hover:shadow-[0_0_40px_-10px_rgba(249,115,22,0.45)] sm:p-8">
                  <Quote
                    className="absolute right-6 top-6 h-10 w-10 text-orange-400/20 transition-colors duration-300 group-hover:text-orange-400/40"
                    aria-hidden="true"
                  />
                  <Stars rating={t.rating} />
                  <blockquote className="mt-5 flex-1 leading-relaxed text-gray-300">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-7 flex items-center gap-3 border-t border-white/10 pt-6">
                    {/* Avatar placeholder: initials */}
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-teal-500 font-display text-sm font-bold text-white ring-2 ring-white/10">
                      {t.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display font-bold text-white">{t.name}</span>
                      <span className="block text-sm text-gray-400">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
