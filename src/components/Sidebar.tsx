import {
  Activity,
  Award,
  CalendarClock,
  Compass,
  Dumbbell,
  GraduationCap,
  PanelLeft,
  Settings,
  UserCog,
} from 'lucide-react';
import { AppRoute } from '../types';
import { StackNovaLogo } from './StackNovaLogo';

interface SidebarProps {
  activeRoute: AppRoute;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onNavigate: (route: AppRoute) => void;
  modeLabel: string;
}

const PRIMARY_NAV: { route: AppRoute; label: string; icon: typeof Compass }[] = [
  { route: 'explore', label: 'Explore Home', icon: Compass },
  { route: 'academic', label: 'Academic Home', icon: GraduationCap },
  { route: 'practice', label: 'Practice', icon: Dumbbell },
  { route: 'planner', label: 'Study Planner', icon: CalendarClock },
  { route: 'progress', label: 'Progress', icon: Activity },
];

const UTILITY_NAV: { route: AppRoute; label: string; icon: typeof Award }[] = [
  { route: 'achievements', label: 'Achievements', icon: Award },
  { route: 'settings-profile', label: 'Settings', icon: Settings },
  { route: 'settings-account', label: 'Account', icon: UserCog },
];

export function Sidebar({
  activeRoute,
  collapsed,
  onToggleCollapse,
  onNavigate,
  modeLabel,
}: SidebarProps) {
  const isSettingsGroup =
    activeRoute === 'settings-profile' || activeRoute === 'settings-subscription';

  return (
    <aside
      id="app-sidebar"
      aria-label="Workspace sidebar"
      className={`hidden lg:flex flex-col justify-between shrink-0 min-h-screen sticky top-0 h-screen bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant transition-[width] duration-150 ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex flex-col gap-3 p-3">
        <div
          className={`flex items-center ${
            collapsed ? 'flex-col gap-2 py-1' : 'justify-between px-2 py-1'
          }`}
        >
          <button
            type="button"
            onClick={() => onNavigate('explore')}
            className="inline-flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:rounded-sm"
            aria-label="StackNova home"
          >
            <StackNovaLogo />
            {!collapsed && (
              <span className="font-title text-[15px] leading-[22px] font-semibold tracking-[-0.005em] text-light-on-surface dark:text-dark-on-surface">
                StackNova
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="p-1.5 rounded-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors"
          >
            <PanelLeft className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Primary navigation" className="flex flex-col gap-1 pt-2">
          {!collapsed && (
            <div className="flex items-center justify-between px-2 py-1">
              <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-light-primary dark:text-dark-primary">
                {modeLabel}
              </span>
            </div>
          )}

          {PRIMARY_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                aria-current={isActive ? 'page' : undefined}
                title={collapsed ? item.label : undefined}
                className={`flex items-center ${
                  collapsed ? 'justify-center px-0' : 'gap-2.5 px-2.5'
                } py-2 rounded-sm text-left transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary font-medium'
                    : 'border border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                {!collapsed && <span className="font-label text-[14px] leading-[20px]">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
        {!collapsed && (
          <div className="p-3 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Level 14
              </span>
              <span className="font-mono text-[12px] font-medium text-light-primary dark:text-dark-primary tabular-nums">
                4,820 XP
              </span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={87}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="XP to Level 15"
              className="w-full h-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high overflow-hidden"
            >
              <div
                className="h-full bg-light-primary dark:bg-dark-primary rounded-full"
                style={{ width: '87%' }}
              />
            </div>
          </div>
        )}

        <nav aria-label="Shared utilities" className="flex flex-col gap-1">
          {UTILITY_NAV.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.route === 'settings-profile' ? isSettingsGroup : activeRoute === item.route;

            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                aria-current={isActive ? 'page' : undefined}
                title={collapsed ? item.label : undefined}
                className={`flex items-center ${
                  collapsed ? 'justify-center px-0' : 'gap-2.5 px-2.5'
                } py-2 rounded-sm text-left transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary font-medium'
                    : 'border border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                {!collapsed && <span className="font-label text-[13px] leading-[18px]">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
