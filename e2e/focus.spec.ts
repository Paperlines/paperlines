import { expect, test } from "@playwright/test";

const mod = process.platform === "darwin" ? "Meta" : "Control";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  const list = page.getByRole("listbox", { name: "Library" });
  await expect(list.getByRole("option")).toHaveCount(5);
  await list.getByText("Deep Residual Learning for Image Recognition").click();
  await page.getByRole("button", { name: "Open PDF" }).click();
  await expect(page.locator(".reader")).toBeVisible();
});

test("focus: PDF only hides the app, Esc brings it back", async ({ page }) => {
  await page.keyboard.press(`${mod}+Shift+r`);
  const focus = page.getByRole("region", { name: "Focus Mode" });
  await expect(focus.locator(".reader")).toBeVisible();
  await expect(focus.locator(".pv-root")).toBeVisible();
  await expect(focus.getByRole("textbox", { name: "Paper note" })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(focus).toHaveCount(0);
  await expect(page.locator(".topbar")).toBeVisible();
});

test("focus: PDF with its note shows both, and the switch changes variant", async ({ page }) => {
  await page.keyboard.press(`${mod}+Shift+e`);
  const focus = page.getByRole("region", { name: "Focus Mode" });
  await expect(focus.locator(".reader")).toBeVisible();
  await expect(focus.getByRole("heading", { name: /Deep Residual/ })).toBeVisible();
  await focus.getByRole("button", { name: "PDF only" }).click();
  await expect(focus.getByRole("heading", { name: /Deep Residual/ })).toHaveCount(0);
  await focus.getByRole("button", { name: "Exit focus" }).click();
  await expect(focus).toHaveCount(0);
});

test("focus: the same shortcut leaves it", async ({ page }) => {
  await page.keyboard.press(`${mod}+Shift+r`);
  await expect(page.getByRole("region", { name: "Focus Mode" })).toBeVisible();
  await page.keyboard.press(`${mod}+Shift+r`);
  await expect(page.getByRole("region", { name: "Focus Mode" })).toHaveCount(0);
});

test("focus: highlighting still works", async ({ page }) => {
  await page.keyboard.press(`${mod}+Shift+r`);
  const focus = page.getByRole("region", { name: "Focus Mode" });
  const span = focus
    .locator(".pv-page[data-page='1'] .pv-text span", { hasText: "convolutional neural" })
    .first();
  await expect(span).toBeVisible();
  const box = await span.boundingBox();
  if (!box) throw new Error("no text span");
  await page.mouse.move(box.x - 1, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height / 2, { steps: 5 });
  await page.mouse.up();
  const popup = focus.getByRole("dialog", { name: "Highlight" });
  await expect(popup).toBeVisible();
  // Esc closes the popup but stays in Focus Mode
  await page.keyboard.press("Escape");
  await expect(popup).toHaveCount(0);
  await expect(focus).toBeVisible();
});
