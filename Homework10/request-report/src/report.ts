import type { InvalidEntry, Report, ServiceRequest } from './types';
import { slaHours, overdueHours } from './sla';
import { STATUSES } from './types';

// Group the valid requests by status. Inside each group, overdue requests come first.
// Do not mutate the input array.
export function buildReport(valid: readonly ServiceRequest[]): Report {

  const report: Report = {
    Submitted: [],
    'In Review': [],
    Resolved: []
  };

  for (const request of valid) {
    report[request.status].push({
      request: request,
      slaHours: slaHours(request.priority),
      overdueHours: overdueHours(request)
    });
  }

  // for (const group of Object.values(report)) {
  //   group.sort((a, b) => b.overdueHours - a.overdueHours);
  // }

  for (const status of STATUSES) {
    const group = report[status];

    group.sort((a, b) => b.overdueHours - a.overdueHours);
  }

  return report;
}

// Print every status group with its requests, then the invalid items with index, field and message.
export function printReport(
  report: Report,
  invalid: readonly InvalidEntry[]
): void {

  console.log('\n=== SERVICE REQUEST REPORT ===');

  for (const [status, group] of Object.entries(report)) {

    console.log(`\n${status} (${group.length})`);

    for (const line of group) {

      const request = line.request;

      const overdue = line.overdueHours > 0
        ? `OVERDUE by ${line.overdueHours}h`
        : 'No overdue';

      console.log(
        `REQ-${request.id} [P${request.priority}] ` +
        `${request.title} (${request.category}) | ` +
        `Open: ${request.hoursOpen}h | ` +
        `SLA: ${line.slaHours}h | ${overdue}`
      );
    }
  }

  console.log(`\n=== INVALID ENTRIES (${invalid.length}) ===`);

  if (invalid.length === 0) {
    console.log('No invalid entries.');
  } else {
    for (const entry of invalid) {
      console.log(
        `Index: ${entry.index} | ` +
        `Field: ${entry.field} | ` +
        `Error: ${entry.message}`
      );
    }
  }
}
