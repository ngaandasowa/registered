import Link from "next/link";

const sections = [
  {
    title: "1. Introduction",
    content:
      "Registered.co.zw, operated by Ngaatec (Private) Limited, is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard information when you use our platform. By using Registered.co.zw, you consent to the practices described in this policy.",
  },
  {
    title: "2. Information We Collect",
    content:
      "We may collect the following types of information: search queries you enter on the platform, technical data such as your IP address, browser type, device information, and operating system, usage data including pages visited, time spent on the platform, and referral sources, and any information you voluntarily provide through our contact form (name, email address, and message content).",
  },
  {
    title: "3. How We Use Your Information",
    content:
      "We use the information we collect to provide, maintain, and improve the platform, to respond to your enquiries and support requests, to monitor and analyse usage trends and platform performance, to detect, prevent, and address technical issues or misuse, and to comply with legal obligations where applicable.",
  },
  {
    title: "4. Data Sharing",
    content:
      "We do not sell, trade, or rent your personal information to third parties. We may share information with trusted service providers who assist in operating the platform (such as hosting providers), provided they agree to keep your information confidential. We may also disclose information if required by law or to protect our rights and the safety of our users.",
  },
  {
    title: "5. Cookies and Tracking",
    content:
      "Registered.co.zw may use cookies and similar tracking technologies to improve your experience. Cookies are small text files stored on your device. You can control cookie preferences through your browser settings. Disabling cookies may affect certain features of the platform.",
  },
  {
    title: "6. Data Security",
    content:
      "We implement reasonable technical and organisational measures to protect your information against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.",
  },
  {
    title: "7. Data Retention",
    content:
      "We retain personal information only for as long as necessary to fulfil the purposes outlined in this policy, or as required by law. Search queries and usage data may be retained in anonymised form for analytical purposes.",
  },
  {
    title: "8. Your Rights",
    content:
      "Depending on your jurisdiction, you may have the right to access, correct, or delete the personal information we hold about you, to object to or restrict certain processing of your information, and to withdraw consent where processing is based on consent. To exercise any of these rights, please contact us at info@ngaatec.co.zw.",
  },
  {
    title: "9. Third-Party Services",
    content:
      "Our platform may contain links to third-party websites or services. This Privacy Policy does not apply to those third-party services, and we encourage you to review their respective privacy policies.",
  },
  {
    title: "10. Children's Privacy",
    content:
      "Registered.co.zw is not intended for use by children under the age of 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us so we can take appropriate action.",
  },
  {
    title: "11. Changes to This Policy",
    content:
      "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.",
  },
  {
    title: "12. Contact Us",
    content:
      "If you have any questions or concerns about this Privacy Policy, please contact us at info@ngaatec.co.zw or through our Contact page.",
  },
];

export function PrivacyContent() {
  return (
    <div>
      <section className="px-6 pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-3xl">
          <h1 className="animate-fade-up text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-4 animate-fade-up text-sm text-muted-foreground opacity-0 [animation-delay:150ms]">
            Last updated: 6 February 2026
          </p>
        </div>
      </section>

      <section className="border-t border-border px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-base font-medium text-foreground">
                  {section.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
