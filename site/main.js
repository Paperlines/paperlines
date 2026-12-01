// Detect the visitor's OS and point the download buttons at the latest release's installer.
// Without the GitHub API the buttons fall back to the Releases page.
(async () => {
  try {
    const r = await fetch("https://api.github.com/repos/Paperlines/paperlines/releases/latest");
    if (!r.ok) return;
    const rel = await r.json();
    const assets = rel.assets || [];
    const find = (re) => assets.find((a) => re.test(a.name));
    const ua = navigator.userAgent;
    const os = /Windows/.test(ua) ? "win" : /Mac/.test(ua) && !/iPhone|iPad/.test(ua) ? "mac" : "linux";
    const arm = /arm|aarch64/i.test(ua);
    const all = {
      "mac-arm": ["macOS (Apple Silicon)", /aarch64\.dmg$/],
      "mac-intel": ["macOS (Intel)", /x64\.dmg$/],
      win: ["Windows", /x64-setup\.exe$/],
      "linux-x64": ["Linux (x86_64)", /amd64\.AppImage$/],
      "linux-arm": ["Linux (aarch64)", /aarch64\.AppImage$/],
    };
    const mine = os === "win" ? "win" : os === "mac" ? "mac-arm" : arm ? "linux-arm" : "linux-x64";
    const label = { win: "Windows", mac: "macOS", linux: "Linux" }[os];
    const a = find(all[mine][1]);
    if (a) for (const id of ["dl-main", "dl-big"]) {
      const b = document.getElementById(id);
      b.href = a.browser_download_url;
      b.textContent = "Download for " + label;
    }
    const others = document.getElementById("dl-others");
    others.append("Other platforms: ");
    let first = true;
    for (const [k, [name, re]] of Object.entries(all)) {
      const f = find(re);
      if (k === mine || !f) continue;
      if (!first) others.append(" · ");
      first = false;
      const l = document.createElement("a");
      l.href = f.browser_download_url;
      l.textContent = name;
      others.append(l);
    }
  } catch {}
})();
