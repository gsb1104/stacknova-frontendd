import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Compass,
  CreditCard,
  GraduationCap,
  Link2,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
} from 'lucide-react';
import { AppRoute, AvatarAccent, AvatarMode, LearningMode } from '../types';
import { AvatarDisplay } from './ui/Controls';

interface HeaderProps {
  learningMode: LearningMode;
  onSelectMode: (mode: LearningMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenMobileMenu: () => void;
  onOpenCommandPalette: () => void;
  showKeyboardHints: boolean;
  userInitials: string;
  userFirstName: string;
  userFullName: string;
  userEmail: string;
  avatarMode: AvatarMode;
  avatarAccent: AvatarAccent;
  onNavigate: (route: AppRoute) => void;
}

export function Header({
  learningMode,
  onSelectMode,
  isDark,
  onToggleTheme,
  onOpenMobileMenu,
  onOpenCommandPalette,
  showKeyboardHints,
  userInitials,
  userFirstName,
  userFullName,
  userEmail,
  avatarMode,
  avatarAccent,
  onNavigate,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/85 dark:bg-dark-surface-container-low/85 backdrop-blur-md border-b border-light-outline-variant/80 dark:border-dark-outline-variant/80 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
        >
          <Menu className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <nav
          aria-label="Learning mode"
          className="inline-flex items-center p-1 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/80 dark:border-dark-outline-variant/80"
        >
          <button
            type="button"
            onClick={() => onSelectMode('explore')}
            aria-pressed={learningMode === 'explore'}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-xs transition-all whitespace-nowrap shrink-0 ${
              learningMode === 'explore'
                ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shadow-sm font-semibold'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-dark-primary'
            }`}
          >
            <Compass className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            <span className="hidden sm:inline font-label text-[12px]">Explore</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectMode('academic')}
            aria-pressed={learningMode === 'academic'}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-xs transition-all whitespace-nowrap shrink-0 ${
              learningMode === 'academic'
                ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-secondary dark:text-dark-secondary shadow-sm font-semibold'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary dark:hover:text-dark-secondary'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            <span className="hidden sm:inline font-label text-[12px]">Academic</span>
          </button>
        </nav>

        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="hidden md:inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-light-surface-container-low/90 dark:bg-dark-surface-container/90 border border-light-outline-variant/80 dark:border-dark-outline-variant/80 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-light-outline dark:hover:border-dark-outline transition-colors whitespace-nowrap shrink-0"
        >
          <Search className="w-3.5 h-3.5" strokeWidth={1.85} />
          <span className="font-body text-[12px]">Quick jump...</span>
          {showKeyboardHints && (
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded-xs bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant/70 dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant">
              ⌘K
            </kbd>
          )}
        </button>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Open quick jump"
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
        >
          <Search className="w-4 h-4" strokeWidth={1.85} />
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
        >
          {isDark ? (
            <Sun className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon className="w-[18px] h-[18px]" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors whitespace-nowrap shrink-0"
          >
            <AvatarDisplay
              mode={avatarMode}
              accent={avatarAccent}
              initials={userInitials}
              name={userFullName}
              size="sm"
            />
            <span className="hidden md:inline font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
              {userFirstName}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform duration-150 ${
                menuOpen ? 'rotate-180' : ''
              }`}
              strokeWidth={1.9}
              aria-hidden="true"
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              aria-label="Account menu"
              className="absolute right-0 mt-2 w-60 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shadow-xl py-1.5 z-50 animate-banner-in"
            >
              <div className="px-3.5 py-2.5 border-b border-light-outline-variant dark:border-dark-outline-variant">
                <p className="font-title text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                  {userFullName || 'Learner'}
                </p>
                <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {userEmail}
                </p>
              </div>
              <div className="py-1">
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate('settings-profile');
                  }}
                  className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 text-[13px] text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
                >
                  <Settings className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" strokeWidth={1.75} />
                  <span>Profile &amp; Preferences</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate('settings-account');
                  }}
                  className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 text-[13px] text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
                >
                  <Link2 className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" strokeWidth={1.75} />
                  <span>Connected Accounts</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    onNavigate('settings-subscription');
                  }}
                  className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 text-[13px] text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
                >
                  <CreditCard className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" strokeWidth={1.75} />
                  <span>Subscription &amp; Billing</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
