import { useState } from 'react';
import {
  Search,
  Lock,
  CheckCircle2,
  Bookmark,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { LEVELS } from '../data/levels';
import { LevelId, UserProgressState } from '../types/dsa';

interface SidebarProps {
  progress: UserProgressState;
  activeTopicId: string | null;
  activeLevelId: LevelId;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectLevel: (levelId: LevelId) => void;
  onSelectTopic: (topicId: string) => void;
  getLevelStats: (levelId: LevelId) => {
    totalTopics: number;
    completedCount: number;
    progressPercentage: number;
    isUnlocked: boolean;
    isCompleted: boolean;
  };
  isTopicUnlocked: (topicId: string) => boolean;
  onToggleBookmark: (topicId: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const LEVEL_CHAKRA: Record<
  LevelId,
  {
    codeColor: string;
    activeBorder: string;
    barClass: string;
    topicActive: string;
  }
> = {
  beginner: {
    codeColor: 'text-orange-400',
    activeBorder: 'border-orange-500/45 bg-gradient-to-b from-[#150c07] to-[#0c0c12]',
    barClass: 'bg-gradient-to-r from-orange-500 to-red-500',
    topicActive: 'bg-orange-600/20 text-white border border-orange-500/45 shadow-[0_0_12px_rgba(249,115,22,0.18)]',
  },
  intermediate: {
    codeColor: 'text-sky-400',
    activeBorder: 'border-sky-500/45 bg-gradient-to-b from-[#07111a] to-[#0c0c12]',
    barClass: 'bg-gradient-to-r from-sky-500 to-blue-500',
    topicActive: 'bg-sky-600/20 text-white border border-sky-500/45',
  },
  advanced: {
    codeColor: 'text-purple-400',
    activeBorder: 'border-purple-500/45 bg-gradient-to-b from-[#12091c] to-[#0c0c12]',
    barClass: 'bg-gradient-to-r from-purple-500 to-indigo-500',
    topicActive: 'bg-purple-600/20 text-white border border-purple-500/45',
  },
  expert: {
    codeColor: 'text-red-400',
    activeBorder: 'border-red-500/45 bg-gradient-to-b from-[#18080b] to-[#0c0c12]',
    barClass: 'bg-gradient-to-r from-red-500 to-amber-500',
    topicActive: 'bg-red-600/20 text-white border border-red-500/45',
  },
};

export default function Sidebar({
  progress,
  activeTopicId,
  activeLevelId,
  searchQuery,
  onSearchChange,
  onSelectLevel,
  onSelectTopic,
  getLevelStats,
  isTopicUnlocked,
  onToggleBookmark,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [expandedLevels, setExpandedLevels] = useState<Record<LevelId, boolean>>({
    beginner: true,
    intermediate: false,
    advanced: false,
    expert: false,
  });

  const [bookmarksOnly, setBookmarksOnly] = useState(false);

  const toggleLevelExpand = (id: LevelId) => {
    setExpandedLevels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const query = searchQuery.trim().toLowerCase();

  const content = (
    <div className="flex h-full flex-col bg-[#08080d]/88">
      {/* Search & Filter */}
      <div className="border-b border-white/8 p-4 space-y-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search 53 DSA topics..."
            aria-label="Search DSA topics"
            className="w-full rounded-lg border border-white/10 bg-[#12121a] py-2 pl-9 pr-3 text-xs text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setBookmarksOnly((b) => !b)}
          className={`flex w-full items-center justify-between rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
            bookmarksOnly
              ? 'border-orange-500/60 bg-orange-950/30 text-orange-300'
              : 'border-white/8 bg-[#12121a] text-zinc-400 hover:border-orange-500/30 hover:text-zinc-200'
          }`}
        >
          <span className="flex items-center gap-2">
            <Bookmark className="h-3.5 w-3.5 text-orange-500" />
            Bookmarked Topics
          </span>
          <span className="font-mono tabular-nums">{progress.bookmarkedTopics.length}</span>
        </button>
      </div>

      {/* Four Separated Learning Levels */}
      <div className="flex-1 space-y-3 overflow-y-auto p-3">
        {LEVELS.map((level) => {
          const stats = getLevelStats(level.id);
          const chakra = LEVEL_CHAKRA[level.id];
          const filteredTopics = level.topics.filter((t) => {
            const matchesSearch =
              !query ||
              t.title.toLowerCase().includes(query) ||
              t.tamilTitle.toLowerCase().includes(query) ||
              t.shortDescription.en.toLowerCase().includes(query);
            const matchesBookmark =
              !bookmarksOnly || progress.bookmarkedTopics.includes(t.id);
            return matchesSearch && matchesBookmark;
          });

          if ((query || bookmarksOnly) && filteredTopics.length === 0) {
            return null;
          }

          const isExpanded = Boolean(query || bookmarksOnly) || expandedLevels[level.id];

          return (
            <div
              key={level.id}
              className={`rounded-xl border transition ${
                activeLevelId === level.id
                  ? chakra.activeBorder
                  : 'border-white/8 bg-[#0c0c13] hover:border-white/20'
              }`}
            >
              {/* Level Header */}
              <div className="flex items-center justify-between gap-2 p-3">
                <button
                  type="button"
                  onClick={() => {
                    onSelectLevel(level.id);
                    onCloseMobile();
                  }}
                  className="flex flex-1 items-center gap-2 text-left"
                >
                  <span className={`font-mono text-[11px] font-bold tabular-nums ${chakra.codeColor}`}>
                    L{level.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate font-display text-xs font-bold uppercase tracking-wide text-white">
                        {level.name}
                      </span>
                      {!stats.isUnlocked && (
                        <Lock className="h-3 w-3 shrink-0 text-zinc-500" />
                      )}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[11px] text-zinc-500 tabular-nums">
                      <span>
                        {stats.completedCount}/{stats.totalTopics}
                      </span>
                      <span>·</span>
                      <span>{stats.progressPercentage}%</span>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleLevelExpand(level.id)}
                  aria-label={`Toggle ${level.name} topics`}
                  className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 hover:bg-white/5 hover:text-white"
                >
                  {isExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Level Progress Bar */}
              <div className="px-3 pb-2">
                <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800/90">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${chakra.barClass}`}
                    style={{ width: `${stats.progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Topics List */}
              {isExpanded && (
                <div className="space-y-1 border-t border-white/6 p-2">
                  {filteredTopics.map((topic) => {
                    const unlocked = isTopicUnlocked(topic.id);
                    const completed = progress.completedLessons.includes(topic.id);
                    const bookmarked = progress.bookmarkedTopics.includes(topic.id);
                    const isActive = activeTopicId === topic.id;
                    const bestQuiz = progress.quizStats[topic.id]?.bestScore;

                    return (
                      <div
                        key={topic.id}
                        className={`group flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs transition ${
                          isActive
                            ? chakra.topicActive
                            : 'text-zinc-300 hover:bg-white/5'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectTopic(topic.id);
                            onCloseMobile();
                          }}
                          className="flex min-w-0 flex-1 items-center gap-2 text-left"
                        >
                          {completed ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                          ) : !unlocked ? (
                            <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-600" />
                          ) : (
                            <span className={`font-mono text-[10px] font-semibold tabular-nums shrink-0 ${chakra.codeColor}`}>
                              {String(topic.order).padStart(2, '0')}
                            </span>
                          )}

                          <span
                            className={`truncate ${
                              !unlocked ? 'text-zinc-500' : 'text-zinc-200'
                            }`}
                          >
                            {topic.title}
                          </span>
                        </button>

                        {bestQuiz !== undefined && (
                          <span className="font-mono text-[10px] text-zinc-400 tabular-nums shrink-0">
                            {bestQuiz}%
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => onToggleBookmark(topic.id)}
                          aria-label={`Bookmark ${topic.title}`}
                          className={`shrink-0 rounded p-1 transition ${
                            bookmarked
                              ? 'text-orange-400'
                              : 'text-zinc-600 opacity-0 group-hover:opacity-100 hover:text-zinc-300'
                          }`}
                        >
                          <Bookmark
                            className={`h-3 w-3 ${bookmarked ? 'fill-orange-400' : ''}`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-80 shrink-0 border-r border-white/10">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{content}</div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/75"
            onClick={onCloseMobile}
          />
          <aside className="relative z-10 h-full w-80 max-w-[85vw] border-r border-white/15">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
