import { test, expect } from '@playwright/test';
import tc from './test-data/TC-002.json';

test('TC-002 - Confirm booking for seeded Bengaluru property room', async ({ page }) => {
  await page.goto(tc.path);

  await page.getByTestId(`select-room-${tc.data.roomId}`).click();
  await page.getByTestId('guest-name-input').fill(tc.data.guestName);
  await page.getByTestId('guest-email-input').fill(tc.data.guestEmail);
  await page.getByTestId('guest-phone-input').fill(tc.data.guestPhone);
  await page.getByTestId('confirm-booking-submit').click();

  const confirmation = page.getByTestId('confirmation-panel');
  await expect(confirmation.getByTestId('reservation-number')).toBeVisible();
  await expect(confirmation.getByTestId('confirmation-property-name')).toHaveText(
    tc.expected.propertyName
  );
  await expect(confirmation.getByTestId('confirmation-dates')).toHaveText(tc.expected.stayDates);
});
