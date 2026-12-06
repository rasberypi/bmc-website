import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  /** Use light text when the section has a dark background */
  dark?: boolean;
};

/** Consistent eyebrow + heading + intro block used at the top of each section. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      <span className={dark ? "eyebrow bg-white/10 text-teal-200" : "eyebrow"}>{eyebrow}</span>
      <h2
        className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl ${
          dark ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-navy-200" : "text-navy-500"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
