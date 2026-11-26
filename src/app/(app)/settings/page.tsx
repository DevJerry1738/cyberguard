import type { Metadata } from 'next';
import { PageHeader } from '@/components/dashboard/PageHeader';
import { Shield, Bell, Palette, Globe, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Settings',
  description: 'Manage your CyberGuard workspace settings.',
};

const SETTING_GROUPS = [
  {
    group: 'Security',
    icon: Shield,
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
    border: 'border-brand-500/20',
    items: [
      { label: 'Two-Factor Authentication', description: 'Add an extra layer of security to your account', available: false },
      { label: 'Session Management', description: 'Manage active sessions and access tokens', available: false },
      { label: 'Audit Log Export', description: "Download your organization's full audit trail", available: false },
    ],
  },
  {
    group: 'Notifications',
    icon: Bell,
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    items: [
      { label: 'Email Alerts', description: 'Get notified about compliance events by email', available: false },
      { label: 'In-App Notifications', description: 'Manage notification preferences in the app', available: false },
    ],
  },
  {
    group: 'Organization',
    icon: Globe,
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
    border: 'border-accent-500/20',
    items: [
      { label: 'Organization Profile', description: 'Update your organization name and details', available: false },
      { label: 'Compliance Frameworks', description: 'Select the compliance standards your org follows', available: false },
      { label: 'Data Retention', description: 'Configure how long your data is retained', available: false },
    ],
  },
  {
    group: 'Access & Roles',
    icon: Users,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    items: [
      { label: 'Role Permissions', description: 'Customize what each role can see and do', available: false },
      { label: 'API Keys', description: 'Manage API access for integrations', available: false },
    ],
  },
  {
    group: 'Appearance',
    icon: Palette,
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    items: [
      { label: 'Theme', description: 'Switch between dark and light mode', available: false },
      { label: 'Density', description: 'Choose compact or comfortable layout', available: false },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 xl:px-10">
      <PageHeader
        title="Settings"
        description="Configure your workspace, security, and preferences."
      />

      <div className="space-y-6">
        {SETTING_GROUPS.map(({ group, icon: Icon, color, bg, border, items }) => (
          <div key={group} className="overflow-hidden rounded-2xl border border-surface-700/60 bg-surface-900/80">
            {/* Group header */}
            <div className="flex items-center gap-3 border-b border-surface-700/60 px-5 py-4 sm:px-6">
              <div className={`flex h-8 w-8 items-center justify-center rounded-xl ${bg} border ${border}`}>
                <Icon className={`h-4 w-4 ${color}`} />
              </div>
              <h2 className="text-sm font-semibold text-white">{group}</h2>
            </div>

            {/* Settings rows */}
            <ul className="divide-y divide-surface-700/50">
              {items.map(({ label, description, available }) => (
                <li key={label}>
                  <div className="flex items-center justify-between gap-4 px-5 py-4 transition-colors group sm:px-6">
                    <div>
                      <p className="text-sm font-medium text-slate-200">{label}</p>
                      <p className="mt-1 text-sm leading-5 text-slate-400">{description}</p>
                    </div>
                    <div className="flex flex-shrink-0 items-center gap-3">
                      {!available && (
                        <span className="rounded-full border border-surface-600 bg-surface-800/80 px-2.5 py-1 text-xs font-medium text-slate-300">
                          Coming soon
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
