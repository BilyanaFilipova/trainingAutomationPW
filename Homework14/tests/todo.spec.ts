import { test, expect } from '@playwright/test';

test('Create and complete a todo item', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Learn Playwright');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');

  await expect(page.getByTestId('todo-title')).toHaveText('Learn Playwright');

  await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();

  await expect(page.getByRole('checkbox', { name: 'Toggle Todo' })).toBeChecked();
});