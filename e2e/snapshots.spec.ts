import { expect, test } from './fixtures';

const sections = ['home', 'about', 'experience', 'projects', 'contact'];

for (const id of sections) {
  // What a screen reader gets. The same on every operating system, so this also runs on GitHub.
  test(`${id} structure`, async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Brand 1', exact: true })).toBeVisible();
    await expect(page.locator(`#${id}`)).toMatchAriaSnapshot({ name: `${id}.aria.yml` });
  });

  // Fonts render differently on each system, so pictures are compared only where they were taken.
  test(`${id} picture`, { tag: '@visual' }, async ({ page }) => {
    await expect(page.getByRole('cell', { name: 'Brand 1', exact: true })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: '#net,.hero canvas{visibility:hidden}.nav{position:static!important}' });
    await expect(page.locator(`#${id}`)).toHaveScreenshot(`${id}.png`, { animations: 'disabled', maxDiffPixelRatio: 0.01 });
  });
}
