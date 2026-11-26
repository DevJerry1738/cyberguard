'use client';

import React from 'react';
import { X, Mail, Shield, UserPlus, Loader2 } from 'lucide-react';
import { createInvitationAction } from '../actions/invitations';
import { CopyLinkButton } from './CopyLinkButton';

interface InviteMemberDialogProps {
  isOpen: boolean;
  onClose: () => void;
  departments: any[];
  roles: any[];
  onSuccess: () => void;
}

export function InviteMemberDialog({ isOpen, onClose, departments, roles, onSuccess }: InviteMemberDialogProps) {
  const [isPending, startTransition] = React.useTransition();
  const [error, setError] = React.useState<string | null>(null);
  const [inviteLink, setInviteLink] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setInviteLink(null);

    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await createInvitationAction(formData);
      if (result.success && result.inviteLink) {
        setInviteLink(result.inviteLink);
        // Log to console per MVP requirement
        console.log(`Generated invite link: ${result.inviteLink}`);
        onSuccess();
      } else {
        setError(result.error || 'Failed to generate invitation');
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-surface-700 bg-surface-900 p-5 shadow-2xl animate-in fade-in zoom-in-95 duration-150 sm:p-6">
        <button
          onClick={onClose}
          type="button"
          aria-label="Close invite dialog"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-surface-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        <div className="flex items-center space-x-2 text-emerald-400">
          <UserPlus className="h-5 w-5" aria-hidden />
          <h2 className="text-xl font-bold text-white">Invite Team Member</h2>
        </div>

        <p className="mt-1 text-sm leading-5 text-slate-300">
          Send an invitation link to onboard a new member.
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {inviteLink ? (
          <div className="mt-6 space-y-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 animate-in fade-in zoom-in-95">
            <h3 className="text-sm font-semibold text-emerald-400">Invitation Link Generated!</h3>
            <p className="text-sm leading-5 text-slate-300">
              Copy the onboarding token URL below and send it to your invitee.
            </p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={inviteLink}
                className="min-h-11 w-full min-w-0 rounded-lg border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-slate-200 selection:bg-brand-500/30 focus:outline-none"
              />
              <CopyLinkButton value={inviteLink} />
            </div>
            <div className="flex justify-end border-t border-surface-700 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-11 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-500"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-200">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  placeholder="e.g. employee@company.com"
                  className="min-h-11 block w-full rounded-xl border border-surface-600 bg-surface-800 py-2 pl-10 pr-3 text-sm text-white placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
                />
              </div>
            </div>

            <div>
              <label htmlFor="role_id" className="block text-sm font-medium text-slate-200">
                Organization Role <span className="text-red-500">*</span>
              </label>
              <div className="relative mt-1">
                <select
                  name="role_id"
                  id="role_id"
                  required
                  className="min-h-11 block w-full rounded-xl border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-white focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
                >
                  <option value="">Select a Role</option>
                  {roles.map(role => (
                    <option key={role.id} value={role.id}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="department_id" className="block text-sm font-medium text-slate-200">
                Department <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <div className="relative mt-1">
                <select
                  name="department_id"
                  id="department_id"
                  className="min-h-11 block w-full rounded-xl border border-surface-600 bg-surface-800 px-3 py-2 text-sm text-white focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
                >
                  <option value="">No Department</option>
                  {departments.map(dept => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse justify-end gap-3 border-t border-surface-700 pt-4 sm:flex-row">
              <button
                type="button"
                onClick={onClose}
                disabled={isPending}
                className="min-h-11 rounded-xl border border-surface-600 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:bg-surface-800 hover:text-white disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="flex min-h-11 items-center justify-center rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-500 disabled:opacity-50"
              >
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />}
                Generate Link
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
