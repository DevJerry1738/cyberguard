import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Activity, ArrowDown, ArrowUpRight, Building2, ClipboardCheck, Users } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { ActivityTimeline } from '@/components/dashboard/ActivityTimeline';
import { AssessmentFocusPanel } from '@/components/dashboard/AssessmentFocusPanel';
import { getRecentAuditLogs } from '@/features/organizations/actions/data';
import { listAssessmentSessions } from '@/features/assessments/actions/sessions';
import type { AssessmentSession } from '@/features/assessments/schemas/session';
import { PERMISSIONS } from '@/features/authorization/permissions';
import { roleHasPermission } from '@/features/authorization/roles';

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

  const organizationId = profile?.organization_id ?? null;
  let memberCount: number | null = null;
  let departmentCount: number | null = null;
  let userRole = 'Employee';
  let auditLogs = [] as Awaited<ReturnType<typeof getRecentAuditLogs>>;
  let sessions: AssessmentSession[] = [];

  if (organizationId) {
    const [membersResult, departmentsResult, membershipResult, logs, assessmentSessions] = await Promise.all([
      supabase
        .from('organization_members')
        .select('profile_id', { count: 'exact', head: true })
        .eq('organization_id', organizationId),
      supabase
        .from('departments')
        .select('id', { count: 'exact', head: true })
        .eq('organization_id', organizationId),
      supabase
        .from('organization_members')
        .select('roles(name)')
        .eq('profile_id', user.id)
        .eq('organization_id', organizationId)
        .single(),
      getRecentAuditLogs(8, organizationId),
      listAssessmentSessions(),
    ]);

    memberCount = membersResult.count;
    departmentCount = departmentsResult.count;
    if (membershipResult.data?.roles && typeof membershipResult.data.roles === 'object' && 'name' in membershipResult.data.roles) {
      userRole = membershipResult.data.roles.name as string;
    }
    auditLogs = logs;
    sessions = assessmentSessions;
  }

  const firstName = profile?.first_name ?? user.email?.split('@')[0] ?? 'there';
  const activeSessions = sessions.filter(session => session.status === 'In Progress' || session.status === 'Draft');
  const activeSession = activeSessions.find(session => session.status === 'In Progress') ?? activeSessions[0] ?? null;
  const completedSessionCount = sessions.filter(session => session.status === 'Completed').length;
  const canCreateAssessment = ['Owner', 'Admin', 'Security Officer'].includes(userRole);

  const workspaceSignals = [
    { label: 'Team members', value: memberCount ?? '—', note: 'in this workspace', icon: Users, tone: 'text-green-light' },
    { label: 'Departments', value: departmentCount ?? '—', note: 'organization units', icon: Building2, tone: 'text-[#B9C9F0]' },
    { label: 'Compliance', value: 'Not assessed', note: 'score not available yet', icon: ClipboardCheck, tone: 'text-[#C7B7F2]' },
    { label: 'Risk posture', value: 'Not available', note: 'tracking not connected', icon: Activity, tone: 'text-[#E8C48A]' },
  ];

  const quickLinks = [
    { href: '/departments', label: 'Departments', description: 'Organize your workspace', icon: Building2, permission: PERMISSIONS.DEPARTMENTS_VIEW },
    { href: '/members', label: 'Team', description: 'Manage workspace access', icon: Users, permission: PERMISSIONS.MEMBERS_VIEW },
    { href: '/assessments', label: 'All assessments', description: 'Review sessions and progress', icon: ClipboardCheck, permission: PERMISSIONS.ASSESSMENTS_VIEW },
  ].filter(item => roleHasPermission(userRole, item.permission));

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
      <header className="mb-6 flex flex-col gap-4 border-b border-surface-700/50 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-green-light">
            <span className="h-1.5 w-1.5 rounded-full bg-green-light shadow-[0_0_10px_rgba(145,179,171,0.65)]" aria-hidden />
            Security operations
          </p>
          <h1 className="break-words font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Your team&rsquo;s security work, at a glance.
          </p>
        </div>
        {canCreateAssessment && (
          <Link
            href="/assessments/new"
            className="inline-flex min-h-11 w-full flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-[#DCE8E2] px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light focus-visible:ring-offset-2 focus-visible:ring-offset-surface-950 sm:w-auto"
          >
            Launch assessment
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </header>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.85fr)]">
        <AssessmentFocusPanel
          session={activeSession}
          activeSessionCount={activeSessions.length}
          completedSessionCount={completedSessionCount}
          canCreate={canCreateAssessment}
        />

        <section
          aria-labelledby="workspace-signals-heading"
          className="rounded-3xl border border-surface-700/50 bg-surface-900/80 p-4 sm:p-5"
        >
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Organization</p>
              <h2 id="workspace-signals-heading" className="mt-1 font-display text-lg font-semibold text-white">
                Workspace signals
              </h2>
            </div>
            <span className="text-xs text-slate-500">Current snapshot</span>
          </div>

          <dl className="grid grid-cols-2 gap-2.5">
            {workspaceSignals.map(({ label, value, note, icon: Icon, tone }) => (
              <div key={label} className="min-w-0 rounded-2xl border border-surface-700/40 bg-surface-800/45 p-3">
                <dt className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <Icon className={`h-3.5 w-3.5 flex-shrink-0 ${tone}`} aria-hidden />
                  <span className="truncate">{label}</span>
                </dt>
                <dd className={`mt-3 truncate font-display text-xl font-bold leading-tight ${value === 'Not assessed' || value === 'Not available' ? 'text-sm text-white sm:text-base' : 'text-white'}`}>
                  {value}
                </dd>
                <p className="mt-1 truncate text-[10px] leading-4 text-slate-400">{note}</p>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.85fr)]">
        <section
          aria-labelledby="recent-activity-heading"
          className="min-w-0 rounded-3xl border border-surface-700/50 bg-surface-900/80 p-4 sm:p-5"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace pulse</p>
              <h2 id="recent-activity-heading" className="mt-1 font-display text-base font-semibold text-white">
                Recent activity
              </h2>
            </div>
            <span className="rounded-full border border-surface-700/60 bg-surface-800/60 px-2.5 py-1 text-xs font-medium text-slate-300">
              {auditLogs.length} {auditLogs.length === 1 ? 'update' : 'updates'}
            </span>
          </div>

          <ActivityTimeline logs={auditLogs.slice(0, 3)} />
          {auditLogs.length > 3 && (
            <details className="group mt-3 border-t border-surface-800 pt-3">
              <summary className="flex min-h-9 cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-green-light outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-green-light [&::-webkit-details-marker]:hidden">
                <span>Show {auditLogs.length - 3} older updates</span>
                <ArrowDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="pt-4">
                <ActivityTimeline logs={auditLogs.slice(3)} />
              </div>
            </details>
          )}
        </section>

        <section
          aria-labelledby="quick-links-heading"
          className="rounded-3xl border border-surface-700/50 bg-surface-900/80 p-4 sm:p-5"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">Workspace navigation</p>
          <h2 id="quick-links-heading" className="mb-3 mt-1 font-display text-base font-semibold text-white">
            Quick links
          </h2>
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
            {quickLinks.map(({ href, label, description, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-surface-700/40 bg-surface-800/40 p-3 transition-colors hover:border-green-light/40 hover:bg-surface-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
              >
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-surface-700/50 text-slate-300 transition-colors group-hover:bg-green-light/10 group-hover:text-green-light">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-white">{label}</span>
                  <span className="mt-0.5 block truncate text-xs text-slate-400">{description}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 flex-shrink-0 text-slate-500 transition-colors group-hover:text-green-light" aria-hidden />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
