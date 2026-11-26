"use client";

import Link from "next/link";
import { ArrowRight, ClipboardCheck, ShieldCheck, Users2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function AssessmentWorkflow() {
  const steps = [
    { Icon: ClipboardCheck, title: "Create", detail: "Template" },
    { Icon: Users2, title: "Assign", detail: "Team" },
    { Icon: ShieldCheck, title: "Complete", detail: "Responses" },
  ];

  return (
    <div className="relative rounded-[28px] border border-sage bg-white p-5 shadow-[0_24px_70px_rgba(23,45,61,.10)] sm:p-7">
      <div className="mb-5 flex items-center justify-between border-b border-line pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">Assessment workspace</p>
          <p className="mt-1 font-display text-lg font-bold text-ink">Quarterly security review</p>
        </div>
        <span className="rounded-full bg-sage px-3 py-1 text-xs font-semibold text-teal">In progress</span>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2">
        {steps.map(({ Icon, title, detail }, index) => (
          <div key={title} className="contents">
            {index > 0 && <div className="h-px bg-[#BCD1CB]" aria-hidden />}
            <div className="rounded-2xl border border-line bg-[#F8F8F4] p-4 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-sage text-teal">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <p className="mt-3 text-sm font-bold text-ink">{title}</p>
              <p className="mt-0.5 text-xs text-secondary">{detail}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 rounded-xl bg-ivory px-4 py-3 text-center text-xs text-secondary">
        Illustrative workflow - not a live dashboard or screenshot
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="min-h-[680px] overflow-hidden bg-ivory px-4 pb-20 pt-32 sm:px-6 lg:px-8" aria-labelledby="hero-heading">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-teal">Cybersecurity assessment workspace</p>
          <h1 id="hero-heading" className="font-display text-[clamp(52px,5vw,64px)] font-bold leading-[1.04] tracking-[-0.04em] text-ink">
            Bring structure to your cybersecurity assessments.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-secondary sm:text-xl">
            Organise security assessments, manage templates, collaborate with your team and track assessment progress in one workspace.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/register">
              <Button size="lg" variant="primary" className="h-12 rounded-lg bg-teal px-6 text-white hover:bg-[#214B52]">
                Create a workspace <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="h-12 rounded-lg border-[#D7DDD8] bg-white px-6 text-ink hover:bg-sage-wash">
                Contact the team
              </Button>
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-secondary">
            {["Assessment templates", "Draft and resume", "Organisation roles", "Progress tracking"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-green" aria-hidden />
                {item}
              </span>
            ))}
          </div>
        </div>
        <AssessmentWorkflow />
      </div>
    </section>
  );
}
