import { describe, expect, it } from "vitest";
import { focusItemId, focusPanes } from "./model";

describe("focus mode", () => {
  it("shows the note only in pdf+note", () => {
    expect(focusPanes(null)).toEqual({ pdf: false, note: false });
    expect(focusPanes("pdf")).toEqual({ pdf: true, note: false });
    expect(focusPanes("pdf+note")).toEqual({ pdf: true, note: true });
  });
  it("needs a paper open in the reader that has a PDF", () => {
    const items = [
      { id: 1, hasPdf: true },
      { id: 2, hasPdf: false },
    ];
    expect(focusItemId({ kind: "reader", itemId: 1 }, items)).toBe(1);
    expect(focusItemId({ kind: "reader", itemId: 2 }, items)).toBeNull();
    expect(focusItemId({ kind: "graph" }, items)).toBeNull();
    expect(focusItemId(null, items)).toBeNull();
  });
});
