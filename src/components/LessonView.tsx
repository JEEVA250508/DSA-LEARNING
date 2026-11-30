import { type CSSProperties, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  Lock,
  BookOpen,
  Cpu,
  Layers,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { LEVELS, getTopicById } from '../data/levels';
import { getLessonContent } from '../data/lessons';
import { shuffleQuizQuestions } from '../utils/quizShuffle';
import { getBadgeForLesson, getLessonCharacterTheme } from '../data/narutoTheme';
import {
  CodeLanguage,
  LanguageMode,
  LevelId,
  QuizUserAnswer,
  UserProgressState,
} from '../types/dsa';
import Visualizer2D, { VizFrame } from './Visualizers/Visualizer2D';
import Visualizer3D from './Visualizers/Visualizer3D';
import CodePlayground from './CodePlayground';
import LessonQuiz from './LessonQuiz';
import QuizResult from './QuizResult';
import NarutoBadgeArt from './NarutoBadgeArt';

interface LessonViewProps {
  topicId: string;
  progress: UserProgressState;
  isUnlocked: boolean;
  onChangeLanguageMode: (mode: LanguageMode) => void;
  onChangeCodeLanguage: (lang: CodeLanguage) => void;
  onToggleBookmark: (topicId: string) => void;
  onRecordQuizAttempt: (
    topicId: string,
    record: {
      scorePercentage: number;
      correctCount: number;
      totalQuestions: number;
      timeTakenSeconds: number;
      passed: boolean;
      timestamp: number;
    },
  ) => void;
  onMarkCompleted: (topicId: string) => void;
  onSelectTopic: (topicId: string) => void;
  onBackToLevel: (levelId: LevelId) => void;
  onRequestReset: () => void;
  isCertificateUnlocked?: boolean;
  hasGeneratedCertificate?: boolean;
  onOpenCertificate?: () => void;
}

const LESSON_FLOW_STEPS = [
  '1. Definition',
  '2. Concept',
  '3. Real-World',
  '4. 2D Viz',
  '5. 3D Viz',
  '6. Program',
  '7. Line-by-Line',
  '8. Output',
  '9. Complexity',
  '10. Quiz',
  '11. Results',
  '12. Complete',
];

export default function LessonView({
  topicId,
  progress,
  isUnlocked,
  onChangeLanguageMode,
  onChangeCodeLanguage,
  onToggleBookmark,
  onRecordQuizAttempt,
  onMarkCompleted,
  onSelectTopic,
  onBackToLevel,
  onRequestReset,
  isCertificateUnlocked = false,
  hasGeneratedCertificate = false,
  onOpenCertificate,
}: LessonViewProps) {
  const topic = getTopicById(topicId);
  const lesson = getLessonContent(topicId);

  const [liveVizFrame, setLiveVizFrame] = useState<VizFrame | undefined>(undefined);
  const [quizPhase, setQuizPhase] = useState<'quiz' | 'result'>('quiz');
  const [latestAnswers, setLatestAnswers] = useState<QuizUserAnswer[]>([]);
  const [latestTimeSec, setLatestTimeSec] = useState(0);
  const [quizAttemptKey, setQuizAttemptKey] = useState(0);

  const shuffledQuiz = useMemo(
    () => (lesson ? shuffleQuizQuestions(lesson.quiz) : []),
    [lesson, quizAttemptKey],
  );

  useEffect(() => {
    setLiveVizFrame(undefined);
    setQuizPhase('quiz');
    setLatestAnswers([]);
    setLatestTimeSec(0);
    setQuizAttemptKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [topicId]);

  const handleVizFrame = useCallback((frame: VizFrame) => {
    setLiveVizFrame(frame);
  }, []);

  if (!topic) {
    return (
      <div className="rounded-xl border border-white/10 bg-[#0d0d12] p-8 text-center text-zinc-300">
        Topic not found.
      </div>
    );
  }

  const levelTopics = LEVELS.find((l) => l.id === topic.levelId)?.topics ?? [];
  const currentIdx = levelTopics.findIndex((t) => t.id === topic.id);
  const nextTopic = currentIdx >= 0 && currentIdx + 1 < levelTopics.length ? levelTopics[currentIdx + 1] : null;
  const prevTopic = currentIdx > 0 ? levelTopics[currentIdx - 1] : null;

  const isCompleted = progress.completedLessons.includes(topic.id);
  const isBookmarked = progress.bookmarkedTopics.includes(topic.id);
  const quizStat = progress.quizStats[topic.id];
  const hasPassedQuiz = Boolean(quizStat?.passed);
  const charTheme = getLessonCharacterTheme(topic.id);
  const rewardBadge = getBadgeForLesson(topic.id);
  const badgeUnlocked = rewardBadge ? Boolean(progress.unlockedBadges[rewardBadge.id]) : false;

  const paletteStyle = charTheme
    ? ({
        '--lp': charTheme.primaryColor,
        '--lp-sec': charTheme.secondaryColor,
        '--lp-text': charTheme.accentText,
        '--lp-btn-text': charTheme.buttonText,
        '--lp-bg': charTheme.surfaceTint,
        '--lp-border': charTheme.borderTint,
        '--lp-glow': charTheme.glowRgba,
      } as CSSProperties)
    : undefined;

  // If topic is a future roadmap topic (Level 2-4)
  if (!lesson) {
    return (
      <div style={paletteStyle} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onBackToLevel(topic.levelId)}
            className="flex items-center gap-2 text-xs font-medium text-zinc-300 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 lp-text" /> Back to {topic.levelId} Roadmap
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onRequestReset}
              title="Reset all progress and visual settings"
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0d0d12] px-3 py-1.5 text-xs font-medium text-zinc-300 transition lp-border-hover hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5 lp-text" /> RESET
            </button>
          </div>
        </div>

        <div
          style={{
            borderColor: charTheme ? charTheme.borderTint : undefined,
            boxShadow: charTheme ? `0 20px 50px -24px ${charTheme.glowRgba}` : undefined,
          }}
          className="rounded-2xl border border-white/10 bg-[#0c0c12]/88 p-8 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {charTheme && (
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-[#09090f]"
                  style={{
                    borderColor: charTheme.borderTint,
                    backgroundColor: charTheme.surfaceTint,
                    boxShadow: `0 0 20px -4px ${charTheme.glowRgba}`,
                  }}
                >
                  <img
                    src={charTheme.cursorSymbol}
                    alt={`${charTheme.characterName} symbol`}
                    className="h-9 w-9 object-contain select-none"
                    style={{
                      filter: `drop-shadow(0 0 8px ${charTheme.cursorGlow})`,
                    }}
                  />
                </div>
              )}
              <div>
                <div className="text-xs font-mono font-bold uppercase lp-text">
                  Level {LEVELS.find((l) => l.id === topic.levelId)?.number} · Roadmap Topic {topic.order}
                  {charTheme ? ` · ${charTheme.characterName}` : ''}
                </div>
                <h1 className="mt-1 font-display text-3xl font-bold text-white">
                  {topic.title}
                </h1>
                <p className="text-sm text-zinc-400">{topic.tamilTitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold lp-soft-box lp-text">
              <Lock className="h-4 w-4" />
              {isUnlocked ? 'Module Coming in Progressive Release' : 'Locked Until Preceding Level Completed'}
            </div>
          </div>

          <div className="space-y-2 border-t border-white/10 pt-5">
            <h2 className="font-display text-base font-semibold text-white">
              Roadmap Overview
            </h2>
            <p className="text-sm text-zinc-300">{topic.shortDescription.en}</p>
            <p className="text-xs text-zinc-400">{topic.shortDescription.ta}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 border-t border-white/10 pt-5 text-xs">
            <div className="rounded-xl border border-white/8 bg-[#121218]/90 p-4">
              <div className="text-zinc-500">Target Complexity</div>
              <div className="mt-1 font-mono font-semibold text-white">
                {topic.targetComplexity}
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#121218]/90 p-4">
              <div className="text-zinc-500">Estimated Study</div>
              <div className="mt-1 font-mono font-semibold text-white tabular-nums">
                {topic.estimatedMinutes} minutes
              </div>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#121218]/90 p-4">
              <div className="text-zinc-500">Prerequisites</div>
              <div className="mt-1 font-medium text-zinc-200">
                {topic.prerequisites.length > 0
                  ? topic.prerequisites.map((id) => getTopicById(id)?.title ?? id).join(', ')
                  : 'Beginner Level'}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If Beginner lesson is still sequentially locked
  if (!isUnlocked) {
    return (
      <div style={paletteStyle} className="space-y-6">
        <button
          type="button"
          onClick={() => onBackToLevel(topic.levelId)}
          className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 lp-text" /> Back to Beginner Roadmap
        </button>

        <div className="rounded-2xl border bg-[#0d0d12] p-8 text-center space-y-4 lp-soft-box">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border lp-soft-box lp-text">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="font-display text-2xl font-bold text-white">
            Lesson {String(topic.order).padStart(2, '0')}: {topic.title} is Locked
          </h1>
          <p className="mx-auto max-w-lg text-sm text-zinc-300">
            Beginner lessons unlock sequentially. Pass the mandatory 10-question quiz (70%+) in{' '}
            <span className="font-semibold text-white">
              {prevTopic?.title ?? 'the previous lesson'}
            </span>{' '}
            to unlock this lesson.
          </p>
          <p className="mx-auto max-w-lg text-xs text-zinc-400">
            முந்தைய பாடத்தின் வினாடி வினாவில் 70%+ மதிப்பெண் பெற்றால் மட்டுமே இந்தப் பாடம் திறக்கும்.
          </p>
          {prevTopic && (
            <button
              type="button"
              onClick={() => onSelectTopic(prevTopic.id)}
              className="mt-2 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition lp-btn"
            >
              Go to {prevTopic.title} <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  const handleQuizComplete = (answers: QuizUserAnswer[], timeTakenSeconds: number) => {
    const correctCount = answers.filter((a) => a.isCorrect).length;
    const totalQuestions = lesson.quiz.length;
    const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
    const passed = scorePercentage >= 70;

    setLatestAnswers(answers);
    setLatestTimeSec(timeTakenSeconds);
    setQuizPhase('result');

    onRecordQuizAttempt(topic.id, {
      scorePercentage,
      correctCount,
      totalQuestions,
      timeTakenSeconds,
      passed,
      timestamp: Date.now(),
    });
  };

  const handleRetakeQuiz = () => {
    setQuizPhase('quiz');
    setLatestAnswers([]);
    setLatestTimeSec(0);
    setQuizAttemptKey((k) => k + 1);
  };

  const langMode = progress.languageMode;

  return (
    <div style={paletteStyle} className="space-y-8">
      {/* Top Lesson Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onBackToLevel(topic.levelId)}
          className="flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 lp-text" /> Level {LEVELS.find((l) => l.id === topic.levelId)?.number} Roadmap
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Language Switcher */}
          <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0d0d12] p-1">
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
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition whitespace-nowrap shrink-0 ${
                  langMode === opt.id
                    ? 'lp-btn'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(topic.id)}
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition whitespace-nowrap shrink-0 ${
              isBookmarked
                ? 'lp-active-card lp-text'
                : 'border-white/10 bg-[#0d0d12] text-zinc-300 lp-border-hover'
            }`}
          >
            <Bookmark
              className="h-3.5 w-3.5"
              style={
                isBookmarked
                  ? { color: charTheme?.accentText, fill: charTheme?.accentText }
                  : undefined
              }
            />
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            title="Reset all progress and visual settings"
            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0d0d12] px-3 py-1.5 text-xs font-medium text-zinc-300 transition lp-border-hover hover:text-white whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5 lp-text" />
            RESET
          </button>
        </div>
      </div>

      {/* Title & 12-Step Flow Bar */}
      <header
        style={{
          borderColor: charTheme ? charTheme.borderTint : undefined,
          boxShadow: charTheme
            ? `0 18px 48px -22px ${charTheme.glowRgba}`
            : undefined,
        }}
        className="rounded-2xl border border-white/10 bg-[#0c0c13]/88 p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
          <span className="font-mono font-bold tabular-nums lp-text">
            LESSON {String(topic.order).padStart(2, '0')}
          </span>
          <span aria-hidden="true">·</span>
          <span>Beginner Level</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{topic.targetComplexity}</span>
          {charTheme && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-zinc-300">
                Theme & Cursor:{' '}
                <strong className="lp-text">{charTheme.characterName}</strong>{' '}
                ({charTheme.chakraLabel})
              </span>
            </>
          )}
          {quizStat && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-zinc-300 tabular-nums">
                Best Quiz: {quizStat.bestScore}%
              </span>
            </>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {charTheme && (
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-[#09090f]"
                style={{
                  borderColor: charTheme.borderTint,
                  backgroundColor: charTheme.surfaceTint,
                  boxShadow: `0 0 20px -4px ${charTheme.glowRgba}`,
                }}
              >
                <img
                  src={charTheme.cursorSymbol}
                  alt={`${charTheme.characterName} symbol`}
                  className="h-9 w-9 object-contain select-none"
                  style={{
                    filter: `drop-shadow(0 0 8px ${charTheme.cursorGlow})`,
                  }}
                />
              </div>
            )}
            <div>
              <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
                {topic.title}
              </h1>
              <p className="mt-1 text-base font-medium lp-text">
                {topic.tamilTitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {rewardBadge && (
              <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#09090e]/90 px-3 py-2 text-xs">
                <NarutoBadgeArt
                  badge={rewardBadge}
                  unlocked={badgeUnlocked || isCompleted}
                  size="sm"
                />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                    {badgeUnlocked || isCompleted ? 'Badge Unlocked' : 'Completion Reward'}
                  </div>
                  <div className="font-semibold text-white">{rewardBadge.name}</div>
                </div>
              </div>
            )}

            {isCompleted && (
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" /> Completed
              </div>
            )}
          </div>
        </div>

        {/* 12-Step Learning Flow Bar */}
        <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/10 pt-4 text-[11px] text-zinc-400">
          {LESSON_FLOW_STEPS.map((step, i) => (
            <span
              key={step}
              className={`rounded px-2 py-0.5 font-mono ${
                i === 9 || i === 10
                  ? 'border lp-soft-box lp-text'
                  : 'bg-white/[0.04] text-zinc-300'
              }`}
            >
              {step}
            </span>
          ))}
        </div>
      </header>

      {/* STEP 1: Definition */}
      <section className="rounded-2xl border border-white/10 bg-[#0d0d13]/88 p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider lp-text">
          <BookOpen className="h-4 w-4" /> Step 1 · Definition
        </div>
        {(langMode === 'en' || langMode === 'both') && (
          <p className="text-base leading-relaxed text-zinc-100">
            {lesson.definition.en}
          </p>
        )}
        {(langMode === 'ta' || langMode === 'both') && (
          <p
            className={
              langMode === 'ta'
                ? 'text-base leading-relaxed text-zinc-100'
                : 'text-sm leading-relaxed text-zinc-400'
            }
          >
            {lesson.definition.ta}
          </p>
        )}
      </section>

      {/* STEP 2: Concept */}
      <section className="rounded-2xl border border-white/10 bg-[#0d0d13]/88 p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider lp-text">
          <Layers className="h-4 w-4" /> Step 2 · Core Concept
        </div>
        {(langMode === 'en' || langMode === 'both') && (
          <p className="text-sm leading-relaxed text-zinc-200">
            {lesson.concept.summary.en}
          </p>
        )}
        {(langMode === 'ta' || langMode === 'both') && (
          <p className="text-sm leading-relaxed text-zinc-400">
            {lesson.concept.summary.ta}
          </p>
        )}

        <div className="grid gap-3 pt-2 sm:grid-cols-3">
          {lesson.concept.keyPoints.map((pt, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-white/8 bg-[#121218] p-4 text-xs leading-relaxed"
            >
              <div className="mb-1.5 font-mono font-bold lp-text tabular-nums">
                0{idx + 1}.
              </div>
              {(langMode === 'en' || langMode === 'both') && (
                <p className="text-zinc-200">{pt.en}</p>
              )}
              {(langMode === 'ta' || langMode === 'both') && (
                <p className="mt-1.5 text-zinc-400">{pt.ta}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* STEP 3: Real-World Examples */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider lp-text">
          <Sparkles className="h-4 w-4" /> Step 3 · Real-World Examples
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {lesson.realWorldExamples.map((ex, idx) => (
            <div
              key={idx}
              data-cursor="card"
              className="rounded-2xl border border-white/10 bg-[#0d0d12] p-5 space-y-2.5"
            >
              <h3 className="font-display text-base font-bold text-white">
                {langMode === 'ta' ? ex.title.ta : ex.title.en}
              </h3>
              {langMode === 'both' && (
                <div className="text-xs font-medium lp-text">{ex.title.ta}</div>
              )}
              {(langMode === 'en' || langMode === 'both') && (
                <p className="text-xs leading-relaxed text-zinc-300">{ex.description.en}</p>
              )}
              {(langMode === 'ta' || langMode === 'both') && (
                <p className="text-xs leading-relaxed text-zinc-400">{ex.description.ta}</p>
              )}
              <div className="border-t border-white/8 pt-2 text-xs font-medium text-zinc-200">
                Takeaway:{' '}
                <span className="text-zinc-400">
                  {langMode === 'ta' ? ex.takeaway.ta : ex.takeaway.en}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STEP 4: Interactive 2D Visualization */}
      <section className="space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider lp-text">
          Step 4 · 2D Interactive Visualization
        </div>
        <Visualizer2D
          config={lesson.visualization}
          languageMode={langMode}
          onFrameChange={handleVizFrame}
        />
      </section>

      {/* STEP 5: Interactive 3D Visualization */}
      <section className="space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider lp-text">
          Step 5 · 3D Spatial Visualization
        </div>
        <Visualizer3D
          config={lesson.visualization}
          frame={liveVizFrame}
          accentColor={charTheme?.primaryColor}
        />
      </section>

      {/* STEPS 6, 7, 8: Program, Line-by-Line Explanation & Output */}
      <section className="space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider lp-text">
          Steps 6–8 · Code Playground, Line-by-Line Explanation & Program Output
        </div>
        <CodePlayground
          topicId={topic.id}
          programs={lesson.programs}
          codeLanguage={progress.preferredCodeLanguage}
          onChangeCodeLanguage={onChangeCodeLanguage}
          languageMode={langMode}
        />
      </section>

      {/* STEP 9: Time & Space Complexity */}
      <section className="rounded-2xl border border-white/10 bg-[#0d0d12] p-6 space-y-5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider lp-text">
          <Cpu className="h-4 w-4" /> Step 9 · Time & Space Complexity
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Best Time', val: lesson.complexity.timeBest },
            { label: 'Average Time', val: lesson.complexity.timeAverage },
            { label: 'Worst Time', val: lesson.complexity.timeWorst },
            { label: 'Space Complexity', val: lesson.complexity.space },
          ].map((c) => (
            <div
              key={c.label}
              className="rounded-xl border border-white/8 bg-[#121218] p-3.5"
            >
              <div className="text-[11px] text-zinc-400">{c.label}</div>
              <div className="mt-1 font-mono text-base font-bold text-white tabular-nums">
                {c.val}
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lesson.complexity.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/8 bg-[#121218] p-3.5 text-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">{m.label}</span>
                <span className="font-mono font-bold lp-text">{m.value}</span>
              </div>
              <p className="mt-1.5 text-zinc-300">
                {langMode === 'ta' ? m.note.ta : m.note.en}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-white/8 pt-4 text-sm leading-relaxed space-y-1">
          {(langMode === 'en' || langMode === 'both') && (
            <p className="text-zinc-200">{lesson.complexity.explanation.en}</p>
          )}
          {(langMode === 'ta' || langMode === 'both') && (
            <p className="text-xs text-zinc-400">{lesson.complexity.explanation.ta}</p>
          )}
        </div>
      </section>

      {/* STEPS 10 & 11: Mandatory 10-Question Quiz & Results */}
      <section id="lesson-quiz-section" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold uppercase tracking-wider lp-text">
            Steps 10–11 · Mandatory Lesson Quiz (10 Questions · 70% to Pass)
          </div>
          {quizStat && (
            <div className="font-mono text-xs text-zinc-400 tabular-nums">
              Attempts: {quizStat.attemptsCount} · Best: {quizStat.bestScore}% · Latest:{' '}
              {quizStat.latestScore}%
            </div>
          )}
        </div>

        {quizPhase === 'quiz' ? (
          <LessonQuiz
            key={`${topic.id}-${quizAttemptKey}`}
            lessonTitle={topic.title}
            questions={shuffledQuiz}
            languageMode={langMode}
            onChangeLanguageMode={onChangeLanguageMode}
            onComplete={handleQuizComplete}
          />
        ) : (
          <QuizResult
            lessonTitle={topic.title}
            questions={shuffledQuiz}
            userAnswers={latestAnswers}
            timeTakenSeconds={latestTimeSec}
            quizStats={quizStat}
            isLessonCompleted={isCompleted}
            hasNextLesson={Boolean(nextTopic)}
            languageMode={langMode}
            onRetakeQuiz={handleRetakeQuiz}
            onMarkCompleted={() => onMarkCompleted(topic.id)}
            onNextLesson={() => nextTopic && onSelectTopic(nextTopic.id)}
          />
        )}
      </section>

      {/* STEP 12: Mark Lesson as Completed Bar (Strictly gated by Quiz Pass) */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0d0d12] p-5">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider lp-text">
            Step 12 · Lesson Completion
          </div>
          {hasPassedQuiz ? (
            <p className="text-xs text-zinc-300">
              {isCompleted
                ? 'You have completed this lesson and unlocked the next step.'
                : 'Quiz passed! Click Mark Lesson as Completed to save your progress.'}
            </p>
          ) : (
            <p className="text-xs text-zinc-400">
              Submit and pass the lesson quiz above (70%+) before marking this lesson as completed.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!hasPassedQuiz || isCompleted}
            onClick={() => onMarkCompleted(topic.id)}
            className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'border border-emerald-500/40 bg-emerald-950/30 text-emerald-300'
                : hasPassedQuiz
                ? 'lp-btn'
                : 'cursor-not-allowed border border-white/10 bg-[#14141c] text-zinc-500'
            }`}
          >
            {hasPassedQuiz ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            {isCompleted ? 'Completed' : 'Mark Lesson as Completed'}
          </button>

          {nextTopic && (
            <button
              type="button"
              disabled={!hasPassedQuiz && !isCompleted}
              onClick={() => onSelectTopic(nextTopic.id)}
              className="flex items-center gap-2 rounded-lg border border-white/15 bg-[#14141c] px-4 py-2.5 text-xs font-semibold text-white transition lp-border-hover disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              Next: {nextTopic.title}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>

      {isCertificateUnlocked && onOpenCertificate && (
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/40 bg-gradient-to-r from-[#0c1612] via-[#0e0f16] to-[#11121a] p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Level Completed · Certificate Unlocked
              </div>
              <p className="mt-0.5 text-sm font-medium text-white">
                {hasGeneratedCertificate
                  ? 'Your official Certificate of Completion for this level is ready to view, print, or download as PDF.'
                  : 'You completed this level! Enter your full name to generate your official white A4 Certificate of Completion.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCertificate}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 px-5 py-2.5 text-xs font-bold text-white transition hover:from-orange-500 hover:to-red-500 whitespace-nowrap shrink-0"
          >
            <Award className="h-4 w-4" />
            {hasGeneratedCertificate ? 'View Certificate' : 'Generate Certificate'}
          </button>
        </section>
      )}
    </div>
  );
}
