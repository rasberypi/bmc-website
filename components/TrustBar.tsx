import Image from "next/image";
import { clientLogos, type ClientLogo } from "@/lib/data";

/**
 * Each set repeats the client list twice so a single set is always wider than the screen,
 * even on very large monitors; otherwise empty space would show before the loop restarts.
 */
const REPEATS_PER_SET = 2;

/** One client: logo (image if provided, otherwise its icon) + name. */
function ClientItem({ client }: { client: ClientLogo }) {
  const Icon = client.icon;
  return (
    // Spacing is padding on every item (not a gap between items), so the space after the last
    // item of one set is identical to every other space, which keeps the loop seamless.
    <li className="group flex shrink-0 items-center gap-3 px-6 sm:px-10">
      {client.logo ? (
        <Image
          src={client.logo}
          alt=""
          width={28}
          height={28}
          className="h-7 w-7 object-contain opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        />
      ) : (
        <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-teal-300/70 transition-all duration-300 group-hover:border-teal-300/40 group-hover:bg-teal-400/10 group-hover:text-teal-300">
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
      )}
      <span className="whitespace-nowrap font-display text-lg font-bold tracking-tight text-white/70 transition-colors duration-300 group-hover:text-white sm:text-xl">
        {client.name}
      </span>
    </li>
  );
}

/** A full set of client items. The second copy is hidden from screen readers. */
function ClientSet({ hidden = false }: { hidden?: boolean }) {
  const items = Array.from({ length: REPEATS_PER_SET }, () => clientLogos).flat();
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((client, i) => (
        <ClientItem key={`${client.name}-${i}`} client={client} />
      ))}
    </ul>
  );
}

/**
 * "Trusted by" bar: an infinite right-to-left marquee of client logos and names.
 * The track holds two identical sets; the `marquee` keyframes (app/globals.css) slide it
 * left by exactly one set (-50%) and restart, so the loop never shows a gap or a jump.
 * Hovering pauses it.
 */
export default function TrustBar() {
  return (
    <section
      id="clients"
      aria-label="Our clients"
      className="relative overflow-hidden border-y border-white/10 bg-gradient-to-r from-[#0a0f18] via-[#111827] to-[#0a0f18] py-12 md:py-14"
    >
      {/* Faint glow line along the top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/30 to-transparent"
        aria-hidden="true"
      />

      <p className="container text-center text-sm font-semibold uppercase tracking-widest text-gray-400">
        Trusted by 350+ businesses — from local start-ups to national brands
      </p>

      {/* Edges fade out so items glide in and out instead of being cut off */}
      <div className="relative mt-9 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-logos hover:[animation-play-state:paused]">
          <ClientSet />
          <ClientSet hidden />
        </div>
      </div>
    </section>
  );
}
