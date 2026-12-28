import {
  ActiveSession,
  CanvasCourse,
  ConnectedProvider,
  InvoiceRecord,
  ProfileSettings,
} from '../types';

export const AVATAR_IMAGE_URL = '/src/assets/images/avatar_ada_portrait_1798488957454.jpg';
export const PROFILE_BANNER_URL = '/src/assets/images/profile_header_mesh_1798488957074.jpg';

export const DEFAULT_PROFILE_SETTINGS: ProfileSettings = {
  fullName: 'Ada Lovelace',
  username: '@adalovelace',
  email: 'ada.lovelace@stanford.edu',
  timezone: 'America/Los_Angeles (PST / UTC-8)',
  bio: 'Computer Science junior focusing on distributed systems, operating systems, and applied mathematics.',
  avatarMode: 'photo',
  avatarAccent: 'indigo',
  defaultWorkspaceMode: 'Both Explore & Academic (Unified)',
  dailyStudyTarget: '25m',
  weeklyCadence: '4–5 days per week (Flexible rest days)',
  institution: 'Stanford University',
  major: 'Computer Science',
  graduationYear: '2027',
  activeTerm: 'Spring 2026 (5 enrolled courses)',
  themeMode: 'light',
  fontScale: 'default',
  reducedMotion: false,
  highContrastBorders: false,
  keyboardHintBadges: true,
  notifyDeadlines: true,
  notifyCanvasSync: true,
  notifyWeeklyDigest: false,
  privacyMaterialsPrivate: true,
  privacyHideLeaderboards: true,
  privacyDiagnosticAnalytics: false,
};

export const TIMEZONE_OPTIONS = [
  'America/Los_Angeles (PST / UTC-8)',
  'America/New_York (EST / UTC-5)',
  'Europe/London (GMT / UTC+0)',
  'Europe/Berlin (CET / UTC+1)',
  'Asia/Tokyo (JST / UTC+9)',
];

export const WORKSPACE_MODE_OPTIONS = [
  'Both Explore & Academic (Unified)',
  'Explore Mode First',
  'Academic Mode First',
];

export const WEEKLY_CADENCE_OPTIONS = [
  '4–5 days per week (Flexible rest days)',
  '3 days per week (Light)',
  '6 days per week (Exam Intensive)',
];

export const ACTIVE_TERM_OPTIONS = [
  'Spring 2026 (5 enrolled courses)',
  'Fall 2026 (Upcoming)',
];

export const FONT_SCALE_OPTIONS: { value: ProfileSettings['fontScale']; label: string }[] = [
  { value: 'default', label: 'Default (14px body)' },
  { value: 'comfortable', label: 'Comfortable (16px body)' },
  { value: 'large', label: 'Large (18px body)' },
];

export const DEFAULT_CANVAS_COURSES: CanvasCourse[] = [
  {
    id: 'cs110',
    code: 'CS 110',
    title: 'Principles of Computer Systems',
    term: 'Spring 2026',
    itemsSynced: 42,
    autoSync: true,
  },
  {
    id: 'cs140',
    code: 'CS 140',
    title: 'Operating Systems & Systems Programming',
    term: 'Spring 2026',
    itemsSynced: 38,
    autoSync: true,
  },
  {
    id: 'cs161',
    code: 'CS 161',
    title: 'Design and Analysis of Algorithms',
    term: 'Spring 2026',
    itemsSynced: 31,
    autoSync: true,
  },
  {
    id: 'math51',
    code: 'MATH 51',
    title: 'Linear Algebra, Multivariable Calculus & Applications',
    term: 'Spring 2026',
    itemsSynced: 27,
    autoSync: true,
  },
  {
    id: 'stats116',
    code: 'STATS 116',
    title: 'Theory of Probability',
    term: 'Spring 2026',
    itemsSynced: 19,
    autoSync: false,
  },
];

export const DEFAULT_CONNECTED_PROVIDERS: ConnectedProvider[] = [
  {
    id: 'stanford-sso',
    name: 'Stanford SSO (Shibboleth)',
    category: 'Institutional Identity',
    accountLabel: 'ada.lovelace@stanford.edu',
    connected: true,
    lastUsed: 'Today, 09:14 PST',
  },
  {
    id: 'google-workspace',
    name: 'Google Workspace',
    category: 'Calendar & Docs',
    accountLabel: 'ada.lovelace@stanford.edu',
    connected: true,
    lastUsed: 'Today, 08:42 PST',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Code Repositories',
    accountLabel: 'github.com/adalovelace',
    connected: true,
    lastUsed: 'Yesterday, 21:05 PST',
  },
  {
    id: 'zotero',
    name: 'Zotero Library',
    category: 'Research & Citations',
    accountLabel: 'Not linked',
    connected: false,
    lastUsed: 'Never',
  },
];

export const DEFAULT_ACTIVE_SESSIONS: ActiveSession[] = [
  {
    id: 'sess-current',
    device: 'MacBook Pro 14"',
    browser: 'Chrome 131 · macOS',
    location: 'Stanford, CA',
    lastActive: 'Active now',
    current: true,
  },
  {
    id: 'sess-ipad',
    device: 'iPad Air',
    browser: 'Safari · iPadOS',
    location: 'Palo Alto, CA',
    lastActive: '2 hours ago',
    current: false,
  },
  {
    id: 'sess-phone',
    device: 'iPhone 15',
    browser: 'StackNova Mobile · iOS',
    location: 'Stanford, CA',
    lastActive: 'Yesterday',
    current: false,
  },
];

export const DEFAULT_INVOICES: InvoiceRecord[] = [
  {
    id: 'INV-2026-0412',
    date: 'Apr 01, 2026',
    description: 'Academic Pro — University Verification Waiver',
    amount: '$0.00',
    status: 'Waived',
  },
  {
    id: 'INV-2026-0301',
    date: 'Mar 01, 2026',
    description: 'Academic Pro — University Verification Waiver',
    amount: '$0.00',
    status: 'Waived',
  },
  {
    id: 'INV-2026-0201',
    date: 'Feb 01, 2026',
    description: 'Academic Pro — University Verification Waiver',
    amount: '$0.00',
    status: 'Waived',
  },
];

export const PLAN_CATALOG = [
  {
    id: 'free' as const,
    name: 'Starter',
    audience: 'For independent exploration',
    monthlyPrice: 0,
    annualPrice: 0,
    summary: 'Core practice labs, personal roadmap, and 2 active course workspaces.',
    limits: [
      { label: 'Active courses', value: '2 courses' },
      { label: 'Canvas sync', value: 'Manual only' },
      { label: 'Study archive storage', value: '2 GB' },
    ],
  },
  {
    id: 'pro' as const,
    name: 'Academic Pro',
    audience: 'Verified student tier (free with .edu)',
    monthlyPrice: 12,
    annualPrice: 9,
    summary: 'Unlimited syllabus alignment, automatic Canvas sync, and full revision planner.',
    limits: [
      { label: 'Active courses', value: 'Unlimited' },
      { label: 'Canvas sync', value: 'Hourly auto-sync' },
      { label: 'Study archive storage', value: '50 GB' },
    ],
  },
  {
    id: 'campus' as const,
    name: 'Study Cohort',
    audience: 'For lab groups & teaching assistants',
    monthlyPrice: 28,
    annualPrice: 22,
    summary: 'Shared problem banks, section scheduling, and institutional SSO controls.',
    limits: [
      { label: 'Active courses', value: 'Unlimited shared' },
      { label: 'Canvas sync', value: 'Real-time LTI 1.3' },
      { label: 'Study archive storage', value: '250 GB shared' },
    ],
  },
];

export function computeInitials(fullName: string): string {
  const parts = fullName
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'SN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getFirstName(fullName: string): string {
  const first = fullName.trim().split(/\s+/)[0];
  return first || 'Learner';
}
