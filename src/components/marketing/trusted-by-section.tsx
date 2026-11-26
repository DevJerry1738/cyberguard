const contexts = ["Technology", "Healthcare", "Finance", "Education", "Government", "Retail"];

export function TrustedBySection() {
  return (
    <section className="border-y border-line bg-ivory px-4 py-10 sm:px-6 lg:px-8" aria-label="Example industry contexts">
      <div className="container-wide">
        <p className="mb-7 text-center text-xs font-bold uppercase tracking-[0.16em] text-secondary">Suitable contexts for structured assessments</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {contexts.map((name, index) => (
            <div key={name} className="flex items-center justify-center gap-2 rounded-lg border border-transparent px-3 py-3 text-sm font-bold text-secondary">
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-sage bg-white text-[10px] text-teal">{String(index + 1).padStart(2, "0")}</span>
              {name}
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-[11px] leading-5 text-secondary">Industry labels are examples, not customer endorsements.</p>
      </div>
    </section>
  );
}
