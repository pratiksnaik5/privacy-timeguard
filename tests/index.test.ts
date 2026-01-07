import { describe, it, expect } from "vitest";
import { checkTime, isAllowedNow } from "../src";

describe("privacy-timeguard", () => {
  describe("isAllowedNow", () => {
    it("should return true when time is within allowed window", () => {
      // Create a date at 10:00 AM
      const testDate = new Date("2026-01-07T10:00:00Z");

      const result = isAllowedNow({
        timezone: "UTC",
        allowed: [{ start: "09:00", end: "18:00" }],
        currentDate: testDate,
      });

      expect(result).toBe(true);
    });

    it("should return false when time is outside allowed window", () => {
      // Create a date at 8:00 AM
      const testDate = new Date("2026-01-07T08:00:00Z");

      const result = isAllowedNow({
        timezone: "UTC",
        allowed: [{ start: "09:00", end: "18:00" }],
        currentDate: testDate,
      });

      expect(result).toBe(false);
    });

    it("should handle multiple allowed windows", () => {
      // Create a date at 14:00 (2:00 PM)
      const testDate = new Date("2026-01-07T14:00:00Z");

      const result = isAllowedNow({
        timezone: "UTC",
        allowed: [
          { start: "09:00", end: "12:00" },
          { start: "14:00", end: "18:00" },
        ],
        currentDate: testDate,
      });

      expect(result).toBe(true);
    });

    it("should handle overnight ranges", () => {
      // Create a date at 23:00 (11:00 PM)
      const testDate = new Date("2026-01-07T23:00:00Z");

      const result = isAllowedNow({
        timezone: "UTC",
        allowed: [{ start: "22:00", end: "06:00" }],
        currentDate: testDate,
      });

      expect(result).toBe(true);
    });

    it("should handle overnight ranges - early morning", () => {
      // Create a date at 03:00 (3:00 AM)
      const testDate = new Date("2026-01-07T03:00:00Z");

      const result = isAllowedNow({
        timezone: "UTC",
        allowed: [{ start: "22:00", end: "06:00" }],
        currentDate: testDate,
      });

      expect(result).toBe(true);
    });

    it("should work with different timezones", () => {
      // 10:00 AM in Asia/Kolkata
      const testDate = new Date("2026-01-07T04:30:00Z"); // 10:00 IST = 04:30 UTC

      const result = isAllowedNow({
        timezone: "Asia/Kolkata",
        allowed: [{ start: "09:00", end: "18:00" }],
        currentDate: testDate,
      });

      expect(result).toBe(true);
    });
  });

  describe("checkTime", () => {
    it("should return detailed result when allowed", () => {
      const testDate = new Date("2026-01-07T10:00:00Z");

      const result = checkTime({
        timezone: "UTC",
        allowed: [{ start: "09:00", end: "18:00" }],
        currentDate: testDate,
      });

      expect(result.allowed).toBe(true);
      expect(result.timezone).toBe("UTC");
      expect(result.currentTime).toBe("10:00");
      expect(result.reason).toContain("within allowed window");
    });

    it("should return detailed result when blocked", () => {
      const testDate = new Date("2026-01-07T20:00:00Z");

      const result = checkTime({
        timezone: "UTC",
        allowed: [{ start: "09:00", end: "18:00" }],
        currentDate: testDate,
      });

      expect(result.allowed).toBe(false);
      expect(result.timezone).toBe("UTC");
      expect(result.currentTime).toBe("20:00");
      expect(result.reason).toContain("outside allowed windows");
      expect(result.nextWindow).toEqual({ start: "09:00", end: "18:00" });
    });

    it("should throw error for invalid timezone", () => {
      const testDate = new Date("2026-01-07T10:00:00Z");

      expect(() => {
        checkTime({
          timezone: "Invalid/Timezone",
          allowed: [{ start: "09:00", end: "18:00" }],
          currentDate: testDate,
        });
      }).toThrow("Invalid timezone");
    });

    it("should throw error for invalid time format", () => {
      const testDate = new Date("2026-01-07T10:00:00Z");

      expect(() => {
        checkTime({
          timezone: "UTC",
          allowed: [{ start: "25:00", end: "18:00" }],
          currentDate: testDate,
        });
      }).toThrow("Invalid time format");
    });

    it("should throw error when no allowed windows provided", () => {
      const testDate = new Date("2026-01-07T10:00:00Z");

      expect(() => {
        checkTime({
          timezone: "UTC",
          allowed: [],
          currentDate: testDate,
        });
      }).toThrow("At least one allowed time window");
    });

    it("should handle edge case - exact start time", () => {
      const testDate = new Date("2026-01-07T09:00:00Z");

      const result = isAllowedNow({
        timezone: "UTC",
        allowed: [{ start: "09:00", end: "18:00" }],
        currentDate: testDate,
      });

      expect(result).toBe(true);
    });

    it("should handle edge case - exact end time", () => {
      const testDate = new Date("2026-01-07T18:00:00Z");

      const result = isAllowedNow({
        timezone: "UTC",
        allowed: [{ start: "09:00", end: "18:00" }],
        currentDate: testDate,
      });

      expect(result).toBe(true);
    });
  });
});
