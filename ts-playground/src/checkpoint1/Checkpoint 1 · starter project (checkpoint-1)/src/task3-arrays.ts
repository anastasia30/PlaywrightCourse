// TASK 3 · Arrays (sessions 9-10, 13)                       20 points
// Run only these tests:  npx vitest run task3

import type { RequestStatus, ServiceRequest } from './types';

/**
 * Returns only the requests that are NOT 'Resolved'.
 * Hint: requests.filter((r) => ...)
 */
export function openRequests(requests: ServiceRequest[]): ServiceRequest[] {
  let openRequestsList: ServiceRequest[] = [];
  openRequestsList = requests.filter((r) => (r.status != 'Resolved'));
  return openRequestsList;

}

/**
 * Returns the titles of all requests, in the same order.
 * Hint: requests.map((r) => ...)
 */
export function titles(requests: ServiceRequest[]): string[] {
  let requestsTitles = requests.map((r) => (r.title));
  return requestsTitles;
}

/**
 * Counts how many requests there are in each status.
 *   Example result: { Submitted: 2, InProgress: 1, Resolved: 0 }
 * All three statuses must always be present, even with 0.
 *
 * Hint: start with  const counts = { Submitted: 0, InProgress: 0, Resolved: 0 };
 *       then loop with  for (const r of requests) { counts[r.status]++; }
 */
export function countByStatus(requests: ServiceRequest[]): Record<RequestStatus, number> {
  const counts = { Submitted: 0, InProgress: 0, Resolved: 0 };
  for (const r of requests) {
    if (r.status === 'Submitted') {
      counts[r.status]++;
    }
    if (r.status === 'InProgress') {
      counts[r.status]++;
    }
    else if (r.status === 'Resolved') {
      counts[r.status]++;
    }
  }
  return counts;
}
