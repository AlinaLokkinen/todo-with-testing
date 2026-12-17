import { test, expect } from "@playwright/test";

const now = new Date();
const date = [now.getDate(), String(now.getMonth() + 1), now.getFullYear()];
const today = date.join(".");
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const dayOfWeek = days[now.getDay()];

test("has greeting", async ({ page }) => {
  await page.goto("http://localhost:5173/");

  await expect(page.getByRole("heading", { name: "Welcome!" })).toBeVisible();
});

test("has day of week", async ({ page }) => {
  await page.goto("http://localhost:5173/");
  await expect(page.getByText(dayOfWeek)).toBeVisible();
});

test("has date", async ({ page }) => {
  await page.goto("http://localhost:5173");
  await expect(page.getByText(dayOfWeek + ", " + today)).toBeVisible();
});

test("shows `List design` task if it is due the same day", async ({ page }) => {
  await page.clock.install({
    time: new Date(2026, 11, 16, 12),
  });

  await page.goto("http://localhost:5173");
  await expect(page.getByText("List design")).toBeVisible();
});

test("has text `No tasks due today!` if no tasks due today", async ({
  page,
}) => {
  await page.clock.install({
    time: new Date(2025, 11, 16, 12), // no tasks with deadline before 2026
  });

  await page.goto("http://localhost:5173");
  await expect(page.getByText("No tasks due today!")).toBeVisible();
});

test("Has `see all button`", async ({ page }) => {
  await page.goto("http://localhost:5173");
  await expect(page.getByRole("link", { name: "See all" })).toBeVisible();
});

// test to see if Sunday is shown correctly (index 0)
test("shows correct day of week", async ({ page }) => {
  await page.clock.install({
    time: new Date(2026, 11, 20, 12), //Sunday, 20th Dec 2026
  });

  await page.goto("http://localhost:5173");
  await expect(page.getByText("Sunday")).toBeVisible();
});

test("Task has toggleCompletedButton", async ({ page }) => {
  await page.clock.install({
    time: new Date(2026, 11, 16, 12),
  });
  page.goto("http://localhost:5173");
  await expect(page.getByAltText("Kesken")).toBeVisible();
});

test("`List design disappears if the task is marked as done`", async ({
  page,
}) => {
  await page.clock.install({
    time: new Date(2026, 11, 16, 12),
  });
  await page.goto("http://localhost:5173");
  await page.getByAltText("Kesken").click();
  await expect(page.getByText("No tasks due today!")).toBeVisible();
});

test("See all button redirects to /tasks", async ({ page }) => {
  await page.goto("http://localhost:5173");
  await page.getByRole("link", { name: "See all" }).click();

  await page.waitForURL("**/tasks");
  await expect(page.getByRole("heading", { name: "Tasks" })).toBeVisible();
});
