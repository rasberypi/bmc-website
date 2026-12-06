"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HelpCircle, Menu, ThumbsUp, X } from "lucide-react";
import Image from "next/image";
import { navLinks } from "@/lib/site";

/** Phrases the wordmark next to the logo cycles through. */
const BRAND_PHRASES = ["BMC Digital", "Best Services"] as const;
const BRAND_INTERVAL_MS = 3000;

/**
 * Rotating wordmark beside the logo: "BMC Digital" ⇄ "Best Services" every 3s.
 * Old text fades out sliding up; new text fades in sliding up from below.
 * `solid` = navbar has turned white on scroll, so "BMC" switches from white to navy.
 */
function BrandTicker({ solid }: { solid: boolean }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % BRAND_PHRASES.length),
      BRAND_INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, []);

  const offset = reduceMotion ? 0 : 14;

  return (
    <span
      aria-hidden="true" // the link already has an accessible name; don't announce every change
      className="relative ml-2.5 inline-grid overflow-hidden whitespace-nowrap py-1 font-display text-base font-extrabold leading-tight tracking-tight sm:text-lg xl:text-2xl"
    >
      {/* Invisible copy of the widest phrase (text + icon) reserves the width, so nothing beside it shifts */}
      <span className="invisible col-start-1 row-start-1 inline-flex items-center gap-2">
        Best Services
        <HelpCircle className="h-[1em] w-[1em]" />
      </span>
      <AnimatePresence initial={false}>
        {/* Text and icon live in one motion.span, so they fade/slide in and out as a single unit */}
        <motion.span
          key={BRAND_PHRASES[index]}
          className="col-start-1 row-start-1 inline-flex origin-left items-center gap-2 drop-shadow-md"
          initial={{ opacity: 0, y: offset, scale: reduceMotion ? 1 : 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -offset, scale: reduceMotion ? 1 : 0.92 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {index === 0 ? (
            <>
              {/* One wrapper so the space between the words survives inside the flex row */}
              <span>
                <span
                  className={`transition-colors duration-300 ${solid ? "text-navy-900" : "text-white"}`}
                >
                  BMC
                </span>{" "}
                <span
                  className={`bg-gradient-to-r bg-clip-text text-transparent ${
                    solid
                      ? "from-teal-500 via-cyan-600 to-blue-600"
                      : "from-teal-300 via-cyan-400 to-blue-500"
                  }`}
                >
                  Digital
                </span>
              </span>
              <ThumbsUp
                className={`h-[1em] w-[1em] shrink-0 ${
                  solid
                    ? "text-teal-500"
                    : "text-teal-300 [filter:drop-shadow(0_0_6px_rgba(45,212,191,0.6))]"
                }`}
                strokeWidth={2.5}
              />
            </>
          ) : (
            <>
              <span
                className={`bg-gradient-to-r bg-clip-text text-transparent ${
                  solid
                    ? "from-coral-500 via-orange-500 to-amber-500"
                    : "from-coral-400 via-orange-400 to-amber-300"
                }`}
              >
                Best Services
              </span>
              <HelpCircle
                className={`h-[1em] w-[1em] shrink-0 ${
                  solid
                    ? "text-coral-500"
                    : "text-coral-400 [filter:drop-shadow(0_0_6px_rgba(255,122,69,0.6))]"
                }`}
                strokeWidth={2.5}
              />
            </>
          )}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Sticky header.
 * - Transparent over the dark hero, turns solid white once the user scrolls.
 * - Collapses into an animated slide-down menu on mobile.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /**
   * Mobile-menu link handler.
   * While the menu is open the page is scroll-locked (overflow: hidden), and the browser
   * cancels an anchor scroll that starts while that lock is still on. So we: stop the
   * default jump → close the menu and release the lock → scroll on the next frame.
   * scrollIntoView respects each section's scroll-margin-top, so the header offset still applies.
   */
  const handleMobileNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setOpen(false);
    document.body.style.overflow = "";
    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (!target) return;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
      history.pushState(null, "", href); // keep the #hash in the URL, like a normal anchor
    });
  };

  const solid = scrolled || open;

  return (
    <header
      // Positioned by the fixed wrapper in app/page.tsx (which also holds the TopBar)
      className={`relative transition-all duration-300 ${
        solid ? "bg-white/95 shadow-soft backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav
        className="container flex h-[72px] items-center justify-between"
        aria-label="Main navigation"
      >
        <a
          href="#home"
          className="group flex shrink-0 items-center"
          aria-label="BMC Digital home"
        >
          {/* Light tile behind the (dark) logo so it stands out on the dark hero and the white navbar */}
          <div
            className={`rounded-xl bg-gradient-to-br from-white to-slate-100 p-1.5 ring-1 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${
              solid
                ? "shadow-md ring-navy-100"
                : "shadow-[0_0_18px_-2px_rgba(45,212,191,0.55)] ring-teal-300/60 group-hover:shadow-[0_0_26px_0_rgba(45,212,191,0.75)]"
            }`}
          >
            <Image
              src="/logo.png"
              alt="BMC Digital"
              width={480}
              height={370}
              priority
              sizes="80px"
              className="h-10 w-auto object-contain md:h-11"
            />
          </div>
          <BrandTicker solid={solid} />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`group relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  solid
                    ? "text-navy-600 hover:text-navy-900"
                    : "text-navy-100 hover:text-white"
                }`}
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-teal-400 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-accent hidden sm:inline-flex">
            Get Free Consultation
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${
              solid
                ? "text-navy-900 hover:bg-navy-50"
                : "text-white hover:bg-white/10"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-navy-100 bg-white lg:hidden"
          >
            <ul className="container flex flex-col gap-1 py-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleMobileNav(e, link.href)}
                    className="block rounded-xl px-4 py-3 font-medium text-navy-700 hover:bg-teal-50 hover:text-teal-700"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={(e) => handleMobileNav(e, "#contact")}
                  className="btn-accent w-full"
                >
                  Get Free Consultation
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
