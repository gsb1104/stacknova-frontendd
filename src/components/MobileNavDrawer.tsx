import { useEffect, useRef } from 'react';
import {
  Activity,
  Award,
  CalendarClock,
  Compass,
  CreditCard,
  Dumbbell,
  GraduationCap,
  Settings,
  UserCog,
  X,
} from 'lucide-react';
import { AppRoute } from '../types';
import { StackNovaLogo } from './StackNovaLogo';

interface MobileNavDrawerProps {
  open: boolean;
  activeRoute: AppRoute;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
}

const MOBILE_ITEMS: { route: AppRoute; label: string; icon: typeof Compass }[] = [
  { route: 'explore', label: 'Explore Home', icon: Compass },
  { route: 'academic', label: 'Academic Home', icon: GraduationCap },
  { route: 'practice', label: 'Practice', icon: Dumbbell },
  { route: 'planner', label: 'Study Planner', icon: CalendarClock },
  { route: 'progress', label: 'Progress', icon: Activity },
  { route: 'achievements', label: 'Achievements', icon: Award },
  { route: 'settings-profile', label: 'Settings', icon: Settings },
  { route: 'settings-account', label: 'Account', icon: UserCog },
  { route: 'settings-subscription', label: 'Subscription & Billing', icon: CreditCard },
];

export function MobileNavDrawer({
  open,
  activeRoute,
  onClose,
  onNavigate,
}: MobileNavDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label="Mobile navigation menu"
      className="m-0 h-full max-h-full w-72 p-0 bg-light-surface-container-low dark:bg-dark-surface-container-low border-r border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface"
    >
      <div className="p-4 flex flex-col gap-4 h-full">
        <div className="flex items-center justify-between px-2 py-1">
          <div className="inline-flex items-center gap-2">
            <StackNovaLogo />
            <span className="font-title text-[15px] font-semibold">StackNova</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="p-1.5 rounded-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
          >
            <X className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex flex-col gap-1 overflow-y-auto">
          {MOBILE_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  onNavigate(item.route);
                  onClose();
                }}
                className={`flex items-center gap-2.5 px-2.5 py-2.5 rounded-sm text-left font-label text-[14px] transition-colors ${
                  isActive
                    ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-primary dark:text-dark-primary font-medium'
                    : 'border border-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto p-3 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-label text-[12px] font-medium">Level 14</span>
            <span className="font-mono text-[12px] font-medium text-light-primary dark:text-dark-primary tabular-nums">
              4,820 XP
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high overflow-hidden">
            <div
              className="h-full bg-light-primary dark:bg-dark-primary rounded-full"
              style={{ width: '87%' }}
            />
          </div>
        </div>
      </div>
    </dialog>
  );
}
