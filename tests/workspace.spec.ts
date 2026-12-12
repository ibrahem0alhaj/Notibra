import { test, expect, type Page } from '@playwright/test'
async function start(page: Page) {
  await page.goto('/')
  await page.locator('.pathway').click()
  await expect(page.locator('#q-now')).toBeVisible()
}
function tab(page: Page, name: string) {
  return page
    .locator('nav.tabs:visible, nav.bottom:visible')
    .getByRole('button', { name: new RegExp(name) })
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
test('two episodes, disagreement, explicit review, retained alerts, merge and split', async ({
  page,
}) => {
  await start(page)
  await choice(page, 'now', 'Yes').click()
  await page.locator('.strip').click()
  await page.getByRole('button', { name: 'Mark as seen' }).click()
  await expect(page.locator('.strip')).toBeVisible()
  await tab(page, 'Interview').click()
  await page.locator('#q-now summary').click()
  await choice(page, 'now', 'Collateral').click()
  await choice(page, 'now', 'No').click()
  await expect(page.locator('.strip')).toContainText('Conflicting answers')
  await tab(page, 'Presentation').click()
  await expect(page.locator('.narrative')).not.toContainText('ongoing chest pain')
  await expect(page.locator('.log')).toContainText('Seen this session')
  await page.locator('.safety .row').first().click()
  await page
    .locator('#q-now')
    .getByText(/Use this account/)
    .last()
    .click()
  await expect(page.locator('.strip')).toHaveCount(0)
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.locator('#complaint').fill('chest')
  await page.locator('.pathway').click()
  await choice(page, 'now', 'Yes').click()
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.getByText(/Merge episodes ·/).click()
  await page.locator('.episodes select').selectOption({ index: 1 })
  await page.getByRole('button', { name: 'Merge episodes', exact: true }).click()
  await expect(page.locator('.safety .row')).toContainText('Conflicting answers')
  await page.locator('.safety .row').click()
  await page
    .locator('#q-now')
    .getByText(/Use this account/)
    .first()
    .click()
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.getByText(/Split episode ·/).click()
  await page.locator('.episodes input').first().check()
  await page.getByRole('button', { name: 'Split episode', exact: true }).click()
  await expect(page.locator('.strip')).toContainText('#3')
  await page.locator('.episodebar select').selectOption({ index: 0 })
  await expect(choice(page, 'now', 'Yes')).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('.strip')).toContainText('#3')
  await width(page)
  await page.getByRole('button', { name: 'Clear session' }).click()
  await expect(page.locator('.strip,.log,.episodebar')).toHaveCount(0)
})
test('joint alert, evidence links, RTL and session isolation across pathways', async ({
  page,
  context,
}) => {
  const requests: string[] = [],
    logs: string[] = []
  page.on('console', (m) => logs.push(m.text()))
  page.on('pageerror', (err) => logs.push(err.message))
  await start(page)
  await page.evaluate(() => document.fonts.ready)
  context.on('request', (r) => requests.push(r.url()))
  await choice(page, 'now', 'Yes').click()
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.locator('#complaint').fill('SOB')
  await page.locator('[data-path=dyspnoea]').click()
  await choice(page, 'dyspNow', 'Yes').click()
  const marker = 'Fictional-Probe-B7'
  await page.locator('#q-respOnset input').fill(marker)
  await page.locator('.strip').click()
  const joint = page.locator('.warning').filter({ hasText: 'both reported now' })
  await expect(joint).toContainText('Chest pain · #1')
  await expect(joint).toContainText('Shortness of breath · #2')
  await joint.getByText('Mark as seen').click()
  await page.getByRole('button', { name: 'Languages' }).click()
  const settings = page.locator('dialog .langrow')
  await settings.nth(0).getByText('العربية').click()
  await settings.nth(2).getByText('العربية').click()
  await page.keyboard.press('Escape')
  await width(page)
  await tab(page, 'العرض').click()
  const report = page.locator('.narrative')
  await expect(report).toContainText(marker)
  await report.getByText(/ألم في الصدر حاليًا/).click()
  await report.locator('.evidence button').click()
  await expect(page.locator('#q-now')).toBeFocused()
  await choice(page, 'now', 'لا').click()
  await expect(page.locator('.strip')).toHaveCount(0)
  await tab(page, 'المراجعة').click()
  await page.locator('.log summary').click()
  await expect(page.locator('.log')).toContainText('تم الاطلاع')
  await width(page)
  await page.getByRole('button', { name: 'مسح الجلسة' }).click()
  await expect(page.locator('body')).not.toContainText(marker)
  await expect(page.locator('.episodebar,.strip,.log')).toHaveCount(0)
  expect(logs).toEqual([])
  expect(requests).toEqual([])
  expect(
    await page.evaluate(async () => [
      localStorage.length,
      sessionStorage.length,
      (await indexedDB.databases()).length,
      (await caches.keys()).length,
      document.cookie,
    ]),
  ).toEqual([0, 0, 0, 0, ''])
})
test('dry cough removes sputum evidence, pain locations and scores stay scoped', async ({ page }) => {
  await page.goto('/')
  const add = async (path: string) => {
    await page.getByRole('button', { name: 'Add complaint' }).click()
    await page.locator('[data-path=' + path + ']').click()
  }
  const next = async () => page.locator('main .primary').click()
  await page.locator('[data-path=cough]').click()
  await choice(page, 'coughType', 'productive').click()
  await next()
  await page.locator('#q-colour input').fill('fictional amber')
  await page.locator('main .controls .link').click()
  await choice(page, 'coughType', 'dry').click()
  await next()
  await expect(page.locator('#q-colour')).toHaveCount(0)
  await add('fever')
  await next()
  await choice(page, 'measured', 'Yes').click()
  await page.locator('#q-temperature input').fill('38.4 °C')
  await add('abdomen')
  await next()
  await choice(page, 'abdLocation', 'the lower abdomen').click()
  await page.locator('#q-lowerAbd input').fill('right side')
  await page.locator('#q-peak input').fill('6')
  await add('headache')
  await choice(page, 'rapidPeak', 'Yes').click()
  await expect(page.locator('.strip')).toContainText('Sudden headache')
  await next()
  await expect(page.locator('#q-peak input')).toHaveValue('')
  await page.locator('#q-peak input').fill('10')
  await page.locator('#q-headLocation input').fill('both temples')
  await tab(page, 'Presentation').click()
  const report = page.locator('.narrative')
  await expect(report).toContainText('cough is dry')
  await expect(report).not.toContainText('fictional amber')
  await expect(report).toContainText('38.4 °C')
  await expect(report).toContainText('both temples')
  await expect(report).toContainText('10/10')
  await report.getByText(/6\/10/).click()
  await expect(report.locator('.evidence')).toContainText('Abdominal pain · #3')
  await report.locator('.evidence button').click()
  await expect(page.locator('#q-lowerAbd input')).toHaveValue('right side')
  await expect(page.locator('#q-peak input')).toHaveValue('6')
  await expect(page.locator('.strip')).toContainText('#4')
  await width(page)
})
