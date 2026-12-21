import fs from 'fs';
import { test, expect } from '@playwright/test';

test('type, click and read', async ({ page }) => {
  // #region basics
  await page.goto('/login');
  const email = page.getByLabel('Email');
  // fill() clears the box first, then types
  await email.fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('wrong-password');
  await page.getByRole('button', { name: 'Log in' }).click();

  const error = page.getByTestId('login-error');
  await expect(error).toBeVisible();              // waits until it appears
  console.log('Error text:', await error.textContent());
  console.log('Email value:', await email.inputValue());
  console.log('Error shown:', await error.isVisible());
  // #endregion
});

test('dropdown', async ({ page }) => {
  // #region dropdown
  await page.goto('/playground/dropdowns.html');
  await page.locator('#country').selectOption({ label: 'India' });
  const shown = page.getByTestId('country-value');
  await expect(shown).toHaveText('India');
  console.log('Selected country:', await shown.textContent());
  // #endregion
});

test('confirm dialog', async ({ page }) => {
  // #region alert
  await page.goto('/playground/dialogs.html');
  // set up the handler BEFORE the click that opens the dialog
  page.once('dialog', async (dialog) => {
    console.log('Dialog says:', dialog.message());
    await dialog.accept();                        // click OK
  });
  await page.getByRole('button', { name: 'Show confirm' }).click();
  const result = page.getByTestId('dialog-result');
  await expect(result).toHaveText('You clicked OK');
  console.log('Result:', await result.textContent());
  // #endregion
});

test('frame', async ({ page }) => {
  // #region frame
  await page.goto('/playground/frames.html');
  // describe the frame, then find elements inside it: no switching
  const frame = page.frameLocator('iframe[name="newsletter"]');
  await frame.getByLabel('Email').fill('asha@example.com');
  await frame.getByRole('button', { name: 'Subscribe' }).click();
  const msg = frame.getByTestId('newsletter-message');
  await expect(msg).toHaveText('Subscribed: asha@example.com');
  console.log('Frame message:', await msg.textContent());
  // #endregion
});

test('new tab', async ({ page }) => {
  // #region tab
  await page.goto('/playground/windows.html');
  // 1. start waiting for the new tab
  const newTabPromise = page.context().waitForEvent('page');
  // 2. click the link that opens it
  await page.getByRole('link', { name: 'Open terms in a new tab' }).click();
  // 3. the new tab is its own page object
  const newTab = await newTabPromise;
  const heading = newTab.getByRole('heading', { level: 1 });
  await expect(heading).toHaveText('Terms and conditions');
  console.log('New tab heading:', await heading.textContent());
  await newTab.close();          // the first page is still ready to use
  // #endregion
});

test('upload', async ({ page }) => {
  // #region upload
  await page.goto('/playground/upload.html');
  await page.locator('#file-single').setInputFiles('../files/resume.txt');
  await page.locator('#single').getByRole('button', { name: 'Upload' }).click();
  const uploaded = page.getByTestId('uploaded-file');
  await expect(uploaded).toContainText('resume.txt');
  console.log('Uploaded:', await uploaded.textContent());
  // #endregion
});

test('hover and screenshot', async ({ page }) => {
  // #region hover
  await page.goto('/playground/hover.html');
  await page.getByRole('button', { name: /Categories/ }).hover();
  const menu = page.getByTestId('hover-menu');
  await expect(menu).toBeVisible();
  console.log('Menu visible after hover:', await menu.isVisible());

  const shot = test.info().outputPath('hover.png');   // this test's output folder
  await page.screenshot({ path: shot });
  console.log('Screenshot saved:', fs.existsSync(shot));
  // #endregion
});
