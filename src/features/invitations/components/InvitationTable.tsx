'use client';

import React from 'react';
import { Building2, Clock, Copy, Mail, Shield, ShieldAlert, Trash2 } from 'lucide-react';
import type { InvitationWithMeta } from '@/types/invitations';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { revokeInvitationAction, deleteInvitationAction } from '../actions/invitations';
import { useRouter } from 'next/navigation';

interface InvitationTableProps {
  invitations: InvitationWithMeta[];
  userRole: string;
}

export function InvitationTable({ invitations, userRole }: InvitationTableProps) {
  const [isPending, startTransition] = React.useTransition();
  const [copiedToken, setCopiedToken] = React.useState<string | null>(null);
  const router = useRouter();

  const handleRevoke = (id: string) => {
    if (confirm('Are you sure you want to revoke this invitation? The invitee will not be able to join using this link.')) {
      startTransition(async () => {
        const res = await revokeInvitationAction(id);
        if (res.success) {
          router.refresh();
        } else {
          alert(res.error || 'Failed to revoke invitation');
        }
      });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this invitation? It will be removed permanently.')) {
      startTransition(async () => {
        const res = await deleteInvitationAction(id);
        if (res.success) {
          router.refresh();
        } else {
          alert(res.error || 'Failed to delete invitation');
        }
      });
    }
  };

  const copyLink = (token: string) => {
    const origin = window.location.origin;
    const url = `${origin}/accept-invite/${token}`;
    navigator.clipboard.writeText(url);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const renderActions = (inv: InvitationWithMeta) => {
    const isPendingStatus = inv.status === 'pending';

    return (
      <div className="inline-flex items-center gap-1">
        {isPendingStatus && (
          <button
            type="button"
            onClick={() => copyLink(inv.token)}
            disabled={isPending}
            aria-label={copiedToken === inv.token ? `Invitation link copied for ${inv.email}` : `Copy invitation link for ${inv.email}`}
            title="Copy invitation link"
            className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
              copiedToken === inv.token
                ? 'border-green-light/20 bg-green-light/10 text-[#C2DED5]'
                : 'border-surface-600 text-slate-200 hover:bg-surface-700/70 hover:text-white'
            }`}
          >
            <Copy className="h-4 w-4" aria-hidden />
            {copiedToken === inv.token ? 'Copied' : 'Copy link'}
          </button>
        )}
        {isPendingStatus && (
          <button
            type="button"
            onClick={() => handleRevoke(inv.id)}
            disabled={isPending}
            aria-label={`Revoke invitation for ${inv.email}`}
            title="Revoke invitation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-surface-700/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShieldAlert className="h-4 w-4" aria-hidden />
          </button>
        )}
        <button
          type="button"
          onClick={() => handleDelete(inv.id)}
          disabled={isPending}
          aria-label={`Delete invitation record for ${inv.email}`}
          title="Delete invitation record"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-rose-500/10 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
      </div>
    );
  };

  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-surface-700/70 bg-surface-900/80 2xl:block">
        <table className="w-full min-w-[1180px] divide-y divide-surface-700/60 text-left text-sm">
          <thead className="bg-surface-800/80 text-xs font-semibold uppercase tracking-wide text-slate-300">
            <tr>
              <th scope="col" className="px-4 py-4">Email</th>
              <th scope="col" className="px-4 py-4">Role</th>
              <th scope="col" className="px-4 py-4">Department</th>
              <th scope="col" className="px-4 py-4">Status</th>
              <th scope="col" className="px-4 py-4">Expires</th>
              <th scope="col" className="px-4 py-4">Invited by</th>
              <th scope="col" className="px-4 py-4">Created</th>
              <th scope="col" className="px-4 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-700/50 text-slate-200">
            {invitations.map((inv) => {
              const roleName = inv.role?.name ?? 'Employee';
              const deptName = inv.department?.name ?? 'None';
              const inviterName = inv.inviter
                ? [inv.inviter.first_name, inv.inviter.last_name].filter(Boolean).join(' ') || inv.inviter.email
                : 'Unknown';
              const createdDate = new Date(inv.created_at).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });
              const expiresDate = new Date(inv.expires_at).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });

              return (
                <tr key={inv.id} className="transition-colors hover:bg-surface-800/45">
                  <td className="max-w-[18rem] px-4 py-4 font-semibold text-white">
                    <span className="flex items-start gap-2 break-all">
                      <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                      {inv.email}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-300">
                    <span className="flex items-center gap-2">
                      <Shield className="h-4 w-4 flex-shrink-0 text-green-light" aria-hidden />
                      {roleName}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-300">
                    <span className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                      {deptName}
                    </span>
                  </td>
                  <td className="px-4 py-4"><StatusBadge status={inv.status} /></td>
                  <td className="whitespace-nowrap px-4 py-4 text-slate-300">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                      {expiresDate}
                    </span>
                  </td>
                  <td className="max-w-[14rem] whitespace-normal break-words px-4 py-4 text-slate-300">{inviterName}</td>
                  <td className="whitespace-nowrap px-4 py-4 text-slate-300">{createdDate}</td>
                  <td className="px-3 py-2 text-right">{renderActions(inv)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 2xl:hidden" aria-label="Invitations">
        {invitations.map((inv) => {
          const roleName = inv.role?.name ?? 'Employee';
          const deptName = inv.department?.name ?? 'None';
          const inviterName = inv.inviter
            ? [inv.inviter.first_name, inv.inviter.last_name].filter(Boolean).join(' ') || inv.inviter.email
            : 'Unknown';
          const createdDate = new Date(inv.created_at).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          });
          const expiresDate = new Date(inv.expires_at).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          });

          return (
            <li key={inv.id} className="rounded-2xl border border-surface-700/70 bg-surface-900/80 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                  <p className="break-all font-semibold leading-5 text-white">{inv.email}</p>
                </div>
                <StatusBadge status={inv.status} />
              </div>
              <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-surface-700/60 pt-3 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-400">Role</dt>
                  <dd className="mt-1 flex items-center gap-2 text-sm text-slate-200">
                    <Shield className="h-4 w-4 text-green-light" aria-hidden />
                    {roleName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-400">Department</dt>
                  <dd className="mt-1 flex items-center gap-2 text-sm text-slate-200">
                    <Building2 className="h-4 w-4 text-slate-400" aria-hidden />
                    {deptName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-400">Expires</dt>
                  <dd className="mt-1 flex items-center gap-2 text-sm text-slate-200">
                    <Clock className="h-4 w-4 text-slate-400" aria-hidden />
                    {expiresDate}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-400">Invited by</dt>
                  <dd className="mt-1 break-words text-sm text-slate-200">{inviterName}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-400">Created</dt>
                  <dd className="mt-1 text-sm text-slate-200">{createdDate}</dd>
                </div>
              </dl>
              <div className="mt-3 flex justify-end border-t border-surface-700/60 pt-2">
                {renderActions(inv)}
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
