import { describe, expect, it } from "vitest";
import { currentOutlinePath, loadOutline, type OutlineEntry } from "./outline";

const ref = (n: number) => ({ num: n, gen: 0 });

function fakeDoc(outline: unknown) {
  const pages = new Map([
    [10, 0],
    [20, 4],
    [30, 9],
  ]);
  return {
    getOutline: async () => outline as never,
    getDestination: async (id: string) => (id === "intro" ? [ref(10), { name: "Fit" }] : null),
    getPageIndex: async (r: unknown) => {
      const p = pages.get((r as { num: number }).num);
      if (p === undefined) throw new Error("unknown page");
      return p;
    },
  };
}

describe("outline", () => {
  it("resolves named and explicit destinations to pages, nested", async () => {
    const out = await loadOutline(
      fakeDoc([
        { title: "Introduction", dest: "intro", items: [] },
        {
          title: "  Method\n",
          dest: [ref(20), { name: "XYZ" }, 0, 700, 0],
          items: [{ title: "Details", dest: [ref(30)], items: [] }],
        },
        { title: "Gone", dest: [ref(99)], items: [] },
        { title: "Web", dest: null, items: [] },
      ]),
    );
    expect(out.map((e) => [e.title, e.page])).toEqual([
      ["Introduction", 1],
      ["Method", 5],
      ["Gone", null],
      ["Web", null],
    ]);
    expect(out[1].items[0]).toMatchObject({ title: "Details", page: 10 });
  });

  it("is empty without an outline or when reading it fails", async () => {
    expect(await loadOutline(fakeDoc(null))).toEqual([]);
    expect(await loadOutline(fakeDoc([]))).toEqual([]);
    const broken = { ...fakeDoc(null), getOutline: async () => Promise.reject(new Error("x")) };
    expect(await loadOutline(broken)).toEqual([]);
  });

  it("finds the section the reader is in", () => {
    const e = (title: string, page: number | null, items: OutlineEntry[] = []) => ({
      title,
      page,
      items,
    });
    const tree = [e("A", 1, [e("A.1", 2), e("A.2", 4)]), e("B", 6, [e("B.1", 7)])];
    expect(currentOutlinePath(tree, 1)).toEqual([0]);
    expect(currentOutlinePath(tree, 3)).toEqual([0, 0]);
    expect(currentOutlinePath(tree, 5)).toEqual([0, 1]);
    expect(currentOutlinePath(tree, 6)).toEqual([1]);
    expect(currentOutlinePath(tree, 9)).toEqual([1, 0]);
    expect(currentOutlinePath([e("X", 3)], 1)).toEqual([]);
  });
});
