import { expect, test } from './fixtures';

test('loads with the right title and fits the screen', async ({ page }) => {
  await expect(page).toHaveTitle('Vishrut Vats | Full-stack engineer');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('has the main content in the HTML before any script runs', async ({ request }) => {
  const html = await (await request.get('/')).text();
  for (const text of ['Publicis Sapient', 'Razorpay', 'Corporate onboarding', 'News Communique']) expect(html).toContain(text);
});

test('menu links scroll to their section and mark it', async ({ page }) => {
  const nav = page.getByRole('navigation', { name: 'Main' });
  for (const name of ['About', 'Experience', 'Projects', 'Contact']) {
    await nav.getByRole('link', { name }).click();
    await expect(page.locator(`#${name.toLowerCase()}`)).toBeInViewport();
    await expect(nav.getByRole('link', { name })).toHaveAttribute('aria-current', 'true');
  }
});

test('technology graph traces a workplace', async ({ page }) => {
  const graph = page.locator('.graph');
  await expect(graph.locator('path')).toHaveCount(19);
  await graph.getByRole('button', { name: 'PwC' }).click();
  await expect(graph.locator('path.hit')).toHaveCount(9);
  await expect(graph.getByRole('button', { name: 'Next.js' })).toHaveCSS('opacity', '0.16');
});

test('brick game keeps one red brick', async ({ page }) => {
  const game = page.getByRole('group', { name: 'Red Brick White Brick game' });
  await game.getByRole('button', { name: 'Brick 9' }).click();
  await expect(game.getByRole('button', { pressed: true })).toHaveAccessibleName('Brick 9');
});

test('contact form opens an email with the message', async ({ page }) => {
  const devtools = await page.context().newCDPSession(page);
  await devtools.send('Page.enable');
  const opened = new Promise<string>((resolve) => devtools.on('Page.frameRequestedNavigation', (e) => resolve(e.url)));

  await page.getByLabel('Name').fill('Asha');
  await page.getByLabel('Message').fill('Can we talk?');
  await page.getByRole('button', { name: 'Open in email' }).click();

  const email = new URL(await opened);
  expect(email.protocol).toBe('mailto:');
  expect(email.searchParams.get('subject')).toBe('Portfolio message from Asha');
  expect(email.searchParams.get('body')).toBe('Can we talk?\n\nAsha');
});

test('contact form asks for missing details', async ({ page }) => {
  await page.getByRole('button', { name: 'Open in email' }).click();
  await expect(page.getByLabel('Name')).toBeFocused();
});
