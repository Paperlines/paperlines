// Writes nix/release.json (what nix/binary.nix installs) for a published release.
//   GH_REPO=owner/name node scripts/nix-release.mjs <tag>
// Downloads the release's .deb files (needs gh and GH_TOKEN), hashes them as Nix does (SRI sha256).
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const tag = process.argv[2];
const repo = process.env.GH_REPO;
if (!tag || !repo) throw new Error("Usage: GH_REPO=owner/name node scripts/nix-release.mjs vX.Y.Z");
const version = tag.replace(/^v/, "");
const { displayName } = JSON.parse(readFileSync(join(root, "branding", "branding.json"), "utf8"));
const debs = { "x86_64-linux": "amd64", "aarch64-linux": "arm64" };

const dir = mkdtempSync(join(tmpdir(), "nix-release-"));
execFileSync("gh", ["release", "download", tag, "--pattern", "*.deb", "--dir", dir], {
  stdio: "inherit",
});
const out = { version };
for (const [system, arch] of Object.entries(debs)) {
  const name = `${displayName}_${version}_${arch}.deb`;
  const hash = createHash("sha256")
    .update(readFileSync(join(dir, name)))
    .digest("base64");
  out[system] = {
    url: `https://github.com/${repo}/releases/download/${tag}/${encodeURIComponent(name)}`,
    hash: `sha256-${hash}`,
  };
}
writeFileSync(join(root, "nix", "release.json"), `${JSON.stringify(out, null, 2)}\n`);
console.log(`nix/release.json -> ${version}`);
