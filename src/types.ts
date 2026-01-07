/**
 * Represents a time window with start and end times
 */
export interface TimeWindow {
  /** Start time in HH:MM format (24-hour) */
  start: string;
  /** End time in HH:MM format (24-hour) */
  end: string;
}

/**
 * Configuration for time checking
 */
export interface TimeGuardConfig {
  /** IANA timezone (e.g., "Asia/Kolkata", "America/New_York") */
  timezone: string;
  /** Array of allowed time windows */
  allowed: TimeWindow[];
  /** Optional: Custom date to check against (defaults to current date) */
  currentDate?: Date;
}

/**
 * Result of time checking
 */
export interface TimeCheckResult {
  /** Whether the current time is allowed */
  allowed: boolean;
  /** Reason for the result */
  reason: string;
  /** The timezone used for checking */
  timezone: string;
  /** Current time in the specified timezone (HH:MM format) */
  currentTime: string;
  /** Next allowed window if currently blocked */
  nextWindow?: TimeWindow;
}

/**
 * Parsed time representation
 */
export interface ParsedTime {
  hours: number;
  minutes: number;
}
