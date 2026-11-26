import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { listAssessmentTemplates } from '@/features/assessments/actions/templates';
import { TemplatesDashboard } from '@/features/assessments/components/TemplatesDashboard';

export const metadata: Metadata = {
  title: 'Assessment Templates',
  description: 'Manage and version organization compliance blueprint templates.',
};

interface TemplatesPageProps {
  searchParams: Promise<{
    search?: string;
    framework?: string;
    status?: string;
  }>;
}

export default async function TemplatesPage({ searchParams }: TemplatesPageProps) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('organization_id')
    .eq('id', user.id)
    .single();

  if (!profile?.organization_id) {
    redirect('/onboarding');
  }

  // Get user role
  const { data: membership } = await supabase
    .from('organization_members')
    .select('roles(name)')
    .eq('profile_id', user.id)
    .eq('organization_id', profile.organization_id)
    .single();

  const userRole = (membership?.roles as any)?.name || 'Employee';

  // RBAC verification: Employees cannot access templates dashboard
  if (userRole === 'Employee') {
    redirect('/403');
  }

  // Next.js 15: Await searchParams before reading
  const resolvedParams = await searchParams;
  const search = resolvedParams.search || '';
  const framework = resolvedParams.framework || '';
  const status = resolvedParams.status || '';

  // Fetch templates using server action
  const templates = await listAssessmentTemplates({
    search,
    framework,
    status,
  });

  // Fetch template/domain links in one query; Supabase PostgREST does not expose
  // a `.group()` filter builder method.
  const templateIds = templates.map(tmpl => tmpl.id);
  const { data: templateDomains } = await supabase
    .from('assessment_template_domains')
    .select('template_id')
    .in('template_id', templateIds);

  const domainCountMap = new Map<string, number>();
  if (templateDomains) {
    for (const row of templateDomains) {
      domainCountMap.set(row.template_id, (domainCountMap.get(row.template_id) ?? 0) + 1);
    }
  }

  const templatesWithCount = templates.map(tmpl => ({
    ...tmpl,
    domain_count: domainCountMap.get(tmpl.id) ?? 0,
  }));

  return (
    <div className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Assessment Templates"
          description="Build, maintain, duplicate, version, and activate compliance blueprints for security audits."
        />
      </div>

      {/* Tabs Menu */}
      <nav aria-label="Assessment sections" className="-mx-1 flex gap-2 overflow-x-auto border-b border-surface-700/70 px-1 pb-px text-sm font-medium sm:gap-6">
        <Link
          href="/assessments"
          className="inline-flex min-h-11 flex-shrink-0 items-center px-2 text-slate-300 transition-colors hover:text-white sm:px-0"
        >
          Active Assessments
        </Link>
        <Link
          href="/assessments/templates"
          aria-current="page"
          className="inline-flex min-h-11 flex-shrink-0 items-center border-b-2 border-brand-500 px-2 font-semibold text-brand-300 transition-colors sm:px-0"
        >
          Templates Blueprints
        </Link>
      </nav>

      <TemplatesDashboard initialTemplates={templatesWithCount} userRole={userRole} />
    </div>
  );
}
