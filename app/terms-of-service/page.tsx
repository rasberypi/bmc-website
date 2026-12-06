import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that govern your use of the ${site.name} website and services.`,
  alternates: { canonical: "/terms-of-service" },
};

// NOTE: placeholder text. Have it reviewed (ideally by a lawyer) before going live.
const sections: LegalSection[] = [
  {
    heading: "Use of this website",
    body: [
      "You may use this website for lawful purposes only. You agree not to misuse the site, interfere with its operation, attempt to gain unauthorised access to any part of it, or use it to transmit harmful or unlawful material.",
    ],
  },
  {
    heading: "Our services",
    body: [
      "Information on this website about our SEO, paid advertising, social media, web development and design services is provided for general information. The scope, deliverables, fees and timelines of any engagement are set out in a separate written proposal or agreement, which takes precedence over these terms where they differ.",
      "Marketing results depend on many factors outside our control, so unless a written agreement says otherwise, we do not guarantee specific rankings, traffic, leads or revenue.",
    ],
  },
  {
    heading: "Intellectual property",
    body: [
      `All content on this website, including text, graphics, logos and code, is owned by or licensed to ${site.legal.name} and is protected by intellectual property laws. You may not copy, reproduce or distribute it without our prior written permission.`,
    ],
  },
  {
    heading: "Third-party links",
    body: [
      "This website may contain links to third-party websites. We are not responsible for the content, policies or practices of those sites, and a link does not imply endorsement.",
    ],
  },
  {
    heading: "Disclaimer and limitation of liability",
    body: [
      "This website is provided on an \"as is\" and \"as available\" basis, without warranties of any kind. To the fullest extent permitted by law, we are not liable for any indirect, incidental or consequential damages arising from your use of, or inability to use, this website.",
    ],
  },
  {
    heading: "Governing law",
    body: [
      "These terms are governed by the laws of the State of California, without regard to its conflict-of-law rules. Any dispute will be handled in the courts located in California.",
    ],
  },
  {
    heading: "Changes and contact",
    body: [
      "We may update these terms from time to time. Continued use of the website after changes are posted means you accept the updated terms.",
      `Questions about these terms can be sent to ${site.legal.name} (operating as ${site.name}) at ${site.contact.address}, by phone at ${site.contact.phone}, or by email at ${site.contact.email}.`,
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      updated="December 6, 2026"
      intro={`By accessing this website, you agree to these terms. Please read them carefully: they explain the rules for using the ${site.name} website and the basis on which we provide information about our services. If you do not agree, please do not use the site.`}
      sections={sections}
    />
  );
}
