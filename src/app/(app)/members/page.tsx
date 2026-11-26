import type { Metadata } from 'next';
import { getMembers } from '@/features/organizations/actions/data';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { EmptyState } from '@/components/dashboard/EmptyState';
import { RoleBadge } from '@/components/dashboard/RoleBadge';
import Link from 'next/link';
import { Users, Mail, Briefcase, Calendar, UserPlus } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Team Members',
  description: "Manage your organization's team members.",
};

export default async function MembersPage() {
  const members = await getMembers();

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
      <PageHeader
        title="Team Members"
        description={`${members.length} member${members.length !== 1 ? 's' : ''} in your organization`}
      >
        <Link
          id="invite-member-btn"
          href="/invitations"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-glow-sm transition-all hover:bg-brand-600"
        >
          <UserPlus className="h-4 w-4" aria-hidden />
          Invite Member
        </Link>
      </PageHeader>

      {members.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No team members yet"
          description="Your organization has no members. Invite your security team to collaborate."
        />
      ) : (
        <>
          <div className="hidden overflow-x-auto rounded-2xl border border-surface-700/60 bg-surface-900/80 xl:block">
            <div className="min-w-[860px]">
              <div className="grid grid-cols-12 gap-4 border-b border-surface-700/60 bg-surface-800/60 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-300">
                <div className="col-span-4">Member</div>
                <div className="col-span-3">Job title</div>
                <div className="col-span-2">Role</div>
                <div className="col-span-3">Email</div>
              </div>
              <ul className="divide-y divide-surface-700/50">
                {members.map((member) => {
                  const p = member.profiles;
                  const fullName = p
                    ? `${p.first_name ?? ''} ${p.last_name ?? ''}`.trim() || p.email
                    : 'Unknown';
                  const initials = p
                    ? `${(p.first_name ?? '').charAt(0)}${(p.last_name ?? '').charAt(0)}`.toUpperCase() || p.email.charAt(0).toUpperCase()
                    : '?';
                  const roleName = member.roles?.name ?? 'Employee';
                  const joinDate = new Date(member.joined_at).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  });

                  return (
                    <li key={member.profile_id} className="grid grid-cols-12 items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-800/35">
                      <div className="col-span-4 flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-brand-500/25 bg-brand-500/15">
                          <span className="text-xs font-bold text-brand-300">{initials}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="break-words text-sm font-semibold text-white">{fullName}</p>
                          <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                            <Calendar className="h-3.5 w-3.5 flex-shrink-0" aria-hidden />
                            <span>Joined {joinDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="col-span-3 flex min-w-0 items-center gap-2">
                        <Briefcase className="h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                        <span className="break-words text-sm text-slate-300">
                          {p?.job_title ?? <span className="italic text-slate-400">Not set</span>}
                        </span>
                      </div>
                      <div className="col-span-2"><RoleBadge role={roleName} /></div>
                      <div className="col-span-3 flex min-w-0 items-center gap-2">
                        <Mail className="h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                        <span className="break-all text-sm text-slate-300">{p?.email ?? '—'}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <ul className="space-y-3 xl:hidden">
            {members.map((member) => {
              const p = member.profiles;
              const fullName = p
                ? `${p.first_name ?? ''} ${p.last_name ?? ''}`.trim() || p.email
                : 'Unknown';
              const initials = p
                ? `${(p.first_name ?? '').charAt(0)}${(p.last_name ?? '').charAt(0)}`.toUpperCase() || p.email.charAt(0).toUpperCase()
                : '?';
              const joinDate = new Date(member.joined_at).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              });

              return (
                <li key={member.profile_id} className="rounded-2xl border border-surface-700/60 bg-surface-900/80 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-brand-500/25 bg-brand-500/15">
                      <span className="text-sm font-bold text-brand-300">{initials}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="break-words font-semibold text-white">{fullName}</h2>
                        <RoleBadge role={member.roles?.name ?? 'Employee'} />
                      </div>
                      <p className="mt-2 flex items-start gap-2 break-all text-sm text-slate-300">
                        <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                        {p?.email ?? '—'}
                      </p>
                      <p className="mt-2 flex items-start gap-2 text-sm text-slate-300">
                        <Briefcase className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                        {p?.job_title ?? <span className="italic text-slate-400">Job title not set</span>}
                      </p>
                      <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                        <Calendar className="h-4 w-4 flex-shrink-0" aria-hidden />
                        Joined {joinDate}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
