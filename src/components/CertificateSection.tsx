import { type FormEvent, useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Eye,
  Lock,
  Printer,
  X,
} from 'lucide-react';
import { LEVELS } from '../data/levels';
import { COURSE_NAME } from '../hooks/useProgress';
import {
  LevelCertificateRecord,
  LevelId,
  UserProgressState,
} from '../types/dsa';
import {
  downloadCertificatePdf,
  formatCertificateDate,
} from '../utils/certificatePdf';
import CertificateCard from './CertificateCard';

interface CertificateSectionProps {
  progress: UserProgressState;
  getLevelStats: (levelId: LevelId) => {
    totalTopics: number;
    completedCount: number;
    progressPercentage: number;
    isUnlocked: boolean;
    isCompleted: boolean;
  };
  onGenerateLevelCertificate: (
    levelId: LevelId,
    fullName: string,
  ) => LevelCertificateRecord | null;
  onPrintCertificate: (certificate: LevelCertificateRecord) => void;
}

export default function CertificateSection({
  progress,
  getLevelStats,
  onGenerateLevelCertificate,
  onPrintCertificate,
}: CertificateSectionProps) {
  const [nameDrafts, setNameDrafts] = useState<Partial<Record<LevelId, string>>>({});
  const [errorByLevel, setErrorByLevel] = useState<Partial<Record<LevelId, string>>>({});
  const [noticeByLevel, setNoticeByLevel] = useState<Partial<Record<LevelId, string>>>({});
  const [previewCertificate, setPreviewCertificate] =
    useState<LevelCertificateRecord | null>(null);
  const [samplePreviewOpen, setSamplePreviewOpen] = useState(false);
  const [downloadingLevelId, setDownloadingLevelId] = useState<LevelId | null>(null);

  useEffect(() => {
    const savedCerts = progress.levelCertificates ?? {};
    setNameDrafts((prev) => {
      const next = { ...prev };
      for (const lvl of LEVELS) {
        const cert = savedCerts[lvl.id];
        if (cert && next[lvl.id] === undefined) {
          next[lvl.id] = cert.fullName;
        }
      }
      return next;
    });
  }, [progress.levelCertificates]);

  const completedLevelsCount = LEVELS.filter(
    (lvl) => getLevelStats(lvl.id).isCompleted,
  ).length;

  const sampleCertificate: LevelCertificateRecord = {
    levelId: 'beginner',
    levelName: 'Level 1 – Beginner',
    courseName: COURSE_NAME,
    fullName: 'Learner Full Name',
    startDate: progress.courseStartedAt ?? Date.now(),
    completionDate: Date.now(),
    certificateId: 'SAMPLE-FORMAT-PREVIEW',
    generatedAt: Date.now(),
  };

  const handleGenerate = (e: FormEvent, levelId: LevelId) => {
    e.preventDefault();
    const rawName = nameDrafts[levelId] ?? '';
    const trimmed = rawName.trim();
    if (!trimmed) {
      setErrorByLevel((prev) => ({
        ...prev,
        [levelId]: 'Please enter your full name before generating this certificate.',
      }));
      return;
    }

    setErrorByLevel((prev) => ({ ...prev, [levelId]: '' }));
    const created = onGenerateLevelCertificate(levelId, trimmed);
    if (created) {
      setNoticeByLevel((prev) => ({
        ...prev,
        [levelId]: `Certificate saved for ${created.levelName}.`,
      }));
      window.setTimeout(() => {
        setNoticeByLevel((prev) => ({ ...prev, [levelId]: '' }));
      }, 4000);
    }
  };

  const handleDownloadPdf = async (cert: LevelCertificateRecord) => {
    if (downloadingLevelId) return;
    setDownloadingLevelId(cert.levelId);
    setErrorByLevel((prev) => ({ ...prev, [cert.levelId]: '' }));
    try {
      await downloadCertificatePdf(cert);
    } catch {
      setErrorByLevel((prev) => ({
        ...prev,
        [cert.levelId]: 'Unable to generate PDF right now. Please try Print Certificate.',
      }));
    } finally {
      setDownloadingLevelId(null);
    }
  };

  return (
    <>
      <section
        id="certificate-section"
        className="rounded-2xl border border-white/12 bg-[#0d0d13]/92 p-6 sm:p-7 space-y-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-400">
              <Award className="h-4 w-4" /> Level Completion Certificates
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Academic Certificates ({completedLevelsCount} / {LEVELS.length} Levels Completed)
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-zinc-400">
              Each learning level unlocks its own official white A4 Certificate of Completion immediately when all lessons in that level are completed. Course start and level completion dates are recorded automatically.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {progress.courseStartedAt && (
              <div className="rounded-xl border border-white/10 bg-[#09090f] px-3.5 py-2 text-xs">
                <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                  Course Start Date
                </div>
                <div className="mt-0.5 font-semibold text-white">
                  {formatCertificateDate(progress.courseStartedAt)}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setSamplePreviewOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#13131c] px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
            >
              <Eye className="h-3.5 w-3.5 text-zinc-300" />
              Preview Sample Format
            </button>
          </div>
        </div>

        {/* Four Separate Level Certificate Cards */}
        <div className="space-y-4">
          {LEVELS.map((level) => {
            const stats = getLevelStats(level.id);
            const isComplete = stats.isCompleted;
            const savedCert = isComplete ? progress.levelCertificates?.[level.id] : undefined;
            const levelCompletionTs = isComplete
              ? progress.levelCompletionDates?.[level.id] ?? savedCert?.completionDate
              : undefined;
            const courseStartTs =
              progress.courseStartedAt ?? savedCert?.startDate ?? levelCompletionTs;
            const draftValue = nameDrafts[level.id] ?? savedCert?.fullName ?? '';
            const levelError = errorByLevel[level.id];
            const levelNotice = noticeByLevel[level.id];
            const isDownloading = downloadingLevelId === level.id;

            if (!isComplete) {
              return (
                <div
                  key={level.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/8 bg-[#09090e] p-4 sm:p-5"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#12121a] text-zinc-500">
                      <Lock className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-white">
                        Level {level.number} – {level.name}
                      </div>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        Complete all {stats.totalTopics} lessons in {level.name} to unlock this level’s certificate.
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-mono text-xs font-semibold text-zinc-300 tabular-nums">
                      {stats.completedCount} / {stats.totalTopics} Lessons
                    </div>
                    <div className="text-[11px] text-zinc-500">Certificate Locked</div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={level.id}
                className="rounded-xl border border-emerald-500/35 bg-[#101018] p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        Level {level.number} Completed · Certificate Unlocked
                      </div>
                      <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                        Level {level.number} – {level.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-400">
                        {courseStartTs && (
                          <span>
                            Start Date:{' '}
                            <strong className="text-zinc-200">
                              {formatCertificateDate(courseStartTs)}
                            </strong>
                          </span>
                        )}
                        {levelCompletionTs && (
                          <span>
                            Completion Date:{' '}
                            <strong className="text-zinc-200">
                              {formatCertificateDate(levelCompletionTs)}
                            </strong>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {savedCert && (
                    <span className="rounded-md border border-emerald-500/35 bg-emerald-950/35 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                      Ready to Download
                    </span>
                  )}
                </div>

                {/* User Full Name Input Form */}
                <form
                  onSubmit={(e) => handleGenerate(e, level.id)}
                  className="space-y-2"
                >
                  <label
                    htmlFor={`cert-name-${level.id}`}
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Enter your full name for Level {level.number} – {level.name}
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id={`cert-name-${level.id}`}
                      type="text"
                      value={draftValue}
                      maxLength={64}
                      onChange={(e) => {
                        const val = e.target.value;
                        setNameDrafts((prev) => ({ ...prev, [level.id]: val }));
                        if (levelError) {
                          setErrorByLevel((prev) => ({ ...prev, [level.id]: '' }));
                        }
                      }}
                      placeholder="Enter your full name"
                      className="flex-1 rounded-lg border border-white/15 bg-[#08080c] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-orange-600 to-red-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:from-orange-500 hover:to-red-500 whitespace-nowrap shrink-0"
                    >
                      <Award className="h-4 w-4" />
                      {savedCert ? 'Update Certificate' : 'Generate Certificate'}
                    </button>
                  </div>
                  {levelError && (
                    <p role="alert" className="text-xs font-medium text-red-400">
                      {levelError}
                    </p>
                  )}
                  {levelNotice && (
                    <p role="status" className="text-xs font-medium text-emerald-400">
                      {levelNotice}
                    </p>
                  )}
                </form>

                {/* Certificate Preview & Actions */}
                {savedCert && (
                  <div className="space-y-4 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-zinc-300">
                        Awarded to <strong className="text-white">{savedCert.fullName}</strong> ·{' '}
                        <span className="font-mono text-zinc-400">
                          {savedCert.certificateId}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewCertificate(savedCert)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#171722] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-white/35 whitespace-nowrap shrink-0"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View Certificate
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadPdf(savedCert)}
                          disabled={isDownloading}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:bg-zinc-200 disabled:opacity-60 whitespace-nowrap shrink-0"
                        >
                          <Download className="h-3.5 w-3.5" />
                          {isDownloading ? 'Preparing PDF...' : 'Download Certificate (PDF)'}
                        </button>

                        <button
                          type="button"
                          onClick={() => onPrintCertificate(savedCert)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#171722] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-white/35 hover:text-white whitespace-nowrap shrink-0"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          Print Certificate
                        </button>
                      </div>
                    </div>

                    <div className="mx-auto max-w-3xl">
                      <CertificateCard certificate={savedCert} compact />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Full-Screen Certificate Modal Preview */}
      {previewCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Certificate Preview"
          className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-5xl space-y-4 rounded-2xl border border-white/15 bg-[#101016] p-4 sm:p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Award className="h-4 w-4 text-zinc-300" />
                {previewCertificate.levelName} — {previewCertificate.fullName}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(previewCertificate)}
                  disabled={downloadingLevelId === previewCertificate.levelId}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 transition hover:bg-zinc-200"
                >
                  <Download className="h-3.5 w-3.5" />
                  {downloadingLevelId === previewCertificate.levelId
                    ? 'Preparing PDF...'
                    : 'Download Certificate (PDF)'}
                </button>
                <button
                  type="button"
                  onClick={() => onPrintCertificate(previewCertificate)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#1a1a24] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:text-white"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print Certificate
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewCertificate(null)}
                  aria-label="Close certificate preview"
                  className="rounded-lg border border-white/10 bg-[#1a1a24] p-2 text-zinc-400 transition hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <CertificateCard certificate={previewCertificate} />
          </div>
        </div>
      )}

      {/* Read-Only Sample Format Preview Modal */}
      {samplePreviewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sample Certificate Format Preview"
          className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-5xl space-y-4 rounded-2xl border border-white/15 bg-[#101016] p-4 sm:p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-zinc-300" />
                <span className="text-sm font-bold text-white">
                  Sample Certificate Layout
                </span>
                <span className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                  Preview Only
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSamplePreviewOpen(false)}
                aria-label="Close sample certificate preview"
                className="rounded-lg border border-white/10 bg-[#1a1a24] p-2 text-zinc-400 transition hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <CertificateCard certificate={sampleCertificate} />

            <p className="text-center text-xs text-zinc-400">
              Complete any learning level to unlock its official certificate with your entered full name, actual dates, PDF download, and print support.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
