import { chromium } from '@playwright/test'

const browser = await chromium.launch({ channel: process.env.PW_CHROMIUM ? undefined : 'chrome' })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  page.on('pageerror', console.error)
  await page.goto('http://127.0.0.1:5173/')
  await page.locator('.loading').waitFor({ state: 'detached' })
  await page.locator('canvas').waitFor()
  if (process.argv.includes('--poster')) {
    await page.addStyleTag({ content: 'header, footer, main { visibility:hidden!important }' })
    await page.locator('canvas').screenshot({ path: 'public/still.jpg', quality: 94 })
  } else {
    await page.screenshot({ path: 'preview/desktop.png' })
    for (const [width, height] of [
      [1280, 720],
      [390, 844],
      [375, 667],
      [812, 375],
    ]) {
      await page.setViewportSize({ width, height })
      await page.waitForTimeout(500)
      for (const name of [
        'home',
        'about',
        'projects',
        'certifications',
        'skills',
        'education',
        'contact',
      ]) {
        await page.evaluate(
          (name) => document.getElementById(name).scrollIntoView({ behavior: 'instant' }),
          name,
        )
        await page.waitForFunction(
          (name) => getComputedStyle(document.querySelector('.zone.' + name)).opacity === '1',
          name,
        )
        await page.waitForTimeout(300)
        await page.screenshot({ path: 'preview/' + width + '-' + name + '.png' })
      }
    }
  }
} finally {
  await browser.close()
}
