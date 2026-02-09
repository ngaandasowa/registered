import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { TermsContent } from "@/components/terms-content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the terms of service for Registered.co.zw. Understand your rights and obligations when using Zimbabwe's independent company verification platform.",
  openGraph: {
    title: "Terms of Service - Registered.co.zw",
    description:
      "Terms of service for Zimbabwe's independent company verification platform.",
    url: "https://registered.co.zw/terms",
  },
  alternates: {
    canonical: "https://registered.co.zw/terms",
  },
};

export default function TermsPage() {
  return (
    <PageShell>
      <TermsContent />
    </PageShell>
  );
}
