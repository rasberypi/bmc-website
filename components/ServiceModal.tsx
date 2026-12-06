"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import type { Service } from "@/lib/data";

/** Colour classes the modal needs from the card's accent (see ACCENTS in DetailedServices.tsx). */
export type ModalAccent = { tile: string; glow: string; halo: string; dot: string; border: string; pill: string };

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Service detail modal. Shows the clicked service's full `details` paragraph.
 * Accessible dialog: role="dialog" + aria-modal, labelled by its title; Esc, the × button or a
 * click on the backdrop closes it; focus moves into the dialog, Tab stays inside it, and the page
 * behind can't scroll while it's open. (Focus returns to the card — handled by the parent.)
 */
export default function ServiceModal({
  service,
  accent,
  onClose,
}: {
  service: Service | null;
  accent: ModalAccent | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = service !== null;
  // Portal target only exists in the browser
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Phones get a bottom sheet that slides up from the screen edge; larger screens a centred popup
  const [isSheet, setIsSheet] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsSheet(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Lock page scroll, focus the close button, handle Esc and keep Tab inside the dialog
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  // "Get Started with …": close first, then scroll to the form (the scroll lock would
  // otherwise swallow the jump).
  const goToContact = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClose();
    document.body.style.overflow = "";
    requestAnimationFrame(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("contact")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      history.pushState(null, "", "#contact");
    });
  };

  if (!mounted) return null;

  // Rendered into <body> (not inside the section), so it sits above the fixed header: the
  // section is its own stacking context and would otherwise trap the modal beneath it.
  return createPortal(
    <AnimatePresence>
      {service && accent && (
        <motion.div
          key="service-modal"
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop — click to close */}
          <div className="absolute inset-0 bg-[#020617]/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            aria-describedby="service-modal-details"
            // Fade in + slide up: from below the screen edge (sheet) or 48px lower (popup)
            initial={isSheet ? { y: "100%" } : { opacity: 0, y: 48 }}
            animate={isSheet ? { y: 0 } : { opacity: 1, y: 0 }}
            exit={isSheet ? { y: "100%" } : { opacity: 0, y: 32 }}
            transition={{ duration: isSheet ? 0.45 : 0.4, ease: EASE }}
            className={`relative max-h-[88dvh] w-full overflow-y-auto overflow-x-hidden rounded-t-3xl border border-b-0 bg-[#0a0f18] px-6 pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-9 shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.8)] sm:max-h-[calc(100dvh-3rem)] sm:max-w-xl sm:rounded-3xl sm:border-b sm:p-10 sm:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.9)] ${accent.border}`}
          >
            {/* Sheet grab handle (phones only, decorative) */}
            <span className="absolute left-1/2 top-3 h-1.5 w-12 -translate-x-1/2 rounded-full bg-white/20 sm:hidden" aria-hidden="true" />
            {/* Colour glow in the corner, matching the card */}
            <div
              className={`pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-70 blur-3xl ${accent.halo}`}
              aria-hidden="true"
            />

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition-colors hover:border-white/25 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 sm:right-5 sm:top-5"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <span className={`relative grid h-16 w-16 place-items-center rounded-2xl border ${accent.tile} ${accent.glow}`}>
              <service.icon className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
            </span>

            <h3 id="service-modal-title" className="relative mt-6 pr-8 text-2xl font-bold leading-snug text-white sm:text-3xl">
              {service.title}
            </h3>

            <p id="service-modal-details" className="relative mt-4 text-base leading-relaxed text-gray-300 sm:text-[1.0625rem]">
              {service.details}
            </p>

            <p className="relative mt-7 border-t border-white/10 pt-6 text-xs font-semibold uppercase tracking-widest text-gray-500">
              Key features
            </p>
            <ul className="relative mt-4 grid gap-3 sm:grid-cols-2">
              {service.items.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-gray-200">
                  <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${accent.tile}`} aria-hidden="true">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={goToContact}
              className={`btn group relative mt-8 w-full bg-gradient-to-r px-7 py-4 text-center text-base font-semibold text-white ring-1 ring-white/15 hover:-translate-y-0.5 hover:scale-[1.02] sm:w-auto ${accent.pill}`}
            >
              Get Started with {service.title}
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
