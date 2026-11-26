import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ClipboardCheck, UsersRound } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import LoginForm from "@/features/auth/components/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your CyberGuard account to access your compliance dashboard.",
  alternates: { canonical: "/login" },
};

const workspaceFeatures = [
  {
    icon: ClipboardCheck,
    title: "Assessment workflows",
    description: "Organize security reviews from one workspace.",
  },
  {
    icon: UsersRound,
    title: "Team coordination",
    description: "Keep departments and participation in view.",
  },
];

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-ivory text-ink lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
      <section className="relative isolate flex min-h-[280px] flex-col overflow-hidden bg-ink px-6 py-7 text-white sm:min-h-[320px] sm:px-10 sm:py-9 lg:min-h-screen lg:justify-between lg:px-12 lg:py-10 xl:px-16">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden />
        <div className="pointer-events-none absolute -right-36 -top-32 h-96 w-96 rounded-full bg-teal/30 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-48 -left-20 h-96 w-96 rounded-full bg-green/15 blur-3xl" aria-hidden />

        <div className="relative z-10">
          <BrandLogo inverse />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-xl py-8 lg:py-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-green-light">
            Cybersecurity assessment workspace
          </p>
          <h2 className="max-w-lg font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl xl:text-[46px]">
            Make security progress visible.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-6 text-[#CBD6DA] sm:text-base sm:leading-7">
            Bring assessments, teams, and day-to-day security work together in one clear workspace.
          </p>

          <div className="mt-7 hidden gap-3 sm:grid sm:grid-cols-2 lg:mt-10">
            {workspaceFeatures.map(({ icon: Icon, title, description }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm">
                <Icon className="h-5 w-5 text-green-light" aria-hidden />
                <p className="mt-4 text-sm font-semibold text-white">{title}</p>
                <p className="mt-1 text-xs leading-5 text-[#AFC0C6]">{description}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 hidden text-xs text-[#AFC0C6] lg:block">
          A clearer way to organize security work.
        </p>
      </section>

      <section className="flex items-center justify-center px-4 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <div className="w-full max-w-md rounded-3xl border border-line bg-white p-6 shadow-[0_20px_70px_rgba(23,45,61,0.08)] sm:p-9 lg:p-10">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal">Account access</p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-[34px]">
              Welcome back
            </h1>
            <p className="mt-2 text-sm leading-6 text-secondary">
              Sign in to your organisation&rsquo;s security workspace.
            </p>
          </div>

          <LoginForm />

          <div className="mt-7 border-t border-line pt-6">
            <p className="text-center text-sm text-secondary">
              Don&rsquo;t have an account?{" "}
              <Link href="/register" className="font-semibold text-teal underline-offset-4 hover:underline focus-visible:rounded-sm">
                Create an account
                <ArrowUpRight className="ml-1 inline h-3.5 w-3.5" aria-hidden />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
