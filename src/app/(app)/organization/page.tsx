import type { Metadata } from 'next';
import { getOrganization, getMembers } from '@/features/organizations/actions/data';
import { getDepartments } from '@/features/departments/actions/departments';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { Building2, Globe, Clock, Users, LayoutGrid, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Organization',
  description: 'View your organization details and settings.',
};

export default async function OrganizationPage() {
  const [org, members, departments] = await Promise.all([
    getOrganization(),
    getMembers(),
    getDepartments(),
  ]);

  const settings = org?.settings ?? null;

  const createdDate = org?.created_at
    ? new Date(org.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : '—';

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
      <PageHeader
        title="Organization"
        description="Your organization profile and configuration."
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3 xl:gap-6">
        {/* Main info */}
        <div className="space-y-4 xl:col-span-2">
          {/* Name / Slug card */}
          <div className="rounded-2xl border border-surface-700/60 bg-surface-900/80 p-5 sm:p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/15 border border-brand-500/25">
                <Building2 className="h-6 w-6 text-brand-400" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white font-display">{org?.name ?? '—'}</h2>
                <p className="text-sm text-slate-400 font-mono">slug: {org?.slug ?? '—'}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoRow icon={Globe} label="Industry" value={settings?.industry ?? '—'} />
              <InfoRow icon={Users} label="Company Size" value={settings?.company_size ?? '—'} />
              <InfoRow icon={Globe} label="Country" value={settings?.country ?? '—'} />
              <InfoRow icon={Clock} label="Timezone" value={settings?.timezone ?? '—'} />
              <InfoRow icon={Calendar} label="Created" value={createdDate} />
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            <MiniStat value={String(members.length)} label="Members" icon={Users} />
            <MiniStat value={String(departments.length)} label="Departments" icon={LayoutGrid} />
            <MiniStat value="—" label="Assessments" icon={Building2} note="Not available yet" />
          </div>
        </div>

        {/* Side info */}
        <div className="rounded-2xl border border-surface-700/60 bg-surface-900/80 p-5 sm:p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Quick Info</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Organization ID</p>
              <p className="mt-1 break-all font-mono text-sm text-slate-200">{org?.id ?? '—'}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Plan</p>
              <p className="mt-1 text-slate-200">Free Tier</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Compliance Status</p>
              <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/15 text-amber-400 border border-amber-500/25">
                Not assessed
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-surface-700/50 bg-surface-800/40 p-3">
      <Icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
      <div>
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  );
}

function MiniStat({
  value,
  label,
  icon: Icon,
  note,
}: {
  value: string;
  label: string;
  icon: React.ElementType;
  note?: string;
}) {
  return (
    <div className="rounded-2xl border border-surface-700/60 bg-surface-900/80 p-4 text-center">
      <div className="flex justify-center mb-2">
        <Icon className="h-4 w-4 text-slate-400" aria-hidden />
      </div>
      <p className="text-2xl font-bold text-white font-display">{value}</p>
      <p className="mt-1 text-sm text-slate-300">{note ?? label}</p>
    </div>
  );
}
