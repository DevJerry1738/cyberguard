import Link from 'next/link';
import { ArrowRight, ClipboardCheck, Plus } from 'lucide-react';
import type { AssessmentSession } from '@/features/assessments/schemas/session';

interface AssessmentFocusPanelProps {
  session: AssessmentSession | null;
  activeSessionCount: number;
  completedSessionCount: number;
  canCreate: boolean;
}

export function AssessmentFocusPanel({
  session,
  activeSessionCount,
  completedSessionCount,
  canCreate,
}: AssessmentFocusPanelProps) {
  const progress = Math.max(0, Math.min(100, session?.progress_percent ?? 0));
  const actionHref = session
    ? `/assessments/sessions/${session.id}/wizard`
    : canCreate
      ? '/assessments/new'
      : '/assessments';
  const actionLabel = session
    ? 'Resume assessment'
    : canCreate
      ? 'Launch an assessment'
      : 'View assessments';

  return (
    <section
      aria-labelledby="assessment-focus-heading"
      className="relative isolate overflow-hidden rounded-3xl border border-[#42616B] bg-[radial-gradient(ellipse_at_top_right,rgba(77,137,128,0.22),transparent_52%),linear-gradient(135deg,#203A47_0%,#172D3D_70%)] p-5 shadow-[0_20px_55px_rgba(4,17,25,0.2)] sm:p-7"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/[0.06]" aria-hidden />
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/[0.06]" aria-hidden />

      <div className="relative">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-green-light">
            <ClipboardCheck className="h-4 w-4" aria-hidden />
            <span>Assessment focus</span>
          </div>
          {session ? (
            <span className="rounded-full border border-green-light/25 bg-green-light/10 px-3 py-1 text-xs font-semibold text-[#C2DED5]">
              {session.status}
            </span>
          ) : (
            <span className="rounded-full border border-surface-600/70 bg-surface-800/60 px-3 py-1 text-xs font-medium text-slate-300">
              {completedSessionCount} completed
            </span>
          )}
        </div>

        {session ? (
          <div className="grid items-center gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <p className="text-sm text-slate-300">
                {activeSessionCount > 1
                  ? `${activeSessionCount} sessions need attention`
                  : 'Pick up where your team left off'}
              </p>
              <h2 id="assessment-focus-heading" className="mt-2 break-words font-display text-2xl font-bold leading-tight text-white sm:text-[30px]">
                {session.template_name}
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                {session.template_framework} <span aria-hidden>·</span> v{session.template_version}
              </p>

              <div className="mt-6 max-w-lg">
                <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-slate-300">Assessment progress</span>
                  <span className="font-semibold text-white">{progress}%</span>
                </div>
                <div
                  role="progressbar"
                  aria-label={`${session.template_name} progress`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  className="h-2 overflow-hidden rounded-full bg-white/10"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-green-light to-[#C2DED5] transition-[width]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <Link
                href={actionHref}
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#DCE8E2] px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                {actionLabel}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>

            <div className="hidden h-28 w-28 items-center justify-center rounded-full p-2 sm:flex" style={{ background: `conic-gradient(#91B3AB ${progress}%, rgba(255,255,255,0.1) 0)` }} aria-hidden="true">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-white/10 bg-[#172D3D]">
                <span className="font-display text-2xl font-bold text-white">{progress}%</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">complete</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-xl">
            <h2 id="assessment-focus-heading" className="font-display text-2xl font-bold leading-tight text-white sm:text-[30px]">
              No assessment in progress
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {canCreate
                ? 'Start a session from an active template to bring your team’s security work into focus.'
                : 'There are no active sessions to resume. Visit assessments to review your workspace.'}
            </p>
            <Link
              href={actionHref}
              className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#DCE8E2] px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              {canCreate && <Plus className="h-4 w-4" aria-hidden />}
              {actionLabel}
              {!canCreate && <ArrowRight className="h-4 w-4" aria-hidden />}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
