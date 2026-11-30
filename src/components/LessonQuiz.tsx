import { useEffect, useState } from 'react';
import { Lightbulb, ArrowRight, CheckCircle2, XCircle, Clock, Code2 } from 'lucide-react';
import {
  LanguageMode,
  QuizQuestion,
  QuizUserAnswer,
} from '../types/dsa';

interface LessonQuizProps {
  lessonTitle: string;
  questions: QuizQuestion[];
  languageMode: LanguageMode;
  onChangeLanguageMode: (mode: LanguageMode) => void;
  onComplete: (answers: QuizUserAnswer[], timeTakenSeconds: number) => void;
}

function normalizeCode(raw: string): string {
  return raw.replace(/\s+/g, '').replace(/;+$/, '').toLowerCase();
}

const TYPE_LABELS: Record<QuizQuestion['type'], string> = {
  mcq: 'Multiple Choice',
  'predict-output': 'Predict the Output',
  'find-error': 'Find the Error',
  concept: 'Concept Check',
  'real-world': 'Real-World Scenario',
  'coding-logic': 'Coding Logic',
};

export default function LessonQuiz({
  lessonTitle,
  questions,
  languageMode,
  onChangeLanguageMode,
  onComplete,
}: LessonQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [codeInput, setCodeInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [submittedCurrent, setSubmittedCurrent] = useState(false);
  const [answers, setAnswers] = useState<QuizUserAnswer[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setCodeInput('');
    setShowHint(false);
    setSubmittedCurrent(false);
    setAnswers([]);
    setElapsedSeconds(0);
  }, [lessonTitle, questions]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lessonTitle]);

  const question = questions[currentIdx];
  if (!question) return null;

  const isCodeQuestion = question.answerMode === 'code';
  const canSubmit = isCodeQuestion
    ? codeInput.trim().length > 0 || selectedOption !== null
    : selectedOption !== null;

  const currentAnswerRecord = answers.find((a) => a.questionId === question.id);

  const handleSubmitAnswer = () => {
    if (!canSubmit || submittedCurrent) return;

    let isCorrect = false;
    if (isCodeQuestion) {
      if (codeInput.trim().length > 0 && question.acceptedCodeAnswers) {
        const normalized = normalizeCode(codeInput);
        isCorrect = question.acceptedCodeAnswers.some(
          (acc) => normalizeCode(acc) === normalized,
        );
      } else if (selectedOption !== null) {
        isCorrect = selectedOption === question.correctOptionIndex;
      }
    } else {
      isCorrect = selectedOption === question.correctOptionIndex;
    }

    const record: QuizUserAnswer = {
      questionId: question.id,
      selectedOptionIndex: selectedOption,
      codeAnswer: codeInput.trim(),
      isCorrect,
      submitted: true,
    };

    setAnswers((prev) => [...prev, record]);
    setSubmittedCurrent(true);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      onComplete(answers, Math.max(1, elapsedSeconds));
      return;
    }
    setCurrentIdx((idx) => idx + 1);
    setSelectedOption(null);
    setCodeInput('');
    setShowHint(false);
    setSubmittedCurrent(false);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const diffColor =
    question.difficulty === 'easy'
      ? 'text-emerald-400'
      : question.difficulty === 'medium'
      ? 'text-amber-400'
      : 'text-red-400';

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d0d12] p-5 sm:p-7">
      {/* Header Row with Bilingual Quiz Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 pb-4">
        <div>
          <h3 className="font-display text-lg font-bold text-white">
            Lesson Quiz · {lessonTitle}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span className="font-mono font-semibold text-white tabular-nums">
              Question {currentIdx + 1} / {questions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{TYPE_LABELS[question.type]}</span>
            <span aria-hidden="true">·</span>
            <span className={`capitalize font-medium ${diffColor}`}>
              {question.difficulty}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-mono tabular-nums">
              <Clock className="h-3.5 w-3.5 lp-text" />
              {formatTime(elapsedSeconds)}
            </span>
          </div>
        </div>

        {/* Language Selector */}
        <div
          role="group"
          aria-label="Quiz language selector"
          className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#09090d] p-1"
        >
          {(
            [
              { id: 'en', label: 'English' },
              { id: 'ta', label: 'தமிழ்' },
              { id: 'both', label: 'Both Languages' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeLanguageMode(opt.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition whitespace-nowrap shrink-0 ${
                languageMode === opt.id
                  ? 'lp-btn'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Progress Strip */}
      <div className="mt-4 grid grid-cols-10 gap-1.5">
        {questions.map((q, idx) => {
          const ans = answers.find((a) => a.questionId === q.id);
          let barClass = 'bg-zinc-800';
          let barStyle: Record<string, string | number> | undefined;
          if (ans) {
            barClass = ans.isCorrect ? 'bg-emerald-500' : 'bg-red-500';
          } else if (idx === currentIdx) {
            barClass = '';
            barStyle = { backgroundColor: 'var(--lp, #ea580c)', opacity: 0.78 };
          }
          return <div key={q.id} style={barStyle} className={`h-1.5 rounded-full ${barClass}`} />;
        })}
      </div>

      {/* Question Prompt (English, Tamil, or Both with English first and Tamil below) */}
      <div className="mt-6 space-y-2">
        {(languageMode === 'en' || languageMode === 'both') && (
          <h4 className="font-display text-lg font-semibold leading-snug text-white">
            {question.question.en}
          </h4>
        )}
        {(languageMode === 'ta' || languageMode === 'both') && (
          <p
            className={`${
              languageMode === 'ta'
                ? 'font-display text-lg font-semibold text-white'
                : 'text-sm text-zinc-300'
            } leading-relaxed`}
          >
            {question.question.ta}
          </p>
        )}
      </div>

      {/* Optional Code Snippet */}
      {question.codeSnippet && (
        <pre
          data-cursor="code"
          className="mt-4 overflow-x-auto rounded-xl border border-white/10 bg-[#07070a] p-4 font-mono text-xs leading-6 text-zinc-100"
        >
          <code>{question.codeSnippet}</code>
        </pre>
      )}

      {/* Answer Section: Code Input + Quick Choices for coding-logic, OR 4 MCQ Options */}
      {isCodeQuestion ? (
        <div className="mt-5 space-y-4">
          <div className="rounded-xl border bg-[#09090d] p-4 lp-soft-box">
            <label className="mb-2 flex items-center gap-2 text-xs font-semibold text-zinc-200">
              <Code2 className="h-4 w-4 lp-text" />
              <span>Write your code answer (or select an expression below):</span>
            </label>
            <input
              type="text"
              value={codeInput}
              disabled={submittedCurrent}
              onChange={(e) => {
                setCodeInput(e.target.value);
                setSelectedOption(null);
              }}
              placeholder={question.codePlaceholder ?? 'Type your code expression...'}
              className="w-full rounded-lg border border-white/15 bg-[#050507] px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-600 lp-focus focus:outline-none disabled:opacity-70"
            />
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOption === idx || normalizeCode(codeInput) === normalizeCode(opt.en);
              const isCorrectOpt = idx === question.correctOptionIndex;
              let style = 'border-white/10 bg-[#13131b] lp-border-hover';
              if (submittedCurrent) {
                if (isCorrectOpt) style = 'border-emerald-500/70 bg-emerald-950/30';
                else if (isSelected) style = 'border-red-500/70 bg-red-950/30';
              } else if (isSelected) {
                style = 'lp-active-card';
              }
              return (
                <button
                  key={`${question.id}-code-opt-${idx}`}
                  type="button"
                  disabled={submittedCurrent}
                  onClick={() => {
                    setSelectedOption(idx);
                    setCodeInput(opt.en);
                  }}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left font-mono text-xs text-zinc-100 transition ${style}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/15 bg-[#0b0b10] text-[11px] font-bold text-zinc-300">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="truncate">{opt.en}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-2.5">
          {question.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOpt = idx === question.correctOptionIndex;
            let optStyle =
              'border-white/10 bg-[#13131b] lp-border-hover hover:bg-[#181822]';
            if (submittedCurrent) {
              if (isCorrectOpt) {
                optStyle = 'border-emerald-500/70 bg-emerald-950/30';
              } else if (isSelected && !isCorrectOpt) {
                optStyle = 'border-red-500/70 bg-red-950/30';
              } else {
                optStyle = 'border-white/8 bg-[#111117] opacity-60';
              }
            } else if (isSelected) {
              optStyle = 'lp-active-card';
            }

            return (
              <button
                key={`${question.id}-opt-${idx}`}
                type="button"
                disabled={submittedCurrent}
                onClick={() => setSelectedOption(idx)}
                className={`flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition ${optStyle}`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold ${
                    isSelected
                      ? 'lp-badge-active'
                      : 'border-white/15 bg-[#0a0a0f] text-zinc-300'
                  }`}
                >
                  {String.fromCharCode(65 + idx)}
                </span>
                <div className="flex-1 space-y-0.5">
                  {(languageMode === 'en' || languageMode === 'both') && (
                    <div className="text-sm font-medium text-zinc-100">{opt.en}</div>
                  )}
                  {(languageMode === 'ta' || languageMode === 'both') && (
                    <div
                      className={
                        languageMode === 'ta'
                          ? 'text-sm font-medium text-zinc-100'
                          : 'text-xs text-zinc-400'
                      }
                    >
                      {opt.ta}
                    </div>
                  )}
                </div>
                {submittedCurrent && isCorrectOpt && (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                )}
                {submittedCurrent && isSelected && !isCorrectOpt && (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Hint Reveal */}
      {showHint && (
        <div className="mt-4 rounded-xl border border-amber-500/35 bg-amber-950/20 p-3.5 text-xs">
          <div className="font-semibold text-amber-300">Hint · குறிப்பு</div>
          {(languageMode === 'en' || languageMode === 'both') && (
            <p className="mt-1 text-zinc-200">{question.hint.en}</p>
          )}
          {(languageMode === 'ta' || languageMode === 'both') && (
            <p className="mt-0.5 text-zinc-300">{question.hint.ta}</p>
          )}
        </div>
      )}

      {/* Immediate Explanation after Submit Answer */}
      {submittedCurrent && currentAnswerRecord && (
        <div
          className={`mt-5 rounded-xl border p-4 ${
            currentAnswerRecord.isCorrect
              ? 'border-emerald-500/40 bg-emerald-950/20'
              : 'border-red-500/40 bg-red-950/20'
          }`}
        >
          <div className="flex items-center gap-2 text-sm font-semibold">
            {currentAnswerRecord.isCorrect ? (
              <>
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span className="text-emerald-300">Correct Answer! · சரியான விடை!</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-red-400" />
                <span className="text-red-300">
                  Incorrect — Correct answer:{' '}
                  <span className="font-mono">
                    {question.options[question.correctOptionIndex]?.en}
                  </span>
                </span>
              </>
            )}
          </div>
          <div className="mt-2 space-y-1 text-xs leading-relaxed">
            <p className="text-zinc-200">{question.explanation.en}</p>
            <p className="text-zinc-400">{question.explanation.ta}</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
        <button
          type="button"
          onClick={() => setShowHint((h) => !h)}
          className="flex items-center gap-2 rounded-lg border border-white/12 bg-[#14141c] px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-amber-500/50 hover:text-amber-300 whitespace-nowrap shrink-0"
        >
          <Lightbulb className="h-4 w-4 text-amber-400" />
          {showHint ? 'Hide Hint' : 'Hint'}
        </button>

        <div className="flex items-center gap-3">
          {!submittedCurrent ? (
            <button
              type="button"
              disabled={!canSubmit}
              onClick={handleSubmitAnswer}
              className="rounded-lg px-5 py-2.5 text-xs font-semibold transition lp-btn disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              Submit Answer
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition lp-btn whitespace-nowrap shrink-0"
            >
              {currentIdx + 1 >= questions.length ? 'View Quiz Results' : 'Next Question'}
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
