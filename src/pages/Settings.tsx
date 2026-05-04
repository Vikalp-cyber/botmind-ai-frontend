import { type ComponentType } from 'react';
import { motion } from 'framer-motion';
import { Bell, Building2, Check, Lock, Settings2, UserCircle2 } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useAuthStore } from '../store/useAuthStore';

function SettingCard({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: ComponentType<{ className?: string }>;
}) {
  return (
    <motion.article
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <div className="rounded-xl bg-primary/10 p-2.5">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-zinc-600">{description}</p>
        </div>
      </div>
      <button className="mt-4 inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50">
        <Check className="h-3.5 w-3.5" />
        Update
      </button>
    </motion.article>
  );
}

export default function Settings() {
  const { user } = useAuthStore();

  return (
    <AppShell>
      <main className="dashboard-surface flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-semibold text-zinc-500">
              <Settings2 className="h-3.5 w-3.5 text-primary" />
              Settings
            </div>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900">Workspace settings</h1>
            <p className="mt-2 text-zinc-600">
              Manage profile, company details, notifications, and privacy from one place.
            </p>
          </div>

          <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Account</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-zinc-50 p-4">
                <p className="text-xs text-zinc-500">Name</p>
                <p className="mt-1 font-semibold text-zinc-900">{user?.full_name || 'Business Owner'}</p>
              </div>
              <div className="rounded-xl bg-zinc-50 p-4">
                <p className="text-xs text-zinc-500">Workspace</p>
                <p className="mt-1 font-semibold text-zinc-900">{user?.tenant_slug || 'personal'}</p>
              </div>
            </div>
          </section>

          <div className="grid gap-4 md:grid-cols-2">
            <SettingCard
              title="Profile preferences"
              description="Update your user details and brand profile information."
              icon={UserCircle2}
            />
            <SettingCard
              title="Business details"
              description="Set your business contact information used in chatbot responses."
              icon={Building2}
            />
            <SettingCard
              title="Notifications"
              description="Choose how and when you receive lead and system alerts."
              icon={Bell}
            />
            <SettingCard
              title="Security"
              description="Manage passwords, sessions, and access controls."
              icon={Lock}
            />
          </div>
        </div>
      </main>
    </AppShell>
  );
}
