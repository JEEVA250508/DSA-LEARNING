import { useEffect } from 'react';
import { AlertTriangle, RotateCcw, X } from 'lucide-react';

interface ResetConfirmModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ResetConfirmModal({
  open,
  onCancel,
  onConfirm,
}: ResetConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      aria-describedby="reset-modal-message"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-red-500/40 bg-gradient-to-b from-[#160b0e] via-[#0c0c12] to-[#0a0a0f] p-6 shadow-[0_24px_70px_-15px_rgba(239,68,68,0.45)]"
      >
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close confirmation dialog"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/5 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/40 bg-red-500/15 text-red-400">
            <AlertTriangle className="h-5 w-5" />
          </div>

          <div className="space-y-2 pr-5">
            <h2
              id="reset-modal-title"
              className="font-display text-xl font-bold text-white"
            >
              Reset All Progress?
            </h2>
            <p
              id="reset-modal-message"
              className="text-sm leading-relaxed text-zinc-300"
            >
              This action will permanently remove your learning progress, earned badges, streak history, quiz scores, and custom visual settings. You will start again from the first lesson.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-white/15 bg-[#14141c] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-200 transition hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
          >
            CANCEL
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-[0_0_20px_rgba(220,38,38,0.35)] transition hover:bg-red-500 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            YES, RESET EVERYTHING
          </button>
        </div>
      </div>
    </div>
  );
}
