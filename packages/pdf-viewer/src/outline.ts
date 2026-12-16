/** One entry of a PDF's table of contents, with the page it points to (1-based). */
export interface OutlineEntry {
  title: string;
  /** `null` when the destination can't be resolved (an external link, a broken reference). */
  page: number | null;
  items: OutlineEntry[];
}

/** The parts of a PDF.js outline node and document that `loadOutline` uses. */
interface RawNode {
  title?: string;
  dest?: string | unknown[] | null;
  items?: RawNode[];
}
interface OutlineSource {
  getOutline(): Promise<RawNode[] | null>;
  getDestination(id: string): Promise<unknown[] | null>;
  getPageIndex(ref: unknown): Promise<number>;
}

async function pageOf(doc: OutlineSource, dest: RawNode["dest"]): Promise<number | null> {
  try {
    const explicit = typeof dest === "string" ? await doc.getDestination(dest) : dest;
    if (!Array.isArray(explicit) || explicit.length === 0) return null;
    const target = explicit[0];
    // PDF.js gives a page reference object; some producers store the page number itself
    if (typeof target === "number")
      return Number.isInteger(target) && target >= 0 ? target + 1 : null;
    return target && typeof target === "object" ? (await doc.getPageIndex(target)) + 1 : null;
  } catch {
    return null;
  }
}

async function convert(
  doc: OutlineSource,
  nodes: RawNode[],
  depth: number,
): Promise<OutlineEntry[]> {
  const out: OutlineEntry[] = [];
  for (const n of nodes) {
    const title = (n.title ?? "").replace(/\s+/g, " ").trim();
    // a runaway tree in a damaged file shouldn't hang the viewer
    const items = depth < 8 && n.items?.length ? await convert(doc, n.items, depth + 1) : [];
    if (!title && !items.length) continue;
    out.push({ title: title || "…", page: await pageOf(doc, n.dest), items });
  }
  return out;
}

/** The document's table of contents with page numbers; empty when it has none. */
export async function loadOutline(doc: OutlineSource): Promise<OutlineEntry[]> {
  try {
    const raw = await doc.getOutline();
    return raw?.length ? await convert(doc, raw, 0) : [];
  } catch {
    return [];
  }
}

/** The deepest entry that starts on or before `page`, as the path of indexes to it. */
export function currentOutlinePath(entries: OutlineEntry[], page: number): number[] {
  let best: { path: number[]; page: number } | null = null;
  const walk = (list: OutlineEntry[], prefix: number[]) => {
    list.forEach((e, i) => {
      const path = [...prefix, i];
      if (e.page !== null && e.page <= page && (!best || e.page >= best.page)) {
        best = { path, page: e.page };
      }
      walk(e.items, path);
    });
  };
  walk(entries, []);
  return (best as { path: number[] } | null)?.path ?? [];
}
