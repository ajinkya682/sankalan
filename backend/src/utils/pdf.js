import PDFDocument from 'pdfkit';
import { computeTotals, reportFieldLabels } from './reportFormat.js';

export function buildReportsPdf(reports) {
  const doc = new PDFDocument({ margin: 40, size: 'A4' });

  doc.fontSize(18).text('Sankalan Monthly Reports', { align: 'center' });
  doc.moveDown();

  reports.forEach((report, index) => {
    if (index > 0) {
      doc.addPage();
    }

    const totals = computeTotals(report);

    doc.fontSize(14).text(`Center: ${report.centerId?.name || '-'}`);
    doc.fontSize(11).text(`Village: ${report.centerId?.village || '-'}`);
    doc.text(`Block: ${report.centerId?.block || '-'}`);
    doc.text(`Month: ${report.month}`);
    doc.text(`Year: ${report.year}`);
    doc.text(`Submitted by: ${report.submittedBy?.name || '-'}`);
    doc.moveDown();

    for (const [key, label] of reportFieldLabels) {
      doc.text(`${label}: Girls ${report.data[key].girls} | Boys ${report.data[key].boys}`);
    }

    doc.moveDown(0.5);
    doc.text(`Pregnant Women: ${report.data.pregnantWomen}`);
    doc.text(`Lactating Mothers: ${report.data.lactatingMothers}`);
    doc.text(`Total Count: ${totals.total}`);
  });

  doc.end();
  return doc;
}
