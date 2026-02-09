import Link from "next/link";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content:
      "By accessing and using Registered.co.zw, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, you should not use this platform. We reserve the right to modify these terms at any time, and your continued use of the platform constitutes acceptance of any changes.",
  },
  {
    title: "2. Description of Service",
    content:
      'Registered.co.zw is an independent company verification platform that allows users to search and verify the registration status of companies in Zimbabwe. The platform is operated by Ngaatec (Private) Limited ("Ngaatec") and is not affiliated with, endorsed by, or connected to the Government of Zimbabwe or any of its agencies.',
  },
  {
    title: "3. Use of the Platform",
    content:
      "You agree to use this platform only for lawful purposes and in accordance with these Terms. You may not use the platform in any way that could damage, disable, overburden, or impair the service, or interfere with any other party's use of the platform. Automated scraping, data harvesting, or any form of systematic data extraction is strictly prohibited without prior written consent.",
  },
  {
    title: "4. Accuracy of Information",
    content:
      'The information provided on Registered.co.zw is sourced from publicly available records and is presented "as is" without any warranty of accuracy, completeness, or timeliness. While we strive to maintain accurate and up-to-date information, we do not guarantee that the data reflects the most current status of any company. Users should verify critical information through official government channels.',
  },
  {
    title: "5. No Professional Advice",
    content:
      "The information on this platform does not constitute legal, financial, or professional advice. It is provided for informational purposes only. You should consult with appropriate professionals before making any business or legal decisions based on information obtained through this platform.",
  },
  {
    title: "6. Intellectual Property",
    content:
      "All content on Registered.co.zw, including but not limited to text, design, logos, and software, is the property of Ngaatec or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works from any content without prior written permission.",
  },
  {
    title: "7. Limitation of Liability",
    content:
      "To the fullest extent permitted by law, Ngaatec and its affiliates shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the platform, including but not limited to damages for loss of profits, data, or other intangible losses, even if we have been advised of the possibility of such damages.",
  },
  {
    title: "8. Third-Party Links",
    content:
      "This platform may contain links to third-party websites or services that are not owned or controlled by Ngaatec. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.",
  },
  {
    title: "9. Termination",
    content:
      "We reserve the right to suspend or terminate your access to the platform at any time, without prior notice, for any reason, including but not limited to a breach of these Terms. Upon termination, your right to use the platform will immediately cease.",
  },
  {
    title: "10. Governing Law",
    content:
      "These Terms shall be governed by and construed in accordance with the laws of Zimbabwe. Any disputes arising from or relating to these Terms or the use of this platform shall be subject to the exclusive jurisdiction of the courts of Zimbabwe.",
  },
  {
    title: "11. Contact",
    content:
      "If you have any questions about these Terms of Service, please contact us at info@ngaatec.co.zw or through our Contact page.",
  },
];

export function TermsContent() {
  return (
    <div>
      <section className="px-6 pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-3xl">
          <h1 className="animate-fade-up text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Terms of Service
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
