// @ts-check
import { test, expect } from '@playwright/test';

test('Skyscanner flight search with Etihad Airways', async ({ page }) => {
  // Navigate to Skyscanner India
  await page.goto('https://www.skyscanner.co.in/');

  // Debug: log radio buttons
  const radios = await page.locator('input[type="radio"]').all();
  for (const radio of radios) {
    const value = await radio.getAttribute('value');
    const name = await radio.getAttribute('name');
    const id = await radio.getAttribute('id');
    console.log('Radio:', value, name, id);
  }

  // Debug: log inputs
  const inputs = await page.locator('input').all();
  for (const input of inputs) {
    const placeholder = await input.getAttribute('placeholder');
    const name = await input.getAttribute('name');
    const type = await input.getAttribute('type');
    console.log('Input:', type, name, placeholder);
  }

  // Debug: log selects
  const selects = await page.locator('select').all();
  for (const select of selects) {
    const name = await select.getAttribute('name');
    console.log('Select:', name);
  }

  // Debug: check for One-way and Return
  const oneWayElement = page.getByText('One-way');
  const returnElement = page.getByText('Return');
  if (await oneWayElement.count() > 0) {
    console.log('One-way found, tag:', await oneWayElement.first().evaluate(el => el.tagName));
  }
  if (await returnElement.count() > 0) {
    console.log('Return found, tag:', await returnElement.first().evaluate(el => el.tagName));
  }

  // Ensure 'One-way' is selected
  const oneWayRadio = page.locator('input[type="radio"][value="oneway"]').or(page.getByRole('radio', { name: /one.?way/i }));
  const returnRadio = page.locator('input[type="radio"][value="return"]').or(page.getByRole('radio', { name: /return/i }));

  if (await returnRadio.isChecked()) {
    await oneWayRadio.check();
  }

  // Enter 'Hyderabad' into the 'From' field
  const fromInput = page.locator('input[placeholder*="From"]').or(page.locator('input[name*="origin"]')).or(page.getByRole('textbox', { name: /from|origin/i }));
  await fromInput.fill('Hyderabad');
  await page.waitForTimeout(1000); // Wait for suggestions
  await page.getByText('Rajiv Gandhi International Airport').or(page.getByText('HYD')).click();

  // Enter 'New York' into the 'To' field
  const toInput = page.locator('input[placeholder*="To"]').or(page.locator('input[name*="destination"]')).or(page.getByRole('textbox', { name: /to|destination/i }));
  await toInput.fill('New York');
  await page.waitForTimeout(1000); // Wait for suggestions
  await page.getByText('New York (NYC)').or(page.getByText('NYC')).click();

  // Click on the 'Depart' field
  const departButton = page.locator('button[data-testid*="departure"]').or(page.getByRole('button', { name: /depart|departure/i }));
  await departButton.click();

  // Select February 5th from the calendar
  // Assuming calendar is open, select Feb 5, 2026
  await page.getByRole('button', { name: 'February 2026' }).or(page.locator('.calendar-month').filter({ hasText: 'February 2026' })).click();
  await page.getByRole('gridcell', { name: '5' }).click();

  // Click on the 'Search flights' button
  const searchButton = page.getByRole('button', { name: /search.*flight/i });
  await searchButton.click();

  // Wait for results page
  await page.waitForURL(/.*results.*/);

  // Locate and click the 'Airlines' filter
  const airlinesFilter = page.getByRole('button', { name: /airlines/i }).or(page.locator('button').filter({ hasText: 'Airlines' }));
  await airlinesFilter.click();

  // Select 'Etihad Airways' from the list
  const etihadCheckbox = page.locator('input[type="checkbox"]').filter({ hasText: 'Etihad Airways' }).or(page.getByRole('checkbox', { name: 'Etihad Airways' }));
  await etihadCheckbox.check();

  // Verify that only Etihad Airways flights are displayed
  await page.waitForTimeout(2000); // Wait for filter to apply
  const flightResults = page.locator('.flight-result').or(page.locator('[data-testid*="flight"]'));
  const visibleFlights = await flightResults.count();
  for (let i = 0; i < visibleFlights; i++) {
    await expect(flightResults.nth(i)).toContainText('Etihad Airways');
  }

  // Select a flight operated by Etihad Airways
  const firstEtihadFlight = flightResults.first();
  await firstEtihadFlight.click();

  // Click the 'Continue' button
  const continueButton = page.getByRole('button', { name: /continue/i });
  await continueButton.click();

  // Verify redirected to flight details/booking page
  await page.waitForURL(/.*details|booking.*/);
  await expect(page).toHaveTitle(/.*booking|details.*/);
});
