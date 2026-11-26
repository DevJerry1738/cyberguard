import React from 'react';
import type { LucideIcon } from 'lucide-react';
import { PackageOpen } from 'lucide-react';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function EmptyState({ icon: Icon = PackageOpen, title, description, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-surface-700/60 bg-surface-900/40 px-6 py-16 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-surface-700/60 bg-surface-800/60">
        <Icon className="h-8 w-8 text-slate-400" aria-hidden />
      </div>
      <h3 className="mb-2 font-display text-lg font-semibold text-white">{title}</h3>
      <p className="mb-6 max-w-sm text-sm leading-relaxed text-slate-300">{description}</p>
      {children}
    </div>
  );
}
