import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { PrivacyContent } from "@/components/privacy-content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Registered.co.zw collects, uses, and protects your personal information. Our privacy policy covers data handling practices for Zimbabwe's company verification platform.",
  openGraph: {
    title: "Privacy Policy - Registered.co.zw",
    description:
      "How Registered.co.zw collects, uses, and protects your personal information.",
    url: "https://registered.co.zw/privacy",
  },
  alternates: {
    canonical: "https://registered.co.zw/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <PrivacyContent />
    </PageShell>
  );
}
