import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { site } from "@/lib/site";

export type LegalSection = { heading: string; body: string[] };

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

/** Shared dark, premium layout for the Privacy Policy and Terms of Service pages. */
export default function LegalPage({ eyebrow, title, intro, updated, sections }: Props) {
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

      <main className="container max-w-3xl py-16 md:py-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">
          {eyebrow}
        </p>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
          <span className="text-gradient">{title}</span>
        </h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: {updated}</p>
        <p className="mt-8 text-lg leading-relaxed text-gray-300">{intro}</p>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur md:p-10">
          {sections.map(({ heading, body }, i) => (
            <section key={heading} className={i > 0 ? "mt-10 border-t border-white/10 pt-10" : ""}>
              <h2 className="flex items-baseline gap-3 text-xl font-bold text-white">
                <span className="font-display text-sm tabular-nums text-teal-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {heading}
              </h2>
              {body.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 leading-relaxed text-gray-400">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center gap-4 text-center">
          <p className="text-sm text-gray-500">
            Questions? Contact us at{" "}
            <a href={`mailto:${site.contact.email}`} className="text-teal-300 hover:text-teal-200">
              {site.contact.email}
            </a>
            .
          </p>
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-teal-400 to-teal-600 px-10 py-4 font-display text-base font-bold text-white shadow-[0_0_30px_-6px_rgba(45,212,191,0.7)] ring-1 ring-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_45px_-4px_rgba(45,212,191,0.9)]"
          >
            <CheckCircle2 className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
            I Agree
          </Link>
        </div>
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} {site.legal.name}. All Rights Reserved.
      </footer>
    </div>
  );
}
