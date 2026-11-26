import type { Metadata } from 'next';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { EmptyState } from '@/components/dashboard/EmptyState';
import { FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Reports',
  description: 'Generate and export compliance reports.',
};

export default function ReportsPage() {
  return (
    <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
      <PageHeader
        title="Reports"
        description="Generate, export, and schedule compliance reports."
      />
      <EmptyState
        icon={FileText}
        title="Reports coming soon"
        description="Once you've run assessments, you'll be able to generate detailed compliance reports and export them as PDF or CSV."
      />
    </div>
  );
}
