import { AppRoute } from '../types';

interface SettingsTabsHeaderProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  title: string;
  description: string;
  actions?: React.ReactNode;
}

const SETTINGS_TABS: { route: AppRoute; label: string }[] = [
  { route: 'settings-profile', label: 'Profile & Preferences' },
  { route: 'settings-account', label: 'Connected Accounts & Canvas' },
  { route: 'settings-subscription', label: 'Subscription & Billing' },
];

export function SettingsTabsHeader({
  activeRoute,
  onNavigate,
  title,
  description,
  actions,
}: SettingsTabsHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-light-primary dark:text-dark-primary">
            Workspace Settings
          </span>
          <h1 className="font-headline text-[30px] leading-[36px] font-bold tracking-[-0.025em] text-light-on-surface dark:text-dark-on-surface">
            {title}
          </h1>
          <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {description}
          </p>
        </div>

        {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
      </div>

      <nav aria-label="Settings sections" className="flex flex-wrap items-center gap-5 -mb-px">
        {SETTINGS_TABS.map((tab) => {
          const isActive = activeRoute === tab.route;
          return (
            <button
              key={tab.route}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onNavigate(tab.route)}
              className={`pb-3 font-label text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'border-light-primary dark:border-dark-primary text-light-primary dark:text-dark-primary font-semibold'
                  : 'border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-light-outline-variant dark:hover:border-dark-outline-variant'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
