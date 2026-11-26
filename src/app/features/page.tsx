import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ClipboardCheck,
  ScrollText,
  ShieldCheck,
  Users2,
} from "lucide-react";
import { CTASection } from "@/components/marketing/cta-section";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore CyberGuard's current organization and assessment workflows, plus capabilities planned for future releases.",
  alternates: { canonical: "/features" },
};

const featureGroups = [
  {
    label: "Available",
    Icon: ClipboardCheck,
    title: "Security assessments",
    description:
      "Create templates, organise questions by security domain, assign sessions, save drafts, and track assessment progress.",
    details: ["Template and question builder", "Session assignments", "Draft, resume, review, and submit"],
    available: true,
  },
  {
    label: "Available",
    Icon: Users2,
    title: "Team and organisation",
    description:
      "Manage organisation members, invitations, roles, and departments. Verify role boundaries for each workflow before relying on them.",
    details: ["Membership and invitations", "Role definitions", "Department management"],
    available: true,
  },
  {
    label: "Available in part",
    Icon: ScrollText,
    title: "Activity history",
    description:
      "Selected application actions create timestamped activity records. Full event coverage, append-only enforcement, and audit export are not confirmed.",
    details: ["Selected activity events", "Recent dashboard activity", "Full audit viewer not available"],
    available: true,
  },
  {
    label: "Roadmap",
    Icon: BarChart3,
    title: "Risk management",
    description:
      "Risk registry, likelihood-and-impact scoring, recommendations, and remediation management are planned, not currently available.",
    details: ["Planned risk register", "Planned scoring and severity", "Planned remediation workflows"],
    available: false,
  },
  {
    label: "Roadmap",
    Icon: ShieldCheck,
    title: "Compliance analytics",
    description:
      "Calculated cross-framework scores and audit-readiness analytics are planned. Assessment progress is not a certification or compliance attestation.",
    details: ["Planned control mapping", "Planned compliance calculations", "Planned reporting"],
    available: false,
  },
];

export default function FeaturesPage() {
  return (
    <>
      <section className="bg-ivory px-4 pb-14 pt-32 sm:px-6 sm:pb-20 lg:px-8" aria-labelledby="features-page-heading">
        <div className="container-wide grid items-end gap-8 lg:grid-cols-[1fr_.7fr]">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-teal">Platform capabilities</p>
            <h1 id="features-page-heading" className="font-display text-[clamp(2.6rem,5vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.04em] text-ink">
              Assessment workflows, clearly organised
            </h1>
          </div>
          <div className="max-w-xl lg:justify-self-end">
            <p className="text-base leading-7 text-secondary sm:text-[17px]">
              CyberGuard currently focuses on organisation and assessment workflows. Risk management, calculated compliance analytics, and report generation remain roadmap capabilities.
            </p>
            <Link href="/register" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-teal hover:underline">
              Create a workspace <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 pb-24 sm:px-6 lg:px-8" aria-label="Feature details">
        <div className="container-wide grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {featureGroups.map(({ label, Icon, title, description, details, available }, index) => (
            <article
              key={title}
              className={`flex flex-col rounded-xl border border-line bg-[#FDFDFC] p-6 sm:p-7 ${index < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-sage-border bg-sage-wash text-teal">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className={`inline-flex min-h-7 items-center gap-2 rounded-full border px-3 text-xs font-bold ${available ? "border-sage-border bg-sage-surface text-teal" : "border-[#E6D6BD] bg-[#F8F1E7] text-[#79562E]"}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${available ? "bg-green" : "bg-[#C18B4B]"}`} aria-hidden />
                  {label}
                </span>
              </div>
              <h2 className="mt-6 font-display text-[19px] font-bold leading-7 text-ink">{title}</h2>
              <p className="mt-3 text-[15px] leading-6 text-secondary">{description}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-5">
                {details.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-5 text-secondary-strong">
                    <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${available ? "bg-green" : "bg-[#C18B4B]"}`} aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
