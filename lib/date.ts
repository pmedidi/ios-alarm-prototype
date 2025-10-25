/**
 * Date and time utility functions
 */

/**
 * Format a date as YYYY-MM-DD (ISO date string)
 */
export function formatDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Format a time as HH:MM in 24h format
 */
export function formatTime(date: Date): string {
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}

/**
 * Parse HH:MM string to { hours, minutes }
 */
export function parseTime(timeStr: string): { hours: number; minutes: number } {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return { hours: hours || 0, minutes: minutes || 0 };
}

/**
 * Get the next occurrence of a specific day of week
 * @param dayOfWeek 0 (Sunday) - 6 (Saturday)
 */
export function getNextDayOfWeek(dayOfWeek: number): Date {
  const today = new Date();
  const resultDate = new Date(today);
  resultDate.setDate(today.getDate() + ((7 + dayOfWeek - today.getDay()) % 7 || 7));
  resultDate.setHours(0, 0, 0, 0);
  return resultDate;
}

/**
 * Get next Tuesday
 */
export function getNextTuesday(): Date {
  return getNextDayOfWeek(2); // Tuesday = 2
}

/**
 * Add days to a date
 */
export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

/**
 * Format date as a friendly chip label (e.g., "Tue, Oct 28")
 */
export function formatDateChip(dateISO: string): string {
  try {
    const date = new Date(dateISO + 'T00:00:00');
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  } catch {
    return dateISO;
  }
}

/**
 * Check if a date is today
 */
export function isToday(dateISO: string): boolean {
  const today = formatDateISO(new Date());
  return dateISO === today;
}

/**
 * Format time in 12h format for display (e.g., "7:00 AM")
 */
export function formatTime12h(timeStr: string): string {
  const { hours, minutes } = parseTime(timeStr);
  const period = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  return `${hours12}:${String(minutes).padStart(2, '0')} ${period}`;
}

/**
 * Get current time in HH:MM format
 */
export function getCurrentTime(): string {
  return formatTime(new Date());
}

/**
 * Get current date in YYYY-MM-DD format
 */
export function getCurrentDate(): string {
  return formatDateISO(new Date());
}
