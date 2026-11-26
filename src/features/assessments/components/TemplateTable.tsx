import React from 'react';
import Link from 'next/link';
import { Calendar, Copy, Eye, Trash2 } from 'lucide-react';
import type { AssessmentTemplate } from '../schemas/template';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { VersionBadge } from './VersionBadge';

interface TemplateTableProps {
  templates: Array<AssessmentTemplate & { domain_count?: number }>;
  userRole: string;
  onDuplicate: (template: AssessmentTemplate) => void;
  onDelete: (template: AssessmentTemplate) => void;
}

export function TemplateTable({ templates, userRole, onDuplicate, onDelete }: TemplateTableProps) {
  const isOwner = userRole === 'Owner';
  const canManage = ['Owner', 'Admin', 'Security Officer'].includes(userRole);

  const renderActions = (template: AssessmentTemplate) => (
    <div className="inline-flex items-center gap-1">
      <Link
        href={`/assessments/templates/${template.id}`}
        aria-label={`View ${template.name}`}
        title="View template"
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-surface-700/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
      >
        <Eye className="h-4 w-4" aria-hidden />
      </Link>
      {canManage && (
        <button
          type="button"
          onClick={() => onDuplicate(template)}
          aria-label={`Duplicate ${template.name}`}
          title="Duplicate and version"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-surface-700/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
        >
          <Copy className="h-4 w-4" aria-hidden />
        </button>
      )}
      {isOwner && (
        <button
          type="button"
          onClick={() => onDelete(template)}
          aria-label={`Delete ${template.name}`}
          title="Delete template"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-rose-500/10 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
      )}
    </div>
  );

  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-surface-700/70 bg-surface-900/80 2xl:block">
        <table className="w-full min-w-[1060px] divide-y divide-surface-700/60 text-left text-sm">
          <thead className="bg-surface-800/80 text-xs font-semibold uppercase tracking-wide text-slate-300">
            <tr>
              <th scope="col" className="px-4 py-4">Name</th>
              <th scope="col" className="px-4 py-4">Framework</th>
              <th scope="col" className="px-4 py-4">Version</th>
              <th scope="col" className="px-4 py-4">Status</th>
              <th scope="col" className="px-4 py-4 text-center">Domains</th>
              <th scope="col" className="px-4 py-4">Last updated</th>
              <th scope="col" className="px-4 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-700/50 text-slate-200">
            {templates.map(template => (
              <tr key={template.id} className="transition-colors hover:bg-surface-800/45">
                <td className="max-w-[22rem] whitespace-normal break-words px-4 py-4 font-semibold text-white">
                  <Link href={`/assessments/templates/${template.id}`} className="rounded-sm hover:text-brand-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400">
                    {template.name}
                  </Link>
                </td>
                <td className="px-4 py-4 text-slate-300">{template.framework}</td>
                <td className="px-4 py-4"><VersionBadge version={template.version} /></td>
                <td className="px-4 py-4"><StatusBadge status={template.status} /></td>
                <td className="px-4 py-4 text-center font-medium text-slate-200">{template.domain_count ?? 0}</td>
                <td className="whitespace-nowrap px-4 py-4 text-slate-300">
                  <span className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                    {new Date(template.updated_at).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </td>
                <td className="px-3 py-2 text-right">{renderActions(template)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 2xl:hidden" aria-label="Assessment templates">
        {templates.map(template => (
          <li key={template.id} className="rounded-2xl border border-surface-700/70 bg-surface-900/80 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link
                  href={`/assessments/templates/${template.id}`}
                  className="break-words font-semibold leading-5 text-white hover:text-brand-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                >
                  {template.name}
                </Link>
                <p className="mt-1 break-words text-sm text-slate-300">{template.framework}</p>
              </div>
              <StatusBadge status={template.status} />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-surface-700/60 pt-3">
              <div>
                <dt className="text-xs font-medium text-slate-400">Version</dt>
                <dd className="mt-1"><VersionBadge version={template.version} /></dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-slate-400">Domains</dt>
                <dd className="mt-1 text-sm font-medium text-slate-200">{template.domain_count ?? 0}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs font-medium text-slate-400">Last updated</dt>
                <dd className="mt-1 flex items-center gap-2 text-sm text-slate-200">
                  <Calendar className="h-4 w-4 text-slate-400" aria-hidden />
                  {new Date(template.updated_at).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </dd>
              </div>
            </dl>
            <div className="mt-3 flex justify-end border-t border-surface-700/60 pt-2">
              {renderActions(template)}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
