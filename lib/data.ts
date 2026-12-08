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
  /** Short name used in the navbar mega menu. */
  menuTitle: string;
  /** URL-safe id, e.g. used by the mega menu to open this service's details. */
  slug: string;
  accent: ServiceAccent;
  /** 1–2 lines: the cards are compact. */
  description: string;
  /** 3–4 sub-services listed beside the service in the navbar mega menu. */
  subServices: string[];
  /** 5 key features: shown on the card and in the modal. */
  items: string[];
  /** Full 3–4 sentence paragraph shown in the modal when the card is clicked. */
  details: string;
};

/**
 * Window event the navbar mega menu fires to open a service's detail modal.
 * `detail` is the service's slug. DetailedServices listens for it.
 */
export const OPEN_SERVICE_EVENT = "bmc:open-service";

export const services: Service[] = [
  {
    icon: Search,
    title: "SEO Services",
    menuTitle: "SEO",
    slug: "seo",
    accent: "cyan",
    description: "Climb the rankings and turn organic search into a compounding revenue stream.",
    subServices: ["Local SEO", "Technical SEO", "On-Page SEO", "Link Building"],
    items: [
      "In-depth technical SEO audits",
      "Local SEO & Google Business Profile",
      "Keyword research & on-page optimization",
      "Authoritative, white-hat link building",
      "Monthly ranking & traffic reporting",
    ],
    details:
      "Dominate Google and turn organic search into a reliable, compounding source of revenue for your US business. Our SEO specialists start with a full technical audit, then build a strategy around the keywords your highest-intent buyers actually search for in your city, state or nationwide market. We combine on-page optimization, Google Business Profile management and authoritative link building to lift you into the map pack and the top organic results. Every month you get clear reporting on rankings, traffic and leads, so you can see exactly how SEO is lowering your customer acquisition cost.",
  },
  {
    icon: Code,
    title: "Web Development",
    menuTitle: "Web Development",
    slug: "web-development",
    accent: "blue",
    description: "Lightning-fast, responsive websites built to rank well and convert.",
    subServices: ["Business Websites", "Landing Pages", "WordPress & CMS", "Website Redesign"],
    items: [
      "Custom, mobile-first business websites",
      "High-converting landing pages",
      "Core Web Vitals & speed optimization",
      "SEO-ready site structure from day one",
      "ADA-friendly, accessible design",
    ],
    details:
      "Your website is the digital headquarters of your business, and for most American customers it is the first impression you make. We design and engineer lightning-fast, fully responsive websites with modern frameworks like Next.js and React, or on an easy-to-edit CMS if your team wants to manage content in-house. Every build is optimized for Core Web Vitals, accessibility and search from day one, so it ranks well and works for every visitor. Most importantly, we structure each page to guide visitors toward a call, a booking or a purchase, turning traffic into measurable revenue.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    menuTitle: "Social Media Marketing",
    slug: "social-media-marketing",
    accent: "fuchsia",
    description: "Scroll-stopping content that grows a loyal, engaged community.",
    subServices: ["Content Creation", "Community Management", "Influencer Marketing", "Social Strategy"],
    items: [
      "Platform-specific social strategy",
      "Monthly content calendars & creation",
      "Short-form video for Reels & TikTok",
      "Community management & engagement",
      "Influencer & creator partnerships",
    ],
    details:
      "Build a loyal, engaged community around your brand on the platforms your US customers use every day, from Instagram and Facebook to TikTok and LinkedIn. We craft a platform-specific strategy, then produce scroll-stopping posts and short-form video that position your business as the trusted name in your industry. Our team manages your community daily, responding to comments and messages so no lead goes cold. With influencer partnerships and clear monthly reporting, we turn passive followers into brand advocates who drive referrals and direct sales.",
  },
  {
    icon: Megaphone,
    title: "Paid Advertising",
    menuTitle: "Paid Advertising",
    slug: "paid-advertising",
    accent: "orange",
    description: "Data-led Google, Meta and TikTok campaigns, optimized daily for ROAS.",
    subServices: ["Google Ads", "Meta Ads", "TikTok Ads", "Retargeting"],
    items: [
      "Google Search, Shopping & Performance Max",
      "Meta (Facebook & Instagram) campaigns",
      "TikTok & YouTube video ads",
      "Retargeting & full-funnel strategy",
      "Conversion tracking & A/B testing",
    ],
    details:
      "Stop wasting budget on ads that don't convert. We plan, launch and manage data-led campaigns across Google, Microsoft, Meta, TikTok and YouTube, targeting the exact US audiences, regions and buying stages that matter to your business. Every account is set up with accurate conversion tracking, so decisions are based on real leads and sales rather than clicks. We optimize bids, audiences and creatives continuously and A/B test relentlessly, so your return on ad spend keeps improving month after month.",
  },
  {
    icon: Layers,
    title: "Full-Stack Development",
    menuTitle: "Full-Stack Development",
    slug: "full-stack-development",
    accent: "indigo",
    description: "Scalable web apps, portals and integrations that streamline operations.",
    subServices: ["Custom Web Apps", "API & CRM Integrations", "E-commerce Platforms", "Client Portals"],
    items: [
      "Custom web applications & dashboards",
      "API, CRM & payment integrations",
      "Scalable e-commerce platforms",
      "Secure client & employee portals",
      "Cloud hosting, maintenance & support",
    ],
    details:
      "Off-the-shelf software rarely fits the way a growing business actually works. Our full-stack team builds custom web applications, client portals and internal tools that automate manual work and give you real-time visibility into your operations. We connect your systems through secure APIs, integrating CRMs, payment gateways and accounting tools that US businesses rely on, such as Salesforce, HubSpot, Stripe and QuickBooks. Every project ships with clean, maintainable code, cloud hosting and ongoing support, so your platform scales smoothly as your company grows.",
  },
  {
    icon: PenTool,
    title: "Graphic Design",
    menuTitle: "Graphic Design",
    slug: "graphic-design",
    accent: "rose",
    description: "Brand identities and creatives that communicate your value instantly.",
    subServices: ["Logo & Branding", "Ad Creatives", "Social Media Graphics", "Print & Pitch Decks"],
    items: [
      "Logo design & complete brand identity",
      "Brand guidelines & style systems",
      "Ad creatives for Google & Meta",
      "Social media graphics & templates",
      "Print collateral & pitch decks",
    ],
    details:
      "Make an unforgettable first impression in a crowded American market. Our creative team designs distinctive logos and complete brand identities, backed by clear guidelines that keep every touchpoint consistent. We produce ad creatives, social graphics, print collateral and investor-ready pitch decks that instantly communicate your value and authority. By combining strong aesthetics with proven persuasion principles, our designs don't just look beautiful, they move your audience to take action.",
  },
  {
    icon: Mail,
    title: "Email Marketing & Automation",
    menuTitle: "Email Marketing",
    slug: "email-marketing",
    accent: "amber",
    description: "Personalized, automated flows that nurture leads and drive repeat sales.",
    subServices: ["Automation Flows", "Newsletters", "Cart Recovery", "List Growth"],
    items: [
      "Welcome & lead-nurture sequences",
      "Abandoned cart & browse recovery",
      "Branded newsletters & campaigns",
      "Audience segmentation & personalization",
      "Deliverability & CAN-SPAM compliance",
    ],
    details:
      "Email remains one of the highest-ROI channels available to US businesses, and we help you make the most of it. We build automated welcome, nurture and abandoned-cart flows that engage every subscriber at the right moment and drive repeat sales on autopilot. Your list is segmented by behavior and interests, so each message feels personal rather than generic. We also manage deliverability and CAN-SPAM compliance, so your emails land in the inbox and your brand stays top-of-mind.",
  },
  {
    icon: FileText,
    title: "Content Writing & Copywriting",
    menuTitle: "Content Writing",
    slug: "content-writing",
    accent: "emerald",
    description: "SEO-optimized copy that builds authority and compels action.",
    subServices: ["Blog Writing", "Website Copy", "Landing Page Copy", "Whitepapers"],
    items: [
      "SEO-optimized blogs & articles",
      "Website & landing page copywriting",
      "Ad, email & social media copy",
      "Long-form whitepapers & case studies",
      "Brand voice & messaging guidelines",
    ],
    details:
      "Words sell, and the right words build trust before a prospect ever picks up the phone. Our copywriters write for American audiences, crafting SEO-optimized blogs, website copy and landing pages that speak directly to your ideal customer's pain points and goals. We also write ad, email and social copy, plus in-depth whitepapers and case studies that establish your authority in your industry. Every piece follows a consistent brand voice and is written to rank on Google and compel readers to take the next step.",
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
