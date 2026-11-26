import {
  TableProperties,
  EyeOff,
  PieChart,
  GitBranch,
  LayoutDashboard,
} from "lucide-react";

const painPoints = [
  {
    Icon: TableProperties,
    title: "Manual Compliance Tracking",
    description:
      "Teams often track evidence in spreadsheets. CyberGuard is building structured assessment workflows; evidence collection automation and framework mapping are planned capabilities.",
  },
  {
    Icon: EyeOff,
    title: "Unknown Security Gaps",
    description:
      "Structured questionnaires can help teams document security processes. CyberGuard does not scan for vulnerabilities or detect threats.",
  },
  {
    Icon: PieChart,
    title: "Poor Risk Visibility",
    description:
      "A centralized risk score is planned. Current risk scoring and risk-signal aggregation are not available in the application.",
  },
  {
    Icon: GitBranch,
    title: "Fragmented Reporting",
    description:
      "Generated compliance reports are planned. The current reports page does not yet produce downloadable reports.",
  },
  {
    Icon: LayoutDashboard,
    title: "No Centralized Command Centre",
    description:
      "Security teams often work across disconnected tools. CyberGuard brings organization and assessment workflows together in one workspace; broader security analytics are planned.",
  },
];

export function WhyCyberGuardSection() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28" aria-labelledby="why-heading">
      <div className="container-wide">
        <div className="mb-12 max-w-3xl sm:mb-14">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-teal">The problem</p>
          <h2 id="why-heading" className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[40px] lg:text-[42px]">
            Security compliance is complex. Start with a structured assessment.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-secondary sm:text-[17px]">
            Most organisations manage security across spreadsheets, disconnected tools and reactive processes.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {painPoints.map(({ Icon, title, description }, i) => (
            <div
              key={title}
              className={`rounded-xl border border-line bg-[#FDFDFC] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#BCD1CB] hover:shadow-[0_12px_30px_rgba(23,45,61,.06)] ${i < 3 ? "lg:col-span-4" : "lg:col-span-6"}`}
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg border border-sage bg-sage-wash">
                <Icon className="h-5 w-5 text-teal" aria-hidden />
              </div>
              <h3 className="font-display text-[17px] font-bold leading-6 text-ink">{title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-secondary">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
