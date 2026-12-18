import { test, expect } from "@playwright/test";

test("redirects unauthenticated user from /my-bookings to /login", async ({
  page,
}) => {
  await page.goto("/my-bookings");

  await expect(page).toHaveURL(/\/login/);

  await expect(page.getByText("Увійти в акаунт")).toBeVisible();
});

test("shows error toast on invalid login credentials", async ({ page }) => {
  await page.goto("/login");

  await page.getByPlaceholder("olena@example.com").fill("test@example.com");
  await page.getByPlaceholder("Мінімум 6 символів").fill("wrongpassword");

  await page.getByRole("button", { name: "Увійти" }).click();

  await expect(page.getByText("Невірний email або пароль")).toBeVisible({
    timeout: 10000,
  });
});
