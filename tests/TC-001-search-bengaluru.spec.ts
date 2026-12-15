import { test, expect } from '@playwright/test';
import tc from './test-data/TC-001.json';

test('TC-001 - Search for Bengaluru hotels returns seeded property', async ({ page }) => {
  await page.goto(tc.path);

  await page.getByTestId('destination-input').fill(tc.data.destination);
  await page.getByTestId('check-in-input').fill(tc.data.checkIn);
  await page.getByTestId('check-out-input').fill(tc.data.checkOut);
  await page.getByTestId('rooms-input').fill(tc.data.rooms);
  await page.getByTestId('adults-input').fill(tc.data.adults);
  await page.getByTestId('search-submit').click();

  const results = page.getByTestId('search-results');
  await expect(results.getByTestId('property-name')).toContainText(tc.expected.propertyName);
  await expect(results.getByTestId('nightly-rate')).toBeVisible();
});
