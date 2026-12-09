import type { ServiceRequest } from './types';

export type CategorySummary = {
  count: number;
  totalHours: number;
  averageHours: number;
};

export function buildCategoryReport(
  valid: readonly ServiceRequest[]
): Record<string, CategorySummary> {

  const report: Record<string, CategorySummary> =
    Object.create(null);

  for (const request of valid) {

    const category = request.category;

    if (!report[category]) {
      report[category] = {
        count: 0,
        totalHours: 0,
        averageHours: 0
      };
    }

    report[category].count++;
    report[category].totalHours += request.hoursOpen;
  }

  for (const group of Object.values(report)) {
    group.averageHours = group.totalHours / group.count;
  }

  return report;
}

export function printCategoryReport(
  report: Record<string, CategorySummary>
): void {

  console.log('\n=== CATEGORY REPORT ===');

  for (const [category, group] of Object.entries(report)) {
    console.log(
      `${category} | ` +
      `Requests: ${group.count} | ` +
      `Average hours open: ${group.averageHours.toFixed(2)}h`
    );
  }
}