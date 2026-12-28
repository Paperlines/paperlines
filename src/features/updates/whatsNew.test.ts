import { describe, expect, it } from "vitest";
import { compareVersions, whatsNewSince } from "./whatsNew";

const LOG = `# What's new

## Unreleased

### Not out yet

- Soon.

## 0.1.9 (2026-12-28)

### Nine

- A.

## 0.1.8 (2026-12-10)

### Eight

- B.

## 0.1.10 (2027-01-02)

### Ten

- C.
`;

describe("compareVersions", () => {
  it("compares numbers, not strings", () => {
    expect(compareVersions("0.1.10", "0.1.9")).toBeGreaterThan(0);
    expect(compareVersions("0.2", "0.2.0")).toBe(0);
    expect(compareVersions("1.0.0", "0.9.9")).toBeGreaterThan(0);
  });
  it("treats non-versions as equal", () => {
    expect(compareVersions("dev", "0.1.0")).toBe(0);
  });
});

describe("whatsNewSince", () => {
  it("collects the sections after the last seen version, up to the current one", () => {
    const md = whatsNewSince(LOG, "0.1.7", "0.1.9");
    expect(md).toContain("## 0.1.9");
    expect(md).toContain("## 0.1.8");
    expect(md).not.toContain("0.1.10");
    expect(md).not.toContain("Not out yet");
    // the date is left to the dialog
    expect(md).not.toContain("2026-12-28");
  });
  it("shows only the new version when the previous one isn't known", () => {
    const md = whatsNewSince(LOG, null, "0.1.9");
    expect(md).toContain("Nine");
    expect(md).not.toContain("Eight");
  });
  it("shows nothing for a development build or when already up to date", () => {
    expect(whatsNewSince(LOG, "0.1.8", "dev")).toBe("");
    expect(whatsNewSince(LOG, "0.1.9", "0.1.9")).toBe("");
    expect(whatsNewSince(LOG, "0.1.10", "0.1.9")).toBe("");
  });
});
