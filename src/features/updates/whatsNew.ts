/** "1.10.0" → [1, 10, 0]; null when it isn't a plain version ("dev", "Unreleased"). */
function parts(v: string): number[] | null {
  return /^\d+(\.\d+)*$/.test(v) ? v.split(".").map(Number) : null;
}

/** Negative when a < b. Anything that isn't a version sorts as equal. */
export function compareVersions(a: string, b: string): number {
  const x = parts(a);
  const y = parts(b);
  if (!x || !y) return 0;
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d) return d;
  }
  return 0;
}

/**
 * What changed for someone who last ran `from` and now runs `to`: the changelog sections
 * ("## 0.1.9 (2026-12-28)") after `from`, up to and including `to`, newest first. When the
 * previous version is unknown, only `to`'s own section. Empty when there is nothing to show
 * (a development build, a version without notes).
 */
export function whatsNewSince(changelog: string, from: string | null, to: string): string {
  if (!parts(to)) return "";
  const sections = changelog.split(/^(?=## )/m).flatMap((s) => {
    const version = /^## (\d+(?:\.\d+)*)/.exec(s)?.[1];
    return version ? [{ version, text: s.trim() }] : [];
  });
  return sections
    .filter(
      (s) =>
        compareVersions(s.version, to) <= 0 &&
        (from === null ? s.version === to : compareVersions(s.version, from) > 0),
    )
    .map((s) => s.text.replace(/^## (\S+).*$/m, "## $1"))
    .join("\n\n");
}
