import {
  AlertCircle,
  BadgeCheck,
  Bell,
  CalendarClock,
  CheckCircle2,
  Eye,
  GraduationCap,
  Keyboard,
  Lock,
  Shield,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ACTIVE_TERM_OPTIONS,
  computeInitials,
  PROFILE_BANNER_URL,
  TIMEZONE_OPTIONS,
  WEEKLY_CADENCE_OPTIONS,
  WORKSPACE_MODE_OPTIONS,
} from '../data/defaults';
import {
  AppRoute,
  AvatarAccent,
  BannerMessage,
  DailyTarget,
  FontScale,
  ProfileSettings,
} from '../types';
import { SettingsTabsHeader } from './SettingsTabsHeader';
import {
  AvatarDisplay,
  ThemePreviewCard,
  ToggleSwitch,
  WeeklyCommitmentViz,
} from './ui/Controls';

interface ProfileSettingsViewProps {
  draft: ProfileSettings;
  hasUnsavedChanges: boolean;
  banner: BannerMessage | null;
  onDismissBanner: () => void;
  onChange: <K extends keyof ProfileSettings>(key: K, value: ProfileSettings[K]) => void;
  onSave: () => void;
  onOpenReset: () => void;
  onNavigate: (route: AppRoute) => void;
}

const DAILY_TARGETS: { value: DailyTarget; hint: string }[] = [
  { value: '15m', hint: 'Light' },
  { value: '25m', hint: 'Pomodoro' },
  { value: '45m', hint: 'Focused' },
  { value: '60m', hint: 'Deep' },
];

const SCALE_SEGMENTS: { value: FontScale; label: string; sample: string }[] = [
  { value: 'default', label: 'Default', sample: '14px' },
  { value: 'comfortable', label: 'Comfortable', sample: '16px' },
  { value: 'large', label: 'Large', sample: '18px' },
];

const ACCENT_SWATCHES: { value: AvatarAccent; label: string; bg: string }[] = [
  { value: 'indigo', label: 'Indigo', bg: 'bg-[#3525CD]' },
  { value: 'teal', label: 'Teal', bg: 'bg-[#006A61]' },
  { value: 'copper', label: 'Copper', bg: 'bg-[#A44100]' },
  { value: 'slate', label: 'Graphite', bg: 'bg-[#2C3A52]' },
];

const SAMPLE_SIZE_CLASS: Record<FontScale, { heading: string; body: string }> = {
  default: { heading: 'text-[16px]', body: 'text-[13px]' },
  comfortable: { heading: 'text-[18px]', body: 'text-[15px]' },
  large: { heading: 'text-[20px]', body: 'text-[17px]' },
};

export function ProfileSettingsView({
  draft,
  hasUnsavedChanges,
  banner,
  onDismissBanner,
  onChange,
  onSave,
  onOpenReset,
  onNavigate,
}: ProfileSettingsViewProps) {
  const initials = computeInitials(draft.fullName);
  const sampleSizes = SAMPLE_SIZE_CLASS[draft.fontScale];

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-sm bg-light-surface-container-low/55 dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-[14px] hover:border-light-outline/60 dark:hover:border-dark-outline/70 focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-low focus:border-light-primary dark:focus:border-dark-primary focus:outline-none transition-colors';

  const selectClass = `${inputClass} cursor-pointer`;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: draft.reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave();
      }}
      noValidate
      className={`flex flex-col gap-6 view-enter ${hasUnsavedChanges ? 'pb-24' : 'pb-6'}`}
    >
      <SettingsTabsHeader
        activeRoute="settings-profile"
        onNavigate={onNavigate}
        title="Profile & Preferences"
        description="Tune your identity, study cadence, appearance, and accessibility across StackNova."
        actions={
          <>
            <button
              type="button"
              onClick={onOpenReset}
              className="px-3.5 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-medium hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors whitespace-nowrap shrink-0"
            >
              Reset Defaults
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-semibold shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>Save Changes</span>
              {draft.keyboardHintBadges && (
                <kbd className="hidden sm:inline-block font-mono text-[10px] px-1 py-0.5 rounded-xs bg-white/15 dark:bg-black/15">
                  ⌘S
                </kbd>
              )}
            </button>
          </>
        }
      />

      {/* Quick In-Page Section Jump Links */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant -mt-2">
        {[
          { id: 'section-identity', label: 'Identity' },
          { id: 'section-goals', label: 'Study Goals & Academic' },
          { id: 'section-appearance', label: 'Appearance & Accessibility' },
          { id: 'section-notifications', label: 'Notifications & Privacy' },
        ].map((link) => (
          <button
            key={link.id}
            type="button"
            onClick={() => scrollToSection(link.id)}
            className="hover:text-light-primary dark:hover:text-dark-primary transition-colors underline-offset-4 hover:underline"
          >
            {link.label}
          </button>
        ))}
      </div>

      {/* Inline Status Banner */}
      {banner && banner.type === 'success' && (
        <div
          role="status"
          className="p-3.5 rounded-md bg-light-success/10 dark:bg-dark-success/15 border border-light-success/30 dark:border-dark-success/30 flex items-center justify-between gap-3 animate-banner-in"
        >
          <div className="flex items-center gap-2.5 text-light-success dark:text-dark-success">
            <CheckCircle2 className="w-[18px] h-[18px] shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="font-label text-[13px] font-medium">{banner.text}</span>
          </div>
          <button
            type="button"
            onClick={onDismissBanner}
            aria-label="Dismiss notification"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
          >
            <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      )}

      {banner && banner.type === 'error' && (
        <div
          role="alert"
          className="p-3.5 rounded-md bg-light-error/10 dark:bg-dark-error/15 border border-light-error/30 dark:border-dark-error/30 flex items-center justify-between gap-3 animate-banner-in"
        >
          <div className="flex items-center gap-2.5 text-light-error dark:text-dark-error">
            <AlertCircle className="w-[18px] h-[18px] shrink-0" strokeWidth={2} aria-hidden="true" />
            <span className="font-label text-[13px] font-medium">{banner.text}</span>
          </div>
          <button
            type="button"
            onClick={onDismissBanner}
            aria-label="Dismiss error"
            className="text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
          >
            <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* 1. Identity Hero Card with Architectural Prism Banner */}
      <section
        id="section-identity"
        aria-labelledby="personal-profile-heading"
        className="sn-card rounded-md overflow-hidden scroll-mt-24"
      >
        {/* Architectural glass prism banner */}
        <div className="relative h-32 sm:h-36 w-full overflow-hidden bg-gradient-to-r from-[#3525CD]/15 via-[#4F46E5]/10 to-[#006A61]/15">
          <img
            src={PROFILE_BANNER_URL}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-90 dark:opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent dark:from-[#0C182B]/90 dark:via-[#0C182B]/25" />
          <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-white/85 dark:bg-[#0C182B]/85 backdrop-blur-sm text-light-success dark:text-dark-success font-label text-[11px] font-semibold shadow-sm">
            <BadgeCheck className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
            <span>University Email Verified</span>
          </div>
        </div>

        <div className="px-6 pb-6">
          {/* Overlapping Avatar + Identity Row */}
          <div className="relative -mt-10 pb-5 mb-5 border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <AvatarDisplay
                mode={draft.avatarMode}
                accent={draft.avatarAccent}
                initials={initials}
                name={draft.fullName}
                size="lg"
              />
              <div className="pt-1">
                <h2
                  id="personal-profile-heading"
                  className="font-headline text-[20px] leading-[26px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                >
                  {draft.fullName || 'Your Name'}
                </h2>
                <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                  <span className="font-mono">{draft.username || '@handle'}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{draft.institution}</span>
                  <span aria-hidden="true"> · </span>
                  <span>Class of {draft.graduationYear}</span>
                </p>
              </div>
            </div>

            {/* Avatar Mode & Accent Ring Controls */}
            <div className="flex flex-wrap items-center gap-3 self-start md:self-end">
              <div
                role="group"
                aria-label="Avatar style"
                className="inline-flex items-center p-0.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
              >
                <button
                  type="button"
                  aria-pressed={draft.avatarMode === 'photo'}
                  onClick={() => onChange('avatarMode', 'photo')}
                  className={`px-2.5 py-1 rounded-xs font-label text-[11px] font-medium transition-colors ${
                    draft.avatarMode === 'photo'
                      ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-xs'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  Photo
                </button>
                <button
                  type="button"
                  aria-pressed={draft.avatarMode === 'monogram'}
                  onClick={() => onChange('avatarMode', 'monogram')}
                  className={`px-2.5 py-1 rounded-xs font-label text-[11px] font-medium transition-colors ${
                    draft.avatarMode === 'monogram'
                      ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface shadow-xs'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  Monogram
                </button>
              </div>

              <div className="flex items-center gap-1.5" role="group" aria-label="Avatar ring accent">
                {ACCENT_SWATCHES.map((swatch) => {
                  const selected = draft.avatarAccent === swatch.value;
                  return (
                    <button
                      key={swatch.value}
                      type="button"
                      title={`${swatch.label} accent`}
                      aria-label={`${swatch.label} avatar accent`}
                      aria-pressed={selected}
                      onClick={() => onChange('avatarAccent', swatch.value)}
                      className={`w-5 h-5 rounded-full ${swatch.bg} transition-transform ${
                        selected
                          ? 'scale-110 ring-2 ring-offset-2 ring-offset-white dark:ring-offset-[#0C182B] ring-light-on-surface/50 dark:ring-white/60'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="input-fullname"
                className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                Full Name
              </label>
              <input
                id="input-fullname"
                type="text"
                value={draft.fullName}
                onChange={(e) => onChange('fullName', e.target.value)}
                className={inputClass}
                placeholder="Your full name"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="input-handle"
                className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                Username
              </label>
              <input
                id="input-handle"
                type="text"
                value={draft.username}
                onChange={(e) => onChange('username', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-sm bg-light-surface-container-low/55 dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-mono text-[13px] hover:border-light-outline/60 focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-low focus:border-light-primary dark:focus:border-dark-primary focus:outline-none transition-colors"
                placeholder="@username"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="input-email"
                className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                Primary Email
              </label>
              <input
                id="input-email"
                type="email"
                value={draft.email}
                onChange={(e) => onChange('email', e.target.value)}
                className={inputClass}
                placeholder="you@university.edu"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="input-timezone"
                className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
              >
                Timezone
              </label>
              <select
                id="input-timezone"
                value={draft.timezone}
                onChange={(e) => onChange('timezone', e.target.value)}
                className={selectClass}
              >
                {TIMEZONE_OPTIONS.map((tz) => (
                  <option key={tz} value={tz}>
                    {tz}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="input-bio"
                  className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  Short Bio
                </label>
                <span className="font-mono text-[11px] tabular-nums text-light-outline dark:text-dark-outline">
                  {draft.bio.length} / 200
                </span>
              </div>
              <textarea
                id="input-bio"
                rows={2}
                maxLength={200}
                value={draft.bio}
                onChange={(e) => onChange('bio', e.target.value)}
                className={`${inputClass} resize-y`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Learning Goals (with live weekly chart) & Academic Information */}
      <div id="section-goals" className="grid grid-cols-1 lg:grid-cols-2 gap-6 scroll-mt-24">
        <section
          aria-labelledby="goals-heading"
          className="sn-card p-6 rounded-md flex flex-col justify-between gap-5"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2
                  id="goals-heading"
                  className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                >
                  Learning Goals
                </h2>
                <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                  Shapes your daily recommendations and planner blocks.
                </p>
              </div>
              <CalendarClock
                className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Daily Study Target
              </span>
              <div className="grid grid-cols-4 gap-2" role="group" aria-label="Daily study target">
                {DAILY_TARGETS.map((item) => {
                  const selected = draft.dailyStudyTarget === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onChange('dailyStudyTarget', item.value)}
                      className={`py-2.5 px-1 rounded-sm border flex flex-col items-center gap-0.5 transition-all duration-150 ${
                        selected
                          ? 'border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary ring-1 ring-light-primary/20'
                          : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low/40 dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:border-light-outline'
                      }`}
                    >
                      <span className="font-mono text-[13px] font-semibold tabular-nums">
                        {item.value}
                      </span>
                      <span className="font-body text-[10px] opacity-80">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="select-cadence"
                  className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  Weekly Cadence
                </label>
                <select
                  id="select-cadence"
                  value={draft.weeklyCadence}
                  onChange={(e) => onChange('weeklyCadence', e.target.value)}
                  className={selectClass}
                >
                  {WEEKLY_CADENCE_OPTIONS.map((cadence) => (
                    <option key={cadence} value={cadence}>
                      {cadence}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="select-default-mode"
                  className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  Default Workspace Mode
                </label>
                <select
                  id="select-default-mode"
                  value={draft.defaultWorkspaceMode}
                  onChange={(e) => onChange('defaultWorkspaceMode', e.target.value)}
                  className={selectClass}
                >
                  {WORKSPACE_MODE_OPTIONS.map((mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <WeeklyCommitmentViz target={draft.dailyStudyTarget} cadence={draft.weeklyCadence} />
        </section>

        <section
          aria-labelledby="academic-info-heading"
          className="sn-card p-6 rounded-md flex flex-col justify-between gap-5"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2
                  id="academic-info-heading"
                  className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                >
                  Academic Information
                </h2>
                <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                  Powers semester context and Canvas syllabus alignment.
                </p>
              </div>
              <GraduationCap
                className="w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="input-university"
                  className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  Institution
                </label>
                <input
                  id="input-university"
                  type="text"
                  value={draft.institution}
                  onChange={(e) => onChange('institution', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="input-major"
                    className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
                  >
                    Major / Track
                  </label>
                  <input
                    id="input-major"
                    type="text"
                    value={draft.major}
                    onChange={(e) => onChange('major', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="input-grad"
                    className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
                  >
                    Graduation Year
                  </label>
                  <input
                    id="input-grad"
                    type="text"
                    inputMode="numeric"
                    value={draft.graduationYear}
                    onChange={(e) => onChange('graduationYear', e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm bg-light-surface-container-low/55 dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-mono text-[13px] tabular-nums focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-low focus:border-light-primary dark:focus:border-dark-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="select-term"
                  className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface"
                >
                  Active Term
                </label>
                <select
                  id="select-term"
                  value={draft.activeTerm}
                  onChange={(e) => onChange('activeTerm', e.target.value)}
                  className={selectClass}
                >
                  {ACTIVE_TERM_OPTIONS.map((term) => (
                    <option key={term} value={term}>
                      {term}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Term Progress Strip */}
          <div className="p-3.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2 text-[12px]">
              <span className="font-label font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Term timeline · Week 7 of 10
              </span>
              <span className="font-mono font-semibold tabular-nums text-light-secondary dark:text-dark-secondary">
                70%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#006A61] to-[#12A396] dark:from-[#5CE0D2] dark:to-[#29A195]"
                style={{ width: '70%' }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span>5 courses synced</span>
              <button
                type="button"
                onClick={() => onNavigate('settings-account')}
                className="font-medium text-light-secondary dark:text-dark-secondary hover:underline"
              >
                Manage Canvas →
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* 3. Appearance & Accessibility Studio */}
      <section
        id="section-appearance"
        aria-labelledby="appearance-heading"
        className="sn-card p-6 rounded-md flex flex-col gap-6 scroll-mt-24"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="appearance-heading"
              className="font-title text-[16px] leading-[22px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Appearance &amp; Accessibility Studio
            </h2>
            <p className="font-body text-[13px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
              Changes preview live across the workspace so you can dial in visual comfort.
            </p>
          </div>
          <SlidersHorizontal
            className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>

        {/* Visual Mini UI Theme Cards */}
        <div className="flex flex-col gap-2.5">
          <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
            Workspace Theme
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" role="group" aria-label="Color theme">
            <ThemePreviewCard
              mode="light"
              label="Porcelain Light"
              subtitle="Crisp daylight contrast"
              selected={draft.themeMode === 'light'}
              onSelect={() => onChange('themeMode', 'light')}
            />
            <ThemePreviewCard
              mode="dark"
              label="Midnight Navy"
              subtitle="Low-glare night study"
              selected={draft.themeMode === 'dark'}
              onSelect={() => onChange('themeMode', 'dark')}
            />
            <ThemePreviewCard
              mode="system"
              label="Match System"
              subtitle="Follows OS preference"
              selected={draft.themeMode === 'system'}
              onSelect={() => onChange('themeMode', 'system')}
            />
          </div>
        </div>

        {/* Reading Text Scale + Live Typography Sample */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant items-stretch">
          <div className="lg:col-span-2 flex flex-col gap-2.5">
            <span className="font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface">
              Reading Text Scale
            </span>
            <div className="flex flex-col gap-2" role="group" aria-label="Reading text scale">
              {SCALE_SEGMENTS.map((seg) => {
                const selected = draft.fontScale === seg.value;
                return (
                  <button
                    key={seg.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onChange('fontScale', seg.value)}
                    className={`px-3.5 py-2.5 rounded-sm border flex items-center justify-between transition-all ${
                      selected
                        ? 'border-light-primary dark:border-dark-primary bg-light-primary/10 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary'
                        : 'border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low/40 dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:border-light-outline'
                    }`}
                  >
                    <span className="font-label text-[13px] font-medium">{seg.label}</span>
                    <span className="font-mono text-[12px] tabular-nums opacity-85">{seg.sample}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-3 p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between text-[11px] font-mono text-light-outline dark:text-dark-outline">
              <span>Live reading preview</span>
              <span>Plus Jakarta Sans · JetBrains Mono</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <p className={`font-headline font-semibold text-light-on-surface dark:text-dark-on-surface transition-all ${sampleSizes.heading}`}>
                Virtual Memory &amp; Page Replacement
              </p>
              <p className={`font-body leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant transition-all ${sampleSizes.body}`}>
                Clock replacement approximates LRU eviction with a single reference bit per frame, keeping kernel overhead constant at scale.
              </p>
            </div>
            <div className="pt-2 border-t border-light-outline-variant/70 dark:border-dark-outline-variant flex items-center justify-between text-[12px]">
              <span className="font-mono text-light-primary dark:text-dark-primary tabular-nums">
                CS 140 · Lecture 12
              </span>
              {draft.keyboardHintBadges && (
                <span className="inline-flex items-center gap-1 text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <span>Next slide</span>
                  <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded-xs bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant">
                    →
                  </kbd>
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Tactile Accessibility Switch Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-5 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <div className="p-4 rounded-sm bg-light-surface-container-low/70 dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary" strokeWidth={2} />
                <span className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Reduced Motion
                </span>
              </div>
              <span className="font-body text-[12px] leading-[17px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Minimizes animations across simulations and drawers.
              </span>
            </div>
            <ToggleSwitch
              checked={draft.reducedMotion}
              onChange={(val) => onChange('reducedMotion', val)}
              label="Toggle reduced motion"
            />
          </div>

          <div className="p-4 rounded-sm bg-light-surface-container-low/70 dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary" strokeWidth={2} />
                <span className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  High-Contrast Borders
                </span>
              </div>
              <span className="font-body text-[12px] leading-[17px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Strengthens card, input, and divider outlines.
              </span>
            </div>
            <ToggleSwitch
              checked={draft.highContrastBorders}
              onChange={(val) => onChange('highContrastBorders', val)}
              label="Toggle high-contrast borders"
            />
          </div>

          <div className="p-4 rounded-sm bg-light-surface-container-low/70 dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <Keyboard className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary" strokeWidth={2} />
                <span className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                  Keyboard Hints
                </span>
              </div>
              <span className="font-body text-[12px] leading-[17px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Shows shortcut badges like ⌘K and ⌘S in the UI.
              </span>
            </div>
            <ToggleSwitch
              checked={draft.keyboardHintBadges}
              onChange={(val) => onChange('keyboardHintBadges', val)}
              label="Toggle keyboard hint badges"
            />
          </div>
        </div>
      </section>

      {/* 4. Notifications & Privacy Controls */}
      <div id="section-notifications" className="grid grid-cols-1 lg:grid-cols-2 gap-6 scroll-mt-24">
        <section
          aria-labelledby="notifications-heading"
          className="sn-card p-6 rounded-md flex flex-col gap-1"
        >
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-light-outline-variant dark:border-dark-outline-variant">
            <div>
              <h2
                id="notifications-heading"
                className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Notifications
              </h2>
              <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                Calm reminders without noisy streak alerts.
              </p>
            </div>
            <Bell className="w-5 h-5 text-light-primary dark:text-dark-primary shrink-0" strokeWidth={1.75} />
          </div>

          <div className="flex items-center justify-between gap-4 py-3.5 border-b border-light-outline-variant/80 dark:border-dark-outline-variant">
            <div>
              <p className="font-body text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Exam &amp; deadline reminders
              </p>
              <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Gentle heads-up 48 hours before due dates.
              </p>
            </div>
            <ToggleSwitch
              checked={draft.notifyDeadlines}
              onChange={(val) => onChange('notifyDeadlines', val)}
              label="Exam and deadline reminders"
            />
          </div>

          <div className="flex items-center justify-between gap-4 py-3.5 border-b border-light-outline-variant/80 dark:border-dark-outline-variant">
            <div>
              <p className="font-body text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Canvas syllabus sync updates
              </p>
              <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Alert when instructors post new problem sets.
              </p>
            </div>
            <ToggleSwitch
              checked={draft.notifyCanvasSync}
              onChange={(val) => onChange('notifyCanvasSync', val)}
              label="Canvas syllabus sync updates"
            />
          </div>

          <div className="flex items-center justify-between gap-4 pt-3.5">
            <div>
              <p className="font-body text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Weekly mastery digest
              </p>
              <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                One Sunday summary email of completed blocks.
              </p>
            </div>
            <ToggleSwitch
              checked={draft.notifyWeeklyDigest}
              onChange={(val) => onChange('notifyWeeklyDigest', val)}
              label="Weekly mastery digest"
            />
          </div>
        </section>

        <section
          aria-labelledby="privacy-heading"
          className="sn-card p-6 rounded-md flex flex-col gap-1"
        >
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-light-outline-variant dark:border-dark-outline-variant">
            <div>
              <h2
                id="privacy-heading"
                className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Privacy &amp; Data Controls
              </h2>
              <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                Decide what stays private to your workspace.
              </p>
            </div>
            <Lock className="w-5 h-5 text-light-secondary dark:text-dark-secondary shrink-0" strokeWidth={1.75} />
          </div>

          <div className="flex items-center justify-between gap-4 py-3.5 border-b border-light-outline-variant/80 dark:border-dark-outline-variant">
            <div>
              <p className="font-body text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Keep uploaded materials private
              </p>
              <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Restrict syllabi and notes strictly to your account.
              </p>
            </div>
            <ToggleSwitch
              checked={draft.privacyMaterialsPrivate}
              onChange={(val) => onChange('privacyMaterialsPrivate', val)}
              label="Keep uploaded materials private"
              tone="secondary"
            />
          </div>

          <div className="flex items-center justify-between gap-4 py-3.5 border-b border-light-outline-variant/80 dark:border-dark-outline-variant">
            <div>
              <p className="font-body text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Hide profile from leaderboards
              </p>
              <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Practice privately without public XP rankings.
              </p>
            </div>
            <ToggleSwitch
              checked={draft.privacyHideLeaderboards}
              onChange={(val) => onChange('privacyHideLeaderboards', val)}
              label="Hide profile from leaderboards"
            />
          </div>

          <div className="flex items-center justify-between gap-4 pt-3.5">
            <div>
              <p className="font-body text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                Anonymized diagnostic analytics
              </p>
              <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Share aggregate performance metrics to improve labs.
              </p>
            </div>
            <ToggleSwitch
              checked={draft.privacyDiagnosticAnalytics}
              onChange={(val) => onChange('privacyDiagnosticAnalytics', val)}
              label="Anonymized diagnostic analytics"
            />
          </div>
        </section>
      </div>
    </form>
  );
}
