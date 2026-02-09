"use client";

import Link from "next/link";
import { Search, ShieldCheck, ThumbsUp, ArrowRight } from "lucide-react";
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Search",
    description:
      "Navigate to the homepage and enter a company name or registration number into the search bar. Our system accepts full or partial company names as well as exact registration numbers.",
    detail:
      "The search is case-insensitive and will match against company names, trading names, and official registration numbers in the Zimbabwean registry.",
    icon: Search,
  },
  {
    number: "02",
    title: "Verify",
    description:
      "Once you submit your search, our platform cross-references the query against publicly available Zimbabwean company registration records in real time.",
    detail:
      "Results are returned within seconds. Each result includes the company's official name, registration number, registration date, entity type, and current status.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Trust",
    description:
      "Review the verified registration details displayed on screen. Use this information to make informed decisions before entering into any business relationship.",
    detail:
      "Whether you are a consumer, investor, or business partner, verified company information helps you assess legitimacy and build confidence in your dealings.",
    icon: ThumbsUp,
  },
];

const faqs = [
  {
    question: "Is this service free?",
    answer:
      "Yes, basic company verification searches are completely free. We believe access to fundamental business information should be available to everyone.",
  },
  {
    question: "Where does the data come from?",
    answer:
      "All data is sourced from publicly available Zimbabwean company registration records. We do not create, modify, or fabricate any information.",
  },
  {
    question: "Is Registered.co.zw a government service?",
    answer:
      "No. Registered.co.zw is an independent verification platform operated by Ngaatec. We are not affiliated with the Government of Zimbabwe.",
  },
  {
    question: "How current is the data?",
    answer:
      "We update our records regularly to reflect the latest publicly available information. However, for the most recent changes, we recommend also checking with official sources.",
  },
];

export function HowItWorksContent() {
  const { ref: stepsRef, isVisible: stepsVisible } = useAnimateOnScroll();
  const { ref: faqRef, isVisible: faqVisible } = useAnimateOnScroll();

  return (
    <div>
      {/* Hero */}
      <section className="px-6 pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="animate-fade-up text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            How it Works
          </h1>
          <p className="mt-4 animate-fade-up text-base leading-relaxed text-muted-foreground opacity-0 [animation-delay:150ms] md:text-lg">
            Verify any Zimbabwean company in three simple steps. No account
            required.
          </p>
        </div>
      </section>

      {/* Steps detail */}
      <section
        ref={stepsRef}
        className="border-t border-border bg-secondary px-6 py-16 md:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-col gap-12">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className={cn(
                  "flex gap-6 opacity-0",
                  stepsVisible && "animate-fade-up"
                )}
                style={{
                  animationDelay: stepsVisible ? `${i * 150}ms` : undefined,
                }}
              >
                <div className="flex flex-col items-center">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground">
                    <step.icon className="h-5 w-5" />
                  </span>
                  {i < steps.length - 1 && (
                    <div className="mt-3 h-full w-px bg-border" />
                  )}
                </div>
                <div className="pb-2">
                  <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Step {step.number}
                  </span>
                  <h3 className="mt-1 text-lg font-medium text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section ref={faqRef} className="border-t border-border px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2
            className={cn(
              "text-center text-2xl font-semibold tracking-tight text-foreground opacity-0 md:text-3xl",
              faqVisible && "animate-fade-up"
            )}
          >
            Frequently Asked Questions
          </h2>
          <p
            className={cn(
              "mt-3 text-center text-sm text-muted-foreground opacity-0",
              faqVisible && "animate-fade-up [animation-delay:100ms]"
            )}
          >
            Common questions about using Registered.co.zw.
          </p>

          <div className="mt-12 flex flex-col gap-6">
            {faqs.map((faq, i) => (
              <div
                key={faq.question}
                className={cn(
                  "rounded-md border border-border bg-background p-6 opacity-0",
                  faqVisible && "animate-fade-up"
                )}
                style={{
                  animationDelay: faqVisible ? `${200 + i * 100}ms` : undefined,
                }}
              >
                <h3 className="text-sm font-medium text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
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
            Ready to get started?
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Try searching for a company now. It only takes a few seconds.
          </p>
          <Link
            href="/"
            className="group mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98]"
          >
            Start Verifying
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
