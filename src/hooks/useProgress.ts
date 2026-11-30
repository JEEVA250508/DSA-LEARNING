import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  CodeLanguage,
  LanguageMode,
  LevelCertificateRecord,
  LevelId,
  NarutoBadgeMeta,
  QuizAttemptRecord,
  UserProgressState,
} from '../types/dsa';
import { ALL_TOPICS, LEVELS } from '../data/levels';
import {
  getBadgeById,
  getBadgeForLesson,
  STREAK_MILESTONES,
} from '../data/narutoTheme';

export const COURSE_NAME = 'Data Structures & Algorithms Mastery';
const FULL_LESSON_TOPICS = ALL_TOPICS.filter((t) => t.hasFullLesson);

function createUniqueLevelCertificateId(levelNumber: number): string {
  const year = new Date().getFullYear();
  let suffix = '';
  if (
    typeof window !== 'undefined' &&
    window.crypto &&
    typeof window.crypto.getRandomValues === 'function'
  ) {
    const bytes = new Uint8Array(4);
    window.crypto.getRandomValues(bytes);
    suffix = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase();
  } else {
    suffix = Math.random().toString(16).slice(2, 10).toUpperCase().padEnd(8, '0');
  }
  return `DSA-L${levelNumber}-${year}-${suffix}`;
}

function inferEarliestStartTimestamp(parsed: Partial<UserProgressState>): number | null {
  if (typeof parsed.courseStartedAt === 'number' && parsed.courseStartedAt > 0) {
    return parsed.courseStartedAt;
  }

  const candidates: number[] = [];

  if (Array.isArray(parsed.completionHistory)) {
    for (const item of parsed.completionHistory) {
      if (item && typeof item.completedAt === 'number' && item.completedAt > 0) {
        candidates.push(item.completedAt);
      }
    }
  }

  if (parsed.quizStats && typeof parsed.quizStats === 'object') {
    for (const stat of Object.values(parsed.quizStats)) {
      if (stat && Array.isArray(stat.history)) {
        for (const attempt of stat.history) {
          if (attempt && typeof attempt.timestamp === 'number' && attempt.timestamp > 0) {
            candidates.push(attempt.timestamp);
          }
        }
      }
    }
  }

  if (parsed.unlockedBadges && typeof parsed.unlockedBadges === 'object') {
    for (const badge of Object.values(parsed.unlockedBadges)) {
      if (badge && typeof badge.unlockedAt === 'number' && badge.unlockedAt > 0) {
        candidates.push(badge.unlockedAt);
      }
    }
  }

  if (parsed.streak && Array.isArray(parsed.streak.activeDates)) {
    for (const key of parsed.streak.activeDates) {
      if (typeof key === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(key)) {
        const [yy, mm, dd] = key.split('-').map(Number);
        const ts = new Date(yy, mm - 1, dd, 9, 0, 0).getTime();
        if (!Number.isNaN(ts)) candidates.push(ts);
      }
    }
  }

  if (candidates.length === 0) return null;
  return Math.min(...candidates);
}

function inferLevelCompletionTimestamp(
  levelId: LevelId,
  completedLessons: string[],
  parsed: Partial<UserProgressState>,
): number | null {
  const level = LEVELS.find((l) => l.id === levelId);
  if (!level || level.topics.length === 0) return null;
  const isComplete = level.topics.every((t) => completedLessons.includes(t.id));
  if (!isComplete) return null;

  const existing = parsed.levelCompletionDates?.[levelId];
  if (typeof existing === 'number' && existing > 0) {
    return existing;
  }

  const topicIds = new Set(level.topics.map((t) => t.id));
  const candidates: number[] = [];

  if (Array.isArray(parsed.completionHistory)) {
    for (const item of parsed.completionHistory) {
      if (
        item &&
        topicIds.has(item.topicId) &&
        typeof item.completedAt === 'number' &&
        item.completedAt > 0
      ) {
        candidates.push(item.completedAt);
      }
    }
  }

  if (parsed.quizStats && typeof parsed.quizStats === 'object') {
    for (const [tid, stat] of Object.entries(parsed.quizStats)) {
      if (topicIds.has(tid) && stat && Array.isArray(stat.history)) {
        for (const attempt of stat.history) {
          if (attempt && attempt.passed && typeof attempt.timestamp === 'number') {
            candidates.push(attempt.timestamp);
          }
        }
      }
    }
  }

  if (candidates.length > 0) {
    return Math.max(...candidates);
  }
  return Date.now();
}

const STORAGE_KEY = 'dsa_mastery_progress_v2';

export interface AppNotification {
  id: string;
  kind: 'badge' | 'milestone' | 'lesson';
  title: string;
  subtitle: string;
  badge?: NarutoBadgeMeta;
  milestoneDays?: number;
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateStreakMetrics(activeDates: string[]) {
  const uniqueSet = new Set(activeDates);
  const today = getLocalDateKey();
  const yestDate = new Date();
  yestDate.setDate(yestDate.getDate() - 1);
  const yesterday = getLocalDateKey(yestDate);

  const todayActive = uniqueSet.has(today);
  let currentStreak = 0;

  if (todayActive || uniqueSet.has(yesterday)) {
    const cursor = new Date();
    if (!todayActive) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (uniqueSet.has(getLocalDateKey(cursor))) {
      currentStreak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
  }

  // Compute historical longest consecutive run from activeDates
  const sorted = Array.from(uniqueSet).sort();
  let maxRun = 0;
  let run = 0;
  let prevTime: number | null = null;

  for (const key of sorted) {
    const [yy, mm, dd] = key.split('-').map(Number);
    const utcDay = Date.UTC(yy, mm - 1, dd);
    if (prevTime !== null && utcDay - prevTime === 86400000) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > maxRun) maxRun = run;
    prevTime = utcDay;
  }

  return {
    currentStreak,
    computedLongest: maxRun,
    todayActive,
    totalLearningDays: uniqueSet.size,
  };
}

const DEFAULT_PROGRESS: UserProgressState = {
  completedLessons: [],
  bookmarkedTopics: [],
  quizStats: {},
  lastVisitedTopicId: 'dsa-fundamentals',
  languageMode: 'both',
  preferredCodeLanguage: 'python',
  unlockedBadges: {},
  streak: {
    activeDates: [],
    longestStreak: 0,
    unlockedMilestones: [],
  },
  completionHistory: [],
  profile: {
    username: 'Leaf Shinobi',
    avatarBadgeId: 'naruto-uzumaki',
  },
  courseStartedAt: null,
  levelCompletionDates: {},
  levelCertificates: {},
  certificate: null,
};

function loadInitialProgress(): UserProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserProgressState>;
      const completedLessons = Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons
        : [];
      const unlockedBadges =
        parsed.unlockedBadges && typeof parsed.unlockedBadges === 'object'
          ? { ...parsed.unlockedBadges }
          : {};

      // Backfill any badges earned from previously completed lessons without duplicates
      for (const topicId of completedLessons) {
        const badge = getBadgeForLesson(topicId);
        if (badge && !unlockedBadges[badge.id]) {
          unlockedBadges[badge.id] = {
            badgeId: badge.id,
            unlockedAt: Date.now(),
            sourceLessonId: topicId,
          };
        }
      }

      const activeDates = Array.isArray(parsed.streak?.activeDates)
        ? parsed.streak!.activeDates
        : [];
      const streakStats = calculateStreakMetrics(activeDates);

      return {
        completedLessons,
        bookmarkedTopics: Array.isArray(parsed.bookmarkedTopics)
          ? parsed.bookmarkedTopics
          : [],
        quizStats:
          parsed.quizStats && typeof parsed.quizStats === 'object'
            ? parsed.quizStats
            : {},
        lastVisitedTopicId: parsed.lastVisitedTopicId ?? 'dsa-fundamentals',
        languageMode:
          parsed.languageMode === 'en' ||
          parsed.languageMode === 'ta' ||
          parsed.languageMode === 'both'
            ? parsed.languageMode
            : 'both',
        preferredCodeLanguage:
          parsed.preferredCodeLanguage === 'python' ||
          parsed.preferredCodeLanguage === 'java' ||
          parsed.preferredCodeLanguage === 'cpp'
            ? parsed.preferredCodeLanguage
            : 'python',
        unlockedBadges,
        streak: {
          activeDates,
          longestStreak: Math.max(
            parsed.streak?.longestStreak ?? 0,
            streakStats.computedLongest,
          ),
          unlockedMilestones: Array.isArray(parsed.streak?.unlockedMilestones)
            ? parsed.streak!.unlockedMilestones
            : [],
        },
        completionHistory: Array.isArray(parsed.completionHistory)
          ? parsed.completionHistory
          : [],
        profile: {
          username: parsed.profile?.username?.trim() || 'Leaf Shinobi',
          avatarBadgeId:
            parsed.profile?.avatarBadgeId &&
            getBadgeById(parsed.profile.avatarBadgeId)
              ? parsed.profile.avatarBadgeId
              : 'naruto-uzumaki',
        },
        courseStartedAt: inferEarliestStartTimestamp(parsed),
        levelCompletionDates: (() => {
          const dates: Partial<Record<LevelId, number>> = {};
          for (const lvl of LEVELS) {
            const ts = inferLevelCompletionTimestamp(lvl.id, completedLessons, parsed);
            if (ts !== null) {
              dates[lvl.id] = ts;
            }
          }
          return dates;
        })(),
        levelCertificates: (() => {
          const certs: Partial<Record<LevelId, LevelCertificateRecord>> = {};
          if (parsed.levelCertificates && typeof parsed.levelCertificates === 'object') {
            for (const lvl of LEVELS) {
              const isComplete =
                lvl.topics.length > 0 &&
                lvl.topics.every((t) => completedLessons.includes(t.id));
              if (!isComplete) continue;
              const saved = parsed.levelCertificates[lvl.id];
              if (
                saved &&
                typeof saved === 'object' &&
                typeof saved.fullName === 'string' &&
                saved.fullName.trim().length > 0 &&
                typeof saved.certificateId === 'string' &&
                typeof saved.startDate === 'number' &&
                typeof saved.completionDate === 'number'
              ) {
                certs[lvl.id] = {
                  levelId: lvl.id,
                  levelName: saved.levelName || `Level ${lvl.number} – ${lvl.name}`,
                  courseName: saved.courseName || COURSE_NAME,
                  fullName: saved.fullName,
                  startDate: saved.startDate,
                  completionDate: saved.completionDate,
                  certificateId: saved.certificateId,
                  generatedAt:
                    typeof saved.generatedAt === 'number' ? saved.generatedAt : saved.completionDate,
                };
              }
            }
          }
          return certs;
        })(),
        certificate:
          parsed.certificate &&
          typeof parsed.certificate === 'object' &&
          typeof parsed.certificate.fullName === 'string' &&
          parsed.certificate.fullName.trim().length > 0 &&
          typeof parsed.certificate.certificateId === 'string' &&
          typeof parsed.certificate.issuedAt === 'number'
            ? {
                fullName: parsed.certificate.fullName,
                certificateId: parsed.certificate.certificateId,
                issuedAt: parsed.certificate.issuedAt,
              }
            : null,
      };
    }
    const legacyCompleted = window.localStorage.getItem('completedLessons');
    const legacyBookmarks = window.localStorage.getItem('bookmarkedTopics');
    if (legacyCompleted || legacyBookmarks) {
      return {
        ...DEFAULT_PROGRESS,
        completedLessons: legacyCompleted ? JSON.parse(legacyCompleted) : [],
        bookmarkedTopics: legacyBookmarks ? JSON.parse(legacyBookmarks) : [],
      };
    }
  } catch {
    return DEFAULT_PROGRESS;
  }
  return DEFAULT_PROGRESS;
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgressState>(loadInitialProgress);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const usernameRef = useRef(progress.profile.username);

  useEffect(() => {
    usernameRef.current = progress.profile.username;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [progress]);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const pushNotifications = useCallback((items: AppNotification[]) => {
    if (items.length === 0) return;
    setNotifications((prev) => [...prev, ...items]);
  }, []);

  const setLanguageMode = useCallback((languageMode: LanguageMode) => {
    setProgress((prev) => ({ ...prev, languageMode }));
  }, []);

  const setPreferredCodeLanguage = useCallback((preferredCodeLanguage: CodeLanguage) => {
    setProgress((prev) => ({ ...prev, preferredCodeLanguage }));
  }, []);

  const setLastVisitedTopic = useCallback((topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      lastVisitedTopicId: topicId,
      courseStartedAt: prev.courseStartedAt ?? Date.now(),
    }));
  }, []);

  const setProfileUsername = useCallback((username: string) => {
    setProgress((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        username: username.slice(0, 28) || 'Leaf Shinobi',
      },
    }));
  }, []);

  const setProfileAvatarBadge = useCallback((avatarBadgeId: string) => {
    setProgress((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        avatarBadgeId,
      },
    }));
  }, []);

  const toggleBookmark = useCallback((topicId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedTopics.includes(topicId);
      const bookmarkedTopics = exists
        ? prev.bookmarkedTopics.filter((id) => id !== topicId)
        : [...prev.bookmarkedTopics, topicId];
      return { ...prev, bookmarkedTopics };
    });
  }, []);

  const resetAllProgress = useCallback(() => {
    const preservedUsername = usernameRef.current?.trim() || 'Leaf Shinobi';
    const resetState: UserProgressState = {
      completedLessons: [],
      bookmarkedTopics: [],
      quizStats: {},
      lastVisitedTopicId: 'dsa-fundamentals',
      languageMode: 'both',
      preferredCodeLanguage: 'python',
      unlockedBadges: {},
      streak: {
        activeDates: [],
        longestStreak: 0,
        unlockedMilestones: [],
      },
      completionHistory: [],
      profile: {
        username: preservedUsername,
        avatarBadgeId: 'naruto-uzumaki',
      },
      courseStartedAt: null,
      levelCompletionDates: {},
      levelCertificates: {},
      certificate: null,
    };

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem('completedLessons');
        window.localStorage.removeItem('bookmarkedTopics');
        window.localStorage.removeItem('dsa_visual_settings');
        window.localStorage.removeItem('customCursor');
        window.localStorage.removeItem('lessonThemeOverrides');
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(resetState));
      } catch {
        // Ignore storage quota issues safely
      }
    }

    setNotifications([]);
    setProgress(resetState);
  }, []);

  const applyDailyStreakUpdate = (
    prevStreak: UserProgressState['streak'],
  ): {
    nextStreak: UserProgressState['streak'];
    newMilestones: number[];
  } => {
    const today = getLocalDateKey();
    const alreadyActiveToday = prevStreak.activeDates.includes(today);
    const nextDates = alreadyActiveToday
      ? prevStreak.activeDates
      : [...prevStreak.activeDates, today];

    const stats = calculateStreakMetrics(nextDates);
    const nextLongest = Math.max(
      prevStreak.longestStreak,
      stats.currentStreak,
      stats.computedLongest,
    );

    const newlyReached = STREAK_MILESTONES.filter(
      (m) => stats.currentStreak >= m && !prevStreak.unlockedMilestones.includes(m),
    );

    return {
      nextStreak: {
        activeDates: nextDates,
        longestStreak: nextLongest,
        unlockedMilestones: [...prevStreak.unlockedMilestones, ...newlyReached],
      },
      newMilestones: newlyReached,
    };
  };

  const recordQuizAttempt = useCallback(
    (topicId: string, record: QuizAttemptRecord) => {
      const newNotes: AppNotification[] = [];

      setProgress((prev) => {
        const existing = prev.quizStats[topicId];
        const prevBest = existing ? existing.bestScore : 0;
        const prevPassed = existing ? existing.passed : false;
        const prevHistory = existing ? existing.history : [];

        // Qualifying learning activity: passing a quiz updates daily streak once per day
        let nextStreak = prev.streak;
        if (record.passed) {
          const streakRes = applyDailyStreakUpdate(prev.streak);
          nextStreak = streakRes.nextStreak;
          for (const m of streakRes.newMilestones) {
            newNotes.push({
              id: `milestone-${m}-${Date.now()}`,
              kind: 'milestone',
              title: `${m}-Day Chakra Streak Milestone!`,
              subtitle: `You maintained ${m} consecutive days of DSA training.`,
              milestoneDays: m,
            });
          }
        }

        return {
          ...prev,
          courseStartedAt: prev.courseStartedAt ?? record.timestamp ?? Date.now(),
          quizStats: {
            ...prev.quizStats,
            [topicId]: {
              bestScore: Math.max(prevBest, record.scorePercentage),
              latestScore: record.scorePercentage,
              passed: prevPassed || record.passed,
              attemptsCount: (existing?.attemptsCount ?? 0) + 1,
              lastTimeTakenSeconds: record.timeTakenSeconds,
              history: [record, ...prevHistory].slice(0, 15),
            },
          },
          streak: nextStreak,
        };
      });

      if (newNotes.length > 0) {
        pushNotifications(newNotes);
      }
    },
    [pushNotifications],
  );

  const markLessonCompleted = useCallback(
    (topicId: string) => {
      const newNotes: AppNotification[] = [];

      setProgress((prev) => {
        const hasPassed = prev.quizStats[topicId]?.passed;
        if (!hasPassed) return prev;

        const alreadyCompleted = prev.completedLessons.includes(topicId);
        const nextCompleted = alreadyCompleted
          ? prev.completedLessons
          : [...prev.completedLessons, topicId];

        const nextHistory = alreadyCompleted
          ? prev.completionHistory
          : [
              {
                topicId,
                completedAt: Date.now(),
                scorePercentage: prev.quizStats[topicId]?.bestScore,
              },
              ...prev.completionHistory,
            ].slice(0, 30);

        if (!alreadyCompleted) {
          const topicObj = LEVELS.flatMap((l) => l.topics).find((t) => t.id === topicId);
          newNotes.push({
            id: `lesson-${topicId}-${Date.now()}`,
            kind: 'lesson',
            title: 'Lesson Completed',
            subtitle: `${topicObj?.title ?? topicId} mastered and saved to your Ninja Scroll.`,
          });
        }

        // Award unique Naruto character badge if not already unlocked
        const nextBadges = { ...prev.unlockedBadges };
        const earnedBadge = getBadgeForLesson(topicId);
        if (earnedBadge && !nextBadges[earnedBadge.id]) {
          nextBadges[earnedBadge.id] = {
            badgeId: earnedBadge.id,
            unlockedAt: Date.now(),
            sourceLessonId: topicId,
          };
          newNotes.push({
            id: `badge-${earnedBadge.id}-${Date.now()}`,
            kind: 'badge',
            title: `Unlocked: ${earnedBadge.name}`,
            subtitle: `${earnedBadge.rarity} Character Badge · ${earnedBadge.title}`,
            badge: earnedBadge,
          });
        }

        // Update daily learning streak (at most once per local day)
        const streakRes = applyDailyStreakUpdate(prev.streak);
        for (const m of streakRes.newMilestones) {
          newNotes.push({
            id: `milestone-${m}-${Date.now()}`,
            kind: 'milestone',
            title: `${m}-Day Chakra Streak Milestone!`,
            subtitle: `Incredible discipline — ${m} consecutive days active!`,
            milestoneDays: m,
          });
        }

        const now = Date.now();
        const nextCourseStartedAt = prev.courseStartedAt ?? now;
        const nextLevelCompletionDates: Partial<Record<LevelId, number>> = {
          ...(prev.levelCompletionDates ?? {}),
        };
        const nextLevelCertificates: Partial<Record<LevelId, LevelCertificateRecord>> = {
          ...(prev.levelCertificates ?? {}),
        };

        const existingHolderName = Object.values(nextLevelCertificates).find(
          (c) => c && c.fullName.trim().length > 0,
        )?.fullName;

        for (const lvl of LEVELS) {
          const isLvlDone =
            lvl.topics.length > 0 &&
            lvl.topics.every((t) => nextCompleted.includes(t.id));
          if (isLvlDone && !nextLevelCompletionDates[lvl.id]) {
            nextLevelCompletionDates[lvl.id] = now;
            if (existingHolderName && !nextLevelCertificates[lvl.id]) {
              nextLevelCertificates[lvl.id] = {
                levelId: lvl.id,
                levelName: `Level ${lvl.number} – ${lvl.name}`,
                courseName: COURSE_NAME,
                fullName: existingHolderName,
                startDate: nextCourseStartedAt,
                completionDate: now,
                certificateId: createUniqueLevelCertificateId(lvl.number),
                generatedAt: now,
              };
            }
          }
        }

        return {
          ...prev,
          completedLessons: nextCompleted,
          completionHistory: nextHistory,
          unlockedBadges: nextBadges,
          streak: streakRes.nextStreak,
          courseStartedAt: nextCourseStartedAt,
          levelCompletionDates: nextLevelCompletionDates,
          levelCertificates: nextLevelCertificates,
        };
      });

      // Defer pushing notifications slightly so React StrictMode state updater runs cleanly
      window.setTimeout(() => {
        if (newNotes.length > 0) {
          pushNotifications(newNotes);
        }
      }, 0);
    },
    [pushNotifications],
  );

  const getLevelStats = useCallback(
    (levelId: LevelId) => {
      const level = LEVELS.find((l) => l.id === levelId)!;
      const totalTopics = level.topics.length;
      const completedCount = level.topics.filter((t) =>
        progress.completedLessons.includes(t.id),
      ).length;
      const progressPercentage =
        totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

      const beginnerLevel = LEVELS[0];
      const intermediateLevel = LEVELS[1];
      const advancedLevel = LEVELS[2];

      const isBeginnerComplete = beginnerLevel.topics.every((t) =>
        progress.completedLessons.includes(t.id),
      );
      const isIntermediateComplete = intermediateLevel.topics.every((t) =>
        progress.completedLessons.includes(t.id),
      );
      const isAdvancedComplete = advancedLevel.topics.every((t) =>
        progress.completedLessons.includes(t.id),
      );

      let isUnlocked = false;
      if (levelId === 'beginner') isUnlocked = true;
      else if (levelId === 'intermediate') isUnlocked = isBeginnerComplete;
      else if (levelId === 'advanced') isUnlocked = isIntermediateComplete;
      else if (levelId === 'expert') isUnlocked = isAdvancedComplete;

      return {
        totalTopics,
        completedCount,
        progressPercentage,
        isUnlocked,
        isCompleted: completedCount === totalTopics && totalTopics > 0,
      };
    },
    [progress.completedLessons],
  );

  const isTopicUnlocked = useCallback(
    (topicId: string) => {
      const beginnerTopics = LEVELS[0].topics;
      const idx = beginnerTopics.findIndex((t) => t.id === topicId);
      if (idx !== -1) {
        if (idx === 0) return true;
        const prevTopicId = beginnerTopics[idx - 1].id;
        return (
          Boolean(progress.quizStats[prevTopicId]?.passed) ||
          progress.completedLessons.includes(prevTopicId) ||
          progress.completedLessons.includes(topicId) ||
          Boolean(progress.quizStats[topicId])
        );
      }
      for (const level of LEVELS) {
        if (level.topics.some((t) => t.id === topicId)) {
          return getLevelStats(level.id).isUnlocked;
        }
      }
      return false;
    },
    [progress.completedLessons, progress.quizStats, getLevelStats],
  );

  const fullLessonsCompletedCount = useMemo(
    () =>
      FULL_LESSON_TOPICS.filter((t) =>
        progress.completedLessons.includes(t.id),
      ).length,
    [progress.completedLessons],
  );

  const completedLevelIds = useMemo(
    () =>
      LEVELS.filter(
        (lvl) =>
          lvl.topics.length > 0 &&
          lvl.topics.every((t) => progress.completedLessons.includes(t.id)),
      ).map((lvl) => lvl.id),
    [progress.completedLessons],
  );

  const isCertificateUnlocked = completedLevelIds.length > 0;

  const generateLevelCertificate = useCallback(
    (levelId: LevelId, rawFullName: string): LevelCertificateRecord | null => {
      const trimmedName = rawFullName.trim();
      if (!trimmedName) return null;

      const targetLevel = LEVELS.find((l) => l.id === levelId);
      if (!targetLevel || targetLevel.topics.length === 0) return null;

      let createdRecord: LevelCertificateRecord | null = null;
      setProgress((prev) => {
        const isLevelCompleted = targetLevel.topics.every((t) =>
          prev.completedLessons.includes(t.id),
        );
        if (!isLevelCompleted) return prev;

        const now = Date.now();
        const completionDate = prev.levelCompletionDates?.[levelId] ?? now;
        const startDate = prev.courseStartedAt ?? completionDate;
        const existingCert = prev.levelCertificates?.[levelId];

        const record: LevelCertificateRecord = {
          levelId,
          levelName: `Level ${targetLevel.number} – ${targetLevel.name}`,
          courseName: COURSE_NAME,
          fullName: trimmedName,
          startDate,
          completionDate,
          certificateId:
            existingCert?.certificateId ??
            createUniqueLevelCertificateId(targetLevel.number),
          generatedAt: existingCert?.generatedAt ?? now,
        };

        createdRecord = record;

        return {
          ...prev,
          courseStartedAt: startDate,
          levelCompletionDates: {
            ...(prev.levelCompletionDates ?? {}),
            [levelId]: completionDate,
          },
          levelCertificates: {
            ...(prev.levelCertificates ?? {}),
            [levelId]: record,
          },
        };
      });

      return createdRecord;
    },
    [],
  );

  const streakMetrics = useMemo(() => {
    const computed = calculateStreakMetrics(progress.streak.activeDates);
    return {
      currentStreak: computed.currentStreak,
      longestStreak: Math.max(progress.streak.longestStreak, computed.computedLongest),
      todayActive: computed.todayActive,
      totalLearningDays: computed.totalLearningDays,
      unlockedMilestones: progress.streak.unlockedMilestones,
      activeDates: progress.streak.activeDates,
    };
  }, [progress.streak]);

  return {
    progress,
    streakMetrics,
    notifications,
    dismissNotification,
    setLanguageMode,
    setPreferredCodeLanguage,
    setLastVisitedTopic,
    setProfileUsername,
    setProfileAvatarBadge,
    toggleBookmark,
    recordQuizAttempt,
    markLessonCompleted,
    resetAllProgress,
    generateLevelCertificate,
    completedLevelIds,
    isCertificateUnlocked,
    fullLessonsCompletedCount,
    totalFullLessonsCount: FULL_LESSON_TOPICS.length,
    getLevelStats,
    isTopicUnlocked,
  };
}
