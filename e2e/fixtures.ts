import { test as base } from '@playwright/test';

const icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="5" fill="#8a94a8"/></svg>';

/** Opens the page with a fixed date and local stand-ins for the CDN icons, and fails on any page error. */
export const test = base.extend<{ home: void }>({
  home: [async ({ page }, use) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.route('https://cdn.jsdelivr.net/**', (route) => route.fulfill({ contentType: 'image/svg+xml', body: icon }));
    await page.clock.setFixedTime(new Date('2026-12-15T12:00:00'));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await use();
    base.expect(errors).toEqual([]);
  }, { auto: true }],
});

export { expect } from '@playwright/test';
