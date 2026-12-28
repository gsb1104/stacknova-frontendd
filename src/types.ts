export type AppRoute =
  | 'explore'
  | 'academic'
  | 'practice'
  | 'planner'
  | 'progress'
  | 'achievements'
  | 'settings-profile'
  | 'settings-account'
  | 'settings-subscription';

export type LearningMode = 'explore' | 'academic';

export type DailyTarget = '15m' | '25m' | '45m' | '60m';

export type ThemeMode = 'light' | 'dark' | 'system';

export type FontScale = 'default' | 'comfortable' | 'large';

export type BillingCycle = 'monthly' | 'annual';

export type PlanId = 'free' | 'pro' | 'campus';

export type AvatarMode = 'photo' | 'monogram';

export type AvatarAccent = 'indigo' | 'teal' | 'copper' | 'slate';

export interface ProfileSettings {
  fullName: string;
  username: string;
  email: string;
  timezone: string;
  bio: string;
  avatarMode: AvatarMode;
  avatarAccent: AvatarAccent;
  defaultWorkspaceMode: string;
  dailyStudyTarget: DailyTarget;
  weeklyCadence: string;
  institution: string;
  major: string;
  graduationYear: string;
  activeTerm: string;
  themeMode: ThemeMode;
  fontScale: FontScale;
  reducedMotion: boolean;
  highContrastBorders: boolean;
  keyboardHintBadges: boolean;
  notifyDeadlines: boolean;
  notifyCanvasSync: boolean;
  notifyWeeklyDigest: boolean;
  privacyMaterialsPrivate: boolean;
  privacyHideLeaderboards: boolean;
  privacyDiagnosticAnalytics: boolean;
}

export interface CanvasCourse {
  id: string;
  code: string;
  title: string;
  term: string;
  itemsSynced: number;
  autoSync: boolean;
}

export interface ConnectedProvider {
  id: string;
  name: string;
  category: string;
  accountLabel: string;
  connected: boolean;
  lastUsed: string;
}

export interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface InvoiceRecord {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: 'Paid' | 'Waived';
}

export interface BannerMessage {
  type: 'success' | 'error';
  text: string;
}
