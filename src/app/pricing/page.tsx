import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleHelp, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pricing",
  description: "CyberGuard pricing and plan details are not yet available.",
  alternates: { canonical: "/pricing" },
};

const details = [
  ["Plan availability", "Not yet announced"],
  ["Pricing and limits", "Require confirmation"],
  ["Commercial and service terms", "Contact the project team"],
];

export default function PricingPage() {
  return (
    <main>
      <section className="bg-ivory px-4 pb-16 pt-32 sm:px-6 sm:pb-20 lg:px-8" aria-labelledby="pricing-heading">
        <div className="container-wide grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-teal">Pricing</p>
            <h1 id="pricing-heading" className="font-display text-[clamp(2.7rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.04em] text-ink">
              Clear terms matter. We won’t guess at them.
            </h1>
          </div>
          <p className="max-w-xl text-base leading-7 text-secondary sm:text-[17px] lg:justify-self-end">
            CyberGuard pricing, plans, and commercial terms have not been finalised. Contact the team for current availability.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 pb-24 sm:px-6 lg:px-8" aria-label="Pricing information">
        <div className="container-wide grid gap-8 lg:grid-cols-[1fr_.8fr]">
          <div className="rounded-xl border border-line bg-[#FDFDFC] p-6 sm:p-9">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-[#E6D6BD] bg-[#F8F1E7] text-[#79562E]">
                <Info className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-display text-xl font-bold text-ink">Pricing is not available for purchase</h2>
                <p className="mt-3 max-w-xl text-[15px] leading-6 text-secondary">
                  We’re not publishing placeholder plans or prices. Ask the project team about product availability and confirmed commercial terms.
                </p>
                <Link href="/contact" className="mt-6 inline-block">
                  <Button size="lg" className="min-h-12 rounded-lg px-5">
                    Contact the team <ArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          <dl className="divide-y divide-line rounded-xl border border-line bg-white px-6 sm:px-7">
            {details.map(([label, detail]) => (
              <div key={label} className="grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4">
                <dt className="text-sm font-bold text-ink">{label}</dt>
                <dd className="text-sm text-secondary">{detail}</dd>
              </div>
            ))}
            <div className="flex items-start gap-3 py-5">
              <CircleHelp className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal" aria-hidden />
              <p className="text-sm leading-6 text-secondary">Assessment and organisation workflows are available in the application; roadmap features are not included as current plan commitments.</p>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
