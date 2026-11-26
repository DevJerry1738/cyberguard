const scenarios = [
  { number: "01", title: "Assessment preparation", description: "An organisation builds a template, assigns a session and prepares the team for a structured review." },
  { number: "02", title: "Collaborative completion", description: "Team members save responses as drafts and return to complete the session during their normal workflow." },
  { number: "03", title: "Progress review", description: "A reviewer checks session progress and completes the available review and submission flow." },
];

export function TestimonialsSection() {
  return (
    <section className="border-t border-line bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28" aria-labelledby="scenarios-heading">
      <div className="container-wide">
        <div className="mb-12 max-w-2xl sm:mb-14">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-teal">Illustrative scenarios</p>
          <h2 id="scenarios-heading" className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[40px] lg:text-[42px]">What a focused assessment workflow looks like</h2>
          <p className="mt-5 text-[15px] leading-6 text-secondary">Potential workflows, not customer results or verified testimonials.</p>
        </div>
        <div className="grid overflow-hidden rounded-xl border border-line md:grid-cols-3">
          {scenarios.map((scenario) => (
            <article key={scenario.number} className="border-b border-line p-6 last:border-b-0 md:border-b-0 md:border-r md:p-8 md:last:border-r-0">
              <span className="font-display text-xs font-bold tracking-[0.16em] text-green">{scenario.number}</span>
              <h3 className="mt-5 font-display text-[18px] font-bold text-ink">{scenario.title}</h3>
              <p className="mt-3 text-[15px] leading-6 text-secondary">{scenario.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
