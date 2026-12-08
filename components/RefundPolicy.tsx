"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Ban,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Sections fade in and slide up one after another when the page loads. */
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const eligible = [
  "The service was not completed as agreed.",
  "There was a technical issue caused by our implementation.",
  "You are not satisfied with the service quality (verified by inspection).",
  "Refund requests must be submitted within 30 days of the service date or purchase date.",
];

const nonRefundable = [
  "Damage caused by customer misuse or third-party modifications.",
  "Services already fully completed and approved by the customer.",
  "Subscription fees or third-party provider charges.",
  "Delays caused by weather, building restrictions, or access issues.",
];

const steps = [
  { title: "Contact Us", text: "Via phone or email with your invoice number and reason." },
  { title: "Review", text: "Our team will review the request within 5–7 business days." },
  { title: "Refund", text: "If approved, refund issued to original payment method." },
];

/** Section heading with a small icon tile. */
function SectionHeading({ icon: Icon, tone, children }: { icon: LucideIcon; tone: "teal" | "coral"; children: React.ReactNode }) {
  const tile =
    tone === "teal"
      ? "border-teal-400/30 bg-teal-400/10 text-teal-300"
      : "border-coral-400/30 bg-coral-400/10 text-coral-400";
  return (
    <h2 className="flex items-center gap-3 text-xl font-bold text-white md:text-2xl">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${tile}`}>
        <Icon className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
      </span>
      {children}
    </h2>
  );
}

/** Bullet list with custom icon bullets. */
function IconList({ items, icon: Icon, tone }: { items: string[]; icon: LucideIcon; tone: "teal" | "coral" }) {
  const color = tone === "teal" ? "text-teal-400" : "text-coral-400";
  return (
    <ul className="mt-5 space-y-3.5">
      {items.map((text) => (
        <li key={text} className="flex items-start gap-3 leading-relaxed text-gray-300">
          <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${color}`} strokeWidth={2} aria-hidden="true" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

const CARD =
  "rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md md:p-10";

/** 30-Day Refund Policy page: dark glass layout matching the Privacy Policy and Terms pages. */
export default function RefundPolicy() {
  const { contact, legal } = site;

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#05080f] text-gray-300">
      {/* Background glow + dotted grid */}
      <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-teal-500/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[400px] w-[500px] rounded-full bg-coral-400/10 blur-[120px]"
      />

      {/* Top bar */}
      <header className="border-b border-white/10 bg-black/30 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="font-display text-lg font-bold tracking-tight text-white">
            {site.shortName}
            <span className="text-teal-400">.</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </header>

      <motion.main variants={container} initial="hidden" animate="show" className="container max-w-3xl py-16 md:py-24">
        {/* ---------- Hero ---------- */}
        <motion.div variants={item}>
          <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Customer satisfaction is our top priority
          </p>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight md:text-6xl">
            <span className="bg-gradient-to-r from-teal-300 via-cyan-400 to-coral-400 bg-clip-text text-transparent [filter:drop-shadow(0_0_24px_rgba(34,211,238,0.3))]">
              30-Day Refund Policy
            </span>
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-gray-300">
            At {legal.name} ({site.name}), customer satisfaction is our priority. We offer a 30-day refund policy on
            eligible services and products.
          </p>
        </motion.div>

        <div className="mt-12 space-y-6">
          {/* ---------- Eligibility ---------- */}
          <motion.section variants={item} className={CARD}>
            <SectionHeading icon={CheckCircle2} tone="teal">
              Eligibility for Refund
            </SectionHeading>
            <p className="mt-4 text-gray-400">You may request a refund if:</p>
            <IconList items={eligible} icon={CheckCircle2} tone="teal" />
          </motion.section>

          {/* ---------- Non-refundable ---------- */}
          <motion.section variants={item} className={CARD}>
            <SectionHeading icon={Ban} tone="coral">
              Non-Refundable Situations
            </SectionHeading>
            <p className="mt-4 text-gray-400">
              Refunds will <strong className="font-semibold text-coral-400">NOT</strong> be issued for:
            </p>
            <IconList items={nonRefundable} icon={XCircle} tone="coral" />
          </motion.section>

          {/* ---------- Process ---------- */}
          <motion.section variants={item} className={CARD}>
            <SectionHeading icon={RotateCcw} tone="teal">
              Refund Process
            </SectionHeading>
            <ol className="relative mt-7 space-y-6">
              {/* Connecting line behind the numbers */}
              <span
                className="absolute bottom-5 left-5 top-5 w-px bg-gradient-to-b from-teal-400/50 via-cyan-400/30 to-coral-400/50"
                aria-hidden="true"
              />
              {steps.map((step, i) => (
                <li key={step.title} className="relative flex items-start gap-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-400 to-cyan-600 font-display text-sm font-bold text-white shadow-[0_0_20px_-4px_rgba(45,212,191,0.7)] ring-4 ring-[#05080f]">
                    {i + 1}
                  </span>
                  <p className="pt-2 leading-relaxed text-gray-300">
                    <span className="font-semibold text-white">{step.title}:</span> {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </motion.section>

          {/* ---------- Processing time ---------- */}
          <motion.section variants={item} className={CARD}>
            <SectionHeading icon={Clock} tone="coral">
              Processing Time
            </SectionHeading>
            <p className="mt-4 leading-relaxed text-gray-300">
              Approved refunds may take <span className="font-semibold text-white">7–14 business days</span> to appear
              depending on your bank or payment provider.
            </p>
          </motion.section>

          {/* ---------- Contact ---------- */}
          <motion.section variants={item} className={CARD}>
            <SectionHeading icon={Mail} tone="teal">
              Contact for Refunds
            </SectionHeading>
            <p className="mt-5 font-display font-bold tracking-wide text-white">{legal.name}</p>
            <ul className="mt-4 space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                {contact.address}
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                <span>
                  Email:{" "}
                  <a href={`mailto:${contact.email}`} className="text-teal-300 transition-colors hover:text-coral-400">
                    {contact.email}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal-400" aria-hidden="true" />
                <span>
                  Phone:{" "}
                  <a href={contact.phoneHref} className="text-teal-300 transition-colors hover:text-coral-400">
                    {contact.phone}
                  </a>
                </span>
              </li>
            </ul>
          </motion.section>
        </div>

        {/* ---------- CTA ---------- */}
        <motion.div variants={item} className="mt-14 flex justify-center">
          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-coral-400 to-coral-600 px-10 py-4 font-display text-base font-bold text-white shadow-[0_0_30px_-6px_rgba(255,122,69,0.7)] ring-1 ring-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_45px_-4px_rgba(255,122,69,0.9)]"
          >
            Contact Us for Refund
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </motion.div>
      </motion.main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {legal.name}. All Rights Reserved.
      </footer>
    </div>
  );
}
