'use client';

import React, { useState, useTransition } from 'react';
import { Search } from 'lucide-react';
import type { SecurityDomain } from '@/features/security-domains/schemas/security-domain';
import { SecurityDomainTable } from './SecurityDomainTable';
import { reorderSecurityDomainsAction } from '../actions/security-domains';

interface SecurityDomainsListProps {
  domains: SecurityDomain[];
  userRole: string;
}

export function SecurityDomainsList({ domains, userRole }: SecurityDomainsListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showArchived, setShowArchived] = useState(false);
  const [isPending, startTransition] = useTransition();

  const list = showArchived ? domains : domains.filter(d => !d.is_archived);
  const activeCount = domains.filter(domain => !domain.is_archived).length;

  const filtered = list.filter(d => {
    const matchName = d.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDesc = d.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false;
    return matchName || matchDesc;
  });

  const handleReorder = (items: Array<{ id: string; sort_order: number }>) => {
    startTransition(async () => {
      await reorderSecurityDomainsAction(items);
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search */}
        <div className="relative w-full max-w-xl">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
          <input
            type="text"
            placeholder="Search domains..."
            aria-label="Search security domains"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="min-h-11 w-full rounded-xl border border-surface-600 bg-surface-900/90 py-2 pl-10 pr-4 text-sm text-white placeholder:text-slate-400 transition-colors hover:border-surface-500 focus:border-green-light focus:outline-none focus:ring-2 focus:ring-green-light/30"
          />
        </div>

        {/* Filters */}
        <div role="group" aria-label="Domain status filter" className="inline-flex min-h-11 w-full items-center gap-1 self-start rounded-xl border border-surface-700 bg-surface-900/80 p-1 sm:w-auto sm:self-auto">
          <button
            type="button"
            onClick={() => setShowArchived(false)}
            aria-pressed={!showArchived}
            className={`inline-flex min-h-9 flex-1 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors sm:flex-none ${
              !showArchived
                ? 'border border-green-light/20 bg-green-light/10 text-white shadow-sm'
                : 'text-slate-300 hover:bg-surface-800 hover:text-white'
            }`}
          >
            Active
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${!showArchived ? 'bg-green-light/15 text-[#C2DED5]' : 'bg-surface-700 text-slate-300'}`}>
              {activeCount}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setShowArchived(true)}
            aria-pressed={showArchived}
            className={`inline-flex min-h-9 flex-1 items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors sm:flex-none ${
              showArchived
                ? 'border border-green-light/20 bg-green-light/10 text-white shadow-sm'
                : 'text-slate-300 hover:bg-surface-800 hover:text-white'
            }`}
          >
            <span className="hidden sm:inline">All domains</span>
            <span className="sm:hidden">All</span>
            <span className="hidden text-xs text-slate-300 sm:inline">incl. archived</span>
            <span className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${showArchived ? 'bg-green-light/15 text-[#C2DED5]' : 'bg-surface-700 text-slate-300'}`}>
              {domains.length}
            </span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-surface-600 bg-surface-900/40 py-12 text-center" aria-live="polite">
          <p className="text-slate-300">
            {searchQuery ? 'No domains match your search.' : 'No domains found.'}
          </p>
        </div>
      ) : (
        <div aria-busy={isPending} className={isPending ? 'opacity-70 transition-opacity' : undefined}>
          <SecurityDomainTable domains={filtered} userRole={userRole} onReorder={handleReorder} />
        </div>
      )}
    </div>
  );
}
