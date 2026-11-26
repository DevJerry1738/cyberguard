import type { Metadata } from "next";
import { ClipboardCheck, Eye, Users2 } from "lucide-react";
import { CTASection } from "@/components/marketing/cta-section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about CyberGuard's focus on clear, collaborative cybersecurity assessment workflows.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    Icon: ClipboardCheck,
    title: "Structure over spreadsheets",
    description:
      "Templates, questions, assignments, and drafts bring assessment work into a single, organised process.",
  },
  {
    Icon: Users2,
    title: "Designed for collaboration",
    description:
      "Organisation and team workflows help members contribute to assessment work in one workspace.",
  },
  {
    Icon: Eye,
    title: "Clear about current scope",
    description:
      "Available workflows are distinguished from planned capabilities, so teams can understand what the product does today.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-ivory px-4 pb-20 pt-32 sm:px-6 sm:pb-24 lg:px-8" aria-labelledby="about-heading">
        <div className="container-wide grid items-end gap-10 lg:grid-cols-[1fr_.7fr]">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-teal">About CyberGuard</p>
            <h1 id="about-heading" className="font-display text-[clamp(2.7rem,5.5vw,4.75rem)] font-bold leading-[1.04] tracking-[-0.04em] text-ink">
              Clarity in security. Confidence in every assessment.
            </h1>
          </div>
          <p className="max-w-xl text-base leading-7 text-secondary sm:text-[17px] lg:justify-self-end">
            CyberGuard is an assessment and organisation-management workspace. Teams can structure templates, collaborate on sessions, save drafts, and follow progress through review and submission.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28" aria-labelledby="principles-heading">
        <div className="container-wide">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-teal">Product principles</p>
            <h2 id="principles-heading" className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[40px]">
              Built around clear assessment work
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map(({ Icon, title, description }, index) => (
              <article key={title} className="rounded-xl border border-line bg-[#FDFDFC] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <Icon className="h-5 w-5 text-teal" aria-hidden />
                  <span className="font-display text-xs font-bold tracking-[0.14em] text-green">0{index + 1}</span>
                </div>
                <h3 className="mt-7 font-display text-[19px] font-bold leading-7 text-ink">{title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-secondary">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ivory px-4 py-20 sm:px-6 sm:py-24 lg:px-8" aria-label="Current product focus">
        <div className="container-wide grid gap-8 lg:grid-cols-[.65fr_1.35fr] lg:gap-16">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-teal">Current focus</p>
            <h2 className="font-display text-[30px] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[36px]">
              A dependable foundation for assessment workflows
            </h2>
          </div>
          <div className="max-w-3xl space-y-5 text-[15px] leading-7 text-secondary sm:text-base">
            <p>
              The current product supports organisation setup, member and role management, assessment templates, session assignments, draft saving, and assessment progress review.
            </p>
            <p>
              Risk management, calculated compliance analytics, evidence uploads, and report generation are not presented as available product capabilities.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
