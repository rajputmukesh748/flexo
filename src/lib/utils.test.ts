import { describe, expect, it } from "vitest";
import { cn, formatReps, formatRest } from "./utils";

describe("formatRest", () => {
  it.each([
    [45, "45s"],
    [60, "1m"],
    [90, "1m 30s"],
    [150, "2m 30s"],
  ])("formats %s seconds", (seconds, expected) => {
    expect(formatRest(seconds)).toBe(expected);
  });
});

describe("formatReps", () => {
  it("formats a range", () => {
    expect(formatReps(8, 12)).toBe("8–12 reps");
  });

  it("formats a single value", () => {
    expect(formatReps(10, 10)).toBe("10 reps");
  });

  it("formats timed holds in seconds", () => {
    expect(formatReps(30, 45, true)).toBe("30–45s hold");
  });
});

describe("cn", () => {
  it("joins truthy class names and skips falsy ones", () => {
    expect(cn("a", false && "b", undefined, "c")).toBe("a c");
  });
});
