import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { AboutContent } from "@/components/about-content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Registered.co.zw, Zimbabwe's independent company verification platform operated by Ngaatec. Our mission is to promote business transparency and trust.",
  openGraph: {
    title: "About Registered.co.zw",
    description:
      "Learn about Zimbabwe's independent company verification platform operated by Ngaatec. Promoting business transparency and trust.",
    url: "https://registered.co.zw/about",
  },
  alternates: {
    canonical: "https://registered.co.zw/about",
  },
};

export default function AboutPage() {
  return (
    <PageShell>
      <AboutContent />
    </PageShell>
  );
}
