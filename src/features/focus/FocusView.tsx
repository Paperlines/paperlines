import { getCurrentWindow } from "@tauri-apps/api/window";
import { Columns2, FileText, Minimize2 } from "lucide-react";
import { useEffect, useState } from "react";
import { inTauri } from "../../backend";
import { SplitPanes } from "../../components/SplitPanes";
import { t } from "../../i18n";
import { useLibrary } from "../../store/library";
import { usePanes } from "../../store/panes";
import { usePlatform } from "../../store/platform";
import { useUi } from "../../store/ui";
import { PaperNote } from "../notes/PaperNote";
import { Reader } from "../reader/Reader";
import { escapeLeavesFocus, focusItemId, focusPanes } from "./model";

/**
 * Focus Mode: the PDF, or the PDF with its paper note, over the whole window. The app underneath
 * stays mounted (its layout, tabs and selection are untouched), so leaving puts everything back.
 * The switch and Exit live in the PDF's own toolbar, so nothing floats over the page.
 */
export function FocusView() {
  const focus = useUi((s) => s.focus);
  const setFocus = useUi((s) => s.setFocus);
  const right = usePanes((s) => s.right);
  const items = useLibrary((s) => s.items);
  const itemId = focusItemId(right, items);
  const item = itemId === null ? null : (items.find((i) => i.id === itemId) ?? null);
  const mac = usePlatform((s) => s.platform?.os === "macos");
  const [noteWidth, setNoteWidth] = useState(440);
  const active = focus !== null && item !== null;

  // the paper closed, lost its PDF or another tab came up: nothing left to focus on
  useEffect(() => {
    if (focus !== null && item === null) setFocus(null);
  }, [focus, item, setFocus]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (escapeLeavesFocus(e)) setFocus(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, setFocus]);

  // closing the window (red button, ⌘W) leaves Focus Mode and shows the regular window instead
  useEffect(() => {
    if (!active || !inTauri) return;
    const off = getCurrentWindow().onCloseRequested((e) => {
      e.preventDefault();
      setFocus(null);
    });
    return () => {
      off.then((f) => f());
    };
  }, [active, setFocus]);

  if (!active || !item) return null;
  const { note } = focusPanes(focus);
  const controls = (
    <div className="focus-controls">
      <div className="segmented icons" role="group" aria-label={t("focus.label")}>
        <button
          type="button"
          className={!note ? "on" : ""}
          aria-pressed={!note}
          aria-label={t("focus.pdf")}
          title={t("focus.pdf")}
          onClick={() => setFocus("pdf")}
        >
          <FileText size={15} aria-hidden="true" />
        </button>
        <button
          type="button"
          className={note ? "on" : ""}
          aria-pressed={note}
          aria-label={t("focus.pdfNote")}
          title={t("focus.pdfNote")}
          onClick={() => setFocus("pdf+note")}
        >
          <Columns2 size={15} aria-hidden="true" />
        </button>
      </div>
      <button
        type="button"
        className="icon-btn"
        aria-label={t("focus.exit")}
        title={`${t("focus.exit")} (Esc)`}
        onClick={() => setFocus(null)}
      >
        <Minimize2 size={15} aria-hidden="true" />
      </button>
    </div>
  );
  const reader = <Reader key={item.id} itemId={item.id} bare toolbarExtra={controls} />;
  return (
    <div className="focus-view" role="region" aria-label={t("focus.label")}>
      {/* the macOS window buttons float over the window's top-left: keep them off the toolbar */}
      {mac && <div className="focus-titlebar" data-tauri-drag-region />}
      {note ? (
        <SplitPanes widths={[noteWidth, 0]} onResize={(w) => setNoteWidth(w[0])}>
          <PaperNote key={item.id} item={item} />
          {reader}
          {null}
        </SplitPanes>
      ) : (
        <section className="pane pane-fill">{reader}</section>
      )}
    </div>
  );
}
