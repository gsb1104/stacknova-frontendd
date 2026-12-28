import { Check, RotateCcw, Save } from 'lucide-react';

interface FloatingSaveBarProps {
  visible: boolean;
  changeCount: number;
  showKeyboardHints: boolean;
  onDiscard: () => void;
  onSave: () => void;
}

export function FloatingSaveBar({
  visible,
  changeCount,
  showKeyboardHints,
  onDiscard,
  onSave,
}: FloatingSaveBarProps) {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Unsaved changes bar"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-xl bar-enter"
    >
      <div className="px-4 py-3 rounded-md bg-[#0B1C30]/95 dark:bg-[#162742]/95 text-white border border-white/15 shadow-2xl backdrop-blur-md flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-7 h-7 rounded-sm bg-white/10 flex items-center justify-center shrink-0">
            <Save className="w-3.5 h-3.5 text-[#C3C0FF]" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <p className="font-label text-[13px] font-semibold leading-tight truncate">
              Unsaved changes
            </p>
            <p className="font-mono text-[11px] text-white/70 tabular-nums leading-tight">
              {changeCount} {changeCount === 1 ? 'preference' : 'preferences'} modified
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDiscard}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-sm text-[12px] font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Discard</span>
          </button>
          <button
            type="button"
            onClick={onSave}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm bg-[#4F46E5] hover:bg-[#5B52F0] text-white font-label text-[12px] font-semibold transition-colors whitespace-nowrap"
          >
            <Check className="w-3.5 h-3.5" strokeWidth={2.25} />
            <span>Save Changes</span>
            {showKeyboardHints && (
              <kbd className="hidden sm:inline-block font-mono text-[10px] px-1 py-0.5 rounded-xs bg-white/15">
                ⌘S
              </kbd>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
