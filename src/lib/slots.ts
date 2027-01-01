export type SlotDay = "today" | "tomorrow";

export interface DynamicTimeSlot {
  id: string;
  dateKey: string;
  dateLabel: string;
  startMinutes: number;
  endMinutes: number;
  label: string;
  available: number;
}

const OPEN_MINUTES = 8 * 60; // 8:00 AM
const LUNCH_START_MINUTES = 13 * 60; // 1:00 PM
const LUNCH_END_MINUTES = 14 * 60; // 2:00 PM
const CLOSE_MINUTES = 17 * 60; // 5:00 PM
const SLOT_STEP_MINUTES = 5;

export function getDateForDay(day: SlotDay, now: Date = new Date()): Date {
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (day === "tomorrow") {
    target.setDate(target.getDate() + 1);
  }
  return target;
}

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatShortDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function formatCurrentTime(now: Date): string {
  return now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function formatMinutes(totalMinutes: number): string {
  const hours24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(mins).padStart(2, "0")} ${period}`;
}

/**
 * Deterministic mock availability (4..15) so slot counts stay consistent
 * per office, date, and time without fluctuating randomly on re-renders.
 */
function deterministicAvailability(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return 4 + (Math.abs(hash) % 12);
}

/**
 * Generates real-time 5-minute time slots between 8:00 AM and 5:00 PM
 * (skipping the 1:00 PM – 2:00 PM lunch break).
 * For "today", only returns slots starting strictly after the current time.
 */
export function generateTimeSlotsForDay(
  officeId: string,
  day: SlotDay,
  now: Date = new Date()
): DynamicTimeSlot[] {
  const targetDate = getDateForDay(day, now);
  const dateKey = formatDateKey(targetDate);
  const dateLabel = formatLongDate(targetDate);

  let startCursor = OPEN_MINUTES;

  if (day === "today") {
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    // Round up to the next 5-minute mark strictly after current time
    const nextFive =
      (Math.floor(currentMinutes / SLOT_STEP_MINUTES) + 1) * SLOT_STEP_MINUTES;
    startCursor = Math.max(OPEN_MINUTES, nextFive);
  }

  const slots: DynamicTimeSlot[] = [];

  for (
    let start = startCursor;
    start + SLOT_STEP_MINUTES <= CLOSE_MINUTES;
    start += SLOT_STEP_MINUTES
  ) {
    // Skip lunch break (1:00 PM – 2:00 PM)
    if (start >= LUNCH_START_MINUTES && start < LUNCH_END_MINUTES) {
      continue;
    }

    const end = start + SLOT_STEP_MINUTES;
    const id = `${dateKey}-${start}`;
    slots.push({
      id,
      dateKey,
      dateLabel,
      startMinutes: start,
      endMinutes: end,
      label: `${formatMinutes(start)} - ${formatMinutes(end)}`,
      available: deterministicAvailability(`${officeId}::${id}`),
    });
  }

  return slots;
}

export function getSlotDayFromDateKey(
  dateKey: string | undefined,
  now: Date = new Date()
): SlotDay {
  if (!dateKey) return "today";
  const tomorrowKey = formatDateKey(getDateForDay("tomorrow", now));
  return dateKey === tomorrowKey ? "tomorrow" : "today";
}
