import Link from "next/link";
import {
  ClipboardCheck,
  BarChart3,
  ShieldCheck,
  ScrollText,
  Users2,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    Icon: ClipboardCheck,
    title: "Security Assessments",
    tag: "Available",
    description:
      "Create assessment templates, organize questions by security domain, assign sessions, save drafts, and track completion progress.",
    benefits: ["Template and question builder", "Draft and resume workflow", "Session progress tracking"],
  },
  {
    Icon: BarChart3,
    title: "Risk Management",
    tag: "Roadmap",
    description:
      "A risk register, likelihood-and-impact scoring, and remediation workflows are planned for a future release.",
    benefits: ["Planned risk registry", "Planned severity scoring", "Planned remediation tracking"],
  },
  {
    Icon: ShieldCheck,
    title: "Compliance Analytics",
    tag: "Roadmap",
    description:
      "Cross-framework control mapping, calculated compliance scores, and executive readiness analytics are planned capabilities.",
    benefits: ["Planned control mapping", "Planned compliance scoring", "Planned readiness reports"],
  },
  {
    Icon: ScrollText,
    title: "Activity History",
    tag: "Available",
    description:
      "Selected organization and assessment actions are recorded and recent activity is visible in the dashboard. A full audit viewer and append-only assurance are not yet available.",
    benefits: ["Selected activity events", "Recent dashboard activity", "Audit viewer planned"],
  },
  {
    Icon: Users2,
    title: "Team Management",
    tag: "Available",
    description:
      "Manage organization members, invitations, roles, and departments. Assessment assignment is available; department-scoped permissions require further verification.",
    benefits: ["Member invitations", "Organization roles", "Department management"],
  },
];

export function FeaturesSection() {
  return (
    <section className="bg-ink px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28" aria-labelledby="features-heading">
      <div className="container-wide">
        <div className="mb-12 max-w-2xl sm:mb-14">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-green-light">Platform capabilities</p>
          <h2 id="features-heading" className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[42px]">
            A focused assessment workspace
          </h2>
          <p className="mt-5 text-base leading-7 text-[#CBD6DA] sm:text-[17px]">
            Start with structured assessments and organization workflows. Risk analytics and report generation are on the roadmap.
          </p>
        </div>

        {/* Feature cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ Icon, title, tag, description, benefits }) => {
            const available = tag === "Available";
            return (
              <article
                key={title}
                className="group flex min-h-[300px] flex-col rounded-xl border border-[#36505D] bg-[#203744] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-green-light sm:p-7"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-green-light/35 bg-[#2A4A56]">
                    <Icon className="h-5 w-5 text-sage" aria-hidden />
                  </div>
                  <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-bold ${available ? "border-green-light/40 bg-green/15 text-sage" : "border-[#C18B4B]/40 bg-[#C18B4B]/10 text-[#F0D39D]"}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${available ? "bg-green-light" : "bg-[#C18B4B]"}`} aria-hidden />
                    {tag}
                  </span>
                </div>
                <h3 className="mb-3 font-display text-[19px] font-bold leading-7 text-white">{title}</h3>
                <p className="mb-5 flex-1 text-[15px] leading-6 text-[#CBD6DA]">{description}</p>
                <ul className="mb-6 space-y-2">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[13px] leading-5 text-[#D8E0E3]">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-green-light" aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/features"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-sage transition-all hover:gap-2.5 hover:text-white"
                  aria-label={`Learn more about ${title}`}
                >
                  Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
