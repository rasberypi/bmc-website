"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { BadgeCheck, Copyright, Mail, MapPin, Phone, ShieldCheck, Star, TrendingUp, type LucideIcon } from "lucide-react";
import { services } from "@/lib/data";
import { site } from "@/lib/site";
import Image from "next/image";
import SocialIcons from "./ui/SocialIcons";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Footer blocks fade up one after another as the footer scrolls into view. */
const group: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Service Areas", href: "#service-areas" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

/**
 * ⚠️ Trust badges — only show the ones the business actually holds. Displaying a certification
 * you don't have (e.g. "Google Partner") is misleading to customers and can breach the issuer's
 * terms. Delete any entry that doesn't apply; once you have the official badge artwork and
 * verification link from the issuer, use those instead of these generic icons.
 * Classes are written out in full so Tailwind includes them.
 */
type TrustBadge = {
  label: string;
  sub: string;
  /** Bold word printed inside the seal. */
  seal: string;
  icon: LucideIcon;
  /** Colour stops for the seal's outer ring (conic gradient). */
  ring: string[];
  /** Glow colour (rgb triplet) used for the halo. */
  glow: string;
  /** Icon / seal-text colour. */
  accent: string;
};
const trustBadges: TrustBadge[] = [
  {
    label: "Google Partner",
    sub: "Ads certified",
    seal: "PARTNER",
    icon: Star,
    ring: ["#4285f4", "#ea4335", "#fbbc05", "#34a853", "#4285f4"],
    glow: "66,133,244",
    accent: "#fbbc05",
  },
  {
    label: "Meta Certified",
    sub: "Media buying",
    seal: "CERTIFIED",
    icon: BadgeCheck,
    ring: ["#0866ff", "#60a5fa", "#1d4ed8", "#93c5fd", "#0866ff"],
    glow: "8,102,255",
    accent: "#60a5fa",
  },
  {
    label: "Moz SEO",
    sub: "SEO essentials",
    seal: "SEO",
    icon: TrendingUp,
    ring: ["#1d4ed8", "#facc15", "#2563eb", "#fde047", "#1d4ed8"],
    glow: "250,204,21",
    accent: "#facc15",
  },
  {
    label: "DMCA Protected",
    sub: "Content protection",
    seal: "PROTECTED",
    icon: Copyright,
    ring: ["#facc15", "#111111", "#facc15", "#111111", "#facc15"],
    glow: "250,204,21",
    accent: "#facc15",
  },
  {
    label: "SSL Secured",
    sub: "256-bit encryption",
    seal: "SECURED",
    icon: ShieldCheck,
    ring: ["#10b981", "#6ee7b7", "#047857", "#34d399", "#10b981"],
    glow: "16,185,129",
    accent: "#34d399",
  },
];

/** Simple text/shape payment marks on small white cards (generic placeholders, not official logos). */
function PaymentCards() {
  const card = "grid h-7 w-11 place-items-center rounded-md bg-white shadow-sm ring-1 ring-black/5";
  return (
    <ul className="flex items-center gap-2" aria-label="Payment methods we accept">
      <li className={card} title="Visa">
        <span className="text-[11px] font-black italic tracking-tight text-[#1a1f71]">VISA</span>
        <span className="sr-only">Visa</span>
      </li>
      <li className={card} title="Mastercard">
        <svg viewBox="0 0 32 20" className="h-4 w-7" aria-hidden="true">
          <circle cx="12" cy="10" r="7" fill="#eb001b" />
          <circle cx="20" cy="10" r="7" fill="#f79e1b" fillOpacity="0.9" />
        </svg>
        <span className="sr-only">Mastercard</span>
      </li>
      <li className={card} title="PayPal">
        <span className="text-[10px] font-extrabold italic tracking-tight">
          <span className="text-[#003087]">Pay</span>
          <span className="text-[#009cde]">Pal</span>
        </span>
        <span className="sr-only">PayPal</span>
      </li>
      <li className={card} title="Discover">
        <span className="flex items-center text-[7.5px] font-bold tracking-tight text-gray-800">
          DISC
          <span className="mx-[0.5px] inline-block h-[7px] w-[7px] rounded-full bg-[#f76f20]" />
          VER
        </span>
        <span className="sr-only">Discover</span>
      </li>
      <li
        className="grid h-7 w-11 place-items-center rounded-md bg-[#2e77bc] shadow-sm ring-1 ring-black/5"
        title="American Express"
      >
        <span className="text-[10px] font-black tracking-tight text-white">AMEX</span>
        <span className="sr-only">American Express</span>
      </li>
    </ul>
  );
}

const HEADING = "font-display text-sm font-bold uppercase tracking-widest";
const LINK = "text-gray-400 transition-colors hover:text-white";

/** Site footer: brand, links, services, contact, trust badges, then copyright / payments / socials. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#05080f] text-gray-400">
      {/* Faint glow along the top edge */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_0%,rgba(45,212,191,0.08),transparent_70%),radial-gradient(ellipse_40%_40%_at_90%_10%,rgba(249,115,22,0.06),transparent_70%)]" />
      </div>

      <motion.div variants={group} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
        {/* ---------------- Main columns ---------------- */}
        <div className="container grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.3fr] lg:gap-10 lg:py-20">
          {/* 1. Brand */}
          <motion.div variants={item}>
            <a href="#home" className="group inline-flex items-center" aria-label="BMC Digital home">
              {/* Light tile behind the (dark) logo so it stands out on the near-black footer */}
              <div className="rounded-2xl bg-gradient-to-br from-white to-slate-100 p-2 shadow-[0_0_22px_-2px_rgba(45,212,191,0.5)] ring-1 ring-teal-300/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_0_30px_0_rgba(45,212,191,0.7)]">
                <Image
                  src="/logo.png"
                  alt="BMC Digital"
                  width={480}
                  height={370}
                  sizes="96px"
                  className="h-14 w-auto object-contain md:h-16"
                />
              </div>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-gray-400">
              <span className="font-semibold text-gray-200">{site.legal.name}</span> is a full-service digital growth
              agency helping ambitious US businesses get found, win trust and convert more customers online.
            </p>
          </motion.div>

          {/* 2. Quick links */}
          <motion.nav variants={item} aria-label="Quick links">
            <h3 className={`${HEADING} text-teal-300`}>Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={LINK}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* 3. What we do */}
          <motion.nav variants={item} aria-label="Services">
            <h3 className={`${HEADING} text-orange-300`}>What We Do</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.title}>
                  <a href="#services" className={LINK}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* 4. Contact — <address> marks this up as the business's contact info */}
          <motion.div variants={item}>
            <h3 className={`${HEADING} text-cyan-300`}>Contact Info</h3>
            <address className="mt-5 not-italic">
              <p className="font-display text-base font-bold tracking-wide text-white">{site.legal.name}</p>
              <ul className="mt-4 space-y-3.5 text-sm">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${LINK} leading-relaxed`}
                  >
                    {site.contact.street}
                    <br />
                    {site.contact.city}, {site.contact.region} {site.contact.postalCode}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                  <a href={site.contact.phoneHref} className="font-medium text-gray-200 transition-colors hover:text-white">
                    {site.contact.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                  <a href={`mailto:${site.contact.email}`} className={`${LINK} break-all`}>
                    {site.contact.email}
                  </a>
                </li>
              </ul>
              <p className="mt-5 border-t border-white/10 pt-4 text-sm text-gray-500">
                EIN: <span className="tabular-nums text-gray-400">{site.legal.ein}</span>
              </p>
            </address>
            <p className="mt-3 text-xs text-gray-500">{site.contact.hours}</p>
          </motion.div>
        </div>

        {/* ---------------- Trust badges ---------------- */}
        <motion.div variants={item} className="border-t border-white/10">
          <div className="container py-10">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              Certified &amp; trusted
            </p>
            <ul className="mt-8 flex flex-wrap items-start justify-center gap-x-6 gap-y-8 sm:gap-x-10 lg:flex-nowrap">
              {trustBadges.map(({ label, sub, seal, icon: Icon, ring, glow, accent }) => (
                <li key={label} className="group flex w-32 flex-col items-center text-center" title={label}>
                  {/* Seal: gradient ring → dark raised disc → dashed inner border → icon + bold text */}
                  <span
                    className="relative grid h-24 w-24 place-items-center rounded-full p-[3px] transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-105"
                    style={{
                      background: `conic-gradient(from 210deg, ${ring.join(", ")})`,
                      boxShadow: `0 0 24px -4px rgba(${glow},0.55), 0 10px 20px -8px rgba(0,0,0,0.8)`,
                    }}
                  >
                    {/* Halo that brightens on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 rounded-full opacity-40 blur-xl transition-opacity duration-300 group-hover:opacity-80"
                      style={{ background: `radial-gradient(circle, rgba(${glow},0.6), transparent 70%)` }}
                    />
                    <span
                      className="relative flex h-full w-full flex-col items-center justify-center rounded-full bg-gradient-to-b from-gray-800 via-gray-900 to-black"
                      style={{
                        boxShadow:
                          "inset 0 2px 3px rgba(255,255,255,0.18), inset 0 -4px 8px rgba(0,0,0,0.7)",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-[5px] rounded-full border border-dashed"
                        style={{ borderColor: `rgba(${glow},0.45)` }}
                      />
                      <Icon
                        className="relative h-7 w-7"
                        style={{ color: accent, filter: `drop-shadow(0 0 6px rgba(${glow},0.7))` }}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span
                        className="relative mt-1 text-[8.5px] font-black uppercase tracking-[0.12em]"
                        style={{ color: accent }}
                      >
                        {seal}
                      </span>
                      {/* Glossy top highlight for a 3D look */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-3 top-1 h-1/3 rounded-full bg-gradient-to-b from-white/15 to-transparent"
                      />
                    </span>
                  </span>
                  <span className="mt-3 text-sm font-bold text-gray-100">{label}</span>
                  <span className="mt-0.5 text-[11px] text-gray-500">{sub}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* ---------------- Bottom bar ---------------- */}
        <motion.div variants={item} className="border-t border-white/10 bg-black/30">
          <div className="container flex flex-col items-center justify-between gap-5 py-6 text-xs lg:flex-row">
            <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-5 lg:text-left">
              <p className="text-gray-400">
                © {year} {site.legal.name}. All Rights Reserved.
              </p>
              <ul className="flex gap-5">
                <li>
                  <Link href="/privacy-policy" className={LINK}>
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-of-service" className={LINK}>
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/refund-policy" className={LINK}>
                    Refund Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
              <PaymentCards />
              <span className="hidden h-6 w-px bg-white/10 sm:block" aria-hidden="true" />
              <SocialIcons />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
