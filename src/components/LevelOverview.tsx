import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Lock,
  Clock,
} from 'lucide-react';
import { LEVELS } from '../data/levels';
import { LevelId, UserProgressState } from '../types/dsa';

interface LevelOverviewProps {
  levelId: LevelId;
  progress: UserProgressState;
  getLevelStats: (levelId: LevelId) => {
    totalTopics: number;
    completedCount: number;
    progressPercentage: number;
    isUnlocked: boolean;
    isCompleted: boolean;
  };
  isTopicUnlocked: (topicId: string) => boolean;
  onSelectLevel: (levelId: LevelId) => void;
  onSelectTopic: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
  onBackToDashboard: () => void;
}

const LEVEL_CHAKRA_MAP: Record<
  LevelId,
  {
    accentText: string;
    headerBg: string;
    barClass: string;
    tabActive: string;
    ctaClass: string;
    cardHover: string;
  }
> = {
  beginner: {
    accentText: 'text-orange-400',
    headerBg: 'border-orange-500/35 bg-gradient-to-br from-[#190c06] via-[#0d0d13] to-[#110a14]',
    barClass: 'bg-gradient-to-r from-orange-500 to-red-500',
    tabActive: 'bg-gradient-to-r from-orange-600 to-red-600 text-white',
    ctaClass: 'bg-gradient-to-r from-orange-600 to-red-600 text-white hover:from-orange-500 hover:to-red-500',
    cardHover: 'hover:border-orange-500/60',
  },
  intermediate: {
    accentText: 'text-sky-400',
    headerBg: 'border-sky-500/35 bg-gradient-to-br from-[#07121c] via-[#0d0d13] to-[#100a18]',
    barClass: 'bg-gradient-to-r from-sky-500 to-blue-500',
    tabActive: 'bg-gradient-to-r from-sky-600 to-blue-600 text-white',
    ctaClass: 'bg-gradient-to-r from-sky-600 to-blue-600 text-white hover:from-sky-500 hover:to-blue-500',
    cardHover: 'hover:border-sky-500/60',
  },
  advanced: {
    accentText: 'text-purple-400',
    headerBg: 'border-purple-500/35 bg-gradient-to-br from-[#13091f] via-[#0d0d13] to-[#160a12]',
    barClass: 'bg-gradient-to-r from-purple-500 to-indigo-500',
    tabActive: 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white',
    ctaClass: 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500',
    cardHover: 'hover:border-purple-500/60',
  },
  expert: {
    accentText: 'text-red-400',
    headerBg: 'border-red-500/35 bg-gradient-to-br from-[#1a080c] via-[#0d0d13] to-[#140b08]',
    barClass: 'bg-gradient-to-r from-red-500 to-amber-500',
    tabActive: 'bg-gradient-to-r from-red-600 to-amber-600 text-white',
    ctaClass: 'bg-gradient-to-r from-red-600 to-amber-600 text-white hover:from-red-500 hover:to-amber-500',
    cardHover: 'hover:border-red-500/60',
  },
};

export default function LevelOverview({
  levelId,
  progress,
  getLevelStats,
  isTopicUnlocked,
  onSelectLevel,
  onSelectTopic,
  onToggleBookmark,
  onBackToDashboard,
}: LevelOverviewProps) {
  const level = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
  const stats = getLevelStats(level.id);
  const theme = LEVEL_CHAKRA_MAP[level.id];

  return (
    <div className="space-y-7">
      {/* Level Switcher & Back */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft className={`h-4 w-4 ${theme.accentText}`} /> Back to Dashboard
        </button>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#0c0c13] p-1">
          {LEVELS.map((l) => {
            const lStats = getLevelStats(l.id);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onSelectLevel(l.id)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition whitespace-nowrap shrink-0 ${
                  l.id === level.id
                    ? theme.tabActive
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {!lStats.isUnlocked && <Lock className="h-3 w-3 opacity-70" />}
                <span>
                  L{l.number} · {l.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Level Header Card */}
      <div className={`rounded-2xl border p-6 sm:p-8 ${theme.headerBg}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
              <span className={`font-mono font-bold ${theme.accentText}`}>
                LEVEL {level.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{level.difficultyLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{stats.totalTopics} Topics</span>
            </div>

            <h1 className="font-display text-3xl font-bold text-white">
              {level.name}{' '}
              <span className="ml-2 text-lg font-medium text-zinc-400">
                {level.tamilName}
              </span>
            </h1>

            <p className="text-sm text-zinc-300">
              {progress.languageMode === 'ta'
                ? level.subtitle.ta
                : level.subtitle.en}
            </p>
            {progress.languageMode === 'both' && (
              <p className="text-xs text-zinc-400">{level.subtitle.ta}</p>
            )}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#09090e]/90 px-4 py-3 text-right">
            <div className="text-xs text-zinc-400">Completion</div>
            <div className={`font-mono text-2xl font-bold tabular-nums ${theme.accentText}`}>
              {stats.progressPercentage}%
            </div>
            <div className="text-[11px] text-zinc-500 tabular-nums">
              {stats.completedCount} of {stats.totalTopics} lessons
            </div>
          </div>
        </div>

        {/* Unlock Gate Notice */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs">
          <div className="flex items-center gap-2 text-zinc-300">
            {stats.isUnlocked ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <Lock className="h-4 w-4 shrink-0 text-red-500" />
            )}
            <span>
              {progress.languageMode === 'ta'
                ? level.unlockRequirement.ta
                : level.unlockRequirement.en}
            </span>
          </div>

          <div className="h-2 w-48 overflow-hidden rounded-full bg-zinc-800">
            <div
              className={`h-full rounded-full transition-all duration-300 ${theme.barClass}`}
              style={{ width: `${stats.progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Topic Roadmap Grid */}
      <div className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white">
          Topic Roadmap ({level.topics.length} Topics)
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {level.topics.map((topic) => {
            const unlocked = isTopicUnlocked(topic.id);
            const completed = progress.completedLessons.includes(topic.id);
            const bookmarked = progress.bookmarkedTopics.includes(topic.id);
            const quizStat = progress.quizStats[topic.id];

            return (
              <div
                key={topic.id}
                data-cursor="lesson-card"
                className={`group flex flex-col justify-between rounded-xl border p-5 transition ${
                  unlocked
                    ? `border-white/10 bg-gradient-to-br from-[#0f0f17] to-[#0a0a0f] ${theme.cardHover}`
                    : 'border-white/8 bg-[#0a0a0e] opacity-85 hover:border-white/20'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span className={`font-mono font-bold tabular-nums ${theme.accentText}`}>
                        {String(topic.order).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="h-3 w-3" /> {topic.estimatedMinutes} min
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11px] text-zinc-400">
                        {topic.targetComplexity}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(topic.id)}
                      aria-label={`Bookmark ${topic.title}`}
                      className={`rounded-md p-1.5 transition ${
                        bookmarked
                          ? 'text-orange-400'
                          : 'text-zinc-500 hover:text-zinc-200'
                      }`}
                    >
                      <Bookmark
                        className={`h-4 w-4 ${bookmarked ? 'fill-orange-400' : ''}`}
                      />
                    </button>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {topic.title}
                  </h3>
                  <div className="text-xs font-medium text-zinc-400">
                    {topic.tamilTitle}
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {progress.languageMode === 'ta'
                      ? topic.shortDescription.ta
                      : topic.shortDescription.en}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-3.5 text-xs">
                  <div className="flex items-center gap-2">
                    {completed ? (
                      <span className="flex items-center gap-1 font-semibold text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                      </span>
                    ) : !unlocked ? (
                      <span className="flex items-center gap-1 text-zinc-500">
                        <Lock className="h-3.5 w-3.5 text-red-500" />
                        {topic.hasFullLesson
                          ? 'Pass previous quiz to unlock'
                          : 'Roadmap Preview (Locked)'}
                      </span>
                    ) : (
                      <span className={`font-medium ${theme.accentText}`}>
                        {topic.hasFullLesson ? 'Ready to Learn' : 'Roadmap Module'}
                      </span>
                    )}

                    {quizStat && (
                      <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                        · Best: {quizStat.bestScore}%
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectTopic(topic.id)}
                    className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                      unlocked && topic.hasFullLesson
                        ? theme.ctaClass
                        : 'border border-white/10 bg-[#14141c] text-zinc-300 hover:border-orange-500/50 hover:text-white'
                    }`}
                  >
                    {topic.hasFullLesson
                      ? unlocked
                        ? 'Start Lesson'
                        : 'Preview Lock'
                      : 'View Roadmap'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
