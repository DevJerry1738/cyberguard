import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="bg-ivory px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8 lg:pb-28" aria-labelledby="cta-heading">
      <div className="container-wide">
        <div className="grid items-center gap-8 rounded-2xl border border-teal bg-ink px-6 py-12 sm:px-10 lg:grid-cols-[1fr_auto] lg:px-14 lg:py-14">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-green-light">Get started</p>
            <h2 id="cta-heading" className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px]">
              Give your assessments a clearer home
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-7 text-[#CBD6DA]">
              Create an organisation workspace and explore structured assessment templates and progress tracking.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link href="/register"><Button size="lg" className="h-12 rounded-lg px-6">Create a workspace <ArrowRight className="h-4 w-4" aria-hidden /></Button></Link>
            <Link href="/contact"><Button variant="secondary" size="lg" className="h-12 rounded-lg border-green-light/40 bg-transparent px-6 text-white hover:bg-white/10">Contact the team</Button></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
