import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { ContactContent } from "@/components/contact-content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Registered.co.zw team for company verification queries, partnership enquiries, or technical support. We are here to help.",
  openGraph: {
    title: "Contact Registered.co.zw",
    description:
      "Reach the Registered.co.zw team for company verification queries, partnership enquiries, or support.",
    url: "https://registered.co.zw/contact",
  },
  alternates: {
    canonical: "https://registered.co.zw/contact",
  },
};

export default function ContactPage() {
  return (
    <PageShell>
      <ContactContent />
    </PageShell>
  );
}
