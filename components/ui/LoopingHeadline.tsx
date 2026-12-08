"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export type HeadlineWord = {
  /** The word itself (gets `className`, e.g. a gradient). */
  text: string;
  /** Classes for the word: colour, gradient, glow… */
  className: string;
  /** Optional trailing characters in plain heading colour, e.g. a comma after a gradient word. */
  after?: string;
};

/* Loop timing (seconds) */
const WORD_STAGGER = 0.1; // gap between one word starting and the next
const WORD_IN = 0.5; // how long each word takes to fade/rise in
const HOLD = 4; // the full sentence stays on screen this long
const FADE_OUT = 0.6; // the whole sentence fades out together
const PAUSE = 0.4; // empty beat before the next build starts

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * One word's looping animation. Every word runs a keyframe timeline of the same length (one
 * cycle), so all words stay in lock-step forever: wait for its turn → fade + rise in → hold →
 * fade out with the others → (PAUSE) → repeat: Infinity.
 * (Framer's `repeat` on the parent heading would only repeat the heading's own animation, not
 * re-run the children's stagger, so the stagger is baked into each word's timeline instead.)
 */
function wordLoop(index: number, wordCount: number) {
  const buildEnd = WORD_STAGGER * (wordCount - 1) + WORD_IN;
  const fadeStart = buildEnd + HOLD;
  const cycle = fadeStart + FADE_OUT;
  const start = WORD_STAGGER * index;
  const end = start + WORD_IN;
  return {
    opacity: [0, 0, 1, 1, 0],
    y: [20, 20, 0, 0, 0],
    transition: {
      duration: cycle,
      times: [0, start / cycle, end / cycle, fadeStart / cycle, 1],
      ease: ["linear", EASE, "linear", "easeInOut"] as const,
      repeat: Infinity,
      repeatDelay: PAUSE,
    },
  };
}

/**
 * Splits `[filter:…]` glow classes out of a word's classes. A CSS filter on the same element as
 * `bg-clip-text text-transparent`, inside an animated (transformed, fading) parent, makes Chrome
 * and Safari paint the gradient text fully transparent, so the word disappears. So the glow goes
 * on the animated wrapper, and the inner span keeps only the gradient.
 */
function splitGlow(className: string) {
  const tokens = className.split(/\s+/).filter(Boolean);
  return {
    glow: tokens.filter((t) => t.startsWith("[filter:")).join(" "),
    style: tokens.filter((t) => !t.startsWith("[filter:")).join(" "),
  };
}

/**
 * Heading that builds word by word, holds for 4s, fades out and loops — used by the Hero h1 and
 * the "growth partner" h2. The loop starts when the heading first scrolls into view (straight
 * away for the hero), so visitors never arrive mid-cycle. Words are inline-blocks spaced by a
 * 0.25em margin, so the line wraps naturally at any width. Screen readers get the sentence once
 * via aria-label; visitors with "reduce motion" switched on get the static sentence.
 */
export default function LoopingHeadline({
  as = "h2",
  words,
  className = "",
}: {
  as?: "h1" | "h2";
  words: HeadlineWord[];
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const Tag = as;
  const label = words.map((w) => w.text + (w.after ?? "")).join(" ");

  return (
    <Tag ref={ref} aria-label={label} className={className}>
      {words.map((word, i) => {
        const { glow, style } = splitGlow(word.className);
        return (
          <motion.span
            key={`${word.text}-${i}`}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={reduceMotion || !inView ? undefined : wordLoop(i, words.length)}
            aria-hidden="true"
            className={`inline-block whitespace-nowrap ${glow} ${i < words.length - 1 ? "mr-[0.25em]" : ""}`}
          >
            {/* Gradient/colour on the inner span; pb-1 keeps descenders (y, g, p) from being clipped by a gradient */}
            <span className={`inline-block pb-1 ${style}`}>{word.text}</span>
            {word.after}
          </motion.span>
        );
      })}
    </Tag>
  );
}
