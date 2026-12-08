import { Sparkles } from "lucide-react";
import { topBarPhrases } from "@/lib/data";

/**
 * One full copy of the phrases, each followed by a sparkle separator.
 * The ticker renders two copies back to back; the second is hidden from screen readers.
 */
function PhraseSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {topBarPhrases.map((phrase) => (
        <li key={phrase} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-xs font-semibold tracking-wide text-amber-50 sm:text-sm">{phrase}</span>
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Sleek notification bar above the navigation: a continuous right-to-left ticker of
 * `topBarPhrases`. The track holds two identical sets; the `marquee` keyframes
 * (app/globals.css) slide it by -50%, i.e. exactly one set, so the loop is seamless.
 * Hover pauses it; "reduce motion" stops it.
 */
export default function TopBar() {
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

      {/* Fixed height (h-5) keeps the bar at 36px; edges fade so phrases glide in and out */}
      <div className="relative flex h-5 items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max animate-ticker hover:[animation-play-state:paused] motion-reduce:animate-none">
          <PhraseSet />
          <PhraseSet hidden />
        </div>
      </div>
    </div>
  );
}
