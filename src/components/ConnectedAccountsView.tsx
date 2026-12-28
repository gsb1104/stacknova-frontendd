import { useState } from 'react';
import { CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';
import { ActiveSession, AppRoute, CanvasCourse, ConnectedProvider } from '../types';
import { SettingsTabsHeader } from './SettingsTabsHeader';
import { ToggleSwitch } from './ui/Controls';

interface ConnectedAccountsViewProps {
  courses: CanvasCourse[];
  providers: ConnectedProvider[];
  sessions: ActiveSession[];
  lastSynced: string;
  onToggleCourseSync: (courseId: string) => void;
  onSyncAll: () => void;
  onToggleProvider: (providerId: string) => void;
  onRevokeSession: (sessionId: string) => void;
  onNavigate: (route: AppRoute) => void;
}

export function ConnectedAccountsView({
  courses,
  providers,
  sessions,
  lastSynced,
  onToggleCourseSync,
  onSyncAll,
  onToggleProvider,
  onRevokeSession,
  onNavigate,
}: ConnectedAccountsViewProps) {
  const [syncing, setSyncing] = useState(false);

  const handleSync = () => {
    setSyncing(true);
    window.setTimeout(() => {
      onSyncAll();
      setSyncing(false);
    }, 600);
  };

  return (
    <div className="flex flex-col gap-6 view-enter pb-8">
      <SettingsTabsHeader
        activeRoute="settings-account"
        onNavigate={onNavigate}
        title="Connected Accounts & Canvas"
        description="Manage institutional SSO, Canvas LMS course syncing, external services, and active sessions."
        actions={
          <button
            type="button"
            onClick={handleSync}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-semibold shadow-sm hover:opacity-95 transition-opacity disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} strokeWidth={2} />
            <span>{syncing ? 'Syncing Canvas...' : 'Sync Canvas Now'}</span>
          </button>
        }
      />

      {/* Canvas LMS Integration */}
      <section
        aria-labelledby="canvas-lms-heading"
        className="sn-card p-6 rounded-md flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <h2
              id="canvas-lms-heading"
              className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Canvas LMS Sync
            </h2>
            <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              canvas.stanford.edu · Last synced{' '}
              <span className="font-mono tabular-nums">{lastSynced}</span>
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 text-light-secondary dark:text-dark-secondary font-label text-[12px] font-semibold self-start sm:self-center">
            <CheckCircle2 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            <span>
              {courses.filter((c) => c.autoSync).length} of {courses.length} auto-syncing
            </span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <th className="py-2.5 pr-4 font-medium">Course</th>
                <th className="py-2.5 px-4 font-medium">Term</th>
                <th className="py-2.5 px-4 font-medium text-right">Items Synced</th>
                <th className="py-2.5 pl-4 font-medium text-right">Auto-Sync</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/80 dark:divide-dark-outline-variant">
              {courses.map((course) => (
                <tr
                  key={course.id}
                  className="hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60 transition-colors"
                >
                  <td className="py-3.5 pr-4">
                    <div className="font-mono text-[12px] font-semibold text-light-primary dark:text-dark-primary">
                      {course.code}
                    </div>
                    <div className="font-body text-[13px] text-light-on-surface dark:text-dark-on-surface">
                      {course.title}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
                    {course.term}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-[13px] tabular-nums text-light-on-surface dark:text-dark-on-surface">
                    {course.itemsSynced}
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <div className="inline-flex items-center justify-end gap-2.5">
                      <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {course.autoSync ? 'On' : 'Paused'}
                      </span>
                      <ToggleSwitch
                        checked={course.autoSync}
                        onChange={() => onToggleCourseSync(course.id)}
                        label={`Auto-sync ${course.code}`}
                        tone="secondary"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* External Providers */}
      <section
        aria-labelledby="providers-heading"
        className="sn-card p-6 rounded-md flex flex-col gap-3"
      >
        <div className="pb-2 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <h2
            id="providers-heading"
            className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface"
          >
            Linked Identity &amp; Workspace Services
          </h2>
          <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Authorize sign-in methods and external tools connected to your StackNova account.
          </p>
        </div>

        <div className="divide-y divide-light-outline-variant/80 dark:divide-dark-outline-variant">
          {providers.map((provider) => (
            <div
              key={provider.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-title text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {provider.name}
                  </span>
                  <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    · {provider.category}
                  </span>
                </div>
                <div className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {provider.connected ? provider.accountLabel : 'Not connected'} · {provider.lastUsed}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleProvider(provider.id)}
                disabled={provider.id === 'stanford-sso'}
                className={`px-3.5 py-1.5 rounded-sm border font-label text-[12px] font-medium transition-colors self-start sm:self-center whitespace-nowrap shrink-0 disabled:opacity-60 disabled:cursor-not-allowed ${
                  provider.connected
                    ? 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
                    : 'border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary hover:bg-light-primary/15'
                }`}
              >
                {provider.id === 'stanford-sso'
                  ? 'Primary SSO'
                  : provider.connected
                    ? 'Disconnect'
                    : 'Connect'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Active Sessions */}
      <section
        aria-labelledby="sessions-heading"
        className="sn-card p-6 rounded-md flex flex-col gap-3"
      >
        <div className="flex items-start gap-2.5 pb-2 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <ShieldCheck className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0 mt-0.5" strokeWidth={1.75} />
          <div>
            <h2
              id="sessions-heading"
              className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Active Sessions
            </h2>
            <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Devices currently signed in to your StackNova workspace.
            </p>
          </div>
        </div>

        <div className="divide-y divide-light-outline-variant/80 dark:divide-dark-outline-variant">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div>
                <p className="font-body text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                  {session.device}{' '}
                  <span className="font-normal text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    · {session.browser}
                  </span>
                </p>
                <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {session.location} · {session.lastActive}
                </p>
              </div>
              {session.current ? (
                <span className="font-label text-[12px] font-semibold text-light-success dark:text-dark-success">
                  This device
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onRevokeSession(session.id)}
                  className="px-3 py-1.5 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-light-error dark:text-dark-error font-label text-[12px] font-medium hover:bg-light-error/10 dark:hover:bg-dark-error/15 transition-colors self-start sm:self-center"
                >
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
