import type { ServiceRequest } from './types';

// SLA rules: priority 1 → 4 hours, priority 2-3 → 24 hours, priority 4-5 → 72 hours.
// Resolved requests are never overdue.
// Tip: no magic numbers. Give every number a name.

const SLA_CRITICAL = 4;
const SLA_STANDARD = 24;
const SLA_LOW = 72;

export function slaHours(priority: number): number {
  if (!Number.isInteger(priority) || priority < 1 || priority > 5) {
    throw new Error(`Bad priority: ${priority}`);
  }

  if (priority === 1) {
    return SLA_CRITICAL;
  }

  if (priority <= 3) {
    return SLA_STANDARD;
  }

  return SLA_LOW;
}

// How many hours past its SLA the request is (0 when on time or resolved)
export function overdueHours(r: ServiceRequest): number {
  if (r.status === 'Resolved') {
    return 0;
  }

  const sla = slaHours(r.priority);

  return Math.max(0, r.hoursOpen - sla);
}
