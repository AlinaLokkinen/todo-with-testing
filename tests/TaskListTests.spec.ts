import { test, expect } from "@playwright/test";

test("has heading", async ({ page }) => {
  await page.goto("http://localhost:5173/tasks");
  await expect(page.getByRole("heading", { name: "Tasks" })).toBeVisible();
});

test("has `add new button`", async ({ page }) => {
  await page.goto("http://localhost:5173/tasks");

  await expect(page.getByRole("button", { name: "+" })).toBeVisible();
});

test("has a list of tasks", async ({ page }) => {
  await page.goto("http://localhost:5173/tasks");
  await expect(page.getByText("Learn Playwright")).toBeVisible();
});

test("has an unchecked button", async ({ page }) => {
  await page.goto("http://localhost:5173/tasks");
  await expect(page.getByAltText("Kesken")).toBeVisible();
});

test("checkmark appears when task is marked as done", async ({ page }) => {
  await page.goto("http://localhost:5173/tasks");
  await page.getByAltText("Kesken").click();
  await expect(page.getByTestId("6")).toHaveAttribute("alt", "Valmis");
});
