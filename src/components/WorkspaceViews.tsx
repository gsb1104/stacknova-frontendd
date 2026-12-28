import { useState } from 'react';
import { ArrowRight, Award, Calendar, Check, Play } from 'lucide-react';
import { AppRoute, CanvasCourse, ProfileSettings } from '../types';
import { getFirstName } from '../data/defaults';

interface WorkspaceViewProps {
  route: Exclude<AppRoute, 'settings-profile' | 'settings-account' | 'settings-subscription'>;
  profile: ProfileSettings;
  courses: CanvasCourse[];
  onNavigate: (route: AppRoute) => void;
}

const EXPLORE_TRACKS = [
  {
    id: 'distributed',
    title: 'Distributed Consensus & Raft',
    meta: 'Systems · 6 modules',
    progress: 42,
    color: '#3525CD',
  },
  {
    id: 'compilers',
    title: 'Lexers, Parsers & SSA Form',
    meta: 'Languages · 5 modules',
    progress: 68,
    color: '#006A61',
  },
  {
    id: 'prob',
    title: 'Markov Chains & Queuing Theory',
    meta: 'Applied Math · 4 modules',
    progress: 25,
    color: '#4F46E5',
  },
];

const INITIAL_PRACTICE_ITEMS = [
  { id: 'p1', title: 'Virtual Memory Page Replacement Quiz', course: 'CS 140', duration: '15m', done: true },
  { id: 'p2', title: 'Amortized Analysis — Dynamic Arrays', course: 'CS 161', duration: '20m', done: false },
  { id: 'p3', title: 'Joint Density & Conditional Expectation', course: 'STATS 116', duration: '25m', done: false },
  { id: 'p4', title: 'POSIX Threads & Condition Variables Lab', course: 'CS 110', duration: '30m', done: false },
];

const INITIAL_PLAN_BLOCKS = [
  { id: 'b1', day: 'Mon', time: '16:00–16:25', task: 'CS 140 Lecture Notes Review', completed: true },
  { id: 'b2', day: 'Tue', time: '18:30–19:00', task: 'CS 161 Problem Set 4 Warmup', completed: true },
  { id: 'b3', day: 'Wed', time: '14:00–14:45', task: 'STATS 116 Practice Midterm', completed: false },
  { id: 'b4', day: 'Thu', time: '17:00–17:25', task: 'MATH 51 Eigenvalues Drill', completed: false },
];

const ACHIEVEMENTS = [
  { id: 'a1', title: 'Steady Cadence', detail: 'Completed 4 weeks meeting your study target', xp: '+250 XP', unlocked: true },
  { id: 'a2', title: 'Systems Builder', detail: 'Finished 10 CS 110 / CS 140 lab checks', xp: '+400 XP', unlocked: true },
  { id: 'a3', title: 'Syllabus Synced', detail: 'Connected Canvas LMS for Spring 2026', xp: '+100 XP', unlocked: true },
  { id: 'a4', title: 'Algorithm Mastery', detail: 'Reach 90% accuracy across 5 CS 161 drills', xp: '+500 XP', unlocked: false },
];

function ProgressRing({ value, color }: { value: number; color: string }) {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-light-surface-container-high dark:text-dark-surface-container-high"
        />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="absolute font-mono text-[10px] font-semibold tabular-nums text-light-on-surface dark:text-dark-on-surface">
        {value}%
      </span>
    </div>
  );
}

export function WorkspaceViews({ route, profile, courses, onNavigate }: WorkspaceViewProps) {
  const [practiceItems, setPracticeItems] = useState(INITIAL_PRACTICE_ITEMS);
  const [planBlocks, setPlanBlocks] = useState(INITIAL_PLAN_BLOCKS);
  const firstName = getFirstName(profile.fullName);

  const togglePractice = (id: string) => {
    setPracticeItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const togglePlan = (id: string) => {
    setPlanBlocks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  if (route === 'explore') {
    return (
      <div className="flex flex-col gap-6 view-enter">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-light-primary dark:text-dark-primary">
              Explore Mode
            </span>
            <h1 className="font-headline text-[30px] leading-[36px] font-bold tracking-[-0.025em]">
              Welcome back, {firstName}
            </h1>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
              Daily target: <span className="font-mono font-medium tabular-nums">{profile.dailyStudyTarget}</span> · {profile.weeklyCadence}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('settings-profile')}
            className="px-3.5 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low font-label text-[12px] font-medium hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container self-start sm:self-auto"
          >
            Adjust Study Goals
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXPLORE_TRACKS.map((track) => (
            <div
              key={track.id}
              className="sn-card p-5 rounded-md flex flex-col justify-between gap-5 hover:-translate-y-0.5 transition-transform"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <h2 className="font-title text-[15px] font-semibold leading-snug">{track.title}</h2>
                  <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {track.meta}
                  </p>
                </div>
                <ProgressRing value={track.progress} color={track.color} />
              </div>

              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary hover:underline self-start"
              >
                <span>Continue Practice</span>
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'academic') {
    return (
      <div className="flex flex-col gap-6 view-enter">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-light-secondary dark:text-dark-secondary">
              Academic Mode
            </span>
            <h1 className="font-headline text-[30px] leading-[36px] font-bold tracking-[-0.025em]">
              {profile.institution}
            </h1>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
              {profile.major} · Class of <span className="font-mono tabular-nums">{profile.graduationYear}</span> · {profile.activeTerm}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('settings-account')}
            className="px-3.5 py-2 rounded-sm bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-[12px] font-semibold shadow-sm self-start sm:self-auto"
          >
            Manage Canvas Sync
          </button>
        </div>

        <section className="sn-card p-6 rounded-md">
          <h2 className="font-title text-[16px] font-semibold mb-3">Enrolled Courses</h2>
          <div className="divide-y divide-light-outline-variant/80 dark:divide-dark-outline-variant">
            {courses.map((course) => (
              <div key={course.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[12px] font-semibold text-light-secondary dark:text-dark-secondary mr-2">
                    {course.code}
                  </span>
                  <span className="font-body text-[14px] font-medium">{course.title}</span>
                </div>
                <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {course.itemsSynced} items · {course.autoSync ? 'Auto-sync on' : 'Manual'}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  if (route === 'practice') {
    const doneCount = practiceItems.filter((i) => i.done).length;
    return (
      <div className="flex flex-col gap-6 view-enter">
        <div className="pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-light-primary dark:text-dark-primary">
            Practice Center
          </span>
          <h1 className="font-headline text-[30px] leading-[36px] font-bold tracking-[-0.025em]">
            Daily Problem Queue
          </h1>
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            <span className="font-mono font-medium tabular-nums">{doneCount} / {practiceItems.length}</span> sessions completed today · Target {profile.dailyStudyTarget}
          </p>
        </div>

        <section className="sn-card p-6 rounded-md divide-y divide-light-outline-variant/80 dark:divide-dark-outline-variant">
          {practiceItems.map((item) => (
            <div key={item.id} className="py-3.5 flex items-center justify-between gap-3">
              <label className="flex items-center gap-3 cursor-pointer flex-1 min-w-0">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() => togglePractice(item.id)}
                  className="h-4 w-4 rounded-xs accent-light-primary dark:accent-dark-primary shrink-0"
                />
                <div className="min-w-0">
                  <p className={`font-body text-[14px] truncate ${item.done ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant' : 'font-medium'}`}>
                    {item.title}
                  </p>
                  <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.course} · {item.duration}
                  </p>
                </div>
              </label>

              <button
                type="button"
                onClick={() => togglePractice(item.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant font-label text-[12px] font-medium hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container shrink-0"
              >
                {item.done ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-light-success dark:text-dark-success" />
                    <span>Done</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-light-primary dark:text-dark-primary" />
                    <span>Complete</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </section>
      </div>
    );
  }

  if (route === 'planner') {
    return (
      <div className="flex flex-col gap-6 view-enter">
        <div className="pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-light-primary dark:text-dark-primary">
            Study Planner
          </span>
          <h1 className="font-headline text-[30px] leading-[36px] font-bold tracking-[-0.025em]">
            Weekly Study Blocks
          </h1>
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            Scheduled around {profile.timezone} and your {profile.dailyStudyTarget} daily target.
          </p>
        </div>

        <section className="sn-card p-6 rounded-md divide-y divide-light-outline-variant/80 dark:divide-dark-outline-variant">
          {planBlocks.map((block) => (
            <label key={block.id} className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <div className="flex items-center gap-3">
                <Calendar className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" strokeWidth={1.75} />
                <div>
                  <p className={`font-body text-[14px] ${block.completed ? 'line-through text-light-on-surface-variant dark:text-dark-on-surface-variant' : 'font-medium'}`}>
                    {block.task}
                  </p>
                  <p className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {block.day} · {block.time}
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={block.completed}
                onChange={() => togglePlan(block.id)}
                className="h-4 w-4 rounded-xs accent-light-primary dark:accent-dark-primary shrink-0"
              />
            </label>
          ))}
        </section>
      </div>
    );
  }

  if (route === 'progress') {
    const metrics = [
      { label: 'Total Experience', value: '4,820 XP', note: 'Level 14 · 87% to Level 15', pct: 87, color: '#3525CD' },
      { label: 'Term Progress', value: 'Week 7', note: '70% of Spring 2026', pct: 70, color: '#006A61' },
      { label: 'Active Courses', value: `${courses.length}`, note: profile.activeTerm, pct: 100, color: '#4F46E5' },
      { label: 'Synced Items', value: `${courses.reduce((s, c) => s + c.itemsSynced, 0)}`, note: 'Across Canvas LMS', pct: 78, color: '#006A61' },
    ];
    return (
      <div className="flex flex-col gap-6 view-enter">
        <div className="pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <span className="font-mono text-[11px] font-semibold tracking-wider text-light-primary dark:text-dark-primary">
            Progress &amp; Analytics
          </span>
          <h1 className="font-headline text-[30px] leading-[36px] font-bold tracking-[-0.025em]">
            Learning Overview
          </h1>
          <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
            Calm summary of steady progress across Explore and Academic workspaces.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {metrics.map((m) => (
            <div key={m.label} className="sn-card p-5 rounded-md flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {m.label}
                </span>
                <span className="font-headline text-[26px] font-bold tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {m.value}
                </span>
                <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {m.note}
                </span>
              </div>
              <ProgressRing value={m.pct} color={m.color} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 view-enter">
      <div className="pb-4 border-b border-light-outline-variant dark:border-dark-outline-variant">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-light-primary dark:text-dark-primary">
          Achievements
        </span>
        <h1 className="font-headline text-[30px] leading-[36px] font-bold tracking-[-0.025em]">
          Milestones
        </h1>
        <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
          Earned automatically through consistent study sessions and course alignment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ACHIEVEMENTS.map((item) => (
          <div key={item.id} className="sn-card p-5 rounded-md flex items-start gap-3">
            <Award
              className={`w-5 h-5 shrink-0 mt-0.5 ${
                item.unlocked
                  ? 'text-light-primary dark:text-dark-primary'
                  : 'text-light-outline dark:text-dark-outline'
              }`}
              strokeWidth={1.75}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-title text-[14px] font-semibold">{item.title}</h2>
                <span className="font-mono text-[12px] font-semibold tabular-nums text-light-primary dark:text-dark-primary">
                  {item.xp}
                </span>
              </div>
              <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {item.detail}
              </p>
              <span className="font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1 inline-block">
                {item.unlocked ? 'Unlocked' : 'In progress'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
