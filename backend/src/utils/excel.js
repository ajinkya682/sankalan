import ExcelJS from 'exceljs';
import { reportFieldLabels } from './reportFormat.js';

export async function buildReportsWorkbook(reports) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet('Sankalan Reports');

  sheet.columns = [
    { header: 'Center', key: 'center', width: 24 },
    { header: 'Village', key: 'village', width: 18 },
    { header: 'Block', key: 'block', width: 18 },
    { header: 'Month', key: 'month', width: 10 },
    { header: 'Year', key: 'year', width: 10 },
    { header: 'Submitted By', key: 'submittedBy', width: 20 },
    ...reportFieldLabels.flatMap(([, label]) => [
      { header: `${label} Girls`, key: `${label}-girls`, width: 16 },
      { header: `${label} Boys`, key: `${label}-boys`, width: 16 }
    ]),
    { header: 'Pregnant Women', key: 'pregnantWomen', width: 18 },
    { header: 'Lactating Mothers', key: 'lactatingMothers', width: 18 }
  ];

  reports.forEach((report) => {
    const row = {
      center: report.centerId?.name || '',
      village: report.centerId?.village || '',
      block: report.centerId?.block || '',
      month: report.month,
      year: report.year,
      submittedBy: report.submittedBy?.name || '',
      pregnantWomen: report.data.pregnantWomen,
      lactatingMothers: report.data.lactatingMothers
    };

    reportFieldLabels.forEach(([key, label]) => {
      row[`${label}-girls`] = report.data[key].girls;
      row[`${label}-boys`] = report.data[key].boys;
    });

    sheet.addRow(row);
  });

  return workbook;
}
