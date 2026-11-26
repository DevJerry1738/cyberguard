import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function DashboardPreview() {
  return (
    <section className="bg-ink px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28" aria-labelledby="preview-heading">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-[.78fr_1.22fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-green-light">Platform preview</p>
            <h2 id="preview-heading" className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[42px]">
              One clear view of assessment progress
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-7 text-[#CBD6DA]">
              Explore the workspace dashboard and assessment queue as they appear in CyberGuard. These are static captures of the product UI, with workspace and member names replaced.
            </p>
            <div className="mt-8 space-y-4">
              {[["Workspace", "Team and department overview"], ["Assessments", "Session status and progress"], ["Participation", "Assessment workflow at a glance"]].map(([title, detail]) => (
                <div key={title} className="flex items-center gap-3 border-b border-[#36505D] pb-4">
                  <CheckCircle2 className="h-5 w-5 text-green-light" aria-hidden />
                  <div><p className="text-sm font-bold text-white">{title}</p><p className="text-[13px] text-[#AFC0C6]">{detail}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-[#36505D] bg-[#203744] p-3 shadow-[0_24px_60px_rgba(0,0,0,.18)] sm:p-5">
            <div className="mb-3 flex items-center justify-between rounded-lg border border-[#C18B4B]/35 bg-[#C18B4B]/10 px-4 py-2.5 text-xs font-bold text-[#F0D39D]">
              <span>CyberGuard product screens</span>
              <span className="hidden sm:inline">Static screenshots</span>
            </div>
            <div className="space-y-4">
              <figure className="overflow-hidden rounded-xl border border-[#36505D]">
                <figcaption className="bg-[#182F3B] px-4 py-2 text-xs font-semibold text-[#CBD6DA]">Workspace overview</figcaption>
                <Image
                  src="/product-screenshots/dashboard.png"
                  alt="CyberGuard workspace dashboard with team, department, compliance, and risk overview cards"
                  width={1260}
                  height={340}
                  className="block h-auto w-full"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </figure>
              <figure className="overflow-hidden rounded-xl border border-[#36505D]">
                <figcaption className="bg-[#182F3B] px-4 py-2 text-xs font-semibold text-[#CBD6DA]">Assessment sessions</figcaption>
                <Image
                  src="/product-screenshots/assessments.png"
                  alt="CyberGuard assessment sessions page showing active and completed baseline assessments"
                  width={1260}
                  height={845}
                  className="block h-auto w-full"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </figure>
            </div>
            <p className="mt-3 text-xs leading-5 text-[#AFC0C6]">
              Static captures from the application. Personal workspace and member names have been replaced.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
