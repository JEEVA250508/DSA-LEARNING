import { Flame, Trophy, CheckCircle2, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { getLocalDateKey } from '../hooks/useProgress';
import { STREAK_MILESTONES } from '../data/narutoTheme';

interface StreakWidgetProps {
  currentStreak: number;
  longestStreak: number;
  todayActive: boolean;
  totalLearningDays: number;
  activeDates: string[];
  unlockedMilestones: number[];
  compact?: boolean;
}

export default function StreakWidget({
  currentStreak,
  longestStreak,
  todayActive,
  totalLearningDays,
  activeDates,
  unlockedMilestones,
  compact = false,
}: StreakWidgetProps) {
  const activeSet = new Set(activeDates);

  // Build 7-day local calendar ending today
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = getLocalDateKey(d);
    const weekday = d.toLocaleDateString(undefined, { weekday: 'short' });
    const dayNum = d.getDate();
    return {
      key,
      weekday,
      dayNum,
      active: activeSet.has(key),
      isToday: i === 6,
    };
  });

  const nextMilestone =
    STREAK_MILESTONES.find((m) => currentStreak < m) ?? 100;

  return (
    <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#160c07] via-[#0c0c11] to-[#110a16] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div
            className={`relative flex h-12 w-12 items-center justify-center rounded-xl border ${
              currentStreak > 0
                ? 'border-orange-500/60 bg-orange-500/15 text-orange-400 shadow-[0_0_22px_rgba(249,115,22,0.35)]'
                : 'border-white/10 bg-[#121218] text-zinc-500'
            }`}
          >
            {currentStreak > 0 ? (
              <motion.div
                animate={{ scale: [1, 1.14, 1], rotate: [-3, 3, -3] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Flame className="h-6 w-6 fill-orange-500/40 text-orange-400" />
              </motion.div>
            ) : (
              <Flame className="h-6 w-6" />
            )}
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className="font-semibold text-orange-400">Daily Chakra Streak</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-semibold text-zinc-200 tabular-nums">
                Day {Math.max(1, totalLearningDays)}
              </span>
              <span aria-hidden="true">·</span>
              <span className={todayActive ? 'text-emerald-400 font-medium' : 'text-zinc-400'}>
                {todayActive ? 'Active Today' : 'Complete a lesson or quiz today'}
              </span>
            </div>
            <div className="mt-0.5 flex items-baseline gap-4">
              <span className="font-display text-2xl font-bold text-white tabular-nums">
                {currentStreak} {currentStreak === 1 ? 'Day' : 'Days'}
              </span>
              <span className="text-xs text-zinc-400 tabular-nums">
                Longest: <strong className="text-zinc-200">{longestStreak}d</strong> · Total:{' '}
                <strong className="text-zinc-200">{totalLearningDays}d</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="text-xs text-zinc-400 tabular-nums">
          Next Milestone:{' '}
          <span className="font-mono font-bold text-orange-400">{nextMilestone} Days</span>
        </div>
      </div>

      {/* 7-Day Activity Calendar */}
      <div className="mt-5">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
          <Calendar className="h-3.5 w-3.5 text-orange-400" />
          <span>Last 7 Days (Local Time)</span>
        </div>

        <div className="grid grid-cols-7 gap-2">
          {last7Days.map((day) => (
            <div
              key={day.key}
              className={`flex flex-col items-center justify-center rounded-xl border py-2.5 text-center transition ${
                day.active
                  ? 'border-orange-500/60 bg-gradient-to-b from-orange-500/20 to-red-600/10 text-white shadow-[0_0_14px_rgba(249,115,22,0.2)]'
                  : day.isToday
                  ? 'border-red-500/35 bg-[#13131b] text-zinc-300'
                  : 'border-white/8 bg-[#0b0b10] text-zinc-500'
              }`}
            >
              <span className="text-[10px] uppercase">{day.weekday}</span>
              <span className="mt-0.5 font-mono text-xs font-bold tabular-nums">
                {day.dayNum}
              </span>
              <div className="mt-1 h-4 flex items-center justify-center">
                {day.active ? (
                  <Flame className="h-3.5 w-3.5 fill-orange-500/40 text-orange-400" />
                ) : (
                  <span className="text-[10px] text-zinc-600">—</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Milestone Rewards (3, 7, 14, 30, 60, 100 days) */}
      {!compact && (
        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
            <Trophy className="h-3.5 w-3.5 text-orange-400" />
            <span>Streak Milestones</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {STREAK_MILESTONES.map((days) => {
              const reached =
                unlockedMilestones.includes(days) ||
                currentStreak >= days ||
                longestStreak >= days;
              return (
                <div
                  key={days}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
                    reached
                      ? 'border-orange-500/50 bg-orange-500/15 text-orange-200'
                      : 'border-white/8 bg-[#0b0b10] text-zinc-500'
                  }`}
                >
                  <span className="font-mono font-bold tabular-nums">{days}d</span>
                  {reached ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-orange-400" />
                  ) : (
                    <span className="text-[10px]">Locked</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
