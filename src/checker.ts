import type { TimeGuardConfig, TimeCheckResult, TimeWindow } from "./types";
import {
  parseTime,
  timeToMinutes,
  getCurrentTimeInTimezone,
  isValidTimezone,
} from "./parser";

/**
 * Check if current time falls within allowed windows
 * @param config Time guard configuration
 * @returns Result indicating whether time is allowed
 */
export function checkTime(config: TimeGuardConfig): TimeCheckResult {
  // Validate timezone
  if (!isValidTimezone(config.timezone)) {
    throw new Error(
      `Invalid timezone: "${config.timezone}". Please use IANA timezone format (e.g., "Asia/Kolkata", "America/New_York")`
    );
  }

  // Validate allowed windows
  if (!config.allowed || config.allowed.length === 0) {
    throw new Error("At least one allowed time window must be specified");
  }

  // Get current time in the specified timezone
  const currentTimeStr = getCurrentTimeInTimezone(
    config.timezone,
    config.currentDate
  );
  const currentTime = parseTime(currentTimeStr);
  const currentMinutes = timeToMinutes(currentTime);

  // Check each allowed window
  for (const window of config.allowed) {
    if (isTimeInWindow(currentMinutes, window)) {
      return {
        allowed: true,
        reason: `Current time ${currentTimeStr} is within allowed window ${window.start}-${window.end}`,
        timezone: config.timezone,
        currentTime: currentTimeStr,
      };
    }
  }

  // Not in any allowed window - find next window
  const nextWindow = findNextWindow(currentMinutes, config.allowed);

  return {
    allowed: false,
    reason: `Current time ${currentTimeStr} is outside allowed windows`,
    timezone: config.timezone,
    currentTime: currentTimeStr,
    nextWindow,
  };
}

/**
 * Check if current time is in an allowed window (simple boolean)
 * @param config Time guard configuration
 * @returns true if allowed, false otherwise
 */
export function isAllowedNow(config: TimeGuardConfig): boolean {
  return checkTime(config).allowed;
}

/**
 * Check if a time (in minutes) falls within a time window
 * Handles overnight ranges (e.g., 22:00-06:00)
 */
function isTimeInWindow(currentMinutes: number, window: TimeWindow): boolean {
  const start = timeToMinutes(parseTime(window.start));
  const end = timeToMinutes(parseTime(window.end));

  if (start <= end) {
    // Normal range (e.g., 09:00-18:00)
    return currentMinutes >= start && currentMinutes <= end;
  } else {
    // Overnight range (e.g., 22:00-06:00)
    return currentMinutes >= start || currentMinutes <= end;
  }
}

/**
 * Find the next allowed window after current time
 */
function findNextWindow(
  currentMinutes: number,
  windows: TimeWindow[]
): TimeWindow | undefined {
  let nextWindow: TimeWindow | undefined;
  let minDiff = Infinity;

  for (const window of windows) {
    const start = timeToMinutes(parseTime(window.start));
    let diff: number;

    if (start > currentMinutes) {
      // Window is later today
      diff = start - currentMinutes;
    } else {
      // Window is tomorrow
      diff = 1440 - currentMinutes + start; // 1440 = minutes in a day
    }

    if (diff < minDiff) {
      minDiff = diff;
      nextWindow = window;
    }
  }

  return nextWindow;
}
