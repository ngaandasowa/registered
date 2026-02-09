import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { HowItWorksContent } from "@/components/how-it-works-content";

export const metadata: Metadata = {
  title: "How it Works",
  description:
    "Learn how to verify Zimbabwean companies in three simple steps using Registered.co.zw. Search by name or registration number, review results, and download verification reports.",
  openGraph: {
    title: "How it Works - Registered.co.zw",
    description:
      "Verify Zimbabwean companies in three simple steps. Search, review, and download verification reports.",
    url: "https://registered.co.zw/how-it-works",
  },
  alternates: {
    canonical: "https://registered.co.zw/how-it-works",
  },
};

export default function HowItWorksPage() {
  return (
    <PageShell>
      <HowItWorksContent />
    </PageShell>
  );
}
