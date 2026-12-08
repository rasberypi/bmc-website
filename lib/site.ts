/**
 * Global site settings.
 * Change the brand name, contact details and URLs here — every component reads from this file.
 */
export const site = {
  name: "BMC Digital",
  shortName: "BMC Digital",
  /** Brand domain, shown in titles so it is prominent in search results. */
  domain: "BMCDigitalService.com",
  tagline: "Growth marketing & web engineering",
  description:
    "Grow faster with data-driven marketing. BMC Digital is a full-service digital marketing agency helping US businesses scale with expert SEO, paid ads, and custom web development.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** Registered business entity (shown in the footer, contact section and copyright). */
  legal: {
    name: "BLUE MOUNTAIN COMPANY LLC",
    ein: "43-3254663",
  },
  contact: {
    phone: "(929) 444-0437",
    phoneHref: "tel:+19294440437",
    email: "info@bmcdigitalservice.com", // official business email ("service", no trailing "s")
    // Address split into parts so it can be shown on two lines and used in structured data
    street: "6600 Cordially Way",
    city: "Elk Grove",
    region: "CA",
    postalCode: "95757",
    country: "US",
    address: "6600 Cordially Way, Elk Grove, CA 95757",
    hours: "Mon–Fri, 9am–6pm · 24/7 support line",
  },
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    x: "https://x.com/",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Locations", href: "#service-areas" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Contact", href: "#contact" },
] as const;
