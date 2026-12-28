/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  computeInitials,
  DEFAULT_ACTIVE_SESSIONS,
  DEFAULT_CANVAS_COURSES,
  DEFAULT_CONNECTED_PROVIDERS,
  DEFAULT_INVOICES,
  DEFAULT_PROFILE_SETTINGS,
  getFirstName,
} from './data/defaults';
import { CommandPalette } from './components/CommandPalette';
import { ConnectedAccountsView } from './components/ConnectedAccountsView';
import { FloatingSaveBar } from './components/FloatingSaveBar';
import { Header } from './components/Header';
import { MobileNavDrawer } from './components/MobileNavDrawer';
import { ProfileSettingsView } from './components/ProfileSettingsView';
import { ResetConfirmDialog } from './components/ResetConfirmDialog';
import { Sidebar } from './components/Sidebar';
import { SubscriptionBillingView } from './components/SubscriptionBillingView';
import { WorkspaceViews } from './components/WorkspaceViews';
import {
  ActiveSession,
  AppRoute,
  BannerMessage,
  BillingCycle,
  CanvasCourse,
  ConnectedProvider,
  DailyTarget,
  LearningMode,
  PlanId,
  ProfileSettings,
  ThemeMode,
} from './types';

const STORAGE_KEY_SETTINGS = 'stacknova_profile_settings_v2';
const STORAGE_KEY_PLAN = 'stacknova_plan_v1';
const STORAGE_KEY_SIDEBAR = 'stacknova_sidebar_collapsed_v1';

function loadSavedSettings(): ProfileSettings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (!raw) return DEFAULT_PROFILE_SETTINGS;
    return { ...DEFAULT_PROFILE_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PROFILE_SETTINGS;
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<AppRoute>('settings-profile');
  const [learningMode, setLearningMode] = useState<LearningMode>('explore');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_KEY_SIDEBAR) === 'true';
    } catch {
      return false;
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [savedSettings, setSavedSettings] = useState<ProfileSettings>(loadSavedSettings);
  const [draft, setDraft] = useState<ProfileSettings>(loadSavedSettings);
  const [banner, setBanner] = useState<BannerMessage | null>(null);
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  // Connected accounts state
  const [courses, setCourses] = useState<CanvasCourse[]>(DEFAULT_CANVAS_COURSES);
  const [providers, setProviders] = useState<ConnectedProvider[]>(DEFAULT_CONNECTED_PROVIDERS);
  const [sessions, setSessions] = useState<ActiveSession[]>(DEFAULT_ACTIVE_SESSIONS);
  const [lastSynced, setLastSynced] = useState<string>('Today, 11:40 PST');

  // Billing state
  const [selectedPlan, setSelectedPlan] = useState<PlanId>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_PLAN);
      if (saved === 'free' || saved === 'pro' || saved === 'campus') return saved;
    } catch {
      // ignore storage errors
    }
    return 'pro';
  });
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2800);
  }, []);

  const isDark =
    draft.themeMode === 'dark' || (draft.themeMode === 'system' && systemPrefersDark);

  const changeCount = useMemo(() => {
    let count = 0;
    (Object.keys(DEFAULT_PROFILE_SETTINGS) as (keyof ProfileSettings)[]).forEach((key) => {
      if (draft[key] !== savedSettings[key]) count += 1;
    });
    return count;
  }, [draft, savedSettings]);

  const hasUnsavedChanges = changeCount > 0;

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => setSystemPrefersDark(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.dataset.fontScale = draft.fontScale;
    root.classList.toggle('reduce-motion', draft.reducedMotion);
    root.classList.toggle('high-contrast-borders', draft.highContrastBorders);
  }, [isDark, draft.fontScale, draft.reducedMotion, draft.highContrastBorders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_SIDEBAR, String(sidebarCollapsed));
    } catch {
      // ignore storage errors
    }
  }, [sidebarCollapsed]);

  const handleDraftChange = useCallback(
    <K extends keyof ProfileSettings>(key: K, value: ProfileSettings[K]) => {
      setDraft((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleDiscardChanges = useCallback(() => {
    setDraft(savedSettings);
    setBanner(null);
    showToast('Changes discarded');
  }, [savedSettings, showToast]);

  const handleSaveSettings = useCallback(() => {
    const trimmedName = draft.fullName.trim();
    const trimmedEmail = draft.email.trim();
    const gradYear = draft.graduationYear.trim();

    if (trimmedName.length < 2) {
      setBanner({
        type: 'error',
        text: 'Please enter a full name (at least 2 characters) before saving.',
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setBanner({
        type: 'error',
        text: 'Please enter a valid primary email address before saving.',
      });
      return;
    }

    if (!/^\d{4}$/.test(gradYear)) {
      setBanner({
        type: 'error',
        text: 'Please enter a 4-digit graduation year (for example, 2027).',
      });
      return;
    }

    const normalized: ProfileSettings = {
      ...draft,
      fullName: trimmedName,
      email: trimmedEmail,
      graduationYear: gradYear,
    };

    setSavedSettings(normalized);
    setDraft(normalized);
    try {
      window.localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(normalized));
    } catch {
      // ignore storage errors
    }

    setBanner({
      type: 'success',
      text: 'Profile, accessibility, and notification preferences saved.',
    });
    showToast('Preferences saved');
  }, [draft, showToast]);

  // Global Cmd+K / Ctrl+K & Cmd+S / Ctrl+S shortcuts
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      } else if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
        if (activeRoute === 'settings-profile') {
          event.preventDefault();
          handleSaveSettings();
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeRoute, handleSaveSettings]);

  const handleConfirmReset = () => {
    setDraft(DEFAULT_PROFILE_SETTINGS);
    setSavedSettings(DEFAULT_PROFILE_SETTINGS);
    try {
      window.localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(DEFAULT_PROFILE_SETTINGS));
    } catch {
      // ignore storage errors
    }
    setResetDialogOpen(false);
    setBanner({
      type: 'success',
      text: 'Preferences restored to StackNova defaults.',
    });
    showToast('Defaults restored');
  };

  const handleToggleHeaderTheme = () => {
    const nextTheme: ThemeMode = isDark ? 'light' : 'dark';
    setDraft((prev) => ({ ...prev, themeMode: nextTheme }));
    setSavedSettings((prev) => {
      const updated = { ...prev, themeMode: nextTheme };
      try {
        window.localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  };

  const handleSelectMode = (mode: LearningMode) => {
    setLearningMode(mode);
    setActiveRoute(mode === 'explore' ? 'explore' : 'academic');
  };

  const handleNavigate = (route: AppRoute) => {
    setActiveRoute(route);
    if (route === 'explore') setLearningMode('explore');
    if (route === 'academic') setLearningMode('academic');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleCourseSync = (courseId: string) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, autoSync: !c.autoSync } : c))
    );
  };

  const handleSyncAllCanvas = () => {
    const now = new Date();
    const formatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setLastSynced(`Today, ${formatted}`);
    setCourses((prev) =>
      prev.map((c) => (c.autoSync ? { ...c, itemsSynced: c.itemsSynced + 1 } : c))
    );
    showToast('Canvas courses synced');
  };

  const handleToggleProvider = (providerId: string) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== providerId) return p;
        const nextConnected = !p.connected;
        showToast(nextConnected ? `Connected ${p.name}` : `Disconnected ${p.name}`);
        return {
          ...p,
          connected: nextConnected,
          accountLabel: nextConnected ? draft.email : 'Not linked',
          lastUsed: nextConnected ? 'Just now' : 'Disconnected',
        };
      })
    );
  };

  const handleRevokeSession = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    showToast('Session revoked');
  };

  const handleChangePlan = (plan: PlanId) => {
    setSelectedPlan(plan);
    try {
      window.localStorage.setItem(STORAGE_KEY_PLAN, plan);
    } catch {
      // ignore storage errors
    }
    showToast(`Switched plan to ${plan.toUpperCase()}`);
  };

  const handleQuickDailyTarget = (target: DailyTarget) => {
    setDraft((prev) => ({ ...prev, dailyStudyTarget: target }));
    setSavedSettings((prev) => {
      const updated = { ...prev, dailyStudyTarget: target };
      try {
        window.localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
    showToast(`Daily study target set to ${target}`);
  };

  const userInitials = computeInitials(draft.fullName);
  const userFirstName = getFirstName(draft.fullName);

  const sidebarModeLabel =
    activeRoute === 'academic'
      ? 'Academic'
      : activeRoute === 'explore'
        ? 'Explore'
        : 'Unified';

  return (
    <div className="min-h-screen flex bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface">
      <Sidebar
        activeRoute={activeRoute}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        onNavigate={handleNavigate}
        modeLabel={sidebarModeLabel}
      />

      <div className="flex-1 flex flex-col min-w-0 sn-canvas">
        <Header
          learningMode={learningMode}
          onSelectMode={handleSelectMode}
          isDark={isDark}
          onToggleTheme={handleToggleHeaderTheme}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          showKeyboardHints={draft.keyboardHintBadges}
          userInitials={userInitials}
          userFirstName={userFirstName}
          userFullName={draft.fullName}
          userEmail={draft.email}
          avatarMode={draft.avatarMode}
          avatarAccent={draft.avatarAccent}
          onNavigate={handleNavigate}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-5xl w-full mx-auto">
          {activeRoute === 'settings-profile' && (
            <ProfileSettingsView
              draft={draft}
              hasUnsavedChanges={hasUnsavedChanges}
              banner={banner}
              onDismissBanner={() => setBanner(null)}
              onChange={handleDraftChange}
              onSave={handleSaveSettings}
              onOpenReset={() => setResetDialogOpen(true)}
              onNavigate={handleNavigate}
            />
          )}

          {activeRoute === 'settings-account' && (
            <ConnectedAccountsView
              courses={courses}
              providers={providers}
              sessions={sessions}
              lastSynced={lastSynced}
              onToggleCourseSync={handleToggleCourseSync}
              onSyncAll={handleSyncAllCanvas}
              onToggleProvider={handleToggleProvider}
              onRevokeSession={handleRevokeSession}
              onNavigate={handleNavigate}
            />
          )}

          {activeRoute === 'settings-subscription' && (
            <SubscriptionBillingView
              selectedPlan={selectedPlan}
              billingCycle={billingCycle}
              invoices={DEFAULT_INVOICES}
              onChangePlan={handleChangePlan}
              onChangeBillingCycle={setBillingCycle}
              onNavigate={handleNavigate}
            />
          )}

          {activeRoute !== 'settings-profile' &&
            activeRoute !== 'settings-account' &&
            activeRoute !== 'settings-subscription' && (
              <WorkspaceViews
                route={activeRoute}
                profile={savedSettings}
                courses={courses}
                onNavigate={handleNavigate}
              />
            )}
        </main>
      </div>

      <FloatingSaveBar
        visible={activeRoute === 'settings-profile' && hasUnsavedChanges}
        changeCount={changeCount}
        showKeyboardHints={draft.keyboardHintBadges}
        onDiscard={handleDiscardChanges}
        onSave={handleSaveSettings}
      />

      <CommandPalette
        open={commandPaletteOpen}
        isDark={isDark}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
        onToggleTheme={handleToggleHeaderTheme}
        onSetDailyTarget={handleQuickDailyTarget}
        onSyncCanvas={handleSyncAllCanvas}
        onOpenReset={() => setResetDialogOpen(true)}
      />

      <ResetConfirmDialog
        open={resetDialogOpen}
        showKeyboardHints={draft.keyboardHintBadges}
        onCancel={() => setResetDialogOpen(false)}
        onConfirm={handleConfirmReset}
      />

      <MobileNavDrawer
        open={mobileMenuOpen}
        activeRoute={activeRoute}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Subtle Bottom-Right Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 px-3.5 py-2.5 rounded-sm bg-[#0B1C30] dark:bg-[#1E3150] text-white border border-white/10 shadow-xl flex items-center gap-2 text-[13px] font-medium animate-banner-in"
        >
          <CheckCircle2 className="w-4 h-4 text-[#5EE082]" strokeWidth={2.2} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
