'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { LayoutGrid, List, Plus, Search, Shield } from 'lucide-react';
import type { AssessmentTemplate } from '../schemas/template';
import { FrameworksList } from '../schemas/template';
import { TemplateCard } from './TemplateCard';
import { TemplateTable } from './TemplateTable';
import { DuplicateDialog } from './DuplicateDialog';
import { DeleteTemplateDialog } from './DeleteTemplateDialog';

interface TemplatesDashboardProps {
  initialTemplates: AssessmentTemplate[];
  userRole: string;
}

export function TemplatesDashboard({ initialTemplates, userRole }: TemplatesDashboardProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedFramework, setSelectedFramework] = useState(searchParams.get('framework') || 'All');
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || 'All');

  // Dialog states
  const [activeDialogTemplate, setActiveDialogTemplate] = useState<AssessmentTemplate | null>(null);
  const [isDuplicateOpen, setIsDuplicateOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const canCreate = ['Owner', 'Admin', 'Security Officer'].includes(userRole);

  // Handle filter changes by updating the URL query parameters
  const applyFilters = (search: string, framework: string, status: string) => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (framework && framework !== 'All') params.set('framework', framework);
    if (status && status !== 'All') params.set('status', status);

    router.push(`/assessments/templates?${params.toString()}`);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    applyFilters(val, selectedFramework, selectedStatus);
  };

  const handleFrameworkChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedFramework(val);
    applyFilters(searchQuery, val, selectedStatus);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedStatus(val);
    applyFilters(searchQuery, selectedFramework, val);
  };

  const triggerDuplicate = (template: AssessmentTemplate) => {
    setActiveDialogTemplate(template);
    setIsDuplicateOpen(true);
  };

  const triggerDelete = (template: AssessmentTemplate) => {
    setActiveDialogTemplate(template);
    setIsDeleteOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <div className="flex flex-col gap-4 rounded-2xl border border-surface-700/60 bg-surface-900/60 p-4 xl:flex-row xl:items-center xl:justify-between">
        {/* Search */}
        <div className="relative w-full max-w-xl xl:flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="text"
            placeholder="Search templates by name..."
            aria-label="Search templates by name"
            value={searchQuery}
            onChange={handleSearchChange}
            className="min-h-11 w-full rounded-xl border border-surface-600 bg-surface-900/90 py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 transition-colors hover:border-surface-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
          />
        </div>

        {/* Filters */}
        <div className="flex w-full flex-wrap items-center gap-2 xl:w-auto xl:gap-3">
          <select
            aria-label="Filter by framework"
            value={selectedFramework}
            onChange={handleFrameworkChange}
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-surface-600 bg-surface-900/90 px-3 py-2 text-sm text-slate-200 transition-colors hover:border-surface-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30 sm:flex-none"
          >
            <option value="All">All Frameworks</option>
            {FrameworksList.map(fw => (
              <option key={fw} value={fw}>
                {fw}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by template status"
            value={selectedStatus}
            onChange={handleStatusChange}
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-surface-600 bg-surface-900/90 px-3 py-2 text-sm text-slate-200 transition-colors hover:border-surface-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30 sm:flex-none"
          >
            <option value="All">All Statuses</option>
            <option value="Draft">Draft</option>
            <option value="Active">Active</option>
            <option value="Archived">Archived</option>
          </select>

          {/* Toggle View */}
          <div role="group" aria-label="Template display mode" className="flex min-h-11 items-center rounded-xl border border-surface-700/60 bg-surface-800/60 p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`flex h-9 w-10 items-center justify-center rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-300 hover:bg-surface-700 hover:text-white'}`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`flex h-9 w-10 items-center justify-center rounded-lg transition-colors ${viewMode === 'list' ? 'bg-brand-500 text-white shadow-glow-sm' : 'text-slate-300 hover:bg-surface-700 hover:text-white'}`}
            >
              <List className="h-4 w-4" aria-hidden />
            </button>
          </div>

          {canCreate && (
            <Link
              href="/assessments/templates/new"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-glow-sm transition-all hover:bg-brand-500 hover:shadow-glow-md sm:flex-none"
            >
              <Plus className="h-4 w-4" aria-hidden />
              New Template
            </Link>
          )}
        </div>
      </div>

      {/* Templates List */}
      {initialTemplates.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-surface-600 bg-surface-900/40 py-16 text-center">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-surface-700 bg-surface-900 text-slate-400">
            <Shield className="h-6 w-6" aria-hidden />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">No templates found</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto">
            Try adjusting your search query or filters, or create a new assessment template draft to get started.
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3 xl:gap-6">
          {initialTemplates.map(template => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>
      ) : (
        <TemplateTable
          templates={initialTemplates}
          userRole={userRole}
          onDuplicate={triggerDuplicate}
          onDelete={triggerDelete}
        />
      )}

      {/* Modals */}
      {isDuplicateOpen && (
        <DuplicateDialog
          isOpen={isDuplicateOpen}
          onClose={() => {
            setIsDuplicateOpen(false);
            setActiveDialogTemplate(null);
          }}
          template={activeDialogTemplate}
        />
      )}

      {isDeleteOpen && (
        <DeleteTemplateDialog
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false);
            setActiveDialogTemplate(null);
          }}
          template={activeDialogTemplate}
        />
      )}
    </div>
  );
}
