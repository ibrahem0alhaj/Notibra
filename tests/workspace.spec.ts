import { test, expect, type Page } from '@playwright/test'
async function start(page: Page) {
  await page.goto('/')
  await page.locator('.pathway').click()
  await expect(page.locator('#q-now')).toBeVisible()
}
function tab(page: Page, name: string) {
  return page.locator('nav:visible').getByRole('button', { name: new RegExp(name) })
}
function choice(page: Page, key: string, name: string) {
  return page.locator('#q-' + key).getByRole('button', { name, exact: true })
}
async function width(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
}
test('fictional adult, exercise threshold, safety, stale evidence and correction', async ({
  page,
  isMobile,
}) => {
  await page.goto('/')
  await page.locator('#q-age input').pressSequentially('56')
  await page.locator('#complaint').fill('CP')
  await page.locator('.pathway').click()
  await choice(page, 'now', 'No').click()
  await expect(page.locator('#q-last')).toBeVisible()
  await choice(page, 'breath', 'Unknown').click()
  await page.locator('.primary').click()
  await expect(page.locator('#q-rest')).toHaveCount(0)
  await choice(page, 'exertion', 'Yes').click()
  await choice(page, 'lessEffort', 'Yes').click()
  await choice(page, 'rest', 'Yes').click()
  await page.locator('#q-restTime input').fill('4')
  await page.locator('#q-walk input').fill('350')
  await expect(page.locator('.strip')).toContainText('immediately')
  await expect(page.locator('.strip')).toContainText('Change in threshold')
  await tab(page, 'Presentation').click()
  const narrative = page.locator('.narrative')
  await expect(narrative).toContainText('56 years old')
  await expect(narrative).toContainText('350 m')
  await expect(narrative).toContainText('denies ongoing chest pain')
  await expect(narrative).not.toContainText('breathlessness')
  await expect(page.locator('.safety')).toContainText('Breathlessness')
  await expect(page.locator('.strip')).toBeVisible()
  await narrative.getByText(/350 m/).click()
  await expect(narrative.locator('.evidence')).toContainText('Walking distance')
  await narrative.locator('.evidence button').click()
  await choice(page, 'exertion', 'No').click()
  await expect(page.locator('.strip')).toHaveCount(0)
  await expect(page.locator('#q-walk')).toHaveCount(0)
  await tab(page, 'Presentation').click()
  await expect(narrative).not.toContainText('350')
  await expect(narrative).not.toContainText('4 min')
  await expect(page.locator('main')).toContainText('Inactive answers')
  await tab(page, 'Interview').click()
  await choice(page, 'exertion', 'Yes').click()
  await expect(page.locator('#q-walk input')).toHaveValue('')
  await expect(page.locator('.strip')).toHaveCount(0)
  await choice(page, 'walk', 'Confirm again').click()
  await tab(page, 'Presentation').click()
  await expect(narrative).toContainText('350 m')
  await width(page)
  if (!isMobile)
    console.log(
      'Desktop navigation to load (ms)',
      await page.evaluate(() => Math.round(performance.getEntriesByType('navigation')[0].duration)),
    )
})
test('independent languages, keyboard, gap navigation, dark mode and Arabic warnings', async ({
  page,
  isMobile,
}) => {
  await start(page)
  await expect(page.locator('#q-now .prompt')).toHaveAttribute('lang', 'ar')
  await choice(page, 'now', 'Yes').focus()
  await page.keyboard.press('Enter')
  await page.locator('.strip').click()
  await expect(page.locator('.alarm')).toContainText('Ongoing chest pain')
  await page.locator('.chips').getByText('Prolonged pain').click()
  await expect(page.locator('#q-prolonged')).toBeFocused()
  await page.locator('#q-prolonged select').selectOption('declined')
  await page.getByRole('button', { name: 'Languages' }).click()
  const settings = page.locator('dialog .langrow')
  await settings.nth(1).getByText('English').click()
  await settings.nth(0).getByText('العربية').click()
  await page.keyboard.press('Escape')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('#q-now .prompt')).toHaveAttribute('lang', 'en')
  await page.getByRole('button', { name: 'تغيير المظهر' }).click()
  await expect(page.locator('html')).toHaveClass('dark')
  await width(page)
  await tab(page, 'العرض').click()
  await expect(page.locator('.narrative')).toContainText('ongoing chest pain')
  await page.getByRole('button', { name: 'اللغات' }).click()
  await settings.nth(2).getByText('العربية').click()
  await page.keyboard.press('Escape')
  await expect(page.locator('.narrative')).toContainText('ألم في الصدر')
  await expect(page.locator('main')).toContainText('فضّل عدم الإجابة')
  await expect(page.locator('.strip')).toContainText('الطوارئ')
  await width(page)
  if (isMobile) {
    await page.getByRole('button', { name: 'أقسام القصة' }).click()
    await page.locator('dialog .navbtn').filter({ hasText: 'العلاقة بالمجهود' }).click()
    await expect(page.locator('#q-exertion')).toBeVisible()
  }
  await page.setViewportSize({ width: 768, height: 1024 })
  await page.evaluate(() => (document.documentElement.style.fontSize = '125%'))
  await width(page)
})
test('session-only state, no external traffic, no storage or logs, reload and clear', async ({
  page,
  context,
}) => {
  const requests: string[] = [],
    messages: string[] = []
  context.on('request', (r) => requests.push(r.url()))
  page.on('console', (m) => messages.push(m.text()))
  page.on('pageerror', (e) => messages.push(e.message))
  await start(page)
  await page.evaluate(() => document.fonts.ready)
  expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
  requests.length = 0
  const marker = 'FictionalProbe-Z9'
  await choice(page, 'now', 'No').click()
  await page.locator('#q-last input').fill(marker)
  await tab(page, 'Presentation').click()
  await expect(page.locator('.narrative')).toContainText(marker)
  expect(
    await page.evaluate(async () => [
      localStorage.length,
      sessionStorage.length,
      (await indexedDB.databases()).length,
      (await caches.keys()).length,
      document.cookie,
    ]),
  ).toEqual([0, 0, 0, 0, ''])
  expect(page.url()).not.toContain(marker)
  expect(await page.title()).not.toContain(marker)
  expect(messages).toEqual([])
  expect(requests).toEqual([])
  await context.setOffline(true)
  await page.getByRole('button', { name: 'Clear session' }).click()
  await expect(page.locator('body')).not.toContainText(marker)
  await page.locator('.pathway').click()
  await choice(page, 'now', 'No').click()
  await expect(page.locator('#q-last input')).toHaveValue('')
  await page.locator('#q-last input').fill(marker)
  await context.setOffline(false)
  await page.reload()
  await expect(page.locator('#q-last')).toHaveCount(0)
  await expect(page.locator('.pathway')).toBeVisible()
  expect(requests.join('')).not.toContain(marker)
})
