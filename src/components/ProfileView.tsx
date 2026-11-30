import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Edit3,
  Lock,
  Sparkles,
  Check,
  BookOpen,
  RotateCcw,
} from 'lucide-react';
import { ALL_TOPICS, LEVELS, getTopicById } from '../data/levels';
import {
  getBadgeById,
  getNinjaRank,
  MAIN_CURSOR_CONFIG,
  NARUTO_BADGES,
} from '../data/narutoTheme';
import { LevelCertificateRecord, LevelId, UserProgressState } from '../types/dsa';
import NarutoBadgeArt from './NarutoBadgeArt';
import StreakWidget from './StreakWidget';
import CertificateSection from './CertificateSection';

interface ProfileViewProps {
  progress: UserProgressState;
  streakMetrics: {
    currentStreak: number;
    longestStreak: number;
    todayActive: boolean;
    totalLearningDays: number;
    unlockedMilestones: number[];
    activeDates: string[];
  };
  getLevelStats: (levelId: LevelId) => {
    totalTopics: number;
    completedCount: number;
    progressPercentage: number;
    isUnlocked: boolean;
    isCompleted: boolean;
  };
  onUpdateUsername: (name: string) => void;
  onSelectAvatarBadge: (badgeId: string) => void;
  onOpenTopic: (topicId: string) => void;
  onBackToDashboard: () => void;
  onRequestReset: () => void;
  onGenerateLevelCertificate: (
    levelId: LevelId,
    fullName: string,
  ) => LevelCertificateRecord | null;
  onPrintCertificate: (certificate: LevelCertificateRecord) => void;
}

export default function ProfileView({
  progress,
  streakMetrics,
  getLevelStats,
  onUpdateUsername,
  onSelectAvatarBadge,
  onOpenTopic,
  onBackToDashboard,
  onRequestReset,
  onGenerateLevelCertificate,
  onPrintCertificate,
}: ProfileViewProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(progress.profile.username);
  const [badgeFilter, setBadgeFilter] = useState<'all' | 'unlocked' | 'locked'>('all');

  const unlockedBadgeIds = Object.keys(progress.unlockedBadges);
  const totalBadgesCount = NARUTO_BADGES.length;
  const completedLessonsCount = progress.completedLessons.length;
  const totalTopicsCount = ALL_TOPICS.length;
  const overallProgressPct = Math.round((completedLessonsCount / totalTopicsCount) * 100);

  const quizEntries = Object.values(progress.quizStats);
  const quizzesCompletedCount = quizEntries.filter((q) => q.passed).length;
  const totalQuizAttempts = quizEntries.reduce((acc, q) => acc + q.attemptsCount, 0);
  const averageQuizScore =
    quizEntries.length > 0
      ? Math.round(
          quizEntries.reduce((acc, q) => acc + q.bestScore, 0) / quizEntries.length,
        )
      : 0;

  // Current active learning level
  const currentLevel =
    [...LEVELS]
      .reverse()
      .find((lvl) => getLevelStats(lvl.id).isUnlocked) ?? LEVELS[0];

  const ninjaRank = getNinjaRank(completedLessonsCount, unlockedBadgeIds.length);
  const avatarBadge =
    getBadgeById(progress.profile.avatarBadgeId) ?? NARUTO_BADGES[0];

  const filteredBadges = NARUTO_BADGES.filter((b) => {
    const isUnlocked = Boolean(progress.unlockedBadges[b.id]);
    if (badgeFilter === 'unlocked') return isUnlocked;
    if (badgeFilter === 'locked') return !isUnlocked;
    return true;
  });

  const handleSaveName = () => {
    onUpdateUsername(nameDraft.trim() || 'Leaf Shinobi');
    setEditingName(false);
  };

  return (
    <div className="space-y-8">
      <button
        type="button"
        onClick={onBackToDashboard}
        className="flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4 text-orange-400" /> Back to Dashboard
      </button>

      {/* Shinobi Identity Header */}
      <section className="relative overflow-hidden rounded-2xl border border-orange-500/35 bg-gradient-to-br from-[#170c08] via-[#0c0c12] to-[#130a1a] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-5">
            <NarutoBadgeArt
              badge={avatarBadge}
              unlocked={Boolean(progress.unlockedBadges[avatarBadge.id])}
              size="lg"
            />

            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs">
                <span
                  className="font-mono font-bold uppercase tracking-wider"
                  style={{ color: ninjaRank.color }}
                >
                  {ninjaRank.rank} · {ninjaRank.kanji}
                </span>
                <span className="text-zinc-500">·</span>
                <span className="text-zinc-400">Level {currentLevel.number} ({currentLevel.name})</span>
              </div>

              {editingName ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={nameDraft}
                    maxLength={28}
                    onChange={(e) => setNameDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveName();
                    }}
                    className="rounded-lg border border-orange-500/60 bg-[#09090d] px-3 py-1.5 font-display text-xl font-bold text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveName}
                    className="flex items-center gap-1 rounded-lg bg-orange-600 px-3 py-2 text-xs font-semibold text-white hover:bg-orange-500"
                  >
                    <Check className="h-3.5 w-3.5" /> Save
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {progress.profile.username}
                  </h1>
                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(progress.profile.username);
                      setEditingName(true);
                    }}
                    aria-label="Edit username"
                    className="rounded-md p-1.5 text-zinc-400 transition hover:bg-white/5 hover:text-orange-400"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>
              )}

              <p className="text-xs text-zinc-400">
                Click any unlocked character badge below to set it as your Shinobi Avatar.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#09090e]/90 px-5 py-3.5 text-right">
            <div className="text-xs text-zinc-400">Overall Course Progress</div>
            <div className="font-mono text-3xl font-extrabold text-orange-400 tabular-nums">
              {overallProgressPct}%
            </div>
            <div className="text-[11px] text-zinc-500 tabular-nums">
              {completedLessonsCount} / {totalTopicsCount} Topics Completed
            </div>
          </div>
        </div>

        {/* Complete Stats Grid */}
        <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4 lg:grid-cols-5">
          {[
            {
              label: 'Completed Lessons',
              value: `${completedLessonsCount}`,
              sub: `of ${totalTopicsCount} total`,
              accent: 'text-white',
            },
            {
              label: 'Quizzes Passed',
              value: `${quizzesCompletedCount}`,
              sub: `${totalQuizAttempts} total attempts`,
              accent: 'text-sky-400',
            },
            {
              label: 'Average Quiz Score',
              value: quizEntries.length > 0 ? `${averageQuizScore}%` : '—',
              sub: quizEntries.length > 0 ? 'Across attempted quizzes' : 'No quizzes yet',
              accent: 'text-emerald-400',
            },
            {
              label: 'Current / Longest Streak',
              value: `${streakMetrics.currentStreak}d / ${streakMetrics.longestStreak}d`,
              sub: `${streakMetrics.totalLearningDays} total days`,
              accent: 'text-orange-400',
            },
            {
              label: 'Naruto Badges',
              value: `${unlockedBadgeIds.length} / ${totalBadgesCount}`,
              sub: `${totalBadgesCount - unlockedBadgeIds.length} remaining`,
              accent: 'text-purple-400',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-[#0b0b10]/90 p-4"
            >
              <div className="text-[11px] text-zinc-400">{stat.label}</div>
              <div className={`mt-1 font-mono text-xl font-bold tabular-nums ${stat.accent}`}>
                {stat.value}
              </div>
              <div className="mt-0.5 text-[11px] text-zinc-500">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Level-by-Level Completion Certificates */}
      <CertificateSection
        progress={progress}
        getLevelStats={getLevelStats}
        onGenerateLevelCertificate={onGenerateLevelCertificate}
        onPrintCertificate={onPrintCertificate}
      />

      {/* Reset Progress & Visual Settings */}
      <section className="rounded-2xl border border-red-500/25 bg-gradient-to-r from-[#140a0e] via-[#0c0c12] to-[#140c0a] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-[#09090f]">
              <img
                src={MAIN_CURSOR_CONFIG.symbol}
                alt="Six Paths main cursor symbol"
                className="h-9 w-9 object-contain select-none"
                style={{
                  filter: `drop-shadow(0 0 6px ${MAIN_CURSOR_CONFIG.glowPrimary}) drop-shadow(0 0 10px ${MAIN_CURSOR_CONFIG.glowSecondary})`,
                }}
              />
            </div>
            <div>
              <h2 className="font-display text-base font-bold text-white">
                Reset Progress &amp; Visual Settings
              </h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Reset all completed lessons, badges, streaks, quiz scores, and cursor/background visual settings to start fresh from Lesson 01.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/45 bg-red-600/15 px-4 py-2 text-xs font-semibold text-red-200 transition hover:border-red-400 hover:bg-red-600 hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              RESET
            </button>
          </div>
        </div>
      </section>

      {/* Daily Activity Calendar & Streak Milestones */}
      <StreakWidget
        currentStreak={streakMetrics.currentStreak}
        longestStreak={streakMetrics.longestStreak}
        todayActive={streakMetrics.todayActive}
        totalLearningDays={streakMetrics.totalLearningDays}
        activeDates={streakMetrics.activeDates}
        unlockedMilestones={streakMetrics.unlockedMilestones}
      />

      {/* Dedicated Naruto Character Badge Gallery (20 Characters) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400">
              <Award className="h-4 w-4" /> Shinobi Collection
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Naruto Character Badges ({unlockedBadgeIds.length} / {totalBadgesCount})
            </h2>
          </div>

          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0c0c12] p-1">
            {(
              [
                { id: 'all', label: `All (${totalBadgesCount})` },
                { id: 'unlocked', label: `Unlocked (${unlockedBadgeIds.length})` },
                {
                  id: 'locked',
                  label: `Locked (${totalBadgesCount - unlockedBadgeIds.length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setBadgeFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition whitespace-nowrap shrink-0 ${
                  badgeFilter === tab.id
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filteredBadges.map((badge) => {
            const record = progress.unlockedBadges[badge.id];
            const isUnlocked = Boolean(record);
            const isAvatar = progress.profile.avatarBadgeId === badge.id;

            const rarityColor =
              badge.rarity === 'Mythic'
                ? 'text-orange-400'
                : badge.rarity === 'Legendary'
                ? 'text-amber-300'
                : badge.rarity === 'Epic'
                ? 'text-purple-400'
                : 'text-sky-400';

            return (
              <div
                key={badge.id}
                data-cursor="card"
                onClick={() => {
                  if (isUnlocked) onSelectAvatarBadge(badge.id);
                }}
                role={isUnlocked ? 'button' : undefined}
                tabIndex={isUnlocked ? 0 : undefined}
                onKeyDown={(e) => {
                  if (isUnlocked && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    onSelectAvatarBadge(badge.id);
                  }
                }}
                style={{
                  borderColor: isUnlocked ? `${badge.primaryColor}55` : undefined,
                }}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                  isUnlocked
                    ? 'bg-gradient-to-b from-[#13121a] to-[#0a0a0f] hover:brightness-110'
                    : 'border-white/8 bg-[#09090d] opacity-75'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <NarutoBadgeArt badge={badge} unlocked={isUnlocked} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1 text-[11px]">
                      <span className={`font-semibold ${isUnlocked ? rarityColor : 'text-zinc-500'}`}>
                        {badge.rarity}
                      </span>
                      {isUnlocked ? (
                        <Sparkles className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                      ) : (
                        <Lock className="h-3.5 w-3.5 text-zinc-600 shrink-0" />
                      )}
                    </div>

                    <h3 className="mt-0.5 truncate font-display text-sm font-bold text-white">
                      {badge.name}
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-snug text-zinc-400">
                      {badge.title}
                    </p>
                  </div>
                </div>

                <div className="mt-4 border-t border-white/8 pt-2.5 text-[11px]">
                  {isUnlocked && record ? (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-emerald-400 font-medium">
                        Unlocked {new Date(record.unlockedAt).toLocaleDateString()}
                      </span>
                      <span className="text-zinc-400">
                        {isAvatar ? 'Active Avatar' : 'Use Avatar'}
                      </span>
                    </div>
                  ) : (
                    <span className="text-zinc-500">{badge.unlockCondition}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Lesson Completion History */}
      <section className="rounded-2xl border border-white/10 bg-[#0d0d13] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-sky-400" />
          <h2 className="font-display text-lg font-bold text-white">
            Recent Lesson Completion History
          </h2>
        </div>

        {progress.completionHistory.length === 0 && progress.completedLessons.length === 0 ? (
          <p className="text-xs text-zinc-400">
            No completed lessons yet. Pass a lesson’s 10-question quiz (70%+) and mark it completed to record your training history.
          </p>
        ) : (
          <div className="space-y-2">
            {(progress.completionHistory.length > 0
              ? progress.completionHistory
              : progress.completedLessons.map((id) => ({
                  topicId: id,
                  completedAt: Date.now(),
                  scorePercentage: progress.quizStats[id]?.bestScore,
                }))
            )
              .slice(0, 10)
              .map((entry, idx) => {
                const topic = getTopicById(entry.topicId);
                return (
                  <div
                    key={`${entry.topicId}-${idx}`}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/8 bg-[#12121a] px-4 py-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <div>
                        <button
                          type="button"
                          onClick={() => onOpenTopic(entry.topicId)}
                          className="font-semibold text-white hover:text-orange-400 text-left"
                        >
                          {topic?.title ?? entry.topicId}
                        </button>
                        <div className="text-[11px] text-zinc-500">
                          {new Date(entry.completedAt).toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {entry.scorePercentage !== undefined && (
                      <span className="font-mono font-semibold text-emerald-400 tabular-nums">
                        Quiz Best: {entry.scorePercentage}%
                      </span>
                    )}
                  </div>
                );
              })}
          </div>
        )}
      </section>
    </div>
  );
}
