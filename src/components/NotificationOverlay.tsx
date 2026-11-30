import { motion, AnimatePresence } from 'motion/react';
import { Flame, CheckCircle2, X, ArrowRight } from 'lucide-react';
import { AppNotification } from '../hooks/useProgress';
import NarutoBadgeArt from './NarutoBadgeArt';

interface NotificationOverlayProps {
  notifications: AppNotification[];
  onDismiss: (id: string) => void;
  onViewProfile: () => void;
}

export default function NotificationOverlay({
  notifications,
  onDismiss,
  onViewProfile,
}: NotificationOverlayProps) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex w-full max-w-sm flex-col gap-3 px-4 sm:px-0">
      <AnimatePresence>
        {notifications.map((note) => {
          if (note.kind === 'badge' && note.badge) {
            return (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  borderColor: `${note.badge.primaryColor}88`,
                  boxShadow: `0 12px 40px ${note.badge.primaryColor}35`,
                }}
                className="pointer-events-auto relative overflow-hidden rounded-2xl border bg-[#0d0d14] p-4"
              >
                <div className="flex items-start gap-3.5">
                  <motion.div
                    initial={{ rotate: -18, scale: 0.5 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                  >
                    <NarutoBadgeArt badge={note.badge} unlocked={true} size="md" />
                  </motion.div>

                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-orange-400">
                      New Shinobi Badge Unlocked
                    </div>
                    <h4 className="mt-0.5 font-display text-base font-bold text-white">
                      {note.badge.name}
                    </h4>
                    <p className="mt-0.5 text-xs text-zinc-300">{note.subtitle}</p>
                    <button
                      type="button"
                      onClick={() => {
                        onDismiss(note.id);
                        onViewProfile();
                      }}
                      className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-orange-400 hover:text-orange-300"
                    >
                      View in Profile <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDismiss(note.id)}
                    aria-label="Dismiss notification"
                    className="rounded-md p-1 text-zinc-500 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          }

          if (note.kind === 'milestone') {
            return (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10 }}
                className="pointer-events-auto rounded-2xl border border-orange-500/60 bg-gradient-to-r from-[#1d0f08] to-[#0d0d14] p-4 shadow-[0_10px_30px_rgba(249,115,22,0.3)]"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/20 text-orange-400">
                    <Flame className="h-5 w-5 fill-orange-500/40" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-white">{note.title}</div>
                    <p className="mt-0.5 text-xs text-zinc-300">{note.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDismiss(note.id)}
                    aria-label="Dismiss notification"
                    className="rounded-md p-1 text-zinc-500 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          }

          return (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="pointer-events-auto rounded-xl border border-emerald-500/45 bg-[#0d1411] p-3.5 shadow-xl"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div className="flex-1">
                  <div className="text-xs font-bold text-white">{note.title}</div>
                  <p className="mt-0.5 text-[11px] text-zinc-300">{note.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDismiss(note.id)}
                  aria-label="Dismiss notification"
                  className="rounded-md p-1 text-zinc-500 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
