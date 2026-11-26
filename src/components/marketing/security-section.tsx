import { Eye, FileKey2, Lock, ServerCrash, ShieldCheck, UserCheck } from "lucide-react";

const pillars = [
  { Icon: Lock, title: "Supabase services", description: "Authentication and data access are provided through the Supabase platform." },
  { Icon: UserCheck, title: "Role-based access", description: "Organisation roles and database policies define application access boundaries." },
  { Icon: Eye, title: "Activity records", description: "Selected organisation and assessment actions create timestamped activity records." },
  { Icon: FileKey2, title: "Authentication", description: "Supabase Auth provides sign-in. MFA enforcement remains a planned security control." },
  { Icon: ShieldCheck, title: "Review in progress", description: "Security architecture and policy coverage are under ongoing verification." },
  { Icon: ServerCrash, title: "Request-level checks", description: "Protected routes and server actions use authentication and authorization checks." },
];

export function SecuritySection() {
  return (
    <section className="border-t border-line bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28" aria-labelledby="security-heading">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-teal">Security first</p>
            <h2 id="security-heading" className="font-display text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-ink sm:text-[40px] lg:text-[42px]">
              Controls should be clear, not implied
            </h2>
            <p className="mt-5 max-w-md text-[16px] leading-7 text-secondary">
              Security requirements are part of the product design. Production controls and assurances should be verified before reliance.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["Supabase Auth", "Postgres RLS", "Role-aware application", "Review ongoing"].map((item) => (
                <span key={item} className="rounded-full border border-sage bg-[#F4F8F6] px-3 py-2 text-xs font-bold text-teal">{item}</span>
              ))}
            </div>
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {pillars.map(({ Icon, title, description }) => (
              <article key={title} className="bg-[#FDFDFC] p-6 sm:p-7">
                <Icon className="h-5 w-5 text-teal" aria-hidden />
                <h3 className="mt-5 font-display text-[17px] font-bold text-ink">{title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-secondary">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
