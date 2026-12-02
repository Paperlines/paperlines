// Renders scripts/og/og.html to site/og.png (1200x630 social preview). Run: node scripts/og/render.mjs

import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const dir = fileURLToPath(new URL(".", import.meta.url));
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto("file://" + dir + "og.html");
await p.waitForLoadState("networkidle");
await p.screenshot({ path: dir + "../../site/og.png" });
await b.close();
