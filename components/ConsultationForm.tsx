"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/lib/site";
import { MESSAGE_MAX, validateConsultation, type ConsultationData, type FieldErrors } from "@/lib/validation";
import LoopingHeadline, { type HeadlineWord } from "./ui/LoopingHeadline";

/**
 * Submissions go to Netlify Forms. Netlify learns the "contact" form's fields from
 * public/__forms.html at deploy time; keep that file's field names in sync with the body below.
 */
const NETLIFY_FORM_NAME = "contact";

const EASE = [0.22, 1, 0.36, 1] as const;

const initialData: ConsultationData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
  smsConsent: false,
};

type Status = "idle" | "submitting" | "success" | "error";
type TextField = Exclude<keyof ConsultationData, "smsConsent">;

/** "Let's map out your next stage of growth" — "next stage of growth" in a teal → blue ramp
 *  (one gradient step per word so it reads as a single sweep). */
const GLOW = "[filter:drop-shadow(0_0_22px_rgba(34,211,238,0.35))]";
const grad = (from: string, to: string) => `bg-gradient-to-r ${from} ${to} bg-clip-text text-transparent ${GLOW}`;
const contactHeadline: HeadlineWord[] = [
  { text: "Let's", className: "text-white" },
  { text: "map", className: "text-white" },
  { text: "out", className: "text-white" },
  { text: "your", className: "text-white" },
  { text: "next", className: grad("from-teal-300", "to-teal-400") },
  { text: "stage", className: grad("from-teal-400", "to-cyan-400") },
  { text: "of", className: grad("from-cyan-400", "to-sky-400") },
  { text: "growth", className: grad("from-sky-400", "to-blue-500") },
];

/** Dark input: teal border + ring on focus, red when invalid. Left padding leaves room for the icon. */
const INPUT =
  "peer w-full rounded-xl border bg-[#0a0f18] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-gray-500 transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-offset-0 sm:text-base";
const INPUT_OK = "border-white/10 hover:border-white/20 focus:border-teal-400 focus:ring-teal-400";
const INPUT_ERR = "border-red-400/70 focus:border-red-400 focus:ring-red-400";
/** Icon inside the field; sits after the input in the DOM so `peer-focus` can light it up. */
const ICON =
  "pointer-events-none absolute left-4 h-[18px] w-[18px] text-gray-500 transition-colors duration-200 peer-focus:text-teal-300";

export default function ConsultationForm() {
  const [data, setData] = useState<ConsultationData>(initialData);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ConsultationData, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState(""); // hidden anti-spam field

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = type === "checkbox" && (e.target as HTMLInputElement).checked;
    const next = { ...data, [name]: type === "checkbox" ? checked : value };
    setData(next);
    // Re-validate a field live once the user has interacted with it
    if (touched[name as keyof ConsultationData]) setErrors(validateConsultation(next));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validateConsultation(data));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateConsultation(data);
    setErrors(found);
    setTouched({ firstName: true, lastName: true, email: true, phone: true, message: true });

    if (Object.keys(found).length > 0) {
      // Move focus to the first invalid field for keyboard / screen-reader users
      const first = Object.keys(found)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    if (honeypot) return; // silently drop bots

    setStatus("submitting");
    try {
      const body = new URLSearchParams({
        "form-name": NETLIFY_FORM_NAME,
        name: `${data.firstName} ${data.lastName}`.trim(),
        email: data.email,
        phone: data.phone,
        message: data.message,
        smsConsent: data.smsConsent ? "Yes" : "No",
        // Keep a record of when SMS consent was given, for compliance.
        smsConsentAt: data.smsConsent ? new Date().toISOString() : "",
      });
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
      setData(initialData);
      setTouched({});
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  /** Labelled field with a leading icon and an inline error message. */
  const field = (
    name: TextField,
    label: string,
    icon: LucideIcon,
    opts: { type?: string; autoComplete?: string; placeholder: string; required?: boolean; multiline?: boolean },
  ) => {
    const Icon = icon;
    const error = touched[name] ? errors[name] : undefined;
    const common = {
      id: `field-${name}`,
      name,
      placeholder: opts.placeholder,
      value: data[name],
      onChange: handleChange,
      onBlur: handleBlur,
      "aria-invalid": !!error,
      "aria-describedby": error ? `error-${name}` : undefined,
      className: `${INPUT} ${error ? INPUT_ERR : INPUT_OK}`,
    };
    return (
      <div>
        <label htmlFor={`field-${name}`} className="mb-2 block text-sm font-semibold text-gray-200">
          {label}{" "}
          {opts.required === false ? (
            <span className="font-normal text-gray-500">(optional)</span>
          ) : (
            <span className="text-orange-400">*</span>
          )}
        </label>
        <div className={`relative flex ${opts.multiline ? "items-start" : "items-center"}`}>
          {opts.multiline ? (
            <textarea {...common} rows={4} maxLength={MESSAGE_MAX} className={`${common.className} resize-y`} />
          ) : (
            <input {...common} type={opts.type ?? "text"} autoComplete={opts.autoComplete} />
          )}
          <Icon className={`${ICON} ${opts.multiline ? "top-4" : ""}`} aria-hidden="true" />
        </div>
        {error && (
          <p id={`error-${name}`} className="mt-1.5 text-xs font-medium text-red-300">
            {error}
          </p>
        )}
      </div>
    );
  };

  const contactItems = [
    { icon: Phone, label: "Call us", value: site.contact.phone, href: site.contact.phoneHref },
    { icon: Mail, label: "Email us", value: site.contact.email, href: `mailto:${site.contact.email}` },
    {
      icon: MapPin,
      label: "Visit us",
      value: `${site.contact.street}, ${site.contact.city}, ${site.contact.region} ${site.contact.postalCode}`,
      // Opens the address in Google Maps
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.contact.address)}`,
      external: true,
    },
  ];

  return (
    <motion.section
      id="contact"
      // Whole section fades in as it scrolls into view
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.8 }}
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#071225] via-[#0a0f18] to-[#06111F] py-24 md:py-32"
    >
      {/* Background: glows + faint grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(45,212,191,0.14),transparent_70%),radial-gradient(ellipse_40%_40%_at_90%_80%,rgba(59,130,246,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,197,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,197,255,0.04)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
        <motion.div
          className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-teal-500/10 blur-[120px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Stacked on mobile/tablet; text left + form right on desktop */}
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
        {/* ---------- Left: heading, paragraph, contact details (fades in from the left) ---------- */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="lg:pt-6"
        >
          <span className="eyebrow bg-white/5 text-teal-200 ring-1 ring-white/10">Free consultation</span>
          {/* Builds word by word, holds 4s, fades out, loops (starts when scrolled into view) */}
          <LoopingHeadline
            words={contactHeadline}
            className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl"
          />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-300 lg:text-lg">
            Tell us a little about yourself and a strategist will reach out to book a no-obligation 30-minute call.
            You&apos;ll leave with at least three actionable ideas — whether you hire us or not.
          </p>

          {/* Business contact details */}
          <address className="mt-10 not-italic">
            <p className="font-display text-sm font-bold uppercase tracking-widest text-gray-400">
              {site.legal.name}
            </p>
            <ul className="mt-4 grid gap-3 md:grid-cols-3 lg:grid-cols-1">
              {contactItems.map(({ icon: Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-teal-400/40 hover:bg-white/[0.08]"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/25 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wider text-gray-500">{label}</span>
                      <span className="mt-0.5 block break-words text-sm font-medium leading-relaxed text-white transition-colors group-hover:text-teal-300">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </motion.div>

        {/* ---------- Right: form card (fades in from the right, just after the text) ---------- */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="relative"
        >
          {/* Soft glow behind the card */}
          <div
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-teal-500/20 via-transparent to-blue-600/20 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] backdrop-blur-md sm:p-8">
            {/* Top hairline highlight */}
            <div
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/50 to-transparent"
              aria-hidden="true"
            />

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="py-12 text-center"
                  role="status"
                >
                  {/* Check pops in with a glow */}
                  <motion.span
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                    className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/40 shadow-[0_0_40px_-4px_rgba(20,184,166,0.6)]"
                  >
                    <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
                  </motion.span>
                  <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl">Thank you! We will contact you shortly.</h3>
                  <p className="mx-auto mt-3 max-w-sm leading-relaxed text-gray-300">
                    A member of our team will be in touch within one business day to schedule your call.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-8 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-teal-400/50 hover:bg-white/10"
                  >
                    Send another request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  name="contact"
                  data-netlify="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  aria-busy={status === "submitting"}
                  className="space-y-5"
                >
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-white sm:text-2xl">Book your free consultation</h3>
                    <p className="mt-1 text-sm text-gray-400">Takes less than a minute.</p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    {field("firstName", "First name", User, { autoComplete: "given-name", placeholder: "Alex" })}
                    {field("lastName", "Last name", User, { autoComplete: "family-name", placeholder: "Morgan" })}
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    {field("email", "Email address", Mail, {
                      type: "email",
                      autoComplete: "email",
                      placeholder: "you@company.com",
                    })}
                    {field("phone", "Phone number", Phone, {
                      type: "tel",
                      autoComplete: "tel",
                      placeholder: "(555) 123-4567",
                    })}
                  </div>
                  {field("message", "Tell us about your project", MessageSquare, {
                    placeholder: "What are your goals? Any deadlines or budget in mind?",
                    required: false,
                    multiline: true,
                  })}

                  {/* Honeypot — hidden from humans, bots tend to fill it in */}
                  <div className="hidden" aria-hidden="true">
                    <label>
                      Leave this empty
                      <input
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </label>
                  </div>

                  {/* SMS consent — optional; consent must never be a condition of service */}
                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#0a0f18]/60 p-4">
                    <input
                      type="checkbox"
                      name="smsConsent"
                      checked={data.smsConsent}
                      onChange={handleChange}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-teal-500"
                    />
                    <span className="text-xs leading-relaxed text-gray-400">
                      <span className="font-semibold text-gray-200">Yes, text me.</span> By checking this box, I
                      agree to receive SMS messages from {site.name} about my enquiry, appointment reminders and
                      occasional marketing offers at the number provided. Consent is not a condition of purchase.
                      Message frequency varies. Message &amp; data rates may apply. Reply STOP to opt out or HELP
                      for help at any time. See our{" "}
                      <a href="#" className="underline hover:text-teal-300">
                        Privacy Policy
                      </a>{" "}
                      and{" "}
                      <a href="#" className="underline hover:text-teal-300">
                        Terms
                      </a>
                      .
                    </span>
                  </label>

                  {status === "error" && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-200"
                    >
                      Something went wrong sending your request. Please try again, or call us on{" "}
                      {site.contact.phone}.
                    </p>
                  )}

                  {/* Submit: big gradient pill; spinner while sending */}
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-teal-400 to-blue-500 py-4 text-base font-bold text-white shadow-[0_0_24px_-8px_rgba(20,184,166,0.6)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(20,184,166,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0f18] disabled:cursor-wait disabled:hover:scale-100 sm:text-lg"
                  >
                    {/* Light sweep on hover */}
                    <span
                      className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[400%]"
                      aria-hidden="true"
                    />
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      <>
                        Get My Free Consultation
                        <ArrowRight
                          className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                  <p className="flex items-center justify-center gap-1.5 text-center text-xs text-gray-500">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" /> We respect your privacy. Your details are
                    never sold or shared.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
}
