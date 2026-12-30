import { test, expect } from '@playwright/test'
import { credentials } from '../src/credentials.js'
import { projects, profile, skills } from '../src/content.js'

async function visit(page, hash = '') {
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  await page.goto('/' + hash)
  await expect(page.locator('.loading')).toHaveCount(0, { timeout: 15000 })
  return errors
}

async function checkPanel(page, name) {
  await expect(page.locator('.zone.' + name)).toHaveCSS('opacity', '1')
}

async function checkProject(page, project) {
  const button = page.getByRole('button', { name: new RegExp(project.title) })
  // A floating WebGL plane moves continuously, including during hit testing.
  await expect(button).toBeVisible()
  const box = await button.boundingBox()
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('heading')).toHaveText(project.fullTitle || project.title)
  await expect(dialog.getByRole('link')).toHaveAttribute(
    'href',
    profile.github + '/' + project.repo,
  )
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
}

async function checkMainProjects(page) {
  const cards = page.locator('.projects .card')
  await expect(cards).toHaveCount(3)
  await expect(cards).toContainText(['Real-Time Chat', 'ClarifySQL', 'CampusFind'])
  await expect(page.locator('.projects .switcher')).toHaveCount(0)
  for (const project of projects) await checkProject(page, project)
}

test('WebGL, pointer response, scroll, project dialogs and contact links', async ({ page }) => {
  const errors = await visit(page)
  await expect(page.locator('canvas')).toBeVisible()
  await checkPanel(page, 'home')
  await page.mouse.move(980, 350, { steps: 8 })
  const fps = await page.evaluate(async () => {
    const frame = () => new Promise(requestAnimationFrame)
    const start = await frame()
    let end = start,
      count = 0
    while (end - start < 2500) {
      end = await frame()
      count++
    }
    return Math.round((1000 * count) / (end - start))
  })
  console.log('Chrome animation frames per second at 1440 × 900:', fps)
  await page.getByLabel('Pause animation').click()
  await expect(page.getByLabel('Play animation')).toBeVisible()
  await page.mouse.wheel(0, 670)
  await checkPanel(page, 'about')
  const portrait = page.getByRole('img', { name: 'Vinayak Kumar' })
  await expect(portrait).toHaveAttribute('src', '/vinayak.jpeg')
  await expect(portrait).toHaveJSProperty('naturalWidth', 1254)
  await page.getByLabel('Play animation').click()
  await page.getByRole('link', { name: 'My projects' }).click()
  await checkPanel(page, 'projects')
  await checkMainProjects(page)
  for (const section of ['certifications', 'skills', 'education', 'contact']) {
    await page.getByRole('link', { name: 'Next section' }).click()
    await checkPanel(page, section)
  }
  await expect(page.getByText(profile.email)).toHaveAttribute('href', 'mailto:' + profile.email)
  await expect(page.getByText(profile.phone)).toHaveAttribute('href', 'tel:' + profile.phone)
  await page.getByText('Back to top').click()
  await checkPanel(page, 'home')
  expect(errors).toEqual([])
})

test('mobile menu, deep link and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const errors = await visit(page, '#about')
  await checkPanel(page, 'about')
  await expect(page.getByLabel('Play animation')).toBeVisible()
  await page.getByLabel('Toggle menu').click()
  await page.getByRole('link', { name: 'Projects', exact: true }).click()
  await checkPanel(page, 'projects')
  await checkMainProjects(page)
  await page.getByText('Let’s talk').click()
  await checkPanel(page, 'contact')
  expect(errors).toEqual([])
})

test('fallback without WebGL retains project and contact access', async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === 'webgl2' ? null : getContext.call(this, type, ...args)
    }
  })
  const errors = await visit(page)
  await expect(page.locator('.poster')).toBeVisible()
  await page.getByText('View projects').click()
  await checkPanel(page, 'projects')
  await checkProject(page, projects[2])
  await page.getByText('Let’s talk').click()
  await checkPanel(page, 'contact')
  expect(errors).toEqual([])
})

test('contact validates, preserves failed drafts and submits once on retry', async ({ page }) => {
  const requests = []
  let release
  const waitForReply = new Promise((resolve) => {
    release = resolve
  })
  await page.route('https://formsubmit.co/**', async (route) => {
    const request = route.request()
    expect(request.url()).toBe('https://formsubmit.co/ajax/' + profile.email)
    expect(request.method()).toBe('POST')
    requests.push(request.postDataJSON())
    if (requests.length === 1) return route.fulfill({ json: { success: 'false' } })
    await waitForReply
    return route.fulfill({ json: { success: 'true', message: 'Form submitted' } })
  })
  const errors = await visit(page, '#contact')
  await checkPanel(page, 'contact')
  const email = page.getByLabel('Your email')
  const message = page.getByRole('textbox', { name: 'Message' })
  const send = page.getByRole('button', { name: 'Send message' })
  await email.fill('invalid-email')
  await message.fill('   ')
  await send.click()
  await expect(email).toBeFocused()
  await page.getByLabel('Name (optional)').fill('Visitor')
  await email.fill('visitor@example.com')
  await send.click()
  await expect(message).toBeFocused()
  expect(requests).toHaveLength(0)
  await message.fill('Can we talk about ClarifySQL?')
  await send.click()
  await expect(page.getByRole('status')).toContainText('Retry')
  await expect(message).toHaveValue('Can we talk about ClarifySQL?')
  await send.click()
  await expect(page.getByRole('button', { name: 'Sending…' })).toBeDisabled()
  release()
  await expect(page.getByRole('status')).toContainText('Message submitted')
  expect(requests).toHaveLength(2)
  expect(requests[1]).toMatchObject({
    name: 'Visitor',
    email: 'visitor@example.com',
    message: 'Can we talk about ClarifySQL?',
  })
  await expect(email).toHaveValue('')
  await expect(message).toHaveValue('')
  expect(errors).toEqual([])
})

test('slow confirmation succeeds once and a lost reply keeps the draft', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.clock.install()
  let requests = 0
  let release
  const reply = new Promise((resolve) => {
    release = resolve
  })
  await page.route('https://formsubmit.co/**', async (route) => {
    requests++
    if (requests === 2) return // Simulate a missing reply until the client aborts.
    await reply
    await route.fulfill({
      contentType: 'text/html; charset=UTF-8',
      body: '{"success":"true","message":"The form was submitted successfully."}',
    })
  })
  await visit(page, '#contact')
  await checkPanel(page, 'contact')
  const email = page.getByLabel('Your email')
  const message = page.getByRole('textbox', { name: 'Message' })
  const send = page.getByRole('button', { name: 'Send message' })
  const status = page.getByRole('status')
  await email.fill('visitor@example.com')
  await message.fill('Slow response')
  await send.click()
  await expect.poll(() => requests).toBe(1)
  await page.clock.fastForward(59000)
  await expect(status).toContainText('Waiting for confirmation')
  await expect(page.getByRole('button', { name: 'Sending…' })).toBeDisabled()
  await expect(message).toHaveValue('Slow response')
  release()
  await expect(status).toContainText('Message submitted')
  await expect(message).toHaveValue('')
  await page.clock.fastForward(125000)
  await expect(status).toContainText('Message submitted')
  expect(requests).toBe(1)

  await email.fill('visitor@example.com')
  await message.fill('Keep this draft')
  await send.click()
  await expect.poll(() => requests).toBe(2)
  await page.clock.fastForward(121000)
  await expect(status).toContainText('Sending again may create a duplicate')
  await expect(message).toHaveValue('Keep this draft')
  await expect(email).toHaveValue('visitor@example.com')
  expect(requests).toBe(2)
})

test('contact fits portrait, landscape and laptop screens and handles pending activation', async ({
  page,
}) => {
  await page.route('https://formsubmit.co/**', (route) =>
    route.fulfill({ json: { success: 'true', message: 'Please activate your form' } }),
  )
  await visit(page, '#contact')
  await checkPanel(page, 'contact')
  for (const [width, height] of [
    [1440, 900],
    [1280, 720],
    [390, 844],
    [375, 667],
    [320, 568],
    [812, 375],
  ]) {
    await page.setViewportSize({ width, height })
    await page.waitForTimeout(600)
    await checkPanel(page, 'contact')
    await page.screenshot({ path: 'preview/' + width + '-contact.png' })
    const box = await page.locator('.contact-copy').boundingBox()
    const header = await page.locator('header').boundingBox()
    const footer = await page.locator('footer').boundingBox()
    expect(box.y, 'header overlap at ' + width).toBeGreaterThan(header.y + header.height)
    expect(box.y + box.height, 'footer overlap at ' + width).toBeLessThan(footer.y)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByLabel('Your email').fill('visitor@example.com')
  await page.getByRole('textbox', { name: 'Message' }).fill('Hello Vinayak')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByRole('status')).toContainText('Delivery pending')
  await expect(page.getByRole('textbox', { name: 'Message' })).toHaveValue('Hello Vinayak')
})

test('profile, résumé, credential categories and skill groups', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const errors = await visit(page)
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Résumé' }).click(),
  ])
  expect(download.suggestedFilename()).toBe('vinayak-kumar-cv.pdf')
  expect(await download.failure()).toBeNull()
  await page.getByRole('navigation').getByText('About').click()
  await checkPanel(page, 'about')
  expect(await page.locator('.portrait img').evaluate((el) => el.naturalWidth)).toBeGreaterThan(400)
  await expect(page.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    profile.linkedin,
  )
  await page.getByRole('navigation').getByText('Certifications').click()
  await checkPanel(page, 'certifications')
  for (const { category, items } of credentials) {
    await page.getByRole('button', { name: category, exact: true }).click()
    await expect(page.locator('.credential')).toHaveCount(items.length)
    for (const [, title, , url] of items) {
      await expect(page.getByRole('link', { name: 'Verify ' + title })).toHaveAttribute('href', url)
    }
  }
  await page.getByRole('navigation').getByText('Skills').click()
  await checkPanel(page, 'skills')
  for (const [, items] of skills) {
    for (const item of items)
      await expect(page.getByText(item, { exact: true }).filter({ visible: true })).toBeVisible()
  }
  await page.getByRole('navigation').getByText('Education').click()
  await checkPanel(page, 'education')
  await expect(page.locator('.education')).toContainText('2023–2027')
  await expect(page.locator('.education')).toContainText('ILP Eligible')
  expect(errors).toEqual([])
})
