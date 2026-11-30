import { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  RotateCcw,
  ArrowRight,
  Lock,
  Trophy,
  AlertCircle,
  Clock,
} from 'lucide-react';
import {
  LanguageMode,
  QuizQuestion,
  QuizUserAnswer,
  TopicQuizStats,
} from '../types/dsa';

interface QuizResultProps {
  lessonTitle: string;
  questions: QuizQuestion[];
  userAnswers: QuizUserAnswer[];
  timeTakenSeconds: number;
  quizStats?: TopicQuizStats;
  isLessonCompleted: boolean;
  hasNextLesson: boolean;
  languageMode: LanguageMode;
  onRetakeQuiz: () => void;
  onMarkCompleted: () => void;
  onNextLesson: () => void;
}

export default function QuizResult({
  lessonTitle,
  questions,
  userAnswers,
  timeTakenSeconds,
  quizStats,
  isLessonCompleted,
  hasNextLesson,
  onRetakeQuiz,
  onMarkCompleted,
  onNextLesson,
}: QuizResultProps) {
  const [filterIncorrectOnly, setFilterIncorrectOnly] = useState(false);

  const totalQuestions = questions.length;
  const correctCount = userAnswers.filter((a) => a.isCorrect).length;
  const incorrectCount = totalQuestions - correctCount;
  const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
  const passed = scorePercentage >= 70;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const displayedItems = questions
    .map((q, idx) => ({
      question: q,
      index: idx,
      answer: userAnswers.find((a) => a.questionId === q.id),
    }))
    .filter((item) => (!filterIncorrectOnly ? true : !item.answer?.isCorrect));

  return (
    <div className="space-y-6">
      {/* Summary Result Banner with Success Animation */}
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`rounded-2xl border p-6 sm:p-8 ${
          passed
            ? 'border-emerald-500/40 bg-gradient-to-br from-[#0e1914] via-[#0d0d12] to-[#170b0d]'
            : 'border-red-500/40 bg-gradient-to-br from-[#190c0e] via-[#0d0d12] to-[#0d0d12]'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              {passed ? (
                <motion.div
                  initial={{ scale: 0.4, rotate: -20 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400"
                >
                  <Trophy className="h-6 w-6" />
                </motion.div>
              ) : (
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/20 text-red-400">
                  <AlertCircle className="h-6 w-6" />
                </div>
              )}
              <div>
                <div
                  className={`text-xs font-semibold uppercase tracking-wider ${
                    passed ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {passed ? 'Passed · தேர்ச்சி பெற்றீர்கள்!' : 'Retry Needed · மீண்டும் முயற்சிக்கவும்'}
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {lessonTitle} — Quiz Results
                </h3>
              </div>
            </div>

            {passed ? (
              <p className="max-w-2xl text-sm text-zinc-300">
                Excellent work! You scored {scorePercentage}% (70%+ required). The next lesson is now unlocked, and you can mark this lesson as completed.
                <span className="mt-1 block text-xs text-zinc-400">
                  சிறப்பு! நீங்கள் {scorePercentage}% மதிப்பெண் பெற்று தேர்ச்சி பெற்றீர்கள். அடுத்த பாடம் திறக்கப்பட்டது.
                </span>
              </p>
            ) : (
              <p className="max-w-2xl text-sm text-zinc-300">
                Keep going—every mistake sharpens your DSA intuition. Review the incorrect answers below and retake the quiz to reach 70% and unlock the next lesson.
                <span className="mt-1 block text-xs text-zinc-400">
                  மனம் தளராதீர்கள்! தவறான விடைகளின் விளக்கத்தைப் படித்துவிட்டு மீண்டும் முயற்சி செய்யுங்கள். 70% எடுத்தால் அடுத்த பாடம் திறக்கும்.
                </span>
              </p>
            )}
          </div>

          {/* Score Readout */}
          <div className="text-right">
            <div className="font-mono text-4xl font-extrabold text-white tabular-nums">
              {scorePercentage}%
            </div>
            <div className="mt-1 text-xs text-zinc-400 tabular-nums">
              Best Score: {Math.max(quizStats?.bestScore ?? 0, scorePercentage)}% · Latest:{' '}
              {scorePercentage}%
            </div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-[#0b0b10] p-3.5">
            <div className="text-xs text-zinc-400">Total Questions</div>
            <div className="mt-1 font-mono text-xl font-bold text-white tabular-nums">
              {totalQuestions}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0b0b10] p-3.5">
            <div className="text-xs text-zinc-400">Correct Answers</div>
            <div className="mt-1 font-mono text-xl font-bold text-emerald-400 tabular-nums">
              {correctCount}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0b0b10] p-3.5">
            <div className="text-xs text-zinc-400">Incorrect Answers</div>
            <div className="mt-1 font-mono text-xl font-bold text-red-400 tabular-nums">
              {incorrectCount}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#0b0b10] p-3.5">
            <div className="flex items-center gap-1 text-xs text-zinc-400">
              <Clock className="h-3.5 w-3.5" /> Time Taken
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-white tabular-nums">
              {formatTime(timeTakenSeconds)}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          {passed ? (
            <>
              <button
                type="button"
                onClick={onMarkCompleted}
                disabled={isLessonCompleted}
                className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                  isLessonCompleted
                    ? 'border border-emerald-500/40 bg-emerald-950/40 text-emerald-300'
                    : 'lp-btn'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isLessonCompleted ? 'Lesson Marked as Completed' : 'Mark Lesson as Completed'}
              </button>

              {hasNextLesson && (
                <button
                  type="button"
                  onClick={onNextLesson}
                  className="flex items-center gap-2 rounded-lg border px-5 py-2.5 text-xs font-semibold text-white transition lp-soft-box hover:brightness-115 whitespace-nowrap shrink-0"
                >
                  Next Lesson <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </>
          ) : (
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Lock className="h-4 w-4 lp-text" />
              <span>Next lesson stays locked until you score 70% or above.</span>
            </div>
          )}

          <div className="ml-auto flex flex-wrap items-center gap-2.5">
            {incorrectCount > 0 && (
              <button
                type="button"
                onClick={() => setFilterIncorrectOnly((f) => !f)}
                className={`rounded-lg border px-4 py-2 text-xs font-medium transition whitespace-nowrap shrink-0 ${
                  filterIncorrectOnly
                    ? 'lp-active-card text-white'
                    : 'border-white/15 bg-[#14141c] text-zinc-300 lp-border-hover'
                }`}
              >
                {filterIncorrectOnly ? 'Show All 10 Questions' : `Review Incorrect Answers (${incorrectCount})`}
              </button>
            )}

            <button
              type="button"
              onClick={onRetakeQuiz}
              className="flex items-center gap-2 rounded-lg border border-white/15 bg-[#14141c] px-4 py-2 text-xs font-semibold text-white transition lp-border-hover hover:text-white whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Retake Quiz
            </button>
          </div>
        </div>
      </motion.div>

      {/* Question-by-Question Bilingual Review */}
      <div className="space-y-3">
        <h4 className="font-display text-base font-semibold text-white">
          Detailed Explanations (English & Tamil)
        </h4>

        {displayedItems.map(({ question, index, answer }) => {
          const correct = answer?.isCorrect ?? false;
          const correctText = question.options[question.correctOptionIndex]?.en ?? '';
          const userText =
            answer?.codeAnswer ||
            (answer?.selectedOptionIndex !== null && answer?.selectedOptionIndex !== undefined
              ? question.options[answer.selectedOptionIndex]?.en
              : 'No answer');

          return (
            <div
              key={question.id}
              className="rounded-xl border border-white/10 bg-[#0d0d12] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono font-semibold text-zinc-400 tabular-nums">
                  Q{index + 1} · {question.difficulty.toUpperCase()}
                </span>
                <span
                  className={`font-semibold ${
                    correct ? 'text-emerald-400' : 'text-red-400'
                  }`}
                >
                  {correct ? 'Correct' : 'Incorrect'}
                </span>
              </div>

              <p className="mt-2 font-medium text-white">{question.question.en}</p>
              <p className="mt-0.5 text-xs text-zinc-400">{question.question.ta}</p>

              <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                <div className="rounded-lg border border-white/8 bg-[#121218] p-2.5">
                  <span className="text-zinc-500">Your Answer: </span>
                  <span className={correct ? 'text-emerald-300 font-medium' : 'text-red-300 font-medium'}>
                    {userText}
                  </span>
                </div>
                <div className="rounded-lg border border-emerald-500/25 bg-emerald-950/15 p-2.5">
                  <span className="text-zinc-500">Correct Answer: </span>
                  <span className="font-medium text-emerald-300">{correctText}</span>
                </div>
              </div>

              <div className="mt-3 space-y-1 border-t border-white/8 pt-3 text-xs leading-relaxed">
                <p className="text-zinc-200">{question.explanation.en}</p>
                <p className="text-zinc-400">{question.explanation.ta}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
