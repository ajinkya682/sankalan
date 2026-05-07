export const reportFieldLabels = [
  ['age0To6Months', '0 to 6 months'],
  ['age7To12Months', '7 to 12 months'],
  ['age1To3Years', '1 to 3 years'],
  ['age3To5Years', '3 to 5 years'],
  ['age5To6Years', '5 to 6 years']
];

export function computeTotals(report) {
  let girls = 0;
  let boys = 0;

  for (const [key] of reportFieldLabels) {
    girls += report.data[key].girls;
    boys += report.data[key].boys;
  }

  return {
    girls,
    boys,
    pregnantWomen: report.data.pregnantWomen,
    lactatingMothers: report.data.lactatingMothers,
    total: girls + boys + report.data.pregnantWomen + report.data.lactatingMothers
  };
}
