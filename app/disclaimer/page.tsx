import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { DisclaimerContent } from "@/components/disclaimer-content";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important legal disclaimer for Registered.co.zw. Understand the limitations of company verification data provided by Zimbabwe's independent verification platform.",
  openGraph: {
    title: "Disclaimer - Registered.co.zw",
    description:
      "Legal disclaimer and limitations of company verification data on Registered.co.zw.",
    url: "https://registered.co.zw/disclaimer",
  },
  alternates: {
    canonical: "https://registered.co.zw/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <PageShell>
      <DisclaimerContent />
    </PageShell>
  );
}
