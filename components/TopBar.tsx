"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { topBarPhrases } from "@/lib/data";

/** How long each phrase stays fully visible on screen. */
const DISPLAY_MS = 3000;
/** Duration of the fade/slide out, and of the fade/slide in. */
const FADE_MS = 400;
/**
 * With AnimatePresence mode="wait" the old phrase fades out first, then the new one
 * fades in. Adding both fades to the interval keeps each phrase fully visible
 * for exactly DISPLAY_MS.
 */
const CYCLE_MS = DISPLAY_MS + FADE_MS * 2;

/**
 * Sleek notification bar above the navigation.
 * Shows ONE phrase at a time and cycles through `topBarPhrases` forever,
 * with a fade + slide-up transition between them.
 */
export default function TopBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // A single interval for the component's lifetime. The functional update always
    // reads the latest index, and modulo wraps from the last phrase back to the first,
    // so the loop never stops or skips.
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % topBarPhrases.length);
    }, CYCLE_MS);
    return () => clearInterval(id); // cleanup on unmount (and in React Strict Mode re-runs)
  }, []);

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#2A0E5C] via-[#13245E] to-[#0B5E63] py-2 text-white">
      {/* Soft gold glow in the centre + hairline gold edge at the bottom for a premium feel */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.16),transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-300/70 to-transparent"
        aria-hidden="true"
      />

      {/* Fixed height (h-5) so the bar never changes size while phrases swap */}
      <div className="container relative flex h-5 items-center justify-center" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: FADE_MS / 1000, ease: "easeOut" }}
            className="flex min-w-0 items-center gap-2 text-xs font-semibold tracking-wide sm:text-sm"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
            <span className="truncate bg-gradient-to-r from-amber-200 via-white to-amber-200 bg-clip-text text-transparent">
              {topBarPhrases[index]}
            </span>
            <Sparkles className="hidden h-3.5 w-3.5 shrink-0 text-amber-300 sm:block" aria-hidden="true" />
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
