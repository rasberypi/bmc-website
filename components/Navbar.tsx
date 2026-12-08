"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, HelpCircle, Menu, ThumbsUp, X } from "lucide-react";
import Image from "next/image";
import { navLinks } from "@/lib/site";
import { OPEN_SERVICE_EVENT, services, type ServiceAccent } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Icon colour per service accent (matches the service cards). */
const ICON_COLOR: Record<ServiceAccent, string> = {
  cyan: "text-cyan-300",
  blue: "text-blue-400",
  fuchsia: "text-fuchsia-400",
  orange: "text-orange-400",
  indigo: "text-indigo-400",
  rose: "text-rose-400",
  amber: "text-amber-300",
  emerald: "text-emerald-400",
};

/** Ask the Services section to open a service's detail modal (next frame, after menus have closed). */
function openService(slug: string) {
  requestAnimationFrame(() =>
    window.dispatchEvent(new CustomEvent(OPEN_SERVICE_EVENT, { detail: slug })),
  );
}

/** Delay before the mega menu closes when the pointer leaves, so it can travel trigger → panel. */
const MEGA_CLOSE_DELAY_MS = 200;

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
  // Desktop "Services" mega menu
  const [megaOpen, setMegaOpen] = useState(false);
  // Mobile menu: "Services" expandable list
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const megaTriggerRef = useRef<HTMLButtonElement>(null);
  const megaPanelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const openMega = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const scheduleMegaClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), MEGA_CLOSE_DELAY_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Mega menu: close on Esc (focus back to the trigger) or on a click/tap outside it
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMegaOpen(false);
      megaTriggerRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (megaPanelRef.current?.contains(t) || megaTriggerRef.current?.contains(t)) return;
      setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [megaOpen]);

  /** Mega menu pick: close the menu and open that service's details. */
  const pickService = (slug: string) => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(false);
    openService(slug);
  };

  /** Mobile menu pick: close the menu, release its scroll lock, then open the service's details. */
  const pickMobileService = (slug: string) => {
    setOpen(false);
    document.body.style.overflow = "";
    openService(slug);
  };

  /** Hover opens/closes the mega menu for mouse users only; touch and pen use tap (click). */
  const hoverHandlers = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && openMega(),
    onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && scheduleMegaClose(),
  };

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
        className="container relative flex h-[72px] items-center justify-between"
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
          {navLinks.map((link) =>
            link.href === "#services" ? (
              <li key={link.href} {...hoverHandlers}>
                <button
                  ref={megaTriggerRef}
                  type="button"
                  onClick={() => (megaOpen ? setMegaOpen(false) : openMega())}
                  aria-expanded={megaOpen}
                  aria-controls="services-mega-menu"
                  className={`group relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
                    megaOpen
                      ? solid
                        ? "text-teal-600"
                        : "text-teal-300"
                      : solid
                        ? "text-navy-600 hover:text-navy-900"
                        : "text-navy-100 hover:text-white"
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 xl:inset-x-4 h-0.5 origin-left rounded-full bg-teal-400 transition-transform duration-300 group-hover:scale-x-100 ${
                      megaOpen ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              </li>
            ) : (
            <li key={link.href}>
              <a
                href={link.href}
                className={`group relative rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
                  solid
                    ? "text-navy-600 hover:text-navy-900"
                    : "text-navy-100 hover:text-white"
                }`}
              >
                {link.label}
                <span className="absolute inset-x-3 -bottom-0.5 xl:inset-x-4 h-0.5 origin-left scale-x-0 rounded-full bg-teal-400 transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
            ),
          )}
        </ul>

        {/* ---------- Services mega menu (desktop) ---------- */}
        <div className="pointer-events-none absolute inset-x-0 top-full hidden justify-center px-4 lg:flex">
          <AnimatePresence>
            {megaOpen && (
              <motion.div
                ref={megaPanelRef}
                id="services-mega-menu"
                {...hoverHandlers}
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="pointer-events-auto relative mt-2 max-h-[calc(100dvh-8rem)] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-[#0a0f18]/95 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              >
                {/* Soft brand glows */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_60%_at_0%_0%,rgba(14,165,148,0.16),transparent_70%),radial-gradient(ellipse_40%_60%_at_100%_100%,rgba(242,92,34,0.12),transparent_70%)]"
                  aria-hidden="true"
                />

                {/* Header row */}
                <div className="relative flex items-center justify-between gap-6 border-b border-white/10 px-8 py-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">Our Services</p>
                    <p className="mt-1 text-sm text-gray-400">
                      Full-service digital growth for ambitious US businesses.
                    </p>
                  </div>
                  <a
                    href="#services"
                    onClick={() => setMegaOpen(false)}
                    className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-teal-400/50 hover:text-teal-300"
                  >
                    View all services
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </div>

                {/* Services: 2 columns, title + icon left, sub-services right */}
                <ul className="relative grid grid-cols-2 gap-1 p-4">
                  {services.map((s, i) => (
                    <motion.li
                      key={s.slug}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.03 * i, ease: EASE }}
                      className="group/item flex gap-4 rounded-2xl p-4 transition-colors duration-300 hover:bg-white/[0.04]"
                    >
                      <button
                        type="button"
                        onClick={() => pickService(s.slug)}
                        aria-haspopup="dialog"
                        className="flex w-44 shrink-0 items-start gap-3 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400/60 xl:w-48"
                      >
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 transition-all duration-300 group-hover/item:scale-110 group-hover/item:border-white/20 group-hover/item:bg-white/10 ${ICON_COLOR[s.accent]}`}
                        >
                          <s.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span className="pt-2 text-sm font-semibold leading-snug text-white transition-colors duration-300 group-hover/item:text-teal-300">
                          {s.menuTitle}
                        </span>
                      </button>
                      <ul className="min-w-0 flex-1 space-y-1.5 border-l border-white/10 pl-4" aria-label={`${s.menuTitle} services`}>
                        {s.subServices.map((sub) => (
                          <li key={sub}>
                            <button
                              type="button"
                              onClick={() => pickService(s.slug)}
                              aria-haspopup="dialog"
                              className="group/sub flex items-center gap-2 rounded text-left text-[13px] text-gray-400 transition-colors duration-200 hover:text-coral-400 focus-visible:text-coral-400 focus-visible:outline-none"
                            >
                              <span
                                className="h-1 w-1 shrink-0 rounded-full bg-gray-600 transition-all duration-200 group-hover/sub:w-2.5 group-hover/sub:bg-coral-400"
                                aria-hidden="true"
                              />
                              {sub}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA strip */}
                <div className="relative flex items-center justify-between gap-6 border-t border-white/10 bg-white/[0.02] px-8 py-4">
                  <p className="text-sm text-gray-400">
                    Not sure where to start?{" "}
                    <span className="text-white">Get a free, no-obligation growth plan.</span>
                  </p>
                  <a
                    href="#contact"
                    onClick={() => setMegaOpen(false)}
                    className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-coral-400 transition-colors hover:text-coral-300"
                  >
                    Book a free consultation
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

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
            <ul className="container flex max-h-[calc(100dvh-8rem)] flex-col gap-1 overflow-y-auto py-4">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  {link.href === "#services" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        aria-expanded={mobileServicesOpen}
                        aria-controls="mobile-services-list"
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 font-medium text-navy-700 hover:bg-teal-50 hover:text-teal-700"
                      >
                        {link.label}
                        <ChevronDown
                          className={`h-5 w-5 transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileServicesOpen && (
                          <motion.ul
                            id="mobile-services-list"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="ml-4 overflow-hidden border-l-2 border-teal-100 pl-2"
                          >
                            {services.map((s) => (
                              <li key={s.slug}>
                                <button
                                  type="button"
                                  onClick={() => pickMobileService(s.slug)}
                                  aria-haspopup="dialog"
                                  className="group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-teal-50"
                                >
                                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-navy-900 text-teal-300">
                                    <s.icon className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0">
                                    <span className="block text-sm font-semibold text-navy-800 group-hover:text-teal-700">
                                      {s.menuTitle}
                                    </span>
                                    <span className="block text-xs leading-relaxed text-navy-400">
                                      {s.subServices.join(" · ")}
                                    </span>
                                  </span>
                                </button>
                              </li>
                            ))}
                            <li>
                              <a
                                href="#services"
                                onClick={(e) => handleMobileNav(e, "#services")}
                                className="flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-coral-500 hover:bg-coral-50"
                              >
                                View all services
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                              </a>
                            </li>
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                  <a
                    href={link.href}
                    onClick={link.href.startsWith("#") ? (e) => handleMobileNav(e, link.href) : undefined}
                    className="block rounded-xl px-4 py-3 font-medium text-navy-700 hover:bg-teal-50 hover:text-teal-700"
                  >
                    {link.label}
                  </a>
                  )}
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
