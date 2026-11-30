import { useState } from 'react';
import {
  ArrowRight,
  Lock,
  CheckCircle2,
  Bookmark,
  Layers,
  Code2,
  Award,
} from 'lucide-react';
import { LEVELS, getTopicById } from '../data/levels';
import { getBadgeById, getNinjaRank, NARUTO_BADGES } from '../data/narutoTheme';
import { LanguageMode, LevelCertificateRecord, LevelId, UserProgressState } from '../types/dsa';
import NarutoBadgeArt from './NarutoBadgeArt';
import StreakWidget from './StreakWidget';
import CertificateSection from './CertificateSection';

interface DashboardProps {
  progress: UserProgressState;
  streakMetrics: {
    currentStreak: number;
    longestStreak: number;
    todayActive: boolean;
    totalLearningDays: number;
    unlockedMilestones: number[];
    activeDates: string[];
  };
  onChangeLanguageMode: (mode: LanguageMode) => void;
  getLevelStats: (levelId: LevelId) => {
    totalTopics: number;
    completedCount: number;
    progressPercentage: number;
    isUnlocked: boolean;
    isCompleted: boolean;
  };
  onOpenLevel: (levelId: LevelId) => void;
  onOpenTopic: (topicId: string) => void;
  onOpenPlayground: () => void;
  onOpenProfile: () => void;
  onGenerateLevelCertificate: (
    levelId: LevelId,
    fullName: string,
  ) => LevelCertificateRecord | null;
  onPrintCertificate: (certificate: LevelCertificateRecord) => void;
}

const LEVEL_THEMES: Record<
  LevelId,
  {
    codeColor: string;
    cardUnlocked: string;
    cardLocked: string;
    titleHover: string;
    barClass: string;
    arrowClass: string;
    moreColor: string;
  }
> = {
  beginner: {
    codeColor: 'text-orange-400',
    cardUnlocked:
      'border-orange-500/40 bg-gradient-to-br from-[#190c06] via-[#0d0d13] to-[#0a0a0f] hover:border-orange-400/80 hover:shadow-[0_0_28px_-10px_rgba(249,115,22,0.4)]',
    cardLocked: 'border-white/10 bg-[#0b0b0f] hover:border-orange-500/40',
    titleHover: 'group-hover:text-orange-400',
    barClass: 'bg-gradient-to-r from-orange-500 to-red-500',
    arrowClass: 'text-orange-400',
    moreColor: 'text-orange-400',
  },
  intermediate: {
    codeColor: 'text-sky-400',
    cardUnlocked:
      'border-sky-500/40 bg-gradient-to-br from-[#07121c] via-[#0d0d13] to-[#0a0a0f] hover:border-sky-400/80 hover:shadow-[0_0_28px_-10px_rgba(56,189,248,0.38)]',
    cardLocked: 'border-white/10 bg-[#0b0b0f] hover:border-sky-500/45',
    titleHover: 'group-hover:text-sky-400',
    barClass: 'bg-gradient-to-r from-sky-500 to-blue-500',
    arrowClass: 'text-sky-400',
    moreColor: 'text-sky-400',
  },
  advanced: {
    codeColor: 'text-purple-400',
    cardUnlocked:
      'border-purple-500/40 bg-gradient-to-br from-[#13091f] via-[#0d0d13] to-[#0a0a0f] hover:border-purple-400/80 hover:shadow-[0_0_28px_-10px_rgba(168,85,247,0.4)]',
    cardLocked: 'border-white/10 bg-[#0b0b0f] hover:border-purple-500/45',
    titleHover: 'group-hover:text-purple-400',
    barClass: 'bg-gradient-to-r from-purple-500 to-indigo-500',
    arrowClass: 'text-purple-400',
    moreColor: 'text-purple-400',
  },
  expert: {
    codeColor: 'text-red-400',
    cardUnlocked:
      'border-red-500/40 bg-gradient-to-br from-[#1a080c] via-[#0d0d13] to-[#0a0a0f] hover:border-red-400/80 hover:shadow-[0_0_28px_-10px_rgba(239,68,68,0.4)]',
    cardLocked: 'border-white/10 bg-[#0b0b0f] hover:border-red-500/45',
    titleHover: 'group-hover:text-red-400',
    barClass: 'bg-gradient-to-r from-red-500 to-amber-500',
    arrowClass: 'text-red-400',
    moreColor: 'text-red-400',
  },
};

export default function Dashboard({
  progress,
  streakMetrics,
  onChangeLanguageMode,
  getLevelStats,
  onOpenLevel,
  onOpenTopic,
  onOpenPlayground,
  onOpenProfile,
  onGenerateLevelCertificate,
  onPrintCertificate,
}: DashboardProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const totalTopicsCount = LEVELS.reduce((acc, l) => acc + l.topics.length, 0);
  const completedTotal = progress.completedLessons.length;
  const beginnerStats = getLevelStats('beginner');
  const nextBeginnerTopic =
    LEVELS[0].topics.find((t) => !progress.completedLessons.includes(t.id)) ??
    LEVELS[0].topics[0];

  const resumeTopic =
    (progress.lastVisitedTopicId && getTopicById(progress.lastVisitedTopicId)) ||
    nextBeginnerTopic;

  const bookmarkedTopicObjs = progress.bookmarkedTopics
    .map((id) => getTopicById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const unlockedBadgesCount = Object.keys(progress.unlockedBadges).length;
  const ninjaRank = getNinjaRank(completedTotal, unlockedBadgesCount);
  const avatarBadge =
    getBadgeById(progress.profile.avatarBadgeId) ?? NARUTO_BADGES[0];

  return (
    <div className="space-y-9">
      {/* Hero Banner with Subtle Hidden Leaf Village Backdrop */}
      <section className="relative overflow-hidden rounded-2xl border border-orange-500/30 bg-[#09090e]/85 p-6 sm:p-8 shadow-[0_20px_50px_-24px_rgba(249,115,22,0.35)]">
        {!heroImgFailed && (
          <img
            src="/src/assets/images/hidden_leaf_backdrop_1796018132992.jpg"
            alt="Moonlit Hidden Leaf shinobi village backdrop"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-28"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#07070b]/90 via-[#09090e]/78 to-[#120816]/86"
        />

        <div className="relative z-10 flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
              <span className="font-semibold text-orange-400">Four-Level Curriculum</span>
              <span aria-hidden="true">·</span>
              <span>2D & 3D Visualizations</span>
              <span aria-hidden="true">·</span>
              <span>English & தமிழ்</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              Master Data Structures & Algorithms Visually
            </h1>

            <p className="text-sm leading-relaxed text-zinc-200">
              Progress sequentially from foundational memory concepts to competitive algorithms. Every Beginner lesson combines interactive 2D and 3D spatial models, Python/Java/C++ playgrounds, bilingual explanations, and a mandatory 10-question mastery quiz.
            </p>
          </div>

          {/* Language Selector */}
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <span className="text-xs font-medium text-zinc-300">Teaching Language</span>
            <div className="flex items-center gap-1 rounded-lg border border-white/15 bg-[#09090d]/90 p-1">
              {(
                [
                  { id: 'en', label: 'English' },
                  { id: 'ta', label: 'தமிழ்' },
                  { id: 'both', label: 'Both' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeLanguageMode(opt.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition whitespace-nowrap shrink-0 ${
                    progress.languageMode === opt.id
                      ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Action Strip */}
        <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5">
          <div className="flex flex-wrap items-center gap-6 text-xs">
            <div>
              <div className="text-zinc-400">Beginner Progress</div>
              <div className="mt-0.5 font-mono text-lg font-bold text-white tabular-nums">
                {beginnerStats.completedCount} / {beginnerStats.totalTopics} Lessons
              </div>
            </div>
            <div>
              <div className="text-zinc-400">Total Roadmap</div>
              <div className="mt-0.5 font-mono text-lg font-bold text-zinc-200 tabular-nums">
                {completedTotal} / {totalTopicsCount} Topics
              </div>
            </div>
            <div>
              <div className="text-zinc-400">Quizzes Passed</div>
              <div className="mt-0.5 font-mono text-lg font-bold text-orange-400 tabular-nums">
                {Object.values(progress.quizStats).filter((q) => q.passed).length}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenPlayground}
              className="flex items-center gap-2 rounded-lg border border-white/15 bg-[#12121a]/90 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-sky-400/60 hover:text-white whitespace-nowrap shrink-0"
            >
              <Code2 className="h-4 w-4 text-sky-400" /> Open Playground
            </button>
            <button
              type="button"
              onClick={() => onOpenTopic(resumeTopic.id)}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-orange-600 to-red-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_22px_rgba(249,115,22,0.35)] transition hover:from-orange-500 hover:to-red-500 whitespace-nowrap shrink-0"
            >
              {completedTotal === 0 && Object.keys(progress.quizStats).length === 0
                ? `Start: ${resumeTopic.title}`
                : `Continue: ${resumeTopic.title}`}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Daily Learning Streak & Shinobi Profile Overview */}
      <section className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <StreakWidget
            currentStreak={streakMetrics.currentStreak}
            longestStreak={streakMetrics.longestStreak}
            todayActive={streakMetrics.todayActive}
            totalLearningDays={streakMetrics.totalLearningDays}
            activeDates={streakMetrics.activeDates}
            unlockedMilestones={streakMetrics.unlockedMilestones}
          />
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-purple-500/30 bg-gradient-to-br from-[#130a1a] via-[#0c0c12] to-[#160c08] p-5 sm:p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                Shinobi Status
              </span>
              <span
                className="font-mono text-xs font-bold"
                style={{ color: ninjaRank.color }}
              >
                {ninjaRank.rank} · {ninjaRank.kanji}
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <NarutoBadgeArt
                badge={avatarBadge}
                unlocked={Boolean(progress.unlockedBadges[avatarBadge.id])}
                size="md"
              />
              <div className="min-w-0">
                <div className="truncate font-display text-lg font-bold text-white">
                  {progress.profile.username}
                </div>
                <div className="text-xs text-zinc-400">
                  {unlockedBadgesCount > 0
                    ? `Avatar: ${avatarBadge.name}`
                    : 'Avatar: Complete Lesson 01 to unlock'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
              <div className="rounded-xl border border-white/8 bg-[#0b0b11] p-3">
                <div className="text-zinc-400">Naruto Badges</div>
                <div className="mt-0.5 font-mono text-lg font-bold text-purple-300 tabular-nums">
                  {unlockedBadgesCount} / {NARUTO_BADGES.length}
                </div>
              </div>
              <div className="rounded-xl border border-white/8 bg-[#0b0b11] p-3">
                <div className="text-zinc-400">Course Mastery</div>
                <div className="mt-0.5 font-mono text-lg font-bold text-orange-400 tabular-nums">
                  {Math.round((completedTotal / totalTopicsCount) * 100)}%
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenProfile}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-purple-500/40 bg-purple-600/15 px-4 py-2.5 text-xs font-semibold text-purple-200 transition hover:border-orange-500/60 hover:bg-orange-600/20 hover:text-white"
          >
            View Profile & 20 Badges
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Level-by-Level Certificates Section */}
      <CertificateSection
        progress={progress}
        getLevelStats={getLevelStats}
        onGenerateLevelCertificate={onGenerateLevelCertificate}
        onPrintCertificate={onPrintCertificate}
      />

      {/* Four Large Level Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Learning Levels
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Complete each level in order to unlock the next tier. Future roadmaps remain visible for planning.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {LEVELS.map((level) => {
            const stats = getLevelStats(level.id);
            const isLocked = !stats.isUnlocked;
            const theme = LEVEL_THEMES[level.id];

            return (
              <div
                key={level.id}
                data-cursor="lesson-card"
                onClick={() => onOpenLevel(level.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onOpenLevel(level.id);
                  }
                }}
                className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition duration-200 ${
                  isLocked ? theme.cardLocked : theme.cardUnlocked
                }`}
              >
                <div>
                  {/* Top Meta Line (Zero-Pill Clean Typography) */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-zinc-400">
                      <span className={`font-mono font-bold tabular-nums ${theme.codeColor}`}>
                        LEVEL {level.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{level.difficultyLabel}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      {stats.isCompleted ? (
                        <span className="flex items-center gap-1 text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" /> Completed
                        </span>
                      ) : isLocked ? (
                        <span className="flex items-center gap-1 text-zinc-400">
                          <Lock className="h-3.5 w-3.5 text-red-500" /> Locked
                        </span>
                      ) : (
                        <span className={`flex items-center gap-1 ${theme.codeColor}`}>
                          <Award className="h-4 w-4" /> Unlocked
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Tamil Name */}
                  <h3 className={`mt-3 font-display text-2xl font-bold text-white transition-colors ${theme.titleHover}`}>
                    {level.name}
                    <span className="ml-2.5 text-sm font-medium text-zinc-400">
                      {level.tamilName}
                    </span>
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                    {progress.languageMode === 'ta'
                      ? level.subtitle.ta
                      : level.subtitle.en}
                  </p>

                  {/* Topic Preview List */}
                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-zinc-400">
                    {level.topics.slice(0, 5).map((t) => (
                      <span key={t.id} className="truncate">
                        • {t.title}
                      </span>
                    ))}
                    {level.topics.length > 5 && (
                      <span className={theme.moreColor}>
                        +{level.topics.length - 5} more topics
                      </span>
                    )}
                  </div>
                </div>

                {/* Metrics & Progress Bar */}
                <div className="mt-6 space-y-3 border-t border-white/8 pt-4">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div className="text-zinc-500">Topics</div>
                      <div className="font-mono font-bold text-white tabular-nums">
                        {stats.totalTopics}
                      </div>
                    </div>
                    <div>
                      <div className="text-zinc-500">Completed</div>
                      <div className="font-mono font-bold text-white tabular-nums">
                        {stats.completedCount} / {stats.totalTopics}
                      </div>
                    </div>
                    <div>
                      <div className="text-zinc-500">Progress</div>
                      <div className={`font-mono font-bold tabular-nums ${theme.codeColor}`}>
                        {stats.progressPercentage}%
                      </div>
                    </div>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800/90">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${theme.barClass}`}
                      style={{ width: `${stats.progressPercentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-200 pt-1">
                    <span>
                      {isLocked ? 'View Locked Roadmap' : 'Explore Level Lessons'}
                    </span>
                    <ArrowRight className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${theme.arrowClass}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bookmarked Topics Section */}
      {bookmarkedTopicObjs.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-orange-400" />
            <h2 className="font-display text-lg font-bold text-white">
              Bookmarked Topics
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {bookmarkedTopicObjs.map((topic) => (
              <button
                key={topic.id}
                type="button"
                data-cursor="card"
                onClick={() => onOpenTopic(topic.id)}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0d0d13] p-4 text-left transition hover:border-orange-500/55"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-medium uppercase tracking-wide text-orange-400">
                    {topic.levelId}
                  </div>
                  <div className="mt-0.5 truncate font-display text-sm font-semibold text-white">
                    {topic.title}
                  </div>
                </div>
                <Layers className="h-4 w-4 shrink-0 text-zinc-500" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
