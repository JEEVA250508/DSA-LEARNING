/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import CustomCursor from './components/CustomCursor';
import ChakraParticles from './components/ChakraParticles';
import SiteCharacterBackground from './components/SiteCharacterBackground';
import Header, { AppView } from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LevelOverview from './components/LevelOverview';
import LessonView from './components/LessonView';
import StandalonePlayground from './components/StandalonePlayground';
import BookmarksView from './components/BookmarksView';
import ProfileView from './components/ProfileView';
import NotificationOverlay from './components/NotificationOverlay';
import ResetConfirmModal from './components/ResetConfirmModal';
import CertificateCard from './components/CertificateCard';
import { useProgress } from './hooks/useProgress';
import { LEVELS, getTopicById } from './data/levels';
import { getLessonCharacterTheme } from './data/narutoTheme';
import { LevelCertificateRecord, LevelId } from './types/dsa';

export default function App() {
  const {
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
    getLevelStats,
    isTopicUnlocked,
  } = useProgress();

  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [activeLevelId, setActiveLevelId] = useState<LevelId>('beginner');
  const [activeTopicId, setActiveTopicId] = useState<string | null>(
    progress.lastVisitedTopicId ?? 'dsa-fundamentals',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visualResetNonce, setVisualResetNonce] = useState(0);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [resetCompleteNotice, setResetCompleteNotice] = useState(false);
  const [printCertificate, setPrintCertificate] = useState<LevelCertificateRecord | null>(
    null,
  );
  const resetNoticeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetNoticeTimerRef.current !== null) {
        window.clearTimeout(resetNoticeTimerRef.current);
      }
    };
  }, []);

  const handleRequestReset = useCallback(() => {
    setResetModalOpen(true);
  }, []);

  const handleCancelReset = useCallback(() => {
    setResetModalOpen(false);
  }, []);

  const handleConfirmResetAll = useCallback(() => {
    // 1. Close modal and clear all learning data, badges, streaks, quizzes, and storage records
    setResetModalOpen(false);
    setPrintCertificate(null);
    resetAllProgress();

    // 2. Restore all visual defaults (Six Paths main cursor, lesson cursors, glow colors, backgrounds, symbols, palettes)
    setVisualResetNonce((n) => n + 1);
    if (typeof window !== 'undefined') {
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
      if (finePointer.matches) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    }

    // 3. Navigate automatically to main page and reset active starting topic to Lesson 01
    setActiveLevelId('beginner');
    setActiveTopicId(LEVELS[0].topics[0].id);
    setSearchQuery('');
    setMobileMenuOpen(false);
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 4. Show confirmation message
    setResetCompleteNotice(true);
    if (resetNoticeTimerRef.current !== null) {
      window.clearTimeout(resetNoticeTimerRef.current);
    }
    resetNoticeTimerRef.current = window.setTimeout(() => {
      setResetCompleteNotice(false);
    }, 6000);
  }, [resetAllProgress]);

  const handleOpenLevel = (levelId: LevelId) => {
    setActiveLevelId(levelId);
    setActiveView('level');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTopic = (topicId: string) => {
    const topic = getTopicById(topicId);
    if (topic) {
      setActiveLevelId(topic.levelId);
    }
    setActiveTopicId(topicId);
    setLastVisitedTopic(topicId);
    setActiveView('lesson');
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeLearning = () => {
    const nextTopic =
      (progress.lastVisitedTopicId && getTopicById(progress.lastVisitedTopicId)?.id) ||
      LEVELS[0].topics[0].id;
    handleOpenTopic(nextTopic);
  };

  const handleOpenCertificate = useCallback(() => {
    setActiveView('profile');
    setMobileMenuOpen(false);
    window.setTimeout(() => {
      const el = document.getElementById('certificate-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  }, []);

  const handlePrintCertificate = useCallback((certificate: LevelCertificateRecord) => {
    setPrintCertificate(certificate);
    window.setTimeout(() => {
      window.print();
    }, 60);
  }, []);

  const activeLessonTopicId = activeView === 'lesson' ? activeTopicId : null;
  const activeLessonTheme = getLessonCharacterTheme(activeLessonTopicId);
  const activeLessonTopic = activeTopicId ? getTopicById(activeTopicId) : null;
  const isCurrentLessonLevelCompleted = activeLessonTopic
    ? getLevelStats(activeLessonTopic.levelId).isCompleted
    : false;
  const hasCurrentLevelCertificate = activeLessonTopic
    ? Boolean(progress.levelCertificates?.[activeLessonTopic.levelId])
    : false;
  const printableCert =
    printCertificate ??
    Object.values(progress.levelCertificates ?? {}).find((c) => Boolean(c)) ??
    null;

  return (
    <>
      <div className="no-print relative min-h-screen bg-[#06060b] text-zinc-100">
        <SiteCharacterBackground lessonTheme={activeLessonTheme} resetNonce={visualResetNonce} />
        <ChakraParticles />
        <CustomCursor lessonTopicId={activeLessonTopicId} resetNonce={visualResetNonce} />

      <div className="relative z-10">
        <Header
          activeView={activeView}
          onNavigate={handleNavigate}
          onResumeLearning={handleResumeLearning}
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={() => setMobileMenuOpen((o) => !o)}
        />

        <div className="mx-auto flex max-w-[1600px]">
          <Sidebar
            progress={progress}
            activeTopicId={activeView === 'lesson' ? activeTopicId : null}
            activeLevelId={activeLevelId}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectLevel={handleOpenLevel}
            onSelectTopic={handleOpenTopic}
            getLevelStats={getLevelStats}
            isTopicUnlocked={isTopicUnlocked}
            onToggleBookmark={toggleBookmark}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
            <div className="mx-auto max-w-5xl space-y-6">
              {resetCompleteNotice && (
                <div
                  role="status"
                  className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/45 bg-emerald-950/35 px-4 py-3 text-sm font-medium text-emerald-200 shadow-[0_10px_30px_-12px_rgba(16,185,129,0.45)]"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>Everything has been reset! Your new learning journey starts now.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setResetCompleteNotice(false)}
                    aria-label="Dismiss reset confirmation"
                    className="rounded-md p-1 text-emerald-300/80 transition hover:bg-white/5 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {activeView === 'dashboard' && (
                <Dashboard
                  progress={progress}
                  streakMetrics={streakMetrics}
                  onChangeLanguageMode={setLanguageMode}
                  getLevelStats={getLevelStats}
                  onOpenLevel={handleOpenLevel}
                  onOpenTopic={handleOpenTopic}
                  onOpenPlayground={() => handleNavigate('playground')}
                  onOpenProfile={() => handleNavigate('profile')}
                  onGenerateLevelCertificate={generateLevelCertificate}
                  onPrintCertificate={handlePrintCertificate}
                />
              )}

              {activeView === 'level' && (
                <LevelOverview
                  levelId={activeLevelId}
                  progress={progress}
                  getLevelStats={getLevelStats}
                  isTopicUnlocked={isTopicUnlocked}
                  onSelectLevel={handleOpenLevel}
                  onSelectTopic={handleOpenTopic}
                  onToggleBookmark={toggleBookmark}
                  onBackToDashboard={() => handleNavigate('dashboard')}
                />
              )}

              {activeView === 'lesson' && activeTopicId && (
                <LessonView
                  key={`${activeTopicId}-${visualResetNonce}`}
                  topicId={activeTopicId}
                  progress={progress}
                  isUnlocked={isTopicUnlocked(activeTopicId)}
                  onChangeLanguageMode={setLanguageMode}
                  onChangeCodeLanguage={setPreferredCodeLanguage}
                  onToggleBookmark={toggleBookmark}
                  onRecordQuizAttempt={recordQuizAttempt}
                  onMarkCompleted={markLessonCompleted}
                  onSelectTopic={handleOpenTopic}
                  onBackToLevel={handleOpenLevel}
                  onRequestReset={handleRequestReset}
                  isCertificateUnlocked={isCurrentLessonLevelCompleted}
                  hasGeneratedCertificate={hasCurrentLevelCertificate}
                  onOpenCertificate={handleOpenCertificate}
                />
              )}

              {activeView === 'playground' && (
                <StandalonePlayground
                  codeLanguage={progress.preferredCodeLanguage}
                  languageMode={progress.languageMode}
                  onChangeCodeLanguage={setPreferredCodeLanguage}
                  onOpenLesson={handleOpenTopic}
                  onBackToDashboard={() => handleNavigate('dashboard')}
                />
              )}

              {activeView === 'bookmarks' && (
                <BookmarksView
                  progress={progress}
                  isTopicUnlocked={isTopicUnlocked}
                  onToggleBookmark={toggleBookmark}
                  onOpenTopic={handleOpenTopic}
                  onBackToDashboard={() => handleNavigate('dashboard')}
                />
              )}

              {activeView === 'profile' && (
                <ProfileView
                  progress={progress}
                  streakMetrics={streakMetrics}
                  getLevelStats={getLevelStats}
                  onUpdateUsername={setProfileUsername}
                  onSelectAvatarBadge={setProfileAvatarBadge}
                  onOpenTopic={handleOpenTopic}
                  onBackToDashboard={() => handleNavigate('dashboard')}
                  onRequestReset={handleRequestReset}
                  onGenerateLevelCertificate={generateLevelCertificate}
                  onPrintCertificate={handlePrintCertificate}
                />
              )}
            </div>
          </main>
        </div>
      </div>

      <ResetConfirmModal
        open={resetModalOpen}
        onCancel={handleCancelReset}
        onConfirm={handleConfirmResetAll}
      />

      <NotificationOverlay
        notifications={notifications}
        onDismiss={dismissNotification}
        onViewProfile={() => handleNavigate('profile')}
      />
      </div>

      {printableCert && (
        <div id="printable-certificate" className="print-only-certificate">
          <CertificateCard certificate={printableCert} forPrint />
        </div>
      )}
    </>
  );
}
