import { chromium } from 'playwright';

const BASE_URL = process.env.QA_BASE_URL || 'https://st-francis-of-assisi-and-sta-quiteria.vercel.app';
const ROUTES = ['/', '/schedules', '/sacraments', '/history', '/ministries', '/mass-intention', '/staff/login'];

const browser = await chromium.launch();
const page = await browser.newPage();
const consoleErrors = [];
const pageErrors = [];
const failedRequests = [];

page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
page.on('pageerror', (e) => pageErrors.push(String(e)));
page.on('response', (r) => {
  if (r.status() >= 400 && !r.url().includes('rpc/lookup_intention_receipt')) {
    failedRequests.push(`${r.status()} ${r.url()}`);
  }
});

await page.goto(`${BASE_URL}/staff/dashboard`, { waitUntil: 'networkidle' });
if (!page.url().includes('/staff/login')) {
  throw new Error(`Guard failure: expected /staff/login, got ${page.url()}`);
}

for (const route of ROUTES) {
  const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle' });
  if (route === '/') {
    const h = res?.headers() ?? {};
    console.log('Headers:', {
      xfo: h['x-frame-options'] || 'MISSING',
      nosniff: h['x-content-type-options'] || 'MISSING',
      csp: h['content-security-policy'] ? 'PRESENT' : 'MISSING',
    });
  }
  for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 720 }, { width: 1440, height: 900 }]) {
    await page.setViewportSize(vp);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    if (overflow) console.warn(`Overflow on ${route} @ ${vp.width}x${vp.height}`);
  }
}

await page.goto(`${BASE_URL}/mass-intention`, { waitUntil: 'networkidle' });
const xssPayload = `<img src=x onerror="window.__xss=1">`;
const inputs = page.locator('input, textarea');
for (let i = 0; i < await inputs.count(); i++) {
  const el = inputs.nth(i);
  const type = await el.getAttribute('type');
  if (type === 'date') await el.fill('2020-01-01');
  else if (await el.isEditable()) await el.fill(xssPayload);
}
const submitBtn = page.locator('button[type="submit"]').first();
if (await submitBtn.count()) await submitBtn.click();
if (await page.evaluate(() => Boolean(window.__xss))) {
  throw new Error('DOM XSS executed during fuzzing');
}

const buttons = page.locator('button:not([type="submit"])');
for (let i = 0; i < Math.min(await buttons.count(), 15); i++) {
  const btn = buttons.nth(i);
  if (await btn.isVisible() && await btn.isEnabled()) {
    await btn.click({ timeout: 2000 }).catch(() => {});
  }
}

console.log({ consoleErrors, pageErrors, failedRequests });
await browser.close();