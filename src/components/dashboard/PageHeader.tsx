import React from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <h1 className="break-words font-display text-2xl font-bold text-white sm:text-3xl">{title}</h1>
        {description && (
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">{description}</p>
        )}
      </div>
      {children && (
        <div className="flex flex-wrap items-center gap-3 sm:flex-shrink-0">
          {children}
        </div>
      )}
    </div>
  );
}
