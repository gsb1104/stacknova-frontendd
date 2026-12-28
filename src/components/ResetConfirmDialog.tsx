import { useEffect, useRef } from 'react';

interface ResetConfirmDialogProps {
  open: boolean;
  showKeyboardHints: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetConfirmDialog({
  open,
  showKeyboardHints,
  onCancel,
  onConfirm,
}: ResetConfirmDialogProps) {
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
      onClose={onCancel}
      onClick={(e) => {
        if (e.target === dialogRef.current) onCancel();
      }}
      aria-labelledby="reset-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md p-0 rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface shadow-xl"
    >
      <div className="p-6 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 id="reset-dialog-title" className="font-title text-[18px] leading-[24px] font-semibold">
            Reset preferences to defaults?
          </h2>
          <p className="font-body text-[14px] leading-[21px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            This restores theme, text scale, and notification toggles to StackNova defaults. Your
            courses and progress are unaffected.
          </p>
        </div>

        <div className="flex items-center justify-end gap-2 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm border border-light-outline-variant dark:border-dark-outline-variant font-label text-[12px] font-medium text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
          >
            <span>Cancel</span>
            {showKeyboardHints && (
              <kbd className="font-mono text-[10px] px-1 py-0.5 rounded-xs bg-light-surface-container dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Esc
              </kbd>
            )}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-3 py-2 rounded-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-medium hover:opacity-95 transition-opacity"
          >
            Confirm Reset
          </button>
        </div>
      </div>
    </dialog>
  );
}
