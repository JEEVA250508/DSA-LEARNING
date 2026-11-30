import { ArrowLeft, ArrowRight, Bookmark, CheckCircle2, Lock } from 'lucide-react';
import { getTopicById } from '../data/levels';
import { UserProgressState } from '../types/dsa';

interface BookmarksViewProps {
  progress: UserProgressState;
  isTopicUnlocked: (topicId: string) => boolean;
  onToggleBookmark: (topicId: string) => void;
  onOpenTopic: (topicId: string) => void;
  onBackToDashboard: () => void;
}

export default function BookmarksView({
  progress,
  isTopicUnlocked,
  onToggleBookmark,
  onOpenTopic,
  onBackToDashboard,
}: BookmarksViewProps) {
  const topics = progress.bookmarkedTopics
    .map((id) => getTopicById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBackToDashboard}
        className="flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-white"
      >
        <ArrowLeft className="h-4 w-4 text-orange-400" /> Back to Dashboard
      </button>

      <div>
        <h1 className="font-display text-2xl font-bold text-white">
          Bookmarked Topics
        </h1>
        <p className="mt-1 text-xs text-zinc-400">
          Saved lessons and roadmap topics across all four learning levels.
        </p>
      </div>

      {topics.length === 0 ? (
        <div className="rounded-2xl border border-orange-500/20 bg-gradient-to-br from-[#120b09] via-[#0c0c12] to-[#110a16] p-10 text-center space-y-2">
          <Bookmark className="mx-auto h-8 w-8 text-orange-500/75" />
          <p className="text-sm font-semibold text-white">No Bookmarked Topics Yet</p>
          <p className="text-xs text-zinc-400">
            Click the bookmark icon on any topic in the sidebar, roadmap, or lesson page to save it here.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {topics.map((topic) => {
            const unlocked = isTopicUnlocked(topic.id);
            const completed = progress.completedLessons.includes(topic.id);
            return (
              <div
                key={topic.id}
                data-cursor="card"
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-gradient-to-br from-[#100d14] to-[#0a0a0f] p-5 transition hover:border-orange-500/50 hover:shadow-[0_0_24px_-8px_rgba(249,115,22,0.3)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold uppercase text-orange-400">
                      {topic.levelId} · {String(topic.order).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(topic.id)}
                      aria-label={`Remove bookmark for ${topic.title}`}
                      className="text-orange-400 hover:text-orange-300"
                    >
                      <Bookmark className="h-4 w-4 fill-orange-400" />
                    </button>
                  </div>
                  <h2 className="mt-2 font-display text-lg font-bold text-white">
                    {topic.title}
                  </h2>
                  <p className="mt-1 text-xs text-zinc-400">
                    {progress.languageMode === 'ta'
                      ? topic.shortDescription.ta
                      : topic.shortDescription.en}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs">
                  {completed ? (
                    <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                    </span>
                  ) : !unlocked ? (
                    <span className="flex items-center gap-1 text-zinc-500">
                      <Lock className="h-3.5 w-3.5 text-red-500" /> Locked
                    </span>
                  ) : (
                    <span className="text-zinc-300">{topic.targetComplexity}</span>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenTopic(topic.id)}
                    className="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-orange-600 to-red-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:from-orange-500 hover:to-red-500"
                  >
                    Open <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
