import { Tracker } from '@/types/events';

/* When a shipment's carrier page is looked at again without anyone asking.
   A tracker is checked once when it is started; after that nothing moved
   unless someone pressed Refresh on the dashboard, so a parcel could go
   from "label created" to "delivered" without a single notification. Every
   undelivered tracker is now re-checked on a schedule:

     - every STATUS_CHECK_INTERVAL_MINUTES (default 2 hours) after its last
       check;
     - twice as long after each check in a row that failed (2h, 4h, 8h, at
       most 16h), so a carrier page that cannot be read is not hammered;
     - until it is delivered, or until STATUS_CHECK_GIVE_UP_DAYS (default
       40) after tracking started. A shipment still undelivered by then is
       given up on: the checks stop and the account is told so, by email
       and push, like any other change.

   Pressing Refresh still checks at once, whatever the schedule says, and
   keeps working after a tracker has been given up on. */

export interface StatusCheckPolicy {
  intervalMs: number;
  giveUpAfterMs: number;
}

const MAX_BACKOFF_DOUBLINGS = 3;
const DAY_MS = 86_400_000;

function positiveNumber(value: string | undefined, fallback: number): number {
  const parsed = Number.parseFloat(value ?? '');
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function getStatusCheckPolicy(): StatusCheckPolicy {
  return {
    intervalMs: positiveNumber(process.env.STATUS_CHECK_INTERVAL_MINUTES, 120) * 60_000,
    giveUpAfterMs: positiveNumber(process.env.STATUS_CHECK_GIVE_UP_DAYS, 40) * DAY_MS
  };
}

// The give-up period as the whole number of days told to the user
export function giveUpAfterDays(policy: StatusCheckPolicy): number {
  return Math.max(1, Math.round(policy.giveUpAfterMs / DAY_MS));
}

function pastGiveUpAge(tracker: Tracker, now: number, policy: StatusCheckPolicy): boolean {
  return now - tracker.startedAt >= policy.giveUpAfterMs;
}

export function nextStatusCheckAt(tracker: Tracker, policy: StatusCheckPolicy): number {
  const doublings = Math.min(tracker.consecutiveCheckErrors, MAX_BACKOFF_DOUBLINGS);
  return (tracker.lastCheckedAt ?? tracker.startedAt) + policy.intervalMs * 2 ** doublings;
}

export function isDueForStatusCheck(tracker: Tracker, now: number, policy: StatusCheckPolicy): boolean {
  if (tracker.deliveredOnDate !== null || tracker.givenUp !== null || tracker.refreshRequested !== null) {
    return false;
  }
  if (pastGiveUpAge(tracker, now, policy)) {
    return false;
  }
  return now >= nextStatusCheckAt(tracker, policy);
}

/* Still undelivered at the end of the give-up period, and not already
   given up on. A check that is in flight is allowed to finish first: it
   may be the one that finds the parcel delivered. */
export function shouldGiveUp(tracker: Tracker, now: number, policy: StatusCheckPolicy): boolean {
  if (tracker.deliveredOnDate !== null || tracker.givenUp !== null || tracker.refreshRequested !== null) {
    return false;
  }
  return pastGiveUpAge(tracker, now, policy);
}
