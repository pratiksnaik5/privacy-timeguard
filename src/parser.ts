import type { ParsedTime } from "./types";

/**
 * Parse a time string in HH:MM format to hours and minutes
 * @param timeStr Time string in HH:MM format
 * @returns Parsed time object
 * @throws Error if time format is invalid
 */
export function parseTime(timeStr: string): ParsedTime {
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):([0-5][0-9])$/;
  const match = timeStr.trim().match(timeRegex);

  if (!match) {
    throw new Error(
      `Invalid time format: "${timeStr}". Expected HH:MM format (e.g., "09:00", "18:30")`
    );
  }

  const hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);

  return { hours, minutes };
}

/**
 * Convert ParsedTime to minutes since midnight
 * @param time Parsed time object
 * @returns Total minutes since midnight
 */
export function timeToMinutes(time: ParsedTime): number {
  return time.hours * 60 + time.minutes;
}

/**
 * Get current time in a specific timezone
 * @param timezone IANA timezone string
 * @param date Optional date to check (defaults to now)
 * @returns Time string in HH:MM format
 */
export function getCurrentTimeInTimezone(
  timezone: string,
  date: Date = new Date()
): string {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    return formatter.format(date);
  } catch (error) {
    throw new Error(
      `Invalid timezone: "${timezone}". Please use IANA timezone format (e.g., "Asia/Kolkata", "America/New_York")`
    );
  }
}

/**
 * Validate timezone string
 * @param timezone IANA timezone string
 * @returns true if valid, false otherwise
 */
export function isValidTimezone(timezone: string): boolean {
  try {
    Intl.DateTimeFormat(undefined, { timeZone: timezone });
    return true;
  } catch {
    return false;
  }
}
