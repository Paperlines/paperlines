import { expect, test } from "@playwright/test";

test("after an update the changes are shown once, with a way to close them", async ({ page }) => {
  await page.goto("/?whatsnew");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("What's new since you last updated");
  // released versions only: the notes for what isn't out yet stay out
  await expect(dialog).not.toContainText("Unreleased");
  await dialog.getByRole("button", { name: "Got it" }).click();
  await expect(dialog).toHaveCount(0);
});

test("search finds words that are only inside a PDF, after the other matches", async ({ page }) => {
  await page.goto("/");
  const list = page.getByRole("listbox", { name: "Library" });
  await expect(list.getByRole("option")).toHaveCount(5);
  // "parallelizable" is in the text of every PDF but in no title, abstract or note
  await page.getByRole("combobox", { name: /^Search/ }).fill("parallelizable");
  const rows = list.getByRole("option");
  await expect(rows).not.toHaveCount(5);
  const n = await rows.count();
  expect(n).toBeGreaterThan(0);
  expect(n).toBeLessThan(5);
  await expect(list.getByText("In PDF text")).toHaveCount(n);
  // a word in the title is an ordinary match, without the badge
  await page.getByRole("combobox", { name: /^Search/ }).fill("attention");
  await expect(list.getByRole("option").first()).toContainText("Attention Is All You Need");
  await expect(
    list.getByRole("option", { name: /Attention Is All You Need/ }).getByText("In PDF text"),
  ).toHaveCount(0);
});
