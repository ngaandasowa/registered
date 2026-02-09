"use client";

import Link from "next/link";
import { FileText, Database, User, ShieldCheck } from "lucide-react";
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll";
import { cn } from "@/lib/utils";

const values = [
  {
    icon: ShieldCheck,
    title: "Independence",
    description:
      "We are not affiliated with any government body. Our platform operates as an independent third-party verification service.",
  },
  {
    icon: Database,
    title: "Transparency",
    description:
      "All data is sourced from publicly available Zimbabwean company registration records and presented without alteration.",
  },
  {
    icon: FileText,
    title: "Accuracy",
    description:
      "We maintain rigorous data quality standards to ensure the information you access is reliable and up to date.",
  },
  {
    icon: User,
    title: "Accessibility",
    description:
      "Our platform is designed to be accessible to everyone, from individual citizens to large organisations.",
  },
];

export function AboutContent() {
  const { ref: valuesRef, isVisible: valuesVisible } = useAnimateOnScroll();
  const { ref: missionRef, isVisible: missionVisible } = useAnimateOnScroll();

  return (
    <div>
      {/* Hero */}
      <section className="px-6 pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="animate-fade-up text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            About Registered.co.zw
          </h1>
          <p className="mt-4 animate-fade-up text-base leading-relaxed text-muted-foreground opacity-0 [animation-delay:150ms] md:text-lg">
            An independent company verification platform for Zimbabwe, built to
            promote transparency and trust in business.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section
        ref={missionRef}
        className="border-t border-border bg-secondary px-6 py-16 md:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <div
            className={cn(
              "flex flex-col gap-8 opacity-0 md:flex-row md:gap-16",
              missionVisible && "animate-fade-up"
            )}
          >
            <div className="md:w-1/3">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                Our Mission
              </h2>
            </div>
            <div className="md:w-2/3">
              <p className="text-sm leading-relaxed text-muted-foreground">
                Registered.co.zw was created to make company verification in
                Zimbabwe simple, accessible, and reliable. We believe that access
                to basic corporate registration information should be
                straightforward, helping individuals, businesses, and
                organisations make informed decisions.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Our platform is operated by{" "}
                <span className="font-medium text-foreground">Ngaatec</span>, a
                technology company committed to building digital tools that
                promote trust and transparency in Zimbabwe and across Africa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesRef} className="border-t border-border px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h2
            className={cn(
              "text-center text-2xl font-semibold tracking-tight text-foreground opacity-0 md:text-3xl",
              valuesVisible && "animate-fade-up"
            )}
          >
            Our Values
          </h2>
          <p
            className={cn(
              "mt-3 text-center text-sm text-muted-foreground opacity-0",
              valuesVisible && "animate-fade-up [animation-delay:100ms]"
            )}
          >
            The principles that guide everything we do.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {values.map((value, i) => (
              <div
                key={value.title}
                className={cn(
                  "group rounded-md border border-border bg-background p-6 opacity-0 transition-shadow hover:shadow-md",
                  valuesVisible && "animate-fade-up"
                )}
                style={{
                  animationDelay: valuesVisible
                    ? `${200 + i * 100}ms`
                    : undefined,
                }}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-foreground transition-transform group-hover:scale-105">
                  <value.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-medium text-foreground">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-secondary px-6 py-16 md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Ready to verify a company?
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Use our free search tool to check the registration status of any
            Zimbabwean company.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]"
          >
            Verify a Company
          </Link>
        </div>
      </section>
    </div>
  );
}
