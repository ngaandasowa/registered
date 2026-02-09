"use client";

import { Search, ShieldCheck, ThumbsUp } from "lucide-react";
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll";
import { cn } from "@/lib/utils";

const steps = [
  {
    number: "01",
    title: "Search",
    description:
      "Enter a company name or registration number into the search bar to begin your verification.",
    icon: Search,
  },
  {
    number: "02",
    title: "Verify",
    description:
      "Our platform cross-references the query against publicly available Zimbabwean company records.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Trust",
    description:
      "Review the verified registration details and make informed decisions with confidence.",
    icon: ThumbsUp,
  },
];

export function HowItWorks() {
  const { ref, isVisible } = useAnimateOnScroll();

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="border-t border-border bg-secondary px-6 py-16 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          className={cn(
            "text-center text-2xl font-semibold tracking-tight text-foreground opacity-0 md:text-3xl",
            isVisible && "animate-fade-up"
          )}
        >
          How it Works
        </h2>
        <p
          className={cn(
            "mt-3 text-center text-sm text-muted-foreground opacity-0",
            isVisible && "animate-fade-up [animation-delay:100ms]"
          )}
        >
          Three simple steps to verify any Zimbabwean company.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-12">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={cn(
                "flex flex-col items-center text-center opacity-0",
                isVisible && "animate-fade-up",
              )}
              style={{ animationDelay: isVisible ? `${200 + i * 120}ms` : undefined }}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background text-foreground transition-transform hover:scale-105">
                <step.icon className="h-5 w-5" />
              </span>
              <span className="mt-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {step.number}
              </span>
              <h3 className="mt-2 text-lg font-medium text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
