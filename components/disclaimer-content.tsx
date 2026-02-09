import Link from "next/link";

const sections = [
  {
    title: "General Disclaimer",
    content:
      'Registered.co.zw is an independent company verification platform operated by Ngaatec (Private) Limited. The information provided on this platform is for general informational purposes only. All information is provided in good faith and sourced from publicly available records, however we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the platform.',
  },
  {
    title: "No Government Affiliation",
    content:
      "Registered.co.zw is not affiliated with, endorsed by, or connected to the Government of Zimbabwe, the Registrar of Companies, or any government department or agency. This platform is a private, independent service. For official government services and the most authoritative information regarding company registration in Zimbabwe, please contact the relevant Zimbabwean government authorities directly.",
  },
  {
    title: "Not Legal or Professional Advice",
    content:
      "The information available on Registered.co.zw does not constitute legal, financial, business, or other professional advice. It should not be used as a substitute for consultation with qualified professionals. Any reliance you place on information obtained through this platform is strictly at your own risk. We strongly recommend verifying any critical information with official sources before making business or legal decisions.",
  },
  {
    title: "Accuracy and Completeness",
    content:
      "While we make reasonable efforts to ensure the information on this platform is accurate and current, we cannot guarantee that all data is complete, accurate, or up to date at all times. Company registration records may change, and there may be a delay between official updates and the information displayed on our platform. We disclaim all liability for any errors, omissions, or inaccuracies in the information provided.",
  },
  {
    title: "Limitation of Liability",
    content:
      "Under no circumstances shall Ngaatec, its directors, employees, partners, agents, or affiliates be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of, or inability to access or use, the platform or any information obtained from the platform.",
  },
  {
    title: "External Links",
    content:
      "This platform may contain links to external websites that are not operated by Ngaatec. We have no control over the content or availability of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them. The inclusion of any link does not imply endorsement or recommendation by Ngaatec.",
  },
  {
    title: "Service Availability",
    content:
      "We do not guarantee that the platform will be available at all times or that it will be free from errors, viruses, or other harmful components. We reserve the right to modify, suspend, or discontinue the platform (or any part thereof) at any time without prior notice.",
  },
  {
    title: "Changes to This Disclaimer",
    content:
      "We reserve the right to update or modify this Disclaimer at any time without prior notice. Any changes will be effective immediately upon posting on this page. Your continued use of the platform after any changes constitutes acceptance of the revised Disclaimer.",
  },
  {
    title: "Contact",
    content:
      "If you have any questions about this Disclaimer, please contact us at info@ngaatec.co.zw or visit our Contact page.",
  },
];

export function DisclaimerContent() {
  return (
    <div>
      <section className="px-6 pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-3xl">
          <h1 className="animate-fade-up text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Disclaimer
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
