'use client';

import React from 'react';
import { Archive, Calendar, Edit2, GripVertical, Trash2 } from 'lucide-react';
import type { SecurityDomain } from '@/features/security-domains/schemas/security-domain';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { EditDomainModal } from './EditDomainModal';
import { ArchiveDialog } from './ArchiveDialog';
import { DeleteDialog } from './DeleteDialog';

interface SecurityDomainTableProps {
  domains: SecurityDomain[];
  userRole: string;
  onReorder?: (items: Array<{ id: string; sort_order: number }>) => void;
}

export function SecurityDomainTable({ domains, userRole, onReorder }: SecurityDomainTableProps) {
  const [selectedDomain, setSelectedDomain] = React.useState<SecurityDomain | null>(null);
  const [isEditOpen, setIsEditOpen] = React.useState(false);
  const [isArchiveOpen, setIsArchiveOpen] = React.useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [draggedItem, setDraggedItem] = React.useState<string | null>(null);
  const [localDomains, setLocalDomains] = React.useState(domains);

  React.useEffect(() => {
    setLocalDomains(domains);
  }, [domains]);

  const canManage = ['Owner', 'Admin'].includes(userRole);
  const canReorder = ['Owner', 'Admin', 'Security Officer'].includes(userRole);
  const isOwner = userRole === 'Owner';

  const handleEdit = (domain: SecurityDomain) => {
    setSelectedDomain(domain);
    setIsEditOpen(true);
  };

  const handleArchive = (domain: SecurityDomain) => {
    setSelectedDomain(domain);
    setIsArchiveOpen(true);
  };

  const handleDelete = (domain: SecurityDomain) => {
    setSelectedDomain(domain);
    setIsDeleteOpen(true);
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    if (!canReorder) return;
    setDraggedItem(localDomains[index].id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (!draggedItem || !canReorder) return;

    const draggedIndex = localDomains.findIndex(domain => domain.id === draggedItem);
    setDraggedItem(null);
    if (draggedIndex < 0 || draggedIndex === targetIndex) return;

    const newDomains = [...localDomains];
    const [moved] = newDomains.splice(draggedIndex, 1);
    newDomains.splice(targetIndex, 0, moved);

    const reorderedItems = newDomains.map((domain, index) => ({
      id: domain.id,
      sort_order: index,
    }));

    setLocalDomains(newDomains);
    onReorder?.(reorderedItems);
  };

  const renderActions = (domain: SecurityDomain) => (
    <div className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={() => handleEdit(domain)}
        aria-label={`Edit ${domain.name}`}
        title="Edit domain"
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-slate-300 transition-colors hover:border-surface-600 hover:bg-surface-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
      >
        <Edit2 className="h-4 w-4" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => handleArchive(domain)}
        aria-label={`${domain.is_archived ? 'Restore' : 'Archive'} ${domain.name}`}
        title={domain.is_archived ? 'Restore domain' : 'Archive domain'}
        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-slate-300 transition-colors hover:border-surface-600 hover:bg-surface-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-light"
      >
        <Archive className="h-4 w-4" aria-hidden />
      </button>
      {isOwner && (
        <button
          type="button"
          onClick={() => handleDelete(domain)}
          aria-label={`Delete ${domain.name}`}
          title="Delete domain"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-slate-300 transition-colors hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          <Trash2 className="h-4 w-4" aria-hidden />
        </button>
      )}
    </div>
  );

  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl border border-surface-700/70 bg-surface-900/80 xl:block">
        <table className="w-full min-w-[920px] divide-y divide-surface-700/60 text-left text-sm">
          <thead className="bg-surface-800/80 text-xs font-semibold uppercase tracking-wide text-slate-300">
            <tr>
              {canReorder && <th scope="col" className="w-10 px-3 py-4"><span className="sr-only">Reorder</span></th>}
              <th scope="col" className="w-[23%] px-4 py-4">Domain name</th>
              <th scope="col" className="w-[37%] px-4 py-4">Description</th>
              <th scope="col" className="w-[11%] px-4 py-4">Status</th>
              <th scope="col" className="w-[17%] px-4 py-4">Created date</th>
              {canManage && <th scope="col" className="w-[150px] px-4 py-4 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-700/50 text-slate-200">
            {localDomains.map((domain, index) => (
              <tr
                key={domain.id}
                className={`transition-colors ${draggedItem === domain.id ? 'opacity-50' : 'hover:bg-surface-800/55'}`}
                draggable={canReorder}
                onDragStart={e => handleDragStart(e, index)}
                onDragOver={handleDragOver}
                onDrop={e => handleDrop(e, index)}
                onDragEnd={() => setDraggedItem(null)}
              >
                {canReorder && (
                  <td className="px-3 py-4 text-slate-400" title="Drag to reorder">
                    <GripVertical className="h-4 w-4" aria-hidden />
                    <span className="sr-only">Drag to reorder {domain.name}</span>
                  </td>
                )}
                <td className="px-4 py-4 align-top font-semibold leading-5 text-white">
                  {domain.name}
                </td>
                <td className="max-w-[32rem] whitespace-normal break-words px-4 py-4 align-top leading-5 text-slate-300">
                  {domain.description || <span className="italic text-slate-400">No description provided</span>}
                </td>
                <td className="px-4 py-4 align-top">
                  <StatusBadge status={domain.is_archived ? 'archived' : 'active'} />
                </td>
                <td className="whitespace-nowrap px-4 py-4 align-top text-slate-300">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                    {new Date(domain.created_at).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                </td>
                {canManage && <td className="whitespace-nowrap px-3 py-2 text-right align-middle">{renderActions(domain)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="space-y-3 xl:hidden" aria-label="Security domains">
        {localDomains.map((domain, index) => (
          <li
            key={domain.id}
            draggable={canReorder}
            onDragStart={e => handleDragStart(e, index)}
            onDragOver={handleDragOver}
            onDrop={e => handleDrop(e, index)}
            onDragEnd={() => setDraggedItem(null)}
            className={`rounded-2xl border border-surface-700/70 bg-surface-900/80 p-4 transition-colors ${draggedItem === domain.id ? 'opacity-50' : 'hover:border-surface-600'}`}
          >
            <div className="flex items-start gap-3">
              {canReorder && (
                <span className="mt-1 flex-shrink-0 cursor-grab text-slate-400" title="Drag to reorder">
                  <GripVertical className="h-4 w-4" aria-hidden />
                  <span className="sr-only">Drag to reorder {domain.name}</span>
                </span>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="break-words font-semibold leading-5 text-white">{domain.name}</h3>
                  <StatusBadge status={domain.is_archived ? 'archived' : 'active'} />
                </div>
                <p className="mt-2 whitespace-normal break-words text-sm leading-5 text-slate-300">
                  {domain.description || <span className="italic text-slate-400">No description provided</span>}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-surface-700/60 pt-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Calendar className="h-4 w-4 flex-shrink-0 text-slate-400" aria-hidden />
                {new Date(domain.created_at).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </div>
              {canManage && renderActions(domain)}
            </div>
          </li>
        ))}
      </ul>

      {selectedDomain && isEditOpen && (
        <EditDomainModal
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedDomain(null);
          }}
          domain={selectedDomain}
        />
      )}

      {selectedDomain && isArchiveOpen && (
        <ArchiveDialog
          isOpen={isArchiveOpen}
          onClose={() => {
            setIsArchiveOpen(false);
            setSelectedDomain(null);
          }}
          domainId={selectedDomain.id}
          domainName={selectedDomain.name}
          isArchived={selectedDomain.is_archived}
        />
      )}

      {selectedDomain && isDeleteOpen && (
        <DeleteDialog
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false);
            setSelectedDomain(null);
          }}
          domainId={selectedDomain.id}
          domainName={selectedDomain.name}
        />
      )}
    </>
  );
}
