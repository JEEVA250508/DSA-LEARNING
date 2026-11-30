import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LEVELS } from '../data/levels';
import { getLessonContent } from '../data/lessons';
import { CodeLanguage, LanguageMode } from '../types/dsa';
import CodePlayground from './CodePlayground';

interface StandalonePlaygroundProps {
  codeLanguage: CodeLanguage;
  languageMode: LanguageMode;
  onChangeCodeLanguage: (lang: CodeLanguage) => void;
  onOpenLesson: (topicId: string) => void;
  onBackToDashboard: () => void;
}

export default function StandalonePlayground({
  codeLanguage,
  languageMode,
  onChangeCodeLanguage,
  onOpenLesson,
  onBackToDashboard,
}: StandalonePlaygroundProps) {
  const beginnerTopics = LEVELS[0].topics;
  const [selectedTopicId, setSelectedTopicId] = useState(beginnerTopics[0].id);
  const lesson = getLessonContent(selectedTopicId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToDashboard}
          className="flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 text-orange-400" /> Back to Dashboard
        </button>

        <button
          type="button"
          onClick={() => onOpenLesson(selectedTopicId)}
          className="flex items-center gap-1.5 rounded-lg border border-orange-500/40 bg-gradient-to-r from-orange-600/20 to-red-600/20 px-4 py-2 text-xs font-semibold text-white transition hover:from-orange-600 hover:to-red-600"
        >
          Open Full Lesson <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="rounded-2xl border border-orange-500/25 bg-gradient-to-br from-[#130c09] via-[#0c0c12] to-[#110a17] p-6 space-y-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-white">
            DSA Coding Playground
          </h1>
          <p className="mt-1 text-xs text-zinc-400">
            Select any Beginner algorithm template, switch between Python, Java, and C++, edit inputs, and inspect line-by-line explanations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {beginnerTopics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setSelectedTopicId(topic.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition whitespace-nowrap shrink-0 ${
                selectedTopicId === topic.id
                  ? 'border-orange-500 bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-[0_0_16px_rgba(249,115,22,0.28)]'
                  : 'border-white/10 bg-[#14141d] text-zinc-300 hover:border-orange-500/50'
              }`}
            >
              {topic.title}
            </button>
          ))}
        </div>
      </div>

      {lesson && (
        <CodePlayground
          topicId={selectedTopicId}
          programs={lesson.programs}
          codeLanguage={codeLanguage}
          onChangeCodeLanguage={onChangeCodeLanguage}
          languageMode={languageMode}
        />
      )}
    </div>
  );
}
