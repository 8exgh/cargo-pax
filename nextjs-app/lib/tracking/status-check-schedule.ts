import { Tracker } from '@/types/events';

/* When a shipment's carrier page is looked at again without anyone asking.
   A tracker is checked once when it is started; after that nothing moved
   unless someone pressed Refresh on the dashboard, so a parcel could go
   from "label created" to "delivered" without a single notification. Every
   undelivered tracker is now re-checked on a schedule:

     - once a day (STATUS_CHECK_INTERVAL_MINUTES after its last check);
     - every hour (STATUS_CHECK_DELIVERY_DAY_INTERVAL_MINUTES) on the day
       it is expected to be delivered, which is when "out for delivery"
       and "delivered" are worth hearing about promptly;
     - sooner than a day after a check that failed, so one unreadable page
       does not cost a day: 2h, 4h, 8h, 16h after each failure in a row,
       then back to once a day, so a page that never loads is not hammered;
     - until it is delivered, or until STATUS_CHECK_GIVE_UP_DAYS (default
       40) after tracking started. A shipment still undelivered by then is
       given up on: the checks stop and the account is told so, by email
       and push, like any other change.

   Pressing Refresh still checks at once, whatever the schedule says, and
   keeps working after a tracker has been given up on. */

export interface StatusCheckPolicy {
  // Between checks on an ordinary day
  intervalMs: number;
  // Between checks on the expected delivery day
  deliveryDayIntervalMs: number;
  giveUpAfterMs: number;
}

const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;

/* Carriers give the delivery date as a bare calendar day in the
   destination's time, and no time zone is stored with it. The day is
   taken to run from 08:00 UTC to 08:00 UTC the next morning: midnight to
   midnight Pacific, 03:00 to 03:00 Eastern, so it covers the hours a
   courier is on the road anywhere in Canada and the US without spending
   hourly checks on the night before. */
const DELIVERY_DAY_STARTS_AT_UTC_HOUR = 8;

function positiveNumber(value: string | undefined, fallback: number): number {
  const parsed = Number.parseFloat(value ?? '');
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function getStatusCheckPolicy(): StatusCheckPolicy {
  return {
    intervalMs: positiveNumber(process.env.STATUS_CHECK_INTERVAL_MINUTES, 1440) * 60_000,
    deliveryDayIntervalMs: positiveNumber(process.env.STATUS_CHECK_DELIVERY_DAY_INTERVAL_MINUTES, 60) * 60_000,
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

function fallsOnDeliveryDay(date: string | null, now: number): boolean {
  if (!date) {
    return false;
  }
  const midnightUtc = Date.parse(`${date}T00:00:00Z`);
  if (Number.isNaN(midnightUtc)) {
    return false;
  }
  const start = midnightUtc + DELIVERY_DAY_STARTS_AT_UTC_HOUR * HOUR_MS;
  return now >= start && now < start + DAY_MS;
}

/* Today is the day the carrier estimates delivery, or the day the parcel
   went out for delivery (which is the same promise, and some carrier pages
   state it without an estimate). */
export function isExpectedDeliveryDay(tracker: Tracker, now: number): boolean {
  return fallsOnDeliveryDay(tracker.estimatedDeliveryDate, now) || fallsOnDeliveryDay(tracker.outForDeliveryDate, now);
}

export function statusCheckIntervalMs(tracker: Tracker, now: number, policy: StatusCheckPolicy): number {
  // The delivery-day pace is never slower than the ordinary one
  const fastMs = Math.min(policy.deliveryDayIntervalMs, policy.intervalMs);
  if (tracker.consecutiveCheckErrors > 0) {
    // Retry sooner than a day, doubling after each failure up to the ordinary pace
    const doublings = Math.min(tracker.consecutiveCheckErrors, 30);
    return Math.min(fastMs * 2 ** doublings, policy.intervalMs);
  }
  return isExpectedDeliveryDay(tracker, now) ? fastMs : policy.intervalMs;
}

export function nextStatusCheckAt(tracker: Tracker, now: number, policy: StatusCheckPolicy): number {
  return (tracker.lastCheckedAt ?? tracker.startedAt) + statusCheckIntervalMs(tracker, now, policy);
}

export function isDueForStatusCheck(tracker: Tracker, now: number, policy: StatusCheckPolicy): boolean {
  if (tracker.deliveredOnDate !== null || tracker.givenUp !== null || tracker.refreshRequested !== null) {
    return false;
  }
  if (pastGiveUpAge(tracker, now, policy)) {
    return false;
  }
  return now >= nextStatusCheckAt(tracker, now, policy);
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
