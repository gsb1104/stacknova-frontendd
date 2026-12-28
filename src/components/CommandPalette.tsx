import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Award,
  CalendarClock,
  Compass,
  CreditCard,
  Dumbbell,
  GraduationCap,
  Link2,
  Moon,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  Sun,
} from 'lucide-react';
import { AppRoute, DailyTarget } from '../types';

interface CommandItem {
  id: string;
  group: 'Navigate' | 'Quick Actions';
  label: string;
  hint: string;
  icon: typeof Settings;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  isDark: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
  onToggleTheme: () => void;
  onSetDailyTarget: (target: DailyTarget) => void;
  onSyncCanvas: () => void;
  onOpenReset: () => void;
}

export function CommandPalette({
  open,
  isDark,
  onClose,
  onNavigate,
  onToggleTheme,
  onSetDailyTarget,
  onSyncCanvas,
  onOpenReset,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery('');
      dialog.showModal();
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(
    () => [
      {
        id: 'nav-profile',
        group: 'Navigate',
        label: 'Profile & Preferences',
        hint: 'Identity, goals, appearance',
        icon: Settings,
        run: () => onNavigate('settings-profile'),
      },
      {
        id: 'nav-account',
        group: 'Navigate',
        label: 'Connected Accounts & Canvas',
        hint: 'SSO, courses, sessions',
        icon: Link2,
        run: () => onNavigate('settings-account'),
      },
      {
        id: 'nav-billing',
        group: 'Navigate',
        label: 'Subscription & Billing',
        hint: 'Plans, usage, invoices',
        icon: CreditCard,
        run: () => onNavigate('settings-subscription'),
      },
      {
        id: 'nav-explore',
        group: 'Navigate',
        label: 'Explore Home',
        hint: 'Self-directed tracks',
        icon: Compass,
        run: () => onNavigate('explore'),
      },
      {
        id: 'nav-academic',
        group: 'Navigate',
        label: 'Academic Home',
        hint: 'Semester & enrolled courses',
        icon: GraduationCap,
        run: () => onNavigate('academic'),
      },
      {
        id: 'nav-practice',
        group: 'Navigate',
        label: 'Practice Center',
        hint: 'Daily problem queue',
        icon: Dumbbell,
        run: () => onNavigate('practice'),
      },
      {
        id: 'nav-planner',
        group: 'Navigate',
        label: 'Study Planner',
        hint: 'Weekly blocks',
        icon: CalendarClock,
        run: () => onNavigate('planner'),
      },
      {
        id: 'nav-progress',
        group: 'Navigate',
        label: 'Progress Overview',
        hint: 'XP & study cadence',
        icon: Activity,
        run: () => onNavigate('progress'),
      },
      {
        id: 'nav-achievements',
        group: 'Navigate',
        label: 'Achievements',
        hint: 'Milestones unlocked',
        icon: Award,
        run: () => onNavigate('achievements'),
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Appearance',
        icon: isDark ? Sun : Moon,
        run: onToggleTheme,
      },
      {
        id: 'act-goal-45',
        group: 'Quick Actions',
        label: 'Set Daily Study Target to 45m',
        hint: 'Learning Goals',
        icon: CalendarClock,
        run: () => onSetDailyTarget('45m'),
      },
      {
        id: 'act-sync',
        group: 'Quick Actions',
        label: 'Sync Canvas Courses Now',
        hint: 'LMS integration',
        icon: RefreshCw,
        run: onSyncCanvas,
      },
      {
        id: 'act-reset',
        group: 'Quick Actions',
        label: 'Reset Preferences to Defaults',
        hint: 'Workspace',
        icon: RotateCcw,
        run: onOpenReset,
      },
    ],
    [isDark, onNavigate, onOpenReset, onSetDailyTarget, onSyncCanvas, onToggleTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  const groups: ('Navigate' | 'Quick Actions')[] = ['Navigate', 'Quick Actions'];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label="Quick jump palette"
      className="m-auto mt-[12vh] w-[calc(100%-2rem)] max-w-lg p-0 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface shadow-2xl overflow-hidden"
    >
      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-light-outline-variant dark:border-dark-outline-variant">
        <Search className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Jump to a setting, view, or action..."
          className="w-full bg-transparent text-[14px] text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline focus:outline-none"
        />
        <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded-xs bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
          Esc
        </kbd>
      </div>

      <div className="max-h-80 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            No matches for &ldquo;{query}&rdquo;
          </p>
        ) : (
          groups.map((group) => {
            const groupItems = filtered.filter((i) => i.group === group);
            if (groupItems.length === 0) return null;
            return (
              <div key={group} className="mb-2 last:mb-0">
                <p className="px-2.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-light-outline dark:text-dark-outline">
                  {group}
                </p>
                {groupItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.run();
                        onClose();
                      }}
                      className="w-full flex items-center justify-between gap-3 px-2.5 py-2 rounded-sm text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" strokeWidth={1.75} />
                        <span className="font-label text-[13px] font-medium truncate">
                          {item.label}
                        </span>
                      </span>
                      <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })
        )}
      </div>
    </dialog>
  );
}
