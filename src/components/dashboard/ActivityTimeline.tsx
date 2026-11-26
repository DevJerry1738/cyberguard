import React from 'react';
import type { AuditLog } from '@/features/organizations/actions/data';
import {
  Shield,
  Building2,
  UserPlus,
  LogIn,
  Settings,
  Activity,
  Trash2,
  ClipboardCheck,
} from 'lucide-react';

function humanizeAction(action: string): string {
  const words = action.split(/[._-]+/).filter(Boolean);
  if (words.length === 0) return 'Activity recorded';
  return words.map((word, index) => index === 0
    ? word.charAt(0).toUpperCase() + word.slice(1)
    : word
  ).join(' ');
}

function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

function getActionMeta(action: string): { label: string; icon: React.ElementType; color: string } {
  const map: Record<string, { label: string; icon: React.ElementType; color: string }> = {
    'onboarding.complete': { label: 'Workspace initialized', icon: Shield, color: 'text-brand-400' },
    'department.create': { label: 'Department created', icon: Building2, color: 'text-accent-400' },
    'department.delete': { label: 'Department deleted', icon: Trash2, color: 'text-rose-400' },
    'member.invite': { label: 'Member invited', icon: UserPlus, color: 'text-violet-400' },
    'auth.sign_in': { label: 'User signed in', icon: LogIn, color: 'text-slate-400' },
    'settings.update': { label: 'Settings updated', icon: Settings, color: 'text-amber-400' },
    'assessment.draft.created': { label: 'Assessment draft created', icon: ClipboardCheck, color: 'text-brand-400' },
    'assessment.draft.auto_saved': { label: 'Assessment draft saved', icon: ClipboardCheck, color: 'text-brand-400' },
    'assessment.draft.manual_saved': { label: 'Assessment draft saved', icon: ClipboardCheck, color: 'text-brand-400' },
    'assessment.draft.resumed': { label: 'Assessment draft resumed', icon: ClipboardCheck, color: 'text-brand-400' },
    'assessment.draft.discarded': { label: 'Assessment draft discarded', icon: ClipboardCheck, color: 'text-amber-400' },
    'assessment.draft.conflict_detected': { label: 'Draft changes need review', icon: ClipboardCheck, color: 'text-amber-400' },
    'assessment.draft.conflict_resolved': { label: 'Draft changes resolved', icon: ClipboardCheck, color: 'text-brand-400' },
    'assessment.session.create': { label: 'Assessment session created', icon: ClipboardCheck, color: 'text-brand-400' },
    'assessment.submitted': { label: 'Assessment submitted', icon: ClipboardCheck, color: 'text-accent-400' },
  };
  return map[action] ?? { label: humanizeAction(action), icon: Activity, color: 'text-slate-400' };
}

interface ActivityTimelineProps {
  logs: AuditLog[];
}

export function ActivityTimeline({ logs }: ActivityTimelineProps) {
  if (logs.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-surface-700/70 px-4 py-8 text-center text-sm text-slate-400">
        No activity recorded yet.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-surface-800/80">
      {logs.map((log) => {
        const { label, icon: Icon, color } = getActionMeta(log.action);
        const actor = log.profiles
          ? `${log.profiles.first_name ?? ''} ${log.profiles.last_name ?? ''}`.trim() || log.profiles.email
          : 'System';

        return (
          <li key={log.id} className="flex min-w-0 items-start gap-3 py-3 first:pt-0 last:pb-0">
            <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl border border-surface-700/50 bg-surface-800/70">
              <Icon className={`h-4 w-4 ${color}`} aria-hidden />
            </div>
            <div className="flex-1 min-w-0">
              <p className="break-words text-sm leading-5 text-slate-200">{label}</p>
              <p className="mt-0.5 truncate text-xs text-slate-400">{actor}</p>
            </div>
            <time dateTime={log.created_at} className="flex-shrink-0 pt-0.5 text-xs text-slate-400">
              {formatRelativeTime(log.created_at)}
            </time>
          </li>
        );
      })}
    </ul>
  );
}
