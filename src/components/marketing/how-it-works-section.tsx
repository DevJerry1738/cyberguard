const steps = [
  { number: "01", title: "Create an account and workspace", description: "Create your workspace, configure the organisation profile and invite team members.", detail: "Email authentication and organisation onboarding" },
  { number: "02", title: "Complete your first assessment", description: "Build a template, organise questions by security domain, and assign an assessment session.", detail: "Templates, drafts and session assignment" },
  { number: "03", title: "Review assessment progress", description: "Review saved responses and follow the session through completion and submission.", detail: "Response and progress tracking" },
  { number: "04", title: "Review activity", description: "Use the available activity history to understand recent organisation and assessment actions.", detail: "Selected application activity records" },
  { number: "05", title: "Explore upcoming capabilities", description: "Review the roadmap for risk management, compliance analytics and reporting.", detail: "Clearly identified as not yet available" },
];

export function HowItWorksSection() {
  return (
    <section className="bg-ivory px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28" aria-labelledby="how-it-works-heading">
      <div className="container-wide">
        <div className="mb-12 max-w-2xl sm:mb-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-teal">Getting started</p>
          <h2 id="how-it-works-heading" className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[40px] lg:text-[42px]">
            A clear progression from setup to review
          </h2>
          <p className="mt-5 text-base leading-7 text-secondary sm:text-[17px]">
            Current functionality focuses on organisation setup and the assessment lifecycle.
          </p>
        </div>
        <ol className="grid gap-0 md:grid-cols-5" role="list">
          {steps.map((step, index) => (
            <li key={step.number} className="relative border-l border-[#BCD1CB] px-5 pb-10 last:pb-0 md:border-l-0 md:border-t md:px-5 md:pb-0 md:pt-7 md:first:pl-0 md:last:pr-0">
              <div className="absolute -left-[17px] top-0 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#BCD1CB] bg-ivory font-display text-xs font-bold text-teal md:-top-[17px] md:left-0">
                {step.number}
              </div>
              {index < steps.length - 1 && <div className="hidden md:absolute md:left-[34px] md:right-0 md:-top-px md:h-px md:bg-[#BCD1CB]" aria-hidden />}
              <h3 className="pt-12 font-display text-[17px] font-bold leading-6 text-ink md:pt-5">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-secondary">{step.description}</p>
              <p className="mt-4 border-l-2 border-sage pl-3 text-[13px] leading-5 text-secondary">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
