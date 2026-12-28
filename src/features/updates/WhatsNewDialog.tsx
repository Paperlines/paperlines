import { renderMarkdown } from "@paperlines/notes-editor";
import { useMemo } from "react";
import { branding } from "../../branding.generated";
import { Dialog } from "../../components/Dialog";
import { openLinksExternally } from "../../components/externalLinks";
import { t } from "../../i18n";

/** Shown once after the app was updated: the changes since the version that ran before. */
export function WhatsNewDialog({
  version,
  notes,
  onClose,
}: {
  version: string;
  notes: string;
  onClose(): void;
}) {
  const html = useMemo(() => renderMarkdown(notes), [notes]);
  return (
    <Dialog
      title={t("whatsNew.title", { name: branding.displayName, v: version })}
      subtitle={t("whatsNew.subtitle")}
      onClose={onClose}
      footer={
        <>
          <span className="spacer" />
          <button type="button" className="btn btn-primary" onClick={onClose}>
            {t("whatsNew.close")}
          </button>
        </>
      }
    >
      <article
        className="update-notes about-changelog"
        aria-label={t("whatsNew.subtitle")}
        onClick={openLinksExternally}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </Dialog>
  );
}
