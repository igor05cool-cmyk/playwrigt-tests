import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://auth.planfact.io/login');
  await expect(page.getByRole('link').nth(1)).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Ваш e-mail' })).toBeVisible();
  
  await expect(page.getByRole('textbox', { name: 'Пароль' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Ваш e-mail' }).click();
  await page.getByRole('textbox', { name: 'Ваш e-mail' }).fill('goxit21218@themesw.com');
  await page.getByRole('textbox', { name: 'Пароль' }).click();
  await page.getByRole('textbox', { name: 'Пароль' }).fill('mZJftmYz');
  await page.getByRole('button', { name: 'Войти в ПланФакт' }).click();
  await page.getByRole('button', { name: 'Тарифы и оплата' }).click();
  await expect(page.getByRole('link', { name: 'Платежи и документы' })).toBeVisible();
  await expect(page.locator('common-tariffs-header')).toContainText('Платежи и документы');
  await expect(page.locator('span').filter({ hasText: 'Начальный' })).toBeVisible();
  await expect(page.locator('span').filter({ hasText: 'Основной' })).toBeVisible();
  await expect(page.getByText('Расширенный').first()).toBeVisible();
  await expect(page.locator('span').filter({ hasText: 'Полный' })).toBeVisible();
});
