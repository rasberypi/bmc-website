import type { Metadata } from "next";
import RefundPolicy from "@/components/RefundPolicy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: `${site.name}'s 30-day refund policy: eligibility, non-refundable situations, the refund process and processing times.`,
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return <RefundPolicy />;
}
