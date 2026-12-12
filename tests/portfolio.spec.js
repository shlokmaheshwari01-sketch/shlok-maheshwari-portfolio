import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { profile } from '../src/js/profile.js';
import { PROJECTS } from '../src/js/projects-data.js';
let errors;
test.beforeEach(async ({ page }) => {
  errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
});
test.afterEach(() => expect(errors).toEqual([]));
const open = async (page, id = 'hero') => {
  await page.goto('./#' + id, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#role-nav button', { state: 'attached' });
  await expect(page.locator('.site-nav__link.is-active')).toHaveAttribute('data-section', id);
};
test('desktop anchors, direct load, back, forward and theme', async ({ page: p }) => {
  await open(p, 'experience');
  await p.click('#theme-opt-light');
  await p.click('.site-nav__link[href="#projects"]');
  await p.waitForTimeout(400);
  await p.goBack();
  await expect(p).toHaveURL(/#experience$/);
  await p.goForward();
  await expect(p).toHaveURL(/#projects$/);
  await p.reload();
  await expect(p.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(p.locator('#projects h2')).toBeInViewport();
  await p.click('#theme-opt-dark');
  await p.keyboard.press('End');
  await expect(p).toHaveURL(/#contact$/);
  await p.evaluate(() => document.querySelector('#education').scrollIntoView());
  await expect(p).toHaveURL(/#education$/);
});
test('employer controls, expansion and calendar', async ({ page: p }) => {
  await open(p, 'experience');
  await p.click('#role-nav [data-role="1"]');
  await expect(p.locator('#experience-detail h3')).toHaveText('NK Kothari');
  await p.keyboard.press('ArrowRight');
  await expect(p.locator('#experience-detail h3')).toHaveText('Kalam Labs');
  await p.click('summary');
  await expect(p.locator('details ul')).toBeVisible();
  await p.click('.period');
  await expect(p.locator('#calendar')).toBeVisible();
  await p.click('.months button[aria-label^="Sep 2026"]');
  await expect(p.locator('#experience-detail h3')).toHaveText('PATHtoIP LLP');
  await p.click('#role-nav [data-calendar]');
  await p.keyboard.press('Escape');
  await expect(p.locator('#calendar')).toBeHidden();
});
test('all case studies, controls, focus, full image and external links', async ({ page: p }) => {
  await open(p, 'projects');
  for (const project of PROJECTS) {
    const row = p.locator('#project-header-' + project.id);
    if ((await row.getAttribute('aria-expanded')) === 'false') await row.click();
    const launch = p.locator('.is-open .project-action--live');
    await expect(launch).toHaveAttribute('target', '_blank');
    await expect(launch).toHaveAttribute('href', project.liveUrl);
    const trigger = p.locator('.is-open .project-action--primary');
    await trigger.click();
    await expect(p.locator('#modal-close-btn')).toBeFocused();
    await p.keyboard.press('ArrowRight');
    await expect(p.locator('#slideshow-main-img')).toHaveAttribute('src', project.screenshots[1].src);
    await p.click('.zoom');
    await p.keyboard.press('ArrowLeft');
    await expect(p.locator('#viewer img')).toHaveAttribute('src', project.screenshots[0].src);
    await p.keyboard.press('Escape');
    await expect(p.locator('#viewer')).toBeHidden();
    await p.click('#slideshow-next-btn');
    await p.click('#slideshow-prev-btn');
    await p.locator('.modal-slideshow__thumb').last().click();
    await expect(p.locator('#slideshow-main-img')).toHaveAttribute('src', project.screenshots.at(-1).src);
    await p.click('#modal-next-project-btn');
    await expect(p.locator('#modal-project-title')).not.toHaveText(project.title);
    await p.click('#modal-prev-project-btn');
    await expect(p.locator('#modal-project-title')).toHaveText(project.title);
    await p.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
  }
});
test('resume original bytes, email, clipboard, social links', async ({ page: p, context }) => {
  await context.grantPermissions(['clipboard-write', 'clipboard-read']);
  await open(p, 'contact');
  await expect(p.locator('#nav-mail-btn')).toHaveAttribute('href', 'mailto:' + profile.email);
  await expect(p.locator('#contact-card-linkedin a')).toHaveAttribute('href', profile.linkedin);
  await p.click('[data-action=copy-email]');
  await expect(p.locator('[data-action=copy-email]')).toContainText('Copied');
  expect(await p.evaluate(() => navigator.clipboard.readText())).toBe(profile.email);
  await p.click('#preview-resume-btn');
  await expect(p.locator('iframe')).toHaveAttribute('src', /shlok_cv.pdf/);
  await expect(p.locator('#resume-modal a[target]')).toHaveAttribute('target', '_blank');
  const dl = p.waitForEvent('download');
  await p.click('#resume-modal-dl-btn');
  const download = await dl;
  expect(download.suggestedFilename()).toBe('shlok_cv.pdf');
  const hash = (filename) => createHash('sha256').update(readFileSync(filename)).digest('hex');
  expect(hash(await download.path())).toEqual(hash('public/resume/shlok_cv.pdf'));
  await p.keyboard.press('Escape');
  await expect(p.locator('#resume-modal')).toBeHidden();
});
test('no WebGL fallback with keyboard navigation', async ({ page: p }) => {
  await p.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (t, ...a) {
      return t.includes('webgl') ? null : get.call(this, t, ...a);
    };
  });
  await open(p);
  await expect(p.locator('body')).toHaveClass(/fallback/);
  await p.locator('#hero-scroll-btn').press('Enter');
  await expect(p).toHaveURL(/#experience$/);
});
test('WebGL, pointer response, reduced motion and light mode', async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: 'no-preference' });
  await open(p);
  await p.waitForFunction(() => window.backgroundScene?.isReady);
  await expect(p.locator('#hero-canvas canvas')).toBeVisible();
  await p.mouse.move(1150, 460);
  await p.waitForFunction(() => window.backgroundScene.getParallaxOffset().x > 0.01);
  await p.emulateMedia({ reducedMotion: 'reduce' });
  await p.click('#theme-opt-light');
  await p.waitForFunction(
    () =>
      window.backgroundScene.isReducedMotion() && window.backgroundScene.getCurrentTheme() === 'light',
  );
});
test('nine viewport sizes and visible layout bounds', async ({ page: p }) => {
  await open(p);
  await p.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [1920, 1080],
    [1440, 900],
    [1366, 768],
    [1280, 720],
    [1024, 768],
    [768, 1024],
    [430, 932],
    [390, 844],
    [360, 800],
  ]) {
    await p.setViewportSize({ width, height });
    await p.waitForTimeout(320);
    const issues = await p.evaluate(() => {
      const elems = [
        ...document.querySelectorAll(
          'h1,h2,.role-head,.key-impact,.site-nav__actions,.site-nav__name,.hero-links,.contact-card,.education-card,.project-item,.hero__meta,.hero__metadata,.contact-card__handle,.skill-pill,.project-item.is-open .project-actions',
        ),
      ];
      const bad = elems
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.right > innerWidth + 1 || r.left < -1 || el.scrollWidth > el.clientWidth + 2;
        })
        .map((e) => e.className);
      if (document.documentElement.scrollWidth > innerWidth) bad.push('page');
      if (
        document.querySelector('h1').getBoundingClientRect().right >
          document.querySelector('#hero-canvas').getBoundingClientRect().left + 8 &&
        innerWidth > 900
      )
        bad.push('hero');
      return bad;
    });
    expect.soft(issues, 'width ' + width).toEqual([]);
  }
});
test.describe('touch', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test('drawer, mobile preview and swipe', async ({ page: p }) => {
    await open(p);
    await p.tap('#view-resume');
    await expect(p.locator('#resume-modal canvas')).toBeVisible({ timeout: 20000 });
    await p.tap('#resume-modal-close');
    await p.tap('#nav-toggle');
    await p.tap('.mobile-drawer__link[href="#projects"]');
    await expect(p.locator('#projects h2')).toBeInViewport();
    await p.tap('.is-open .project-preview');
    const box = p.locator('.modal-slideshow__viewport');
    await box.dispatchEvent('touchstart', { touches: [{ identifier: 0, clientX: 300, clientY: 220 }] });
    await box.dispatchEvent('touchend', {
      changedTouches: [{ identifier: 0, clientX: 100, clientY: 220 }],
    });
    await expect(p.locator('#slideshow-caption')).toContainText('2 /');
    await p.tap('#modal-close-btn');
    await expect(p.locator('#project-modal')).toBeHidden();
  });
});

test('each employer has its matching logo and CV outcome in both themes', async ({ page: p }) => {
  await open(p, 'experience');
  const entries = [
    ['PATHtoIP LLP', 'pathtoip.png', '25% increase in follow-up completion'],
    ['NK Kothari', 'nk-kothari.webp', '35% reduction in client onboarding time'],
    ['Kalam Labs', 'kalam-labs.png', '1,500+ students reached in one month'],
  ];
  for (const theme of ['dark', 'light']) {
    await p.click('#theme-opt-' + theme);
    for (const [i, [company, file, impact]] of entries.entries()) {
      await p.click('#role-nav [data-role="' + i + '"]');
      await expect(p.locator('#experience-detail h3')).toHaveText(company);
      const name = i === 2 && theme === 'light' ? 'kalam-labs-light.png' : file;
      const logo = p.locator('.role-head img:visible');
      await expect(logo).toHaveAttribute('src', './companies/' + name);
      await logo.evaluate((img) => img.decode());
      await expect(p.locator('.key-impact strong')).toHaveText(impact);
      await expect(p.locator('.key-impact')).toBeVisible();
    }
  }
  await p.click('.period');
  await expect(p.locator('.tracks img:visible')).toHaveCount(3);
  await p.click('.tracks [data-role="1"] img:visible');
  await expect(p.locator('.key-impact strong')).toHaveText(entries[1][2]);
});
