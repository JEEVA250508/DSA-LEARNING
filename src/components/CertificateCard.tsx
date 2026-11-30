import { LevelCertificateRecord } from '../types/dsa';
import { formatCertificateDate } from '../utils/certificatePdf';

interface CertificateCardProps {
  certificate: LevelCertificateRecord;
  compact?: boolean;
  forPrint?: boolean;
}

export default function CertificateCard({
  certificate,
  compact = false,
  forPrint = false,
}: CertificateCardProps) {
  const startDateFormatted = formatCertificateDate(certificate.startDate);
  const completionDateFormatted = formatCertificateDate(certificate.completionDate);
  const nameLength = certificate.fullName.trim().length;

  const recipientNameSizeClass = forPrint
    ? nameLength > 28
      ? 'text-3xl'
      : nameLength > 20
      ? 'text-4xl'
      : 'text-5xl'
    : compact
    ? nameLength > 28
      ? 'text-lg sm:text-2xl'
      : nameLength > 20
      ? 'text-xl sm:text-2xl'
      : 'text-2xl sm:text-3xl'
    : nameLength > 28
    ? 'text-xl sm:text-3xl'
    : nameLength > 20
    ? 'text-2xl sm:text-4xl'
    : 'text-3xl sm:text-4xl';

  return (
    <div
      className={`relative w-full overflow-hidden bg-white text-slate-900 select-none ${
        forPrint
          ? 'h-[210mm] w-[297mm] p-9'
          : 'aspect-[297/210] rounded-lg p-3 sm:p-6 shadow-[0_18px_45px_-16px_rgba(0,0,0,0.55)]'
      }`}
      style={{
        backgroundColor: '#ffffff',
        color: '#0f172a',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      {/* Thin Outer Navy Border */}
      <div className="flex h-full w-full flex-col border-[1.5px] border-slate-900 p-1.5 sm:p-2">
        {/* Thin Inner Grey Border */}
        <div
          className={`flex h-full w-full flex-col items-center justify-between border border-slate-300 text-center ${
            forPrint ? 'px-16 py-12' : 'px-4 py-5 sm:px-12 sm:py-8'
          }`}
        >
          {/* Main Heading */}
          <div className="flex flex-col items-center">
            <h2
              className={`font-bold uppercase tracking-[0.12em] text-slate-900 ${
                forPrint
                  ? 'text-[34px]'
                  : compact
                  ? 'text-base sm:text-2xl'
                  : 'text-lg sm:text-3xl'
              }`}
              style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
            >
              CERTIFICATE OF COMPLETION
            </h2>
            <div className="mt-2 h-[1.5px] w-32 bg-slate-800 sm:mt-3 sm:w-56" />
          </div>

          {/* Recipient & Course Info */}
          <div className="flex w-full max-w-2xl flex-col items-center">
            <p
              className={`text-slate-600 ${
                forPrint ? 'text-base' : compact ? 'text-[11px] sm:text-sm' : 'text-xs sm:text-base'
              }`}
            >
              This certificate is awarded to
            </p>

            <div
              className={`mt-2 max-w-full break-words px-3 font-bold text-slate-950 sm:mt-3 ${recipientNameSizeClass}`}
              style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
            >
              {certificate.fullName}
            </div>

            <div className="mt-2 h-px w-48 bg-slate-300 sm:mt-3 sm:w-80" />

            <p
              className={`mt-3 text-slate-600 sm:mt-4 ${
                forPrint ? 'text-base' : compact ? 'text-[11px] sm:text-sm' : 'text-xs sm:text-base'
              }`}
            >
              For successfully completing:
            </p>

            <div
              className={`mt-1 font-bold text-slate-900 sm:mt-1.5 ${
                forPrint ? 'text-2xl' : compact ? 'text-sm sm:text-xl' : 'text-base sm:text-2xl'
              }`}
              style={{ fontFamily: 'Georgia, "Times New Roman", Times, serif' }}
            >
              {certificate.courseName}
            </div>

            <div
              className={`mt-2 text-slate-800 sm:mt-3 ${
                forPrint ? 'text-base' : compact ? 'text-xs sm:text-sm' : 'text-xs sm:text-base'
              }`}
            >
              <span className="font-semibold text-slate-900">Level:</span>{' '}
              <span className="font-semibold text-slate-900">{certificate.levelName}</span>
            </div>
          </div>

          {/* Actual Start & Completion Dates + Small Certificate ID */}
          <div className="w-full max-w-xl space-y-4 sm:space-y-5">
            <div className="grid grid-cols-2 gap-6 sm:gap-12">
              <div className="flex flex-col items-center">
                <div className="h-px w-full max-w-[180px] bg-slate-300" />
                <div
                  className={`mt-1.5 font-semibold uppercase tracking-wider text-slate-600 ${
                    forPrint ? 'text-xs' : 'text-[9px] sm:text-[11px]'
                  }`}
                >
                  Start Date
                </div>
                <div
                  className={`mt-0.5 font-medium text-slate-900 ${
                    forPrint ? 'text-sm' : compact ? 'text-[10px] sm:text-xs' : 'text-xs sm:text-sm'
                  }`}
                >
                  {startDateFormatted}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="h-px w-full max-w-[180px] bg-slate-300" />
                <div
                  className={`mt-1.5 font-semibold uppercase tracking-wider text-slate-600 ${
                    forPrint ? 'text-xs' : 'text-[9px] sm:text-[11px]'
                  }`}
                >
                  Completion Date
                </div>
                <div
                  className={`mt-0.5 font-medium text-slate-900 ${
                    forPrint ? 'text-sm' : compact ? 'text-[10px] sm:text-xs' : 'text-xs sm:text-sm'
                  }`}
                >
                  {completionDateFormatted}
                </div>
              </div>
            </div>

            <div
              className={`text-slate-500 ${
                forPrint ? 'text-[11px]' : 'text-[9px] sm:text-[11px]'
              }`}
            >
              Certificate ID: {certificate.certificateId}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
