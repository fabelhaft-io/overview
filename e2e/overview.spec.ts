import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const TOOLS = [
  { name: 'deltastic', href: 'https://fabelhaft-io.github.io/deltastic/' },
  { name: 'overthyme', href: 'https://fabelhaft-io.github.io/overthyme/' },
  { name: 'colormage', href: 'https://fabelhaft-io.github.io/colormage/' },
];

/** The page is not wider than the window: nothing to scroll sideways. */
async function expectNoHorizontalScroll(page: Page) {
  const { scroll, client } = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(scroll).toBeLessThanOrEqual(client);
}

test('each tool has an entry that links the hosted tool and its source', async ({ page }) => {
  await page.goto('./');
  await expect(page).toHaveTitle('fabelhaft');
  for (const { name, href } of TOOLS) {
    const entry = page.locator(`.tool.${name}`);
    await expect(entry.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
    await expect(entry.getByRole('link', { name: 'Source on GitHub' })).toHaveAttribute(
      'href',
      `https://github.com/fabelhaft-io/${name}`,
    );
  }
});

test('the promise for every tool stands at the top: no ads, no trackers included - not that all are open source', async ({
  page,
}) => {
  await page.goto('./');
  const promise = page.getByRole('banner').locator('.promise');
  await expect(promise).toContainText('No ads, ever. We will never include trackers');
  await expect(promise).not.toContainText('browser');
  await expect(promise).not.toContainText('all the code');
});

test('the browser promise belongs to its category, not to every tool', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('.lead')).not.toContainText('browser');
  const category = page.getByRole('region', { name: 'In your browser' });
  await expect(category).toContainText('the text you paste and the files you open never leave your browser');
  for (const { name } of TOOLS) {
    await expect(category.locator(`.tool.${name}`)).toHaveCount(1);
  }
});

test('"More will follow soon" is always the last box, up to the right edge of the grid', async ({ page }) => {
  await page.goto('./');
  const last = page.locator('.tools > li').last();
  await expect(last).toHaveText('More will follow soon.');
  for (const width of [1280, 820, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const box = await last.boundingBox();
    const grid = await page.locator('.tools').boundingBox();
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeCloseTo((grid?.x ?? 0) + (grid?.width ?? 0), 0);
  }
});

test('a click anywhere on an entry opens the tool, a click on "Source on GitHub" the source', async ({ page }) => {
  await page.goto('./');
  const entry = page.locator('.tool.deltastic');
  // the entry's link covers the whole entry: the description belongs to it
  const box = await entry.locator('.tool-text').boundingBox();
  const hit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href'), {
    x: (box?.x ?? 0) + 10,
    y: (box?.y ?? 0) + 10,
  });
  expect(hit).toBe(TOOLS[0]?.href);
  const source = await entry.getByRole('link', { name: 'Source on GitHub' }).boundingBox();
  const sourceHit = await page.evaluate(
    ({ x, y }) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href'),
    { x: (source?.x ?? 0) + 5, y: (source?.y ?? 0) + 5 },
  );
  expect(sourceHit).toBe('https://github.com/fabelhaft-io/deltastic');
});

for (const [width, columns] of [
  [1280, 3],
  [820, 2],
  [375, 1],
] as const) {
  test(`${columns} column(s) at ${width}px, nothing to scroll sideways`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('./');
    const lefts = await page.locator('.tools > li').evaluateAll((tools) => tools.map((tool) => tool.offsetLeft));
    expect(new Set(lefts).size).toBe(columns);
    await expectNoHorizontalScroll(page);
  });
}

test('the support link at the top right opens Ko-fi in a new tab', async ({ page }) => {
  await page.goto('./');
  const link = page.getByRole('banner').getByRole('link', { name: 'Support fabelhaft on Ko-fi (opens in a new tab)' });
  await expect(link).toHaveAttribute('href', 'https://ko-fi.com/lucasbrandenburg');
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const box = await link.boundingBox();
    const brand = await page.getByRole('heading', { level: 1 }).boundingBox();
    const tools = await page.locator('.tools').boundingBox();
    // right of the name, at the right edge of the content (the boxes)
    expect(box?.x).toBeGreaterThan((brand?.x ?? 0) + (brand?.width ?? 0));
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeCloseTo((tools?.x ?? 0) + (tools?.width ?? 0), 0);
    await expectNoHorizontalScroll(page);
  }
});

test('the page runs no scripts and allows nothing from other sites', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute(
    'content',
    "default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'",
  );
  await expect(page.locator('script')).toHaveCount(0);
});

test('the footer links the imprint and the privacy policy, in English and German', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Imprint' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Imprint (Impressum)');
  await expect(page.locator('div[lang="en"] address')).toContainText('02977 Hoyerswerda');
  await expect(page.locator('div[lang="de"] address')).toContainText('Deutschland');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Privacy' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Privacy policy (Datenschutzerklärung)');
  // both versions have the same sections
  const sections = (lang: string) => page.locator(`div[lang="${lang}"] h3`).count();
  expect(await sections('en')).toBe(await sections('de'));
  await page.getByRole('link', { name: 'Back to the overview' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('fabelhaft');
});

test('every mail link has an address', async ({ page }) => {
  for (const path of ['imprint.html', 'privacy.html']) {
    await page.goto(`./${path}`);
    for (const href of await page
      .locator('a[href^="mailto:"]')
      .evaluateAll((links) => links.map((a) => a.getAttribute('href')))) {
      expect(href).toMatch(/^mailto:[a-z0-9.-]+@fabelhaft\.io$/);
    }
  }
});

for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(`${colorScheme} mode`, () => {
    test.use({ colorScheme });

    for (const path of ['', 'imprint.html', 'privacy.html']) {
      test(`no accessibility violations: /${path}`, async ({ page }) => {
        await page.goto(`./${path}`);
        const results = await new AxeBuilder({ page }).analyze();
        expect(results.violations).toEqual([]);
      });
    }

    test('no accessibility violations while an entry is hovered', async ({ page }) => {
      await page.goto('./');
      await page.locator('.tool.overthyme').hover();
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  });
}
