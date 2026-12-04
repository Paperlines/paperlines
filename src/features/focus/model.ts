import type { RightPane } from "../../store/panes";
import type { Focus } from "../../store/ui";

/** Which parts Focus Mode shows. */
export function focusPanes(focus: Focus | null): { pdf: boolean; note: boolean } {
  return { pdf: focus !== null, note: focus === "pdf+note" };
}

/** The paper Focus Mode is about: the one open in the reader, if it has a PDF to show. */
export function focusItemId(
  right: RightPane,
  items: { id: number; hasPdf: boolean }[],
): number | null {
  if (right?.kind !== "reader") return null;
  const id = right.itemId;
  return items.find((i) => i.id === id)?.hasPdf ? id : null;
}

/** Escape leaves Focus Mode unless it was meant for something else: a popup in the PDF, find, or typing in the note. */
export function escapeLeavesFocus(e: {
  key: string;
  defaultPrevented: boolean;
  target: EventTarget | null;
}): boolean {
  if (e.key !== "Escape" || e.defaultPrevented) return false;
  const el = e.target instanceof Element ? e.target : null;
  if (el?.closest("input, textarea, select, [contenteditable='true'], .cm-editor")) return false;
  return !document.querySelector(".focus-view .pv-popup");
}
