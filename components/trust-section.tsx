"use client";

import { FileText, Database, User } from "lucide-react";
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll";
import { cn } from "@/lib/utils";

const trustPoints = [
  {
    title: "Independent verification platform",
    description:
      "We operate independently to provide unbiased, accurate company verification for Zimbabwe.",
    icon: FileText,
  },
  {
    title: "Data sourced from public records",
    description:
      "All verification data is sourced from publicly available Zimbabwean company registration records.",
    icon: Database,
  },
  {
    title: "Operated by Ngaatec",
    description:
      "Built and maintained by Ngaatec, committed to transparency and digital trust in Zimbabwe.",
    icon: User,
  },
];

export function TrustSection() {
  const { ref, isVisible } = useAnimateOnScroll();

  return (
    <section id="about" ref={ref} className="border-t border-border px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <h2
          className={cn(
            "text-center text-2xl font-semibold tracking-tight text-foreground opacity-0 md:text-3xl",
            isVisible && "animate-fade-up"
          )}
        >
          Why Trust Registered.co.zw
        </h2>
        <p
          className={cn(
            "mt-3 text-center text-sm text-muted-foreground opacity-0",
            isVisible && "animate-fade-up [animation-delay:100ms]"
          )}
        >
          Reliable, transparent, and independent.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {trustPoints.map((point, i) => (
            <div
              key={point.title}
              className={cn(
                "group rounded-md border border-border bg-background p-6 opacity-0 transition-shadow hover:shadow-md",
                isVisible && "animate-fade-up"
              )}
              style={{ animationDelay: isVisible ? `${200 + i * 120}ms` : undefined }}
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-foreground transition-transform group-hover:scale-105">
                <point.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-sm font-medium text-foreground">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
