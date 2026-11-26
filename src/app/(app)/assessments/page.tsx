import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { listAssessmentSessions } from '@/features/assessments/actions/sessions';
import { AssessmentsDashboard } from '@/features/assessments/components/AssessmentsDashboard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Assessments',
  description: 'Run and manage compliance assessments.',
};

export default async function AssessmentsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .single();

  if (!profile?.organization_id) {
    redirect('/onboarding');
  }

  const { data: membership } = await supabase
    .from('organization_members')
    .select('roles(name)')
    .eq('profile_id', user.id)
    .eq('organization_id', profile.organization_id)
    .single();

  const userRole = (membership?.roles as any)?.name || 'Employee';
  const showTemplatesTab = userRole !== 'Employee';
  const sessions = await listAssessmentSessions();

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
      <PageHeader
        title="Assessments"
        description="Run compliance and security assessments across your organization."
      />

      <nav aria-label="Assessment sections" className="-mx-1 flex gap-2 overflow-x-auto border-b border-surface-700/70 px-1 pb-px text-sm font-medium sm:gap-6">
        <Link
          href="/assessments"
          aria-current="page"
          className="inline-flex min-h-11 flex-shrink-0 items-center border-b-2 border-brand-500 px-2 font-semibold text-brand-300 transition-colors sm:px-0"
        >
          Active Assessments
        </Link>
        {showTemplatesTab && (
          <Link
            href="/assessments/templates"
            className="inline-flex min-h-11 flex-shrink-0 items-center px-2 text-slate-300 transition-colors hover:text-white sm:px-0"
          >
            Templates Blueprints
          </Link>
        )}
      </nav>

      <AssessmentsDashboard initialSessions={sessions} userRole={userRole} />
    </div>
  );
}
