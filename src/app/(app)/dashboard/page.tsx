import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Shield, Users, Building2, TrendingUp, Activity, ArrowRight } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { ActivityTimeline } from '@/components/dashboard/ActivityTimeline';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { getRecentAuditLogs } from '@/features/organizations/actions/data';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'CyberGuard compliance and risk assessment dashboard.',
};

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('first_name, last_name, organization_id')
    .eq('id', user.id)
    .single();

  let orgId = profile?.organization_id ?? null;
  let memberCount = 1;
  let deptCount = 0;
  let userRole = 'Owner';
  let auditLogs = [] as Awaited<ReturnType<typeof getRecentAuditLogs>>;

  if (orgId) {
    const [membersRes, deptsRes, membershipRes, logs] = await Promise.all([
      supabase.from('organization_members').select('profile_id', { count: 'exact', head: true }).eq('organization_id', orgId),
      supabase.from('departments').select('id', { count: 'exact', head: true }).eq('organization_id', orgId),
      supabase.from('organization_members').select('roles(name)').eq('profile_id', user.id).eq('organization_id', orgId).single(),
      getRecentAuditLogs(8, orgId),
    ]);
    memberCount = membersRes.count ?? 1;
    deptCount = deptsRes.count ?? 0;
    if (membershipRes.data?.roles && typeof membershipRes.data.roles === 'object' && 'name' in membershipRes.data.roles) {
      userRole = membershipRes.data.roles.name as string;
    }
    auditLogs = logs;
  } else {
    auditLogs = [];
  }

  const firstName = profile?.first_name ?? user.email?.split('@')[0] ?? 'there';

  const quickActions = [
    { href: '/departments', label: 'Create Department', icon: Building2, description: 'Structure your org into departments' },
    { href: '/members', label: 'Invite Team Members', icon: Users, description: 'Bring your security team onboard' },
    { href: '/assessments', label: 'Start Assessment', icon: Shield, description: 'Run your first compliance assessment', disabled: true },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
      <PageHeader
        title={`Welcome back, ${firstName}`}
        description="Here's your organization's security overview."
      />

      {/* Stats */}
      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:mb-8 xl:grid-cols-4">
        <StatCard
          label="Team Members"
          value={memberCount}
          icon={Users}
          note={memberCount === 1 ? 'Just you for now' : `${memberCount} members`}
          colorClass="text-brand-400"
          bgClass="bg-brand-500/10"
          borderClass="border-brand-500/20"
        />
        <StatCard
          label="Departments"
          value={deptCount}
          icon={Building2}
          note={deptCount === 0 ? 'Create your first department' : `${deptCount} departments`}
          colorClass="text-accent-400"
          bgClass="bg-accent-500/10"
          borderClass="border-accent-500/20"
        />
        <StatCard
          label="Compliance Score"
          value="Not assessed"
          icon={TrendingUp}
          note="Complete an assessment to see your score"
          colorClass="text-violet-400"
          bgClass="bg-violet-500/10"
          borderClass="border-violet-500/20"
        />
        <StatCard
          label="Open Risks"
          value="Unavailable"
          icon={Activity}
          note="Risk tracking data isn't available"
          colorClass="text-amber-400"
          bgClass="bg-amber-500/10"
          borderClass="border-amber-500/20"
        />
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-1 gap-4 2xl:grid-cols-[minmax(0,1.65fr)_minmax(19rem,0.95fr)]">
        {/* Activity */}
        <section aria-labelledby="recent-activity-heading" className="min-w-0 rounded-2xl border border-surface-700/50 bg-surface-900/80 p-4 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-green-light">Workspace pulse</p>
              <h2 id="recent-activity-heading" className="mt-1 text-base font-semibold text-white">Recent activity</h2>
            </div>
            <span className="rounded-full border border-surface-700/60 bg-surface-800/60 px-3 py-1 text-xs font-medium text-slate-300">
              {auditLogs.length} {auditLogs.length === 1 ? 'event' : 'events'}
            </span>
          </div>
          <ActivityTimeline logs={auditLogs} />
        </section>

        {/* Quick actions */}
        <section aria-labelledby="quick-actions-heading" className="min-w-0 rounded-2xl border border-surface-700/50 bg-surface-900/80 p-4 sm:p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-green-light">Next steps</p>
            <h2 id="quick-actions-heading" className="mt-1 text-base font-semibold text-white">Quick actions</h2>
          </div>
          <div className="space-y-3">
            {quickActions.map(({ href, label, icon: Icon, description, disabled }) => (
              disabled ? (
                <div
                  key={label}
                  aria-disabled="true"
                  className="flex cursor-not-allowed items-start gap-3 rounded-xl border border-surface-700/50 bg-surface-800/30 p-3 opacity-70"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-700/50 flex-shrink-0">
                    <Icon className="h-4 w-4 text-slate-400" aria-hidden />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-300">{label}</p>
                    <p className="mt-0.5 text-xs leading-5 text-slate-400">{description}</p>
                  </div>
                </div>
              ) : (
                <Link
                  key={label}
                  href={href}
                  className="group flex items-start gap-3 rounded-xl border border-surface-700/50 bg-surface-800/30 p-3 transition-colors hover:border-green-light/40 hover:bg-surface-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-700/50 group-hover:bg-brand-500/15 flex-shrink-0 transition-colors">
                    <Icon className="h-4 w-4 text-slate-300 group-hover:text-green-light transition-colors" aria-hidden />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white">{label}</p>
                    <p className="mt-0.5 text-xs leading-5 text-slate-400">{description}</p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-slate-500 transition-colors group-hover:text-green-light" aria-hidden />
                </Link>
              )
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
