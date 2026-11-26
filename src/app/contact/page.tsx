"use client";

import { useState } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageSquare, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Textarea } from "@/components/ui/input";

/* Note: Metadata export won't work in a "use client" file.
   Move metadata to a server wrapper if needed. Using client here for the form. */

const contactOptions = [
  { Icon: Mail,          label: "Email Us",       detail: "hello@cyberguard.io",       sub: "We reply within one business day" },
  { Icon: MessageSquare, label: "Sales Enquiry",  detail: "sales@cyberguard.io",        sub: "For demos and pricing questions" },
  { Icon: MapPin,        label: "Registered Office", detail: "London, United Kingdom", sub: "Remote-first, globally accessible" },
];

const roleOptions = ["CISO / Security Officer", "IT Manager", "Compliance Manager", "Startup Founder", "Developer", "Other"];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-ivory px-4 pb-12 pt-32 sm:px-6 sm:pb-16 lg:px-8" aria-labelledby="contact-heading">
        <div className="container-wide max-w-3xl">
          <Badge variant="brand" className="mb-6 border-sage-border bg-sage-surface text-teal">Get in touch</Badge>
          <h1 id="contact-heading" className="max-w-[17ch] font-display text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.08] tracking-[-0.035em] text-ink">
            Let&rsquo;s talk about your security programme
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-secondary sm:text-[17px]">
            Whether you have a question about features, pricing, compliance frameworks, or
            want to see a personalised demo — our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="bg-ivory px-4 pb-24 sm:px-6 lg:px-8" aria-label="Contact options and form">
        <div className="container-wide grid grid-cols-1 gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-8 lg:gap-12">
          {/* Contact options */}
          <div className="space-y-4">
            {contactOptions.map(({ Icon, label, detail, sub }) => (
              <div key={label} className="flex gap-4 rounded-xl border border-line bg-white p-5 sm:p-6">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg border border-sage-border bg-sage-wash">
                  <Icon className="h-5 w-5 text-teal" aria-hidden />
                </div>
                <div>
                  <p className="text-sm font-bold text-ink">{label}</p>
                  <p className="mt-1 text-[15px] font-medium text-teal">{detail}</p>
                  <p className="mt-1 text-sm leading-5 text-secondary">{sub}</p>
                </div>
              </div>
            ))}

            {/* FAQ pointer */}
            <div className="rounded-xl border border-sage-border bg-sage-surface p-5 sm:p-6">
              <p className="mb-1 text-sm font-bold text-ink">Looking for quick answers?</p>
              <p className="mb-3 text-sm leading-6 text-secondary-strong">
                Our FAQ covers common questions about features, security, and pricing.
              </p>
              <Link href="/#faq" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-teal hover:underline">
                Browse FAQ <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <div className="rounded-xl border border-line bg-white p-6 shadow-[0_12px_36px_rgba(23,45,61,.05)] sm:p-9">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-64 text-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-sage-border bg-sage-surface">
                    <Mail className="h-7 w-7 text-teal" aria-hidden />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-ink">Message received!</h2>
                  <p className="max-w-sm text-[15px] leading-6 text-secondary">
                    Thanks for reaching out. A member of our team will be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
                  <h2 className="mb-2 font-display text-2xl font-bold text-ink">Send us a message</h2>
                  <p className="mb-7 text-sm leading-6 text-secondary">Share a few details and we’ll be in touch.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    <Input appearance="light" label="First Name" placeholder="Jane" required />
                    <Input appearance="light" label="Last Name" placeholder="Smith" required />
                  </div>
                  <div className="space-y-5 mb-5">
                    <Input appearance="light" label="Work Email" type="email" placeholder="jane@company.com" required />
                    <Input appearance="light" label="Company" placeholder="Acme Corp" />
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="role" className="text-sm font-medium text-secondary-strong">Your Role</label>
                      <select
                        id="role"
                        className="min-h-12 w-full rounded-lg border border-control-line bg-white px-4 py-3 text-[15px] text-ink transition-colors hover:border-green-light focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/20"
                      >
                        <option value="">Select your role…</option>
                        {roleOptions.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                    <Textarea appearance="light" label="Message" placeholder="Tell us about your security programme or what questions you have…" rows={5} required />
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="w-full gap-2">
                    Send Message <ArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                  <p className="mt-4 text-center text-xs leading-5 text-secondary">
                    By submitting, you agree to our{" "}
                    <Link href="#" className="font-semibold text-teal hover:underline">Privacy Policy</Link>.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
