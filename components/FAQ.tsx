"use client";

import { useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowRight, Mail, MessageCircleQuestion, Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import { site } from "@/lib/site";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Heading block: label, title, subheading fade up in sequence. */
const headingGroup: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const headingItem: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** FAQ list: cards appear one by one when the list scrolls into view. */
const listVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } };
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** "Questions we hear most often" — "Questions" teal, "most often" warm orange, the rest white. */
const GLOW = "[filter:drop-shadow(0_0_22px_rgba(45,212,191,0.3))]";
const faqHeadline: HeadlineWord[] = [
  { text: "Questions", className: `bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent ${GLOW}` },
  { text: "we", className: "text-white" },
  { text: "hear", className: "text-white" },
  { text: "most", className: "bg-gradient-to-r from-orange-200 to-orange-300 bg-clip-text text-transparent" },
  { text: "often", className: "bg-gradient-to-r from-orange-300 to-red-400 bg-clip-text text-transparent" },
];

/** Smooth-scrolls to the contact form and puts #contact in the address bar. */
function goToContact(e: React.MouseEvent<HTMLAnchorElement>) {
  const target = document.getElementById("contact");
  if (!target) return; // no form on the page: let the link behave normally
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.pushState(null, "", "#contact");
}

/**
 * FAQ — dark accordion. One item open at a time; content from `faqs` in lib/data.ts
 * (the same list feeds the FAQPage structured data in app/page.tsx).
 */
export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    // overflow-clip (not overflow-hidden): it still clips the background glows, but unlike
    // overflow-hidden it doesn't turn the section into a scroll container, which would stop
    // the left column from sticking.
    <section id="faq" className="relative isolate overflow-clip bg-[#0a0f18] py-24 md:py-32">
      {/* Background: soft glows + faint grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_20%_10%,rgba(45,212,191,0.12),transparent_70%),radial-gradient(ellipse_45%_40%_at_85%_85%,rgba(249,115,22,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,197,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.04)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
      </div>

      {/* Stacked on mobile/tablet; 5 + 7 columns on desktop */}
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* ---------- Left column: heading (sticky on desktop) ---------- */}
        <div className="lg:col-span-5">
          {/* The column cell stretches to the accordion's height; this inner block sticks within it.
              top-32 (128px) clears the fixed top bar + navbar (108px). */}
          <motion.div
            variants={headingGroup}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-left lg:sticky lg:top-32"
          >
            <motion.span variants={headingItem} className="eyebrow bg-white/5 text-teal-200 ring-1 ring-white/10">
              FAQ
            </motion.span>
            {/* Builds word by word, holds 4s, fades out, loops (starts when scrolled into view) */}
            <LoopingHeadline
              words={faqHeadline}
              className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl"
            />
            <motion.p variants={headingItem} className="mt-6 max-w-xl text-base leading-relaxed text-gray-300 lg:text-lg">
              Navigating the digital landscape can be complex, but we are here to make it simple. Whether you are
              curious about our SEO timelines, how we build custom websites, or what our pricing models look like, we
              have answered the most common questions below. If you still have doubts, our team is just one click
              away.
            </motion.p>

            {/* Still have a question? (desktop: sits under the heading, so it stays in view too) */}
            <motion.div
              variants={headingItem}
              className="mt-10 hidden rounded-2xl border border-white/10 bg-gradient-to-br from-teal-500/10 via-white/5 to-orange-500/10 p-6 lg:block"
            >
              <StillHaveAQuestion />
            </motion.div>
          </motion.div>
        </div>

        {/* ---------- Right column: accordion ---------- */}
        <div className="lg:col-span-7">
          <motion.ul variants={listVariants} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              const buttonId = `faq-button-${i}`;
              const panelId = `faq-panel-${i}`;

              return (
                <motion.li key={faq.question} variants={cardVariants} className="mb-4 last:mb-0">
                  <div
                    className={`rounded-2xl border backdrop-blur-md transition-all duration-300 ${
                      isOpen
                        ? "border-orange-500/40 bg-white/[0.07] shadow-[0_0_40px_-12px_rgba(249,115,22,0.45)]"
                        : "border-white/10 bg-white/5 hover:border-orange-500/50 hover:shadow-[0_0_28px_-10px_rgba(249,115,22,0.45)]"
                    }`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-7 sm:py-6"
                      >
                        <span className="flex items-baseline">
                          {/* Gradient question number */}
                          <span
                            className="mr-4 w-8 shrink-0 bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text font-display text-xl font-bold tabular-nums text-transparent [filter:drop-shadow(0_0_10px_rgba(45,212,191,0.35))] sm:w-10 sm:text-2xl"
                            aria-hidden="true"
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="font-sans text-base font-bold leading-snug text-white sm:text-lg">{faq.question}</span>
                        </span>

                        {/* + rotates 45° into an × when open */}
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                            isOpen
                              ? "border-orange-400 bg-orange-500 text-white shadow-[0_0_18px_rgba(249,115,22,0.6)]"
                              : "border-orange-400/40 bg-orange-500/10 text-orange-400"
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="h-5 w-5" strokeWidth={2.5} />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="overflow-hidden"
                        >
                          {/* Answer lines up with the question text (past the number) on larger screens */}
                          <div className="px-6 pb-6 sm:px-7 sm:pb-7 sm:pl-[5.25rem]">
                            <p className="text-base leading-relaxed text-gray-300 sm:leading-8">{faq.answer}</p>
                            {/* CTA: pill, orange → red, glow + grow on hover; smooth-scrolls to the form */}
                            <a
                              href="#contact"
                              onClick={goToContact}
                              className="group/cta mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-red-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(249,115,22,0.7)] ring-1 ring-white/20 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_36px_-2px_rgba(249,115,22,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
                            >
                              Get Started with Us
                              <ArrowRight
                                className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1"
                                aria-hidden="true"
                              />
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.li>
              );
            })}
          </motion.ul>

          {/* Still have a question? (mobile/tablet: after the questions) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mt-10 rounded-2xl border border-white/10 bg-gradient-to-r from-teal-500/10 via-white/5 to-orange-500/10 p-6 sm:p-7 lg:hidden"
          >
            <StillHaveAQuestion />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** "Still have a question?" prompt with an email button. */
function StillHaveAQuestion() {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start">
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-teal-400/30 bg-teal-400/10 text-teal-300">
          <MessageCircleQuestion className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <p className="font-display text-lg font-semibold text-white">Still have a question?</p>
          <p className="text-sm text-gray-400">Our team usually replies within one business day.</p>
        </div>
      </div>
      <a
        href={`mailto:${site.contact.email}`}
        className="btn shrink-0 self-start bg-gradient-to-r from-orange-500 to-coral-400 px-6 py-3 text-white shadow-[0_0_28px_-6px_rgba(249,115,22,0.6)] hover:-translate-y-0.5 sm:self-auto lg:self-start"
      >
        <Mail className="h-4 w-4" aria-hidden="true" /> Email us
      </a>
    </div>
  );
}
