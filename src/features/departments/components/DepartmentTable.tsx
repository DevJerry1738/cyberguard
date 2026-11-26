'use client';

import React from 'react';
import { Archive, Building2, Calendar, Edit2, Trash2 } from 'lucide-react';
import type { Department } from '@/types/departments';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { EditDepartmentModal } from './EditDepartmentModal';
import { ArchiveDialog } from './ArchiveDialog';
import { DeleteDialog } from './DeleteDialog';

interface DepartmentTableProps {
  departments: Department[];
  members: any[];
  userRole: string;
}

export function DepartmentTable({ departments, members, userRole }: DepartmentTableProps) {
  const [selectedDept, setSelectedDept] = React.useState<Department | null>(null);
  const [isEditOpen, setIsEditOpen] = React.useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = React.useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);

  const canManage = ['Owner', 'Admin'].includes(userRole);
  const isOwner = userRole === 'Owner';

  const handleEdit = (dept: Department) => {
    setSelectedDept(dept);
    setIsEditOpen(true);
  };

  const handleArchive = (dept: Department) => {
    setSelectedDept(dept);
    setIsArchiveOpen(true);
  };

  const handleDelete = (dept: Department) => {
    setSelectedDept(dept);
    setIsDeleteOpen(true);
  };

  const renderActions = (dept: Department) => (
    <div className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={() => handleEdit(dept)}
        aria-label={`Edit ${dept.name}`}
        title="Edit department"
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-surface-700/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
      >
        <Edit2 className="h-4 w-4" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => handleArchive(dept)}
        aria-label={`${dept.is_archived ? 'Restore' : 'Archive'} ${dept.name}`}
        title={dept.is_archived ? 'Restore department' : 'Archive department'}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-surface-700/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
      >
        <Archive className="h-4 w-4" aria-hidden />
      </button>
      {isOwner && (
        <button
          type="button"
          onClick={() => handleDelete(dept)}
          aria-label={`Delete ${dept.name}`}
          title="Delete department"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-rose-500/10 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
      )}
    </div>
  );

  const createdDate = (dept: Department) => new Date(dept.created_at).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-surface-700/70 bg-surface-900/80 xl:block">
        <table className="w-full min-w-[920px] divide-y divide-surface-700/60 text-left text-sm">
          <thead className="bg-surface-800/80 text-xs font-semibold uppercase tracking-wide text-slate-300">
            <tr>
              <th scope="col" className="w-[23%] px-4 py-4">Department name</th>
              <th scope="col" className="w-[28%] px-4 py-4">Description</th>
              <th scope="col" className="w-[21%] px-4 py-4">Manager</th>
              <th scope="col" className="w-[10%] px-4 py-4">Status</th>
              <th scope="col" className="w-[18%] px-4 py-4">Created date</th>
              {canManage && <th scope="col" className="w-[150px] px-4 py-4 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-700/50 text-slate-200">
            {departments.map(dept => {
              const managerName = dept.manager
                ? [dept.manager.first_name, dept.manager.last_name].filter(Boolean).join(' ') || dept.manager.email
                : 'Unassigned';

              return (
                <tr key={dept.id} className="transition-colors hover:bg-surface-800/55">
                  <td className="px-4 py-4 align-top font-semibold leading-5 text-white">
                    <div className="flex items-start gap-2">
                      <Building2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-light" aria-hidden />
                      <span className="break-words">{dept.name}</span>
                    </div>
                  </td>
                  <td className="max-w-[30rem] whitespace-normal break-words px-4 py-4 align-top leading-5 text-slate-300">
                    {dept.description || <span className="italic text-slate-400">No description provided</span>}
                  </td>
                  <td className="px-4 py-4 align-top">
                    {dept.manager ? (
                      <div className="min-w-0">
                        <div className="break-words font-medium text-slate-100">{managerName}</div>
                        <div className="mt-0.5 break-all text-xs text-slate-400">{dept.manager.email}</div>
                      </div>
                    ) : (
                      <span className="italic text-slate-400">No manager</span>
                    )}
                  </td>
                  <td className="px-4 py-4 align-top">
                    <StatusBadge status={dept.is_archived ? 'archived' : 'active'} />
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 align-top text-slate-300">{createdDate(dept)}</td>
                  {canManage && <td className="px-3 py-2 text-right align-middle">{renderActions(dept)}</td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 xl:hidden" aria-label="Departments">
        {departments.map(dept => {
          const managerName = dept.manager
            ? [dept.manager.first_name, dept.manager.last_name].filter(Boolean).join(' ') || dept.manager.email
            : null;

          return (
            <li key={dept.id} className="rounded-2xl border border-surface-700/70 bg-surface-900/80 p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-green-light/20 bg-green-light/10 text-green-light">
                    <Building2 className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="break-words font-semibold leading-5 text-white">{dept.name}</h3>
                    <p className="mt-2 whitespace-normal break-words text-sm leading-5 text-slate-300">
                      {dept.description || <span className="italic text-slate-400">No description provided</span>}
                    </p>
                  </div>
                </div>
                <StatusBadge status={dept.is_archived ? 'archived' : 'active'} />
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-surface-700/60 pt-3 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium text-slate-400">Manager</dt>
                  <dd className="mt-1 break-words text-sm text-slate-200">{managerName ?? 'Unassigned'}</dd>
                  {dept.manager?.email && <dd className="mt-0.5 break-all text-xs text-slate-400">{dept.manager.email}</dd>}
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-400">Created</dt>
                  <dd className="mt-1 flex items-center gap-2 text-sm text-slate-200">
                    <Calendar className="h-4 w-4 text-slate-400" aria-hidden />
                    {createdDate(dept)}
                  </dd>
                </div>
              </dl>

              {canManage && (
                <div className="mt-3 flex justify-end border-t border-surface-700/60 pt-2">
                  {renderActions(dept)}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {selectedDept && isEditOpen && (
        <EditDepartmentModal
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedDept(null);
          }}
          department={selectedDept}
          members={members}
        />
      )}

      {selectedDept && isArchiveOpen && (
        <ArchiveDialog
          isOpen={isArchiveOpen}
          onClose={() => {
            setIsArchiveOpen(false);
            setSelectedDept(null);
          }}
          departmentId={selectedDept.id}
          departmentName={selectedDept.name}
          isArchived={selectedDept.is_archived}
        />
      )}

      {selectedDept && isDeleteOpen && (
        <DeleteDialog
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false);
            setSelectedDept(null);
          }}
          departmentId={selectedDept.id}
          departmentName={selectedDept.name}
        />
      )}
    </>
  );
}
