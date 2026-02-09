"use client";

import React from "react"

import { useState } from "react";
import { Mail, MapPin, Clock, Send } from "lucide-react";
import { useAnimateOnScroll } from "@/hooks/use-animate-on-scroll";
import { cn } from "@/lib/utils";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "info@ngaatec.co.zw",
    href: "mailto:info@ngaatec.co.zw",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Harare, Zimbabwe",
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
  },
];

export function ContactContent() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { ref: infoRef, isVisible: infoVisible } = useAnimateOnScroll();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app this would send to an API
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="px-6 pb-16 pt-20 md:pb-20 md:pt-28">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="animate-fade-up text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            Contact Us
          </h1>
          <p className="mt-4 animate-fade-up text-base leading-relaxed text-muted-foreground opacity-0 [animation-delay:150ms] md:text-lg">
            Have a question or need assistance? We are here to help.
          </p>
        </div>
      </section>

      {/* Contact info + form */}
      <section className="border-t border-border px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-5 md:gap-16">
          {/* Info sidebar */}
          <div ref={infoRef} className="md:col-span-2">
            <h2
              className={cn(
                "text-lg font-semibold tracking-tight text-foreground opacity-0",
                infoVisible && "animate-fade-up"
              )}
            >
              Get in Touch
            </h2>
            <p
              className={cn(
                "mt-3 text-sm leading-relaxed text-muted-foreground opacity-0",
                infoVisible && "animate-fade-up [animation-delay:100ms]"
              )}
            >
              Whether you have a question about our service, need help with a
              search, or want to report an issue, our team is ready to assist.
            </p>

            <div className="mt-8 flex flex-col gap-6">
              {contactInfo.map((item, i) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-start gap-3 opacity-0",
                    infoVisible && "animate-fade-up"
                  )}
                  style={{
                    animationDelay: infoVisible
                      ? `${200 + i * 100}ms`
                      : undefined,
                  }}
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-secondary text-foreground">
                    <item.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 text-sm text-foreground transition-opacity hover:opacity-70"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm text-foreground">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div className="md:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="animate-fade-up opacity-0 [animation-delay:200ms]"
            >
              <div className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, subject: e.target.value }))
                    }
                    placeholder="What is this about?"
                    className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    placeholder="Tell us more..."
                    className="w-full resize-none rounded-md border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-shadow focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    disabled={submitted}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
                  >
                    {submitted ? (
                      "Message Sent"
                    ) : (
                      <>
                        Send Message
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
