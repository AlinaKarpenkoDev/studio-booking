import { test, expect } from "@playwright/test";

test("should allow a user to book a studio and view the e-ticket", async ({
  page,
}) => {
  await page.goto("/");

  await page.getByRole("link", { name: "Забронювати слот →" }).first().click();

  await page.getByRole("button", { name: /,/ }).last().click();

  await page
    .locator("button:not([disabled])")
    .filter({ hasText: ":00 -" })
    .first()
    .click();
  await page.getByRole("button", { name: "Далі →" }).click();

  await page.getByPlaceholder("Олена Коваленко").fill("Тест Юзер");

  await page.getByPlaceholder("olena@example.com").fill("test@example.com");

  await page.getByRole("button", { name: "Підтвердити бронювання" }).click();

  await expect(page).toHaveURL(/\/booking\/.+\/success/, { timeout: 15000 });

  await expect(page.getByText("Ваш електронний квиток")).toBeVisible();
});
