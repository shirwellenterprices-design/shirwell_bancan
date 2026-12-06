import type { Metadata } from "next";
import { PolicyViolationPanel } from "@/components/shirwell/policy-violation-panel";

export const metadata: Metadata = {
  title: "Policy Violations",
  description: "AdSense policy violation review.",
  alternates: { canonical: "/policies" },
  openGraph: {
    title: "Policy Violations",
    description: "AdSense policy violation review.",
    url: "/policies",
  },
  robots: { index: true, follow: true },
};

export default function PoliciesPage() {
  return <PolicyViolationPanel />;
}
