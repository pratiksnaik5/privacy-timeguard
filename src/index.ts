/**
 * privacy-timeguard
 * Prevent accidental API calls outside allowed time windows
 */

export { checkTime, isAllowedNow } from "./checker";
export type { TimeGuardConfig, TimeCheckResult, TimeWindow } from "./types";
