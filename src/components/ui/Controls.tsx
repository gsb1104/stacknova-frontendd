import { Check } from 'lucide-react';
import { useState } from 'react';
import { AVATAR_IMAGE_URL } from '../../data/defaults';
import { AvatarAccent, AvatarMode, DailyTarget, ThemeMode } from '../../types';

/* -------------------------------------------------------------------------- */
/* Animated Toggle Switch                                                     */
/* -------------------------------------------------------------------------- */

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  id?: string;
  tone?: 'primary' | 'secondary';
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  id,
  tone = 'primary',
}: ToggleSwitchProps) {
  const activeBg =
    tone === 'secondary'
      ? 'bg-light-secondary dark:bg-dark-secondary'
      : 'bg-light-primary dark:bg-dark-primary';

  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        checked
          ? `${activeBg} border-transparent`
          : 'bg-light-surface-container-high dark:bg-dark-surface-container-highest border-light-outline-variant dark:border-dark-outline-variant'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Studio Avatar (Photo / Monogram + Accent Ring)                             */
/* -------------------------------------------------------------------------- */

const ACCENT_RING_MAP: Record<AvatarAccent, string> = {
  indigo: 'ring-[#3525CD]/70 dark:ring-[#B4B0FF]/70',
  teal: 'ring-[#006A61]/70 dark:ring-[#5CE0D2]/70',
  copper: 'ring-[#A44100]/70 dark:ring-[#FFB695]/70',
  slate: 'ring-[#464B5E]/60 dark:ring-[#A7B4CB]/60',
};

const ACCENT_BG_MAP: Record<AvatarAccent, string> = {
  indigo: 'bg-gradient-to-br from-[#3525CD] to-[#4F46E5] text-white',
  teal: 'bg-gradient-to-br from-[#006A61] to-[#11998E] text-white',
  copper: 'bg-gradient-to-br from-[#7E3000] to-[#C25914] text-white',
  slate: 'bg-gradient-to-br from-[#1F2A3E] to-[#465672] text-white',
};

interface AvatarDisplayProps {
  mode: AvatarMode;
  accent: AvatarAccent;
  initials: string;
  name: string;
  size?: 'sm' | 'lg';
}

export function AvatarDisplay({
  mode,
  accent,
  initials,
  name,
  size = 'lg',
}: AvatarDisplayProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const dimension = size === 'lg' ? 'w-20 h-20 text-[22px]' : 'w-7 h-7 text-[11px]';
  const ring = size === 'lg' ? `ring-2 ring-offset-2 ring-offset-white dark:ring-offset-[#0C182B] ${ACCENT_RING_MAP[accent]}` : '';

  if (mode === 'photo' && !imgFailed) {
    return (
      <div className={`${dimension} ${ring} rounded-full overflow-hidden shrink-0 shadow-sm bg-light-surface-container`}>
        <img
          src={AVATAR_IMAGE_URL}
          alt={name || 'User profile portrait'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={`${dimension} ${ring} ${ACCENT_BG_MAP[accent]} rounded-full flex items-center justify-center font-headline font-semibold tracking-tight shrink-0 select-none shadow-sm`}
    >
      {initials}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Miniature Visual Theme Preview Card                                        */
/* -------------------------------------------------------------------------- */

interface ThemePreviewCardProps {
  mode: ThemeMode;
  label: string;
  subtitle: string;
  selected: boolean;
  onSelect: () => void;
}

export function ThemePreviewCard({
  mode,
  label,
  subtitle,
  selected,
  onSelect,
}: ThemePreviewCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`group text-left p-2.5 rounded-md border transition-all duration-150 flex flex-col gap-2.5 ${
        selected
          ? 'border-light-primary dark:border-dark-primary bg-light-primary/[0.05] dark:bg-dark-primary/[0.08] ring-1 ring-light-primary/20 dark:ring-dark-primary/25'
          : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container hover:border-light-outline dark:hover:border-dark-outline'
      }`}
    >
      {/* Mini UI wireframe preview */}
      <div className="relative h-20 w-full rounded-sm overflow-hidden border border-black/10 dark:border-white/10">
        {mode === 'light' && (
          <div className="h-full w-full flex bg-[#F4F6FC]">
            <div className="w-1/4 bg-[#E9EEF8] border-r border-[#D3D8E6] p-1.5 flex flex-col gap-1">
              <div className="h-1.5 w-3/4 rounded-full bg-[#3525CD]" />
              <div className="h-1 w-full rounded-full bg-[#BAC4D9]" />
              <div className="h-1 w-4/5 rounded-full bg-[#BAC4D9]" />
              <div className="h-1 w-2/3 rounded-full bg-[#BAC4D9]" />
            </div>
            <div className="flex-1 p-2 flex flex-col gap-1.5">
              <div className="h-2 w-1/2 rounded-full bg-[#0B1C30]/80" />
              <div className="flex-1 rounded-xs bg-white border border-[#D3D8E6] p-1.5 flex flex-col justify-between">
                <div className="h-1 w-2/3 rounded-full bg-[#C7CEDE]" />
                <div className="flex gap-1">
                  <div className="h-2 w-6 rounded-xs bg-[#3525CD]" />
                  <div className="h-2 w-4 rounded-xs bg-[#006A61]/70" />
                </div>
              </div>
            </div>
          </div>
        )}

        {mode === 'dark' && (
          <div className="h-full w-full flex bg-[#060E1B]">
            <div className="w-1/4 bg-[#0C182B] border-r border-[#26354E] p-1.5 flex flex-col gap-1">
              <div className="h-1.5 w-3/4 rounded-full bg-[#B4B0FF]" />
              <div className="h-1 w-full rounded-full bg-[#2B3D5A]" />
              <div className="h-1 w-4/5 rounded-full bg-[#2B3D5A]" />
              <div className="h-1 w-2/3 rounded-full bg-[#2B3D5A]" />
            </div>
            <div className="flex-1 p-2 flex flex-col gap-1.5">
              <div className="h-2 w-1/2 rounded-full bg-[#E2ECFF]/80" />
              <div className="flex-1 rounded-xs bg-[#0C182B] border border-[#26354E] p-1.5 flex flex-col justify-between">
                <div className="h-1 w-2/3 rounded-full bg-[#364968]" />
                <div className="flex gap-1">
                  <div className="h-2 w-6 rounded-xs bg-[#B4B0FF]" />
                  <div className="h-2 w-4 rounded-xs bg-[#5CE0D2]/80" />
                </div>
              </div>
            </div>
          </div>
        )}

        {mode === 'system' && (
          <div className="h-full w-full flex relative">
            <div className="w-1/2 h-full bg-[#F4F6FC] p-1.5 flex flex-col gap-1 border-r border-black/15">
              <div className="h-1.5 w-3/4 rounded-full bg-[#3525CD]" />
              <div className="flex-1 rounded-xs bg-white border border-[#D3D8E6] p-1">
                <div className="h-1 w-3/4 rounded-full bg-[#C7CEDE]" />
              </div>
            </div>
            <div className="w-1/2 h-full bg-[#060E1B] p-1.5 flex flex-col gap-1">
              <div className="h-1.5 w-3/4 rounded-full bg-[#B4B0FF]" />
              <div className="flex-1 rounded-xs bg-[#0C182B] border border-[#26354E] p-1">
                <div className="h-1 w-3/4 rounded-full bg-[#364968]" />
              </div>
            </div>
          </div>
        )}

        {selected && (
          <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shadow-sm">
            <Check className="w-3 h-3" strokeWidth={2.5} />
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 px-0.5">
        <div>
          <p className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface leading-tight">
            {label}
          </p>
          <p className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant leading-tight mt-0.5">
            {subtitle}
          </p>
        </div>
      </div>
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Live Weekly Study Commitment Visualizer                                    */
/* -------------------------------------------------------------------------- */

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function WeeklyCommitmentViz({
  target,
  cadence,
}: {
  target: DailyTarget;
  cadence: string;
}) {
  const minutes = Number.parseInt(target, 10);
  const activeDays = cadence.startsWith('3') ? 3 : cadence.startsWith('6') ? 6 : 5;
  const weeklyMinutes = minutes * activeDays;
  const weeklyHours = (weeklyMinutes / 60).toFixed(1);
  const monthlyHours = Math.round((weeklyMinutes * 4.3) / 60);

  const activeMask =
    activeDays === 3
      ? [true, false, true, false, true, false, false]
      : activeDays === 6
        ? [true, true, true, true, true, true, false]
        : [true, true, false, true, true, false, true];

  const heightPct = Math.round((minutes / 60) * 100);

  return (
    <div className="p-3.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-label text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Projected weekly pace
        </span>
        <span className="font-mono text-[13px] font-semibold tabular-nums text-light-primary dark:text-dark-primary">
          {weeklyHours}h / wk · ~{monthlyHours}h / mo
        </span>
      </div>

      <div className="grid grid-cols-7 gap-1.5 items-end h-12" aria-hidden="true">
        {DAYS.map((day, idx) => {
          const isStudy = activeMask[idx];
          return (
            <div key={`${day}-${idx}`} className="flex flex-col items-center gap-1 h-full justify-end">
              <div className="w-full h-8 rounded-xs bg-light-surface-container-high/80 dark:bg-dark-surface-container-high/80 flex items-end overflow-hidden">
                <div
                  className={`w-full rounded-xs transition-all duration-300 ${
                    isStudy
                      ? 'bg-gradient-to-t from-light-primary to-light-primary-container dark:from-dark-primary dark:to-dark-primary-container'
                      : 'bg-transparent'
                  }`}
                  style={{ height: isStudy ? `${Math.max(28, heightPct)}%` : '0%' }}
                />
              </div>
              <span
                className={`font-mono text-[10px] leading-none ${
                  isStudy
                    ? 'font-semibold text-light-on-surface dark:text-dark-on-surface'
                    : 'text-light-outline dark:text-dark-outline'
                }`}
              >
                {day}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
