/**
 * All page copy lives here so non-developers can edit content
 * without touching component markup. Every string is original placeholder text.
 */
import {
  Aperture,
  Award,
  Boxes,
  Cpu,
  Globe,
  Diamond,
  Gem,
  Hexagon,
  Layers3,
  Mountain,
  Orbit,
  LayoutGrid,
  Megaphone,
  Search,
  Target,
  TrendingUp,
  Settings2,
  Code,
  Share2,
  Layers,
  PenTool,
  Mail,
  FileText,
  type LucideIcon,
} from "lucide-react";

/* -------------------------------- Top bar --------------------------------- */
// Phrases that scroll in the marquee above the header.
export const topBarPhrases = [
  "Web development agency USA",
  "Graphics and Social media marketing agency USA",
  "Expert SEO agency USA",
  "Meta and Google Advertising agency USA",
  "Expert App and software Development agency USA",
];

/* ---------------------------------- Hero ---------------------------------- */
export const heroStats = [
  { value: "4.9/5", label: "average client rating" },
  { value: "120+", label: "campaigns launched" },
  { value: "3.2×", label: "median ROI uplift" },
];

/* ------------------------------- Trust bar -------------------------------- */
// Fictional placeholder brands — replace with real clients before launch.
// `icon` is shown as the logo. To use a real logo instead, put the file in public/images/
// and set `logo: "/images/your-logo.png"` — the trust bar then renders it with next/image.
export type ClientLogo = { name: string; icon: LucideIcon; logo?: string };

export const clientLogos: ClientLogo[] = [
  { name: "Northwind", icon: Orbit },
  { name: "Lumen & Co", icon: Aperture },
  { name: "Brightfold", icon: Layers3 },
  { name: "Quarry Labs", icon: Boxes },
  { name: "Halcyon", icon: Hexagon },
  { name: "Ridgeway", icon: Mountain },
  { name: "Oakstone", icon: Gem },
  { name: "Pixelforge", icon: Diamond },
];

/* --------------------------- Services overview ---------------------------- */
export type Pillar = { icon: LucideIcon; title: string; description: string };

export const pillars: Pillar[] = [
  {
    icon: Target,
    title: "Result-Driven Strategies",
    description:
      "Every plan starts with a target you can measure — leads, sales or bookings — and works backwards from there.",
  },
  {
    icon: Settings2,
    title: "Personalized Services",
    description:
      "No cookie-cutter packages. We shape each roadmap around your market, budget and stage of growth.",
  },
  {
    icon: TrendingUp,
    title: "Optimized Growth",
    description:
      "We test, measure and refine continuously so your marketing gets sharper and cheaper over time.",
  },
  {
    icon: LayoutGrid,
    title: "All Solutions Under One Roof",
    description:
      "Strategy, design, development and media buying from one coordinated team — one point of contact.",
  },
];

/* ---------------------------- Detailed services --------------------------- */
/** Accent colour for a service card's icon, glow and hover border (see ACCENTS in DetailedServices.tsx). */
export type ServiceAccent = "cyan" | "blue" | "fuchsia" | "orange" | "indigo" | "rose" | "amber" | "emerald";

export type Service = {
  icon: LucideIcon;
  title: string;
  accent: ServiceAccent;
  /** 1–2 lines: the cards are compact. */
  description: string;
  /** 3 short feature tags. */
  items: string[];
  /** Full paragraph shown in the modal when the card is clicked. */
  details: string;
};

export const services: Service[] = [
  {
    icon: Search,
    title: "SEO Services",
    accent: "cyan",
    description: "Climb the rankings and turn organic search into a compounding revenue stream.",
    items: ["Technical audits", "Local & map-pack SEO", "Content & links"],
    details:
      "Dominate search engine rankings and turn organic traffic into a reliable, compounding revenue stream. Our SEO experts don't just chase keywords; we build comprehensive strategies that include deep technical site audits, authoritative link building, and local search optimization. We ensure your business is seen by high-intent buyers exactly when they are searching for your services, significantly lowering your overall customer acquisition costs.",
  },
  {
    icon: Code,
    title: "Web Development",
    accent: "blue",
    description: "Lightning-fast, responsive websites built to rank well and convert.",
    items: ["Business websites", "Landing pages", "Core Web Vitals"],
    details:
      "Your website is the digital headquarters of your business. We engineer lightning-fast, fully responsive, and conversion-optimized websites using modern frameworks like Next.js and React. We focus heavily on Core Web Vitals and user experience, ensuring your site not only looks stunning but also ranks higher on Google and seamlessly guides visitors toward making a purchase or inquiry.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    accent: "fuchsia",
    description: "Scroll-stopping content that grows a loyal, engaged community.",
    items: ["Content calendars", "Community management", "Influencer partnerships"],
    details:
      "Build a loyal, engaged community around your brand. We craft compelling narratives and scroll-stopping content that positions your business as an industry leader. From strategic content calendars and active community management to influencer partnerships, we turn passive followers into active brand advocates who drive word-of-mouth growth and direct sales.",
  },
  {
    icon: Megaphone,
    title: "Paid Advertising",
    accent: "orange",
    description: "Data-led Google, Meta and TikTok campaigns, optimized daily for ROAS.",
    items: ["Google & Microsoft Ads", "Meta & TikTok", "Retargeting funnels"],
    details:
      "Stop wasting budget on ads that don't convert. Our data-led campaigns across Google, Meta, and TikTok are meticulously optimized daily to lower your cost per acquisition. We build high-converting funnels, utilize advanced retargeting strategies, and constantly A/B test creatives to ensure maximum return on ad spend (ROAS) for every dollar you invest.",
  },
  {
    icon: Layers,
    title: "Full-Stack Development",
    accent: "indigo",
    description: "Scalable web apps, portals and integrations that streamline operations.",
    items: ["Custom web apps", "API & CRM integrations", "E-commerce platforms"],
    details:
      "Custom software solutions built to scale with your business. We develop robust web applications, seamless API integrations, and enterprise-grade portals that streamline your operations and enhance user experience. Whether you need a custom CRM or a complex e-commerce platform, our full-stack team delivers secure, maintainable code that grows with your company.",
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    accent: "rose",
    description: "Brand identities and creatives that communicate your value instantly.",
    items: ["Logo & brand identity", "Ad & social creatives", "Print & pitch decks"],
    details:
      "Make an unforgettable first impression. Our creative team designs stunning visual identities, compelling ad creatives, and professional pitch collateral that instantly communicate your brand's value and authority. We combine aesthetics with psychology to create designs that don't just look beautiful, but actively persuade your target audience to take action.",
  },
  {
    icon: Mail,
    title: "Email Marketing & Automation",
    accent: "amber",
    description: "Personalized, automated flows that nurture leads and drive repeat sales.",
    items: ["Welcome & nurture flows", "Newsletters", "Cart recovery"],
    details:
      "Nurture leads and turn them into loyal customers with hyper-personalized email sequences. We build automated flows that engage your audience, recover abandoned carts, and drive repeat sales on autopilot. From welcome sequences to re-engagement campaigns, we ensure your brand stays top-of-mind and your subscribers stay excited to open your emails.",
  },
  {
    icon: FileText,
    title: "Content Writing & Copywriting",
    accent: "emerald",
    description: "SEO-optimized copy that builds authority and compels action.",
    items: ["Blogs & articles", "Landing page copy", "Long-form whitepapers"],
    details:
      "Words sell. Our expert copywriters craft compelling, SEO-optimized content that speaks directly to your ideal customer's pain points. Whether it's high-converting landing page copy, in-depth technical whitepapers, or engaging blog posts, we establish your authority in the industry and compel readers to take immediate action.",
  },
];

/* ------------------------------ Service areas ----------------------------- */
// US service hubs shown in the Service Areas section — replace with the areas you actually serve.
export const regions = [
  { name: "New York, NY", detail: "East Coast Hub" },
  { name: "Los Angeles, CA", detail: "West Coast Hub" },
  { name: "Chicago, IL", detail: "Midwest Hub" },
  { name: "Houston, TX", detail: "South Hub" },
  { name: "Miami, FL", detail: "Southeast Hub" },
  { name: "San Francisco, CA", detail: "Tech & Innovation Hub" },
  { name: "Seattle, WA", detail: "Pacific Northwest Hub" },
  { name: "Austin, TX", detail: "Growing Tech Hub" },
  { name: "Boston, MA", detail: "East Coast Education Hub" },
  { name: "Atlanta, GA", detail: "Southeast Business Hub" },
  { name: "Phoenix, AZ", detail: "Southwest Growth Hub" },
];

/* -------------------------------- Locations ------------------------------- */
// Cities shown in the Locations section. Add, remove or reorder freely —
// the strip wraps automatically onto extra lines on smaller screens.
/**
 * "Proudly serving" strip: the 11 Service Areas hubs (`regions`, above) plus 4 more, so the two
 * lists always agree. Add a city to `regions` and it appears in both sections.
 */
export const locations = [
  ...regions,
  { name: "Denver, CO", detail: "Mountain Region Hub" },
  { name: "Dallas, TX", detail: "Southern Business Hub" },
  { name: "Philadelphia, PA", detail: "Northeast Hub" },
  { name: "San Diego, CA", detail: "Southern California Hub" },
];

/* --------------------------------- About ---------------------------------- */
export const aboutPoints = [
  "A dedicated strategist who knows your business by name",
  "Transparent monthly reporting in plain English",
  "Month-to-month flexibility — we earn your renewal",
];

/* --------------------------------- Stats ---------------------------------- */
export const stats = [
  { icon: Globe, value: 85, suffix: "+", label: "Global Partners" },
  { icon: Award, value: 640, suffix: "+", label: "Success Stories" },
  { icon: Cpu, value: 45, suffix: "+", label: "Tech Experts" },
];

/* ----------------------------- Success ratios ----------------------------- */
// ⚠️ Placeholder figures — replace with your own verified results before launch.
export const successRatios = [
  { label: "SEO", value: 96 },
  { label: "Social Media Marketing", value: 91 },
  { label: "Lead Generation", value: 94 },
  { label: "Web Development", value: 98 },
  { label: "Paid Ads", value: 93 },
];

/* ---------------------------------- FAQ ----------------------------------- */
export const faqs = [
  {
    question: "What does a digital marketing agency actually do for my business?",
    answer:
      "We act as your outsourced growth team. That means figuring out where your best customers spend time online, then using the right mix of search, social, paid ads and your website to reach them — and tracking every step so you can see exactly what your budget is producing.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "Most clients notice early movement — better rankings for long-tail terms and more impressions — within 6 to 10 weeks. Meaningful traffic and lead growth usually builds between months 3 and 6, depending on your competition, site health and how much content we're publishing.",
  },
  {
    question: "How is your pricing structured?",
    answer:
      "We offer monthly retainers for ongoing services like SEO, social and ad management, and fixed-price quotes for projects such as websites or brand identities. After a free consultation you'll receive a written proposal with clear deliverables — no hidden fees and no long lock-in contracts.",
  },
  {
    question: "Which industries do you work with?",
    answer:
      "We've delivered campaigns for home services, healthcare clinics, legal practices, e-commerce stores, SaaS start-ups, real estate and hospitality. If you sell something people search for, we can almost certainly help you sell more of it.",
  },
  {
    question: "How do I get started?",
    answer:
      "Fill in the consultation form below or give us a call. We'll book a 30-minute discovery session, review your current marketing, and come back within a few working days with a tailored plan and quote. If it's a fit, onboarding typically takes about a week.",
  },
];

/* ------------------------------ Testimonials ------------------------------ */
// Placeholder reviews — replace with genuine, attributable client feedback before launch.
export const testimonials = [
  {
    name: "Jordan M.",
    role: "Owner, Home Services Company",
    rating: 5,
    quote:
      "Within four months our phone was ringing from Google instead of us chasing referrals. The team explains everything clearly and the monthly reports are genuinely useful.",
  },
  {
    name: "Priya S.",
    role: "Marketing Lead, E-commerce Brand",
    rating: 5,
    quote:
      "They rebuilt our store and restructured our ad accounts at the same time. Conversion rate went up, cost per sale went down, and we finally have one partner instead of three.",
  },
  {
    name: "Daniel R.",
    role: "Founder, SaaS Start-up",
    rating: 5,
    quote:
      "Fast, responsive and refreshingly honest about what would and wouldn't work for our budget. Our demo bookings doubled after the new landing pages went live.",
  },
];
