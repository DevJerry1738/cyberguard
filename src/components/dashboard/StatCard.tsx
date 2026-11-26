import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  note?: string;
  trend?: { value: string; positive: boolean };
  colorClass?: string;
  bgClass?: string;
  borderClass?: string;
}

export function StatCard({
  label,
  value,
  icon: Icon,
  note,
  trend,
  colorClass = 'text-brand-400',
  bgClass = 'bg-brand-500/10',
  borderClass = 'border-brand-500/20',
}: StatCardProps) {
  const isLongValue = typeof value === 'string' && value.length > 5;

  return (
    <div className="flex min-h-36 flex-col gap-4 rounded-2xl border border-surface-700/50 bg-surface-900/80 p-4 transition-colors hover:border-surface-600/70 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-300">{label}</span>
        <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${bgClass} border ${borderClass}`}>
          <Icon className={`h-4 w-4 ${colorClass}`} aria-hidden />
        </div>
      </div>
      <div>
        <span className={`font-display font-bold leading-tight text-white ${isLongValue ? 'text-xl sm:text-2xl' : 'text-3xl'}`}>
          {value}
        </span>
        {trend && (
          <span className={`ml-2 text-xs font-medium ${trend.positive ? 'text-accent-400' : 'text-rose-400'}`}>
            {trend.positive ? '↑' : '↓'} {trend.value}
          </span>
        )}
        {note && <p className="mt-1 text-xs leading-5 text-slate-400">{note}</p>}
      </div>
    </div>
  );
}
