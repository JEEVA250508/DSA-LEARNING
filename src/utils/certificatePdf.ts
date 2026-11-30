import { jsPDF } from 'jspdf';
import { LevelCertificateRecord } from '../types/dsa';

export function formatCertificateDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function fitTextWidth(
  pdf: jsPDF,
  text: string,
  maxWidthMm: number,
  maxSizePt: number,
  minSizePt: number,
): number {
  let size = maxSizePt;
  while (size > minSizePt) {
    pdf.setFontSize(size);
    if (pdf.getTextWidth(text) <= maxWidthMm) {
      return size;
    }
    size -= 1;
  }
  return minSizePt;
}

/**
 * Generates a pure white, professional A4 landscape (297mm x 210mm) academic certificate PDF
 * with thin navy and grey borders, classic serif typography, and exact course/level dates.
 */
export async function downloadCertificatePdf(
  certificate: LevelCertificateRecord,
): Promise<void> {
  const pageWidth = 297;
  const pageHeight = 210;
  const centerX = pageWidth / 2;

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  // 1. Pure white background
  pdf.setFillColor(255, 255, 255);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  // 2. Thin, elegant navy outer border and grey inner hairline border
  pdf.setDrawColor(15, 23, 42); // Dark navy (#0f172a)
  pdf.setLineWidth(0.7);
  pdf.rect(12, 12, pageWidth - 24, pageHeight - 24);

  pdf.setDrawColor(148, 163, 184); // Subtle slate grey (#94a3b8)
  pdf.setLineWidth(0.3);
  pdf.rect(15.5, 15.5, pageWidth - 31, pageHeight - 31);

  // 3. Heading: CERTIFICATE OF COMPLETION (professional serif)
  pdf.setTextColor(15, 23, 42);
  pdf.setFont('times', 'bold');
  pdf.setFontSize(30);
  pdf.text('CERTIFICATE OF COMPLETION', centerX, 42, { align: 'center' });

  // Thin elegant divider beneath main title
  pdf.setDrawColor(30, 58, 95);
  pdf.setLineWidth(0.45);
  pdf.line(centerX - 52, 48, centerX + 52, 48);

  // 4. Presentation line
  pdf.setTextColor(71, 85, 105);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(13);
  pdf.text('This certificate is awarded to', centerX, 66, { align: 'center' });

  // 5. User Entered Name (auto-fitted cleanly to avoid overflow)
  const displayName = certificate.fullName.trim();
  pdf.setTextColor(15, 23, 42);
  pdf.setFont('times', 'bold');
  const fittedNameSize = fitTextWidth(pdf, displayName, 220, 32, 16);
  pdf.setFontSize(fittedNameSize);
  pdf.text(displayName, centerX, 85, { align: 'center' });

  // Underline below recipient name
  pdf.setDrawColor(203, 213, 225);
  pdf.setLineWidth(0.4);
  pdf.line(centerX - 75, 91, centerX + 75, 91);

  // 6. Course completion statement
  pdf.setTextColor(71, 85, 105);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(12.5);
  pdf.text('For successfully completing:', centerX, 107, { align: 'center' });

  pdf.setTextColor(15, 23, 42);
  pdf.setFont('times', 'bold');
  const fittedCourseSize = fitTextWidth(pdf, certificate.courseName, 230, 21, 14);
  pdf.setFontSize(fittedCourseSize);
  pdf.text(certificate.courseName, centerX, 119, { align: 'center' });

  // 7. Level & Dates Section (centered clean academic layout)
  pdf.setTextColor(15, 23, 42);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(13);
  pdf.text(`Level: ${certificate.levelName}`, centerX, 134, { align: 'center' });

  const startDateText = formatCertificateDate(certificate.startDate);
  const completionDateText = formatCertificateDate(certificate.completionDate);

  // Two symmetric date blocks with generous whitespace
  const leftColX = centerX - 48;
  const rightColX = centerX + 48;

  pdf.setDrawColor(203, 213, 225);
  pdf.setLineWidth(0.35);
  pdf.line(leftColX - 32, 152, leftColX + 32, 152);
  pdf.line(rightColX - 32, 152, rightColX + 32, 152);

  pdf.setTextColor(71, 85, 105);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9.5);
  pdf.text('START DATE', leftColX, 159, { align: 'center' });
  pdf.text('COMPLETION DATE', rightColX, 159, { align: 'center' });

  pdf.setTextColor(15, 23, 42);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(11.5);
  pdf.text(startDateText, leftColX, 166, { align: 'center' });
  pdf.text(completionDateText, rightColX, 166, { align: 'center' });

  // 8. Small Certificate ID at the bottom
  pdf.setTextColor(100, 116, 139);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.text(`Certificate ID: ${certificate.certificateId}`, centerX, 187, {
    align: 'center',
  });

  const safeNameSlug =
    displayName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'learner';
  const safeLevelSlug = certificate.levelId.toLowerCase();

  pdf.save(`DSA-Certificate-${safeLevelSlug}-${safeNameSlug}.pdf`);
}
