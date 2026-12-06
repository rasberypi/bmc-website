import type { Metadata } from "next";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information.`,
  alternates: { canonical: "/privacy-policy" },
};

// NOTE: placeholder text. Have it reviewed (ideally by a lawyer) and matched to what the site
// really collects (forms, analytics, cookies, ad pixels) before going live.
const sections: LegalSection[] = [
  {
    heading: "Information we collect",
    body: [
      "We collect information you give us directly, such as your name, email address, phone number, company name and any details you share when you request a consultation, fill in a contact form or communicate with our team.",
      "We also collect certain information automatically when you visit our website, including your IP address, browser type, device information, pages viewed and the date and time of your visit. This is gathered through cookies and similar technologies.",
    ],
  },
  {
    heading: "How we use your information",
    body: [
      "We use the information we collect to respond to your enquiries, provide and improve our services, prepare proposals, send service-related communications and, where you have agreed, share marketing updates about our work.",
      "We also use aggregated, non-identifying data to understand how visitors use our website so we can improve its content, performance and security.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "Our website uses cookies to remember your preferences and to measure traffic. You can control or disable cookies through your browser settings; some features of the site may not work as intended if you do.",
    ],
  },
  {
    heading: "Sharing your information",
    body: [
      "We do not sell your personal information. We may share it with trusted service providers who help us operate our business (such as hosting, email and analytics providers), only to the extent needed for them to perform their services and under obligations of confidentiality.",
      "We may also disclose information where required by law, or to protect the rights, property or safety of our business, our clients or others.",
    ],
  },
  {
    heading: "Data security and retention",
    body: [
      "We use reasonable administrative, technical and physical safeguards, including encrypted (SSL) connections, to protect your information. No method of transmission over the internet is completely secure, however, and we cannot guarantee absolute security.",
      "We keep personal information only for as long as needed for the purposes described in this policy, or as required by law.",
    ],
  },
  {
    heading: "Your rights",
    body: [
      "Depending on where you live, you may have the right to access, correct, delete or restrict the use of your personal information, and to opt out of marketing communications at any time. California residents may have additional rights under the CCPA/CPRA. To make a request, contact us using the details below.",
    ],
  },
  {
    heading: "Changes and contact",
    body: [
      "We may update this policy from time to time. The \"Last updated\" date at the top of this page shows when it was last revised.",
      `If you have any questions about this policy, contact ${site.legal.name} (operating as ${site.name}) at ${site.contact.address}, by phone at ${site.contact.phone}, or by email at ${site.contact.email}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="December 6, 2026"
      intro={`We value your privacy. This policy outlines how ${site.name} collects, uses and protects your personal information when you visit our website or work with us, and explains the choices you have about that information.`}
      sections={sections}
    />
  );
}
