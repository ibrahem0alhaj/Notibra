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
function stores(page: Page) {
  return page.evaluate(async () => [
    localStorage.length,
    sessionStorage.length,
    (await indexedDB.databases()).length,
    (await caches.keys()).length,
    (await navigator.serviceWorker.getRegistrations()).length,
    document.cookie,
  ])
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

async function section(page: Page, title: string) {
  const menu = page.getByRole('button', { name: /^(History sections|أقسام القصة)$/ }).first()
  if (!(await page.locator('aside.left').isVisible())) await menu.click()
  await page.locator('.sections:visible .navbtn').filter({ hasText: title }).click()
}

test('palpitations, a second possible blackout, shared evidence and bilingual recovery', async ({
  page,
}) => {
  await page.goto('/')
  await page.locator('#complaint').fill('خفقان')
  await page.locator('[data-path=palpitations]').click()
  await expect(page.locator('#q-palNow .prompt')).toContainText('الخفقان')
  await choice(page, 'palNow', 'Yes').click()
  await choice(page, 'palPersistent', 'Yes').click()
  await expect(page.locator('.strip')).toContainText('Persistent palpitations')
  await choice(page, 'palNow', 'No').click()
  await expect(page.locator('.strip')).toHaveCount(0)
  await choice(page, 'episodeExercise', 'just after stopping exercise').click()
  await choice(page, 'loss', 'No').click()
  await section(page, 'Heartbeat pattern')
  await choice(page, 'palEnd', 'gradually').click()
  await choice(page, 'palCadence', 'irregular').click()
  await section(page, 'Family history')
  await choice(page, 'suddenDeath', 'Yes').click()
  await choice(page, 'youngCardiacDeath', 'Yes').click()
  await expect(page.locator('.strip')).toContainText('Shared history')
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.locator('#complaint').fill('blackout')
  await page.locator('[data-path=syncope]').click()
  await expect(choice(page, 'loss', 'No')).toHaveAttribute('aria-pressed', 'false')
  await choice(page, 'loss', 'Yes').click()
  await choice(page, 'recoveryState', 'incomplete').click()
  await section(page, 'Recovery')
  await page.locator('#q-residual input').fill('fictional recovery marker')
  await tab(page, 'Presentation').click()
  const report = page.locator('.narrative')
  await expect(report).toContainText('felt irregular')
  await expect(report).not.toContainText('diagnosis')
  await expect(report).toContainText('fictional recovery marker')
  await expect(report.getByText(/sudden cardiac death before age 40/)).toHaveCount(1)
  const alert = page.locator('.warning').filter({ hasText: 'urgent cardiovascular assessment' })
  await expect(alert).toContainText('Syncope / blackout · #2')
  await expect(alert).toContainText('Shared history')
  await alert.getByText(/Loss of consciousness · Yes/).click()
  await expect(page.locator('#q-loss')).toBeFocused()
  await choice(page, 'recoveryState', 'complete').click()
  await section(page, 'Recovery')
  await expect(page.locator('#q-residual')).toHaveCount(0)
  await page.locator('#q-recoveryTime input').fill('about 15 minutes')
  await page.getByRole('button', { name: 'Languages' }).click()
  const settings = page.locator('dialog .langrow')
  await settings.nth(1).getByText('English').click()
  await settings.nth(2).getByText('العربية').click()
  await settings.nth(0).getByText('العربية').click()
  await page.keyboard.press('Escape')
  await expect(page.locator('#q-recoveryTime .prompt')).toHaveAttribute('lang', 'en')
  await width(page)
  await tab(page, 'العرض').click()
  await expect(report).toHaveAttribute('dir', 'rtl')
  await expect(report).toContainText('about 15 minutes')
  await expect(report).toContainText('غير منتظمة')
  await expect(report).not.toContainText('fictional recovery marker')
  await width(page)
})

test('direct witness evidence, unavailable account, Arabic reversals and private clear', async ({
  page,
  context,
}) => {
  const requests: string[] = [],
    logs: string[] = []
  context.on('request', (request) => requests.push(request.url()))
  page.on('console', (message) => logs.push(message.text()))
  page.on('pageerror', (error) => logs.push(error.message))
  await page.goto('/')
  await page.getByRole('button', { name: 'Languages' }).click()
  const settings = page.locator('dialog .langrow')
  await settings.nth(2).getByText('العربية').click()
  await settings.nth(0).getByText('العربية').click()
  await page.keyboard.press('Escape')
  await page.locator('#complaint').fill('أغمي علي')
  await page.locator('[data-path=syncope]').click()
  await page.evaluate(() => document.fonts.ready)
  expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
  requests.length = 0
  await choice(page, 'loss', 'غير معروف').click()
  await section(page, 'إفادة الشاهد')
  await choice(page, 'witnessed', 'نعم').click()
  await choice(page, 'witnessAvailable', 'لا').click()
  await expect(page.locator('#q-witnessStory')).toHaveCount(0)
  await choice(page, 'witnessAvailable', 'نعم').click()
  await expect(page.locator('#q-witnessStory .accounts')).toContainText('شاهد مباشر')
  const marker = 'Fictional-Witness-03'
  await page.locator('#q-witnessStory input').fill(marker)
  await choice(page, 'jerking', 'نعم').click()
  await page.locator('#q-jerkDuration input').fill('لحظات')
  await expect(page.locator('.strip')).toContainText('نفضات الأطراف')
  await width(page)
  await tab(page, 'العرض').click()
  const report = page.locator('.narrative')
  await expect(report).toContainText('بحسب المرافق')
  await expect(report).toContainText('لحظات')
  await expect(report).not.toContainText('الصرع')
  await report.getByText(new RegExp(marker)).click()
  await expect(report.locator('.evidence')).toContainText('مرافق')
  await report.locator('.evidence button').click()
  await expect(page.locator('#q-witnessStory')).toBeFocused()
  await choice(page, 'witnessAvailable', 'لا').click()
  await expect(page.locator('.strip')).toHaveCount(0)
  await tab(page, 'العرض').click()
  await expect(report).not.toContainText(marker)
  await expect(report).not.toContainText('لحظات')
  await expect(page.locator('main')).toContainText('الإجابات غير النشطة')
  await width(page)
  expect(page.url()).not.toContain(marker)
  expect(await page.title()).not.toContain(marker)
  expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
  await context.setOffline(true)
  await page.getByRole('button', { name: 'مسح الجلسة' }).click()
  await expect(page.locator('body')).not.toContainText(marker)
  await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
  expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
  expect(await context.cookies()).toEqual([])
  expect(requests).toEqual([])
  expect(logs).toEqual([])
})

test('positional and nocturnal symptoms, report provenance and separate current complaints', async ({
  page,
}) => {
  await page.goto('/')
  await page.locator('#complaint').fill('orthopnea')
  await page.locator('[data-path=orthopnoea]').click()
  await choice(page, 'dyspNow', 'Yes').click()
  await section(page, 'Breathing history')
  await expect(page.locator('#q-flat .prompt')).toHaveAttribute('lang', 'ar')
  await choice(page, 'flat', 'Yes').click()
  await page.locator('#q-pillows input').fill('0')
  await choice(page, 'wake', 'Yes').click()
  await choice(page, 'flatWorse', 'Yes').click()
  await expect(page.locator('.strip')).toContainText('New or worsening')
  await section(page, 'Position and sleep')
  await choice(page, 'sitRelief', 'Yes').click()
  await page.locator('#q-sitDelay input').fill('a few moments')
  await page.locator('#q-wakeDelay input').fill('about two hours')
  await width(page)
  await tab(page, 'Presentation').click()
  const report = page.locator('.narrative')
  await expect(report).toContainText('about two hours')
  await expect(report).toContainText('a few moments')
  await report.getByText(/comfort was 0/).click()
  await expect(report.locator('.evidence')).toContainText('Orthopnoea · #1')
  await report.locator('.evidence button').click()
  await expect(page.locator('#q-pillows')).toBeFocused()
  await choice(page, 'flat', 'No').click()
  await expect(page.locator('.strip')).toHaveCount(0)
  await tab(page, 'Presentation').click()
  await expect(report).not.toContainText('comfort was')
  await expect(report).not.toContainText('a few moments')
  await expect(report).toContainText('about two hours')
  await tab(page, 'Interview').click()
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.locator('[data-path=dyspnoea]').click()
  await expect(choice(page, 'dyspNow', 'Yes')).toHaveAttribute('aria-pressed', 'false')
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.locator('[data-path=oedema]').click()
  await choice(page, 'oedemaNow', 'Yes').click()
  await page.locator('.strip').click()
  const joint = page.locator('.warning').filter({ hasText: 'both reported now' })
  await expect(joint).toContainText('Peripheral oedema · #3')
  await expect(joint).toContainText('Orthopnoea · #1')
  await expect(joint).not.toContainText('#2')
  await joint.getByText('Mark as seen').click()
  await joint.getByText(/Current breathlessness/).click()
  await expect(page.locator('#q-dyspNow')).toBeFocused()
  await choice(page, 'dyspNow', 'Unknown').click()
  await expect(page.locator('.strip')).toHaveCount(0)
  await tab(page, 'Review').click()
  await expect(page.locator('.log')).toContainText('Seen this session')
  await expect(page.locator('.safety .chips')).toContainText('#1 · Current breathlessness')
  await width(page)
})

test('Arabic swelling distribution, timing, breathing overlap and offline private clear', async ({
  page,
  context,
}) => {
  const requests: string[] = [],
    logs: string[] = []
  context.on('request', (r) => requests.push(r.url()))
  page.on('console', (m) => logs.push(m.text()))
  page.on('pageerror', (e) => logs.push(e.message))
  await page.goto('/')
  await page.getByRole('button', { name: 'Languages' }).click()
  const settings = page.locator('dialog .langrow')
  await settings.nth(1).getByText('English').click()
  await settings.nth(2).getByText('العربية').click()
  await settings.nth(0).getByText('العربية').click()
  await page.keyboard.press('Escape')
  await page.locator('#complaint').fill('تورم الساقين')
  await page.locator('[data-path=oedema]').click()
  await expect(page.locator('#q-oedemaBreath .prompt')).toHaveAttribute('lang', 'en')
  await page.evaluate(() => document.fonts.ready)
  expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
  requests.length = 0
  const marker = 'Fictional-Oedema-03'
  await choice(page, 'oedemaBreath', 'نعم').click()
  await page.locator('#q-oedemaBreathPattern input').fill(marker)
  await expect(page.locator('.strip')).toContainText('ضيق النفس مع التورّم')
  await section(page, 'توزّع التورّم')
  await choice(page, 'legSide', 'اليسرى فقط').click()
  await choice(page, 'legTender', 'نعم').click()
  await page.locator('#q-legExtent input').fill('إلى الركبة')
  await width(page)
  await section(page, 'تغيّر التورّم مع الوقت')
  await choice(page, 'oedemaCourse', 'متقلّب').click()
  await choice(page, 'oedemaIntervals', 'نعم').click()
  await page.locator('#q-oedemaFrequency input').fill('مرتين في الأسبوع')
  await tab(page, 'العرض').click()
  const report = page.locator('.narrative')
  await expect(report).toHaveAttribute('dir', 'rtl')
  await expect(report).toContainText(marker)
  await expect(report).toContainText('مرتين في الأسبوع')
  await report.getByText(/إلى الركبة/).click()
  await report.locator('.evidence button').click()
  await choice(page, 'legSide', 'الجهتان').click()
  await expect(page.locator('#q-legTender')).toHaveCount(0)
  await expect(page.locator('#q-legExtent input')).toHaveValue('')
  await choice(page, 'legDifference', 'أشد في الجهة اليمنى').click()
  await section(page, 'التقييم الأولي')
  await choice(page, 'oedemaBreath', 'لا').click()
  await expect(page.locator('.strip')).toHaveCount(0)
  await page.getByRole('button', { name: 'إضافة شكوى' }).click()
  await page.locator('#complaint').fill('يضيق نفسي إذا انسدحت')
  await page.locator('[data-path=orthopnoea]').click()
  await section(page, 'تاريخ التنفس')
  await choice(page, 'wake', 'نعم').click()
  await section(page, 'الوضعية والنوم')
  await choice(page, 'wakeGasping', 'نعم').click()
  await expect(page.locator('.strip')).toContainText('اللهاث')
  await tab(page, 'العرض').click()
  await expect(report).toContainText('أشد في الجهة اليمنى')
  await expect(report).toContainText('لهاث عند الاستيقاظ')
  await expect(report).not.toContainText('إلى الركبة')
  await expect(report).not.toContainText(marker)
  await expect(report).not.toContainText('قصور القلب')
  await width(page)
  expect(page.url()).not.toContain(marker)
  expect(await page.title()).not.toContain(marker)
  expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
  await context.setOffline(true)
  await page.getByRole('button', { name: 'مسح الجلسة' }).click()
  await expect(page.locator('body')).not.toContainText(marker)
  await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
  expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
  expect(await context.cookies()).toEqual([])
  expect(requests).toEqual([])
  expect(logs).toEqual([])
})

for (const lang of ['en', 'ar'] as const) {
  test(
    'walking and activity limits, evidence and private clear in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar'
      const yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await page.locator('#complaint').fill(ar ? 'العرج المتقطع' : 'calf cramps')
      await page.locator('[data-path=claudication]').click()
      await expect(page.locator('#q-legCold .prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await choice(page, 'legCold', yes).click()
      await expect(page.locator('.strip')).toContainText(ar ? 'برودة مفاجئة' : 'Suddenly cold limb')
      const marker = 'Fictional-Limb-03'
      await page.locator('#q-limbChangeTime input').fill(marker)
      await width(page)
      await choice(page, 'legCold', no).click()
      await expect(page.locator('.strip')).toHaveCount(0)
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await choice(page, 'legSideSymptoms', ar ? 'الجهتان' : 'both sides').click()
      await choice(page, 'legComparison', ar ? 'أشد في اليمين' : 'worse on the right').click()
      await page.locator('#q-legSite input').fill(ar ? 'بطة الساق' : 'calves')
      await section(page, ar ? 'العلاقة بالمجهود' : 'Exertional pattern')
      await choice(page, 'legEffort', yes).click()
      await choice(page, 'legWalking', yes).click()
      await page.locator('#q-legDistance input').fill('120')
      await choice(page, 'legRelief', yes).click()
      await page.locator('#q-legReliefTime input').fill(ar ? 'دقيقتين' : 'two minutes')
      await width(page)
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill(ar ? 'أتعب بسرعة' : 'exercise intolerance')
      await page.locator('[data-path=exercise]').click()
      await expect(page.locator('#q-activityDrop .prompt')).toHaveAttribute('lang', lang)
      await choice(page, 'dailyBreath', yes).click()
      await section(page, ar ? 'القدرة على النشاط اليومي' : 'Daily function')
      await choice(page, 'walkingLimit', yes).click()
      await page.locator('#q-walkBefore input').fill('850')
      await page.locator('#q-walkNow input').fill('220')
      await width(page)
      await section(page, ar ? 'التعافي' : 'Recovery')
      await choice(page, 'activityRecovered', no).click()
      await page.locator('#q-activityResidual input').fill(ar ? 'تعب حتى الظهر' : 'tired until noon')
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      await presentation.click()
      const report = page.locator('.narrative')
      await expect(report).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(report).toContainText(ar ? 'أشد في اليمين' : 'worse on the right')
      await expect(report).toContainText(ar ? 'دقيقتين' : 'two minutes')
      await expect(report).toContainText('850')
      await expect(report).toContainText('220')
      await expect(report).toContainText(ar ? 'تعب حتى الظهر' : 'tired until noon')
      await expect(report).not.toContainText(marker)
      await expect(page.locator('.strip')).toContainText(ar ? 'الأعمال اليومية' : 'everyday tasks')
      await report.getByText(/120/).click()
      await expect(report.locator('.evidence')).toContainText('#1')
      await width(page)
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-legDistance')).toBeFocused()
      await choice(page, 'legEffort', no).click()
      await presentation.click()
      await expect(report).not.toContainText('120')
      await expect(report).not.toContainText(ar ? 'دقيقتين' : 'two minutes')
      await expect(report).toContainText('220')
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'cyanosis observation, warning, evidence and offline clear in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar'
      const yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await page.locator('#complaint').fill(ar ? 'زرقة الشفاه' : 'gray lips')
      await page.locator('[data-path=cyanosis]').click()
      await expect(page.locator('#q-blueNow .prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await choice(page, 'blueNow', ar ? 'غير معروف' : 'Unknown').click()
      await choice(page, 'blueSudden', yes).click()
      await expect(page.locator('.strip')).toContainText(ar ? 'تغيّر مفاجئ' : 'Sudden colour change')
      const timing = page.locator('#q-blueLastUsual input')
      await timing.fill(ar ? 'الشفتان قبل ساعة' : 'lips an hour ago')
      if (await page.locator('nav.bottom').isVisible()) {
        const tabsTop = await page.locator('nav.bottom').evaluate((el) => el.getBoundingClientRect().top)
        expect(await timing.evaluate((el) => el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(
          tabsTop,
        )
      }
      await width(page)
      await choice(page, 'blueSudden', no).click()
      await expect(page.locator('.strip')).toHaveCount(0)
      await choice(page, 'colourDistal', yes).click()
      const colourSection = ar ? 'تاريخ تغيّر اللون' : 'Colour history'
      await section(page, colourSection)
      await expect(page.locator('#q-colourVisibility .prompt')).toContainText(
        ar ? 'البشرة البنية أو السوداء' : 'brown or black skin',
      )
      await choice(page, 'colourConfidence', ar ? 'صعبة' : 'difficult').click()
      const limit = ar ? 'إضاءة خافتة' : 'dim light'
      await page.locator('#q-colourLimits input').fill(limit)
      await choice(page, 'colourObserver', ar ? 'شخص آخر' : 'someone else').click()
      await choice(page, 'colourWitnessAvailable', yes).click()
      await width(page)
      await section(page, ar ? 'إفادة الشاهد' : 'Witness account')
      await expect(page.locator('#q-colourWitness .accounts')).toContainText(
        ar ? 'شاهد مباشر' : 'Direct witness',
      )
      const marker = 'Fictional-Colour-04'
      await page.locator('#q-colourWitness input').fill(marker)
      await section(page, ar ? 'التعرّضات' : 'Exposures')
      await choice(page, 'colourCold', yes).click()
      await page.locator('#q-colourColdCourse input').fill(ar ? 'بعد السباحة' : 'after swimming')
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      await presentation.click()
      const report = page.locator('.narrative')
      await expect(report).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(report).toContainText(limit)
      await expect(report).toContainText(ar ? 'بعد السباحة' : 'after swimming')
      await expect(report).toContainText(ar ? 'بحسب المرافق' : 'Collateral account')
      await expect(report).not.toContainText(
        /lips an hour ago|الشفتان قبل ساعة|hypox|oxygen|أكسجين|تشخيص/i,
      )
      await expect(page.locator('.strip')).toContainText(
        ar ? 'في اليدين أو القدمين' : 'Blue or grey hands or feet',
      )
      await expect(page.locator('.safety')).toContainText(
        ar ? 'لون أزرق أو رمادي الآن' : 'Blue or grey now',
      )
      await report.getByText(new RegExp(marker)).click()
      await expect(report.locator('.evidence')).toContainText(ar ? 'مرافق' : 'Collateral')
      await width(page)
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-colourWitness')).toBeFocused()
      await section(page, colourSection)
      await choice(page, 'colourWitnessAvailable', no).click()
      await presentation.click()
      await expect(report).not.toContainText(marker)
      await expect(report).toContainText(limit)
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'sputum and possible blood, current overlap, evidence and offline clear in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar'
      const yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await page.locator('#complaint').fill(ar ? 'يطلع لي بلغم' : 'phlegm')
      await page.locator('[data-path=sputum]').click()
      await expect(page.locator('#q-bloodNow .prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await choice(page, 'bloodNow', no).click()
      await choice(page, 'bloodOther', no).click()
      await expect(page.locator('#q-bloodBeyond')).toHaveCount(0)
      await choice(page, 'dyspNow', yes).click()
      await section(page, ar ? 'السعال والبلغم' : 'Cough and sputum')
      await choice(page, 'phlegmRaised', yes).click()
      await choice(page, 'phlegmOrigin', ar ? 'مختلط أو غير واضح' : 'mixed or unclear').click()
      await page.locator('#q-phlegmDay input').fill(ar ? 'نصف كوب' : 'half a cup')
      await page.locator('#q-phlegmLook input').fill(ar ? 'أخضر ولزج' : 'sticky green')
      await choice(page, 'phlegmUsual', yes).click()
      await page.locator('#q-phlegmBaseline input').fill(ar ? 'أقل عادة' : 'usually less')
      await width(page)
      const tabs = page.locator('nav.bottom')
      if (await tabs.isVisible()) {
        const bottom = await page
          .locator('#q-phlegmBaseline input')
          .evaluate((el) => el.getBoundingClientRect().bottom)
        expect(bottom).toBeLessThanOrEqual(await tabs.evaluate((el) => el.getBoundingClientRect().top))
      }
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill(ar ? 'أكح دم' : 'hemoptysis')
      await page.locator('[data-path=haemoptysis]').click()
      await choice(page, 'bloodNow', yes).click()
      await choice(page, 'bloodOther', no).click()
      await expect(page.locator('.strip')).toContainText(
        ar ? 'ضيق النفس الحالي' : 'Current breathlessness',
      )
      await choice(page, 'bloodBeyond', yes).click()
      await width(page)
      await section(page, ar ? 'احتمال وجود دم' : 'Possible blood')
      await choice(
        page,
        'bloodOrigin',
        ar ? 'غير واضح أو قد يكون أكثر من موضع' : 'unclear or possibly more than one site',
      ).click()
      const marker = 'Fictional-Source-05'
      await page.locator('#q-bloodClues input').fill(marker)
      await page.locator('#q-bloodAmount input').fill(ar ? 'صعب التقدير' : 'hard to estimate')
      await width(page)
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      await presentation.click()
      const report = page.locator('.narrative')
      await expect(report).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(report).toContainText(ar ? 'نصف كوب' : 'half a cup')
      await expect(report).toContainText(ar ? 'أقل عادة' : 'usually less')
      await expect(report).toContainText(ar ? 'صعب التقدير' : 'hard to estimate')
      await expect(report).not.toContainText(
        /diagnos|infection|massive|mL|emergency|تشخيص|عدوى|ملليلتر|طارئ/i,
      )
      await expect(page.locator('.safety')).toContainText(
        ar ? 'دون انتظار تقدير الكمية' : 'Do not wait to estimate',
      )
      await expect(page.locator('.safety')).toContainText(
        ar ? 'صعوبة التنفس حاليًا' : 'breathing difficulty are both reported now',
      )
      await report.getByText(new RegExp(marker)).click()
      await expect(report.locator('.evidence')).toContainText('bloodClues')
      await width(page)
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-bloodClues')).toBeFocused()
      await section(page, ar ? 'التقييم الأولي' : 'Initial assessment')
      await choice(page, 'bloodNow', no).click()
      await expect(page.locator('.strip')).toHaveCount(0)
      await presentation.click()
      await expect(report).not.toContainText(marker)
      await expect(report).not.toContainText(ar ? 'صعب التقدير' : 'hard to estimate')
      await expect(report).toContainText(ar ? 'أخضر ولزج' : 'sticky green')
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'wheeze and pleuritic pain, reversible evidence and session privacy in ' + lang,
    async ({ page, context, isMobile }) => {
      const ar = lang === 'ar'
      const yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await page.locator('#complaint').fill(ar ? 'صدري يصفر' : 'wheezing')
      await page.locator('[data-path=wheeze]').click()
      await expect(page.locator('#q-throatChange .prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await choice(page, 'throatChange', yes).click()
      await expect(page.locator('.strip')).toBeVisible()
      await choice(page, 'throatChange', no).click()
      await choice(page, 'wheezeNow', yes).click()
      await section(page, ar ? 'تاريخ التنفس' : 'Breathing history')
      await choice(page, 'soundCertainty', ar ? 'صوت يصعب تحديده' : 'difficult to identify').click()
      await page.locator('#q-soundLimits input').fill(ar ? 'ضجيج المروحة' : 'fan noise')
      await choice(page, 'soundPhase', ar ? 'مع الزفير' : 'on breathing out').click()
      await choice(page, 'soundBefore', yes).click()
      const baseline = ar ? 'مرة في الشتاء' : 'once in winter'
      await page.locator('#q-soundBaseline input').fill(baseline)
      await expect(page.locator('.strip')).toHaveCount(0)
      await width(page)
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill(ar ? 'ألم مع الشهيق' : 'pleuritic pain')
      await page.locator('[data-path=pleuritic]').click()
      await choice(page, 'dyspNow', yes).click()
      const strip = page.locator('.strip')
      await expect(strip).toContainText(ar ? 'صفير الآن' : 'Whistling now')
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await expect(page.locator('#q-pleuritic .prompt')).toHaveAttribute('lang', lang)
      await choice(page, 'pleuritic', yes).click()
      await choice(
        page,
        'painPhase',
        ar ? 'دون زيادة في أي من المرحلتين' : 'no worsening in either phase',
      ).click()
      const marker = 'Fictional-Deep-06'
      const input = page.locator('#q-inspirationDetail input')
      await input.fill(marker)
      if (isMobile)
        expect(await input.evaluate((el) => el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(
          await page.locator('nav.bottom').evaluate((el) => el.getBoundingClientRect().top),
        )
      await width(page)
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      await presentation.click()
      const report = page.locator('.narrative')
      await expect(report).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(report).toContainText(ar ? 'ضجيج المروحة' : 'fan noise')
      await expect(report).toContainText(ar ? 'مع الزفير' : 'on breathing out')
      await expect(report).toContainText(baseline)
      await expect(report).toContainText(
        ar ? 'زيادة الألم مع الشهيق العميق' : 'pain worse on deep inspiration',
      )
      await expect(report).not.toContainText(
        /asthma|pleurisy|diagnos|emergency|oxygen|ربو|التهاب|تشخيص|طارئ|أكسجين/i,
      )
      await expect(page.locator('.safety')).toContainText(
        ar ? 'ورد صفير وضيق نفس' : 'Whistling and breathlessness',
      )
      await expect(page.locator('.safety')).toContainText(ar ? 'للألم مع التنفس' : 'Pain on breathing')
      await report.getByText(new RegExp(marker)).click()
      await expect(report.locator('.evidence')).toContainText('inspirationDetail')
      await width(page)
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-inspirationDetail')).toBeFocused()
      await choice(page, 'pleuritic', no).click()
      await expect(input).toHaveCount(0)
      await expect(strip).toContainText(ar ? 'صفير الآن' : 'Whistling now')
      await section(page, ar ? 'التقييم الأولي' : 'Initial assessment')
      await choice(page, 'dyspNow', no).click()
      await expect(strip).toHaveCount(0)
      await presentation.click()
      await expect(report).not.toContainText(marker)
      await expect(report).toContainText(baseline)
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(baseline)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'sleep history, observer evidence, alert priority and local clear in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar',
        yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (error) => logs.push(error.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await page.locator('#complaint').fill(ar ? 'أشخر' : 'snoring')
      await page.locator('[data-path=snoring]').click()
      await expect(page.locator('#q-unresponsiveNow .prompt')).toHaveAttribute('lang', lang)
      await expect(page.locator('#q-unresponsiveNow .accounts')).toContainText(ar ? 'الطالب' : 'Student')
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await section(page, ar ? 'الوضعية والنوم' : 'Position and sleep')
      await choice(page, 'snoreReport', yes).click()
      const baseline = ar ? 'أعلى من الصيف الماضي' : 'louder than last summer'
      await page.locator('#q-snoreChange input').fill(baseline)
      await choice(page, 'positionEffect', ar ? 'أوضح على الظهر' : 'more noticeable on the back').click()
      await choice(page, 'sleepWitness', yes).click()
      await section(page, ar ? 'إفادة الشاهد' : 'Witness account')
      await expect(page.locator('#q-sawPause .accounts')).toContainText(
        ar ? 'شاهد مباشر' : 'Direct witness',
      )
      await choice(page, 'sawPause', yes).click()
      const marker = 'Fictional-Pause-12'
      await page.locator('#q-pauseSequence input').fill(marker)
      const strip = page.locator('.strip')
      const review = ar ? 'راجع الحالة' : 'Review with'
      await expect(strip).toContainText(review)
      await expect(strip).not.toContainText(/emergency|الطوارئ/)
      await width(page)
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill(ar ? 'ينقطع نفسي وأنا نايم' : 'breathing pauses')
      await page.locator('[data-path=sleepBreathing]').click()
      await choice(page, 'unresponsiveNow', yes).click()
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await expect(strip).toContainText(ar ? 'عدم الاستجابة الآن' : 'Unresponsive now')
      await choice(page, 'unresponsiveNow', no).click()
      await expect(strip).toContainText(review)
      await section(page, ar ? 'تاريخ التنفس' : 'Breathing history')
      await choice(page, 'wakingChoke', yes).click()
      await expect(page.locator('#q-chokeCourse .prompt')).toHaveAttribute('lang', lang)
      await choice(page, 'wakingChoke', no).click()
      await section(page, ar ? 'القدرة على النشاط اليومي' : 'Daily function')
      await choice(page, 'unsafeSleepiness', yes).click()
      await expect(page.locator('#q-unsafeTask')).toBeVisible()
      await choice(page, 'unsafeSleepiness', no).click()
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      await presentation.click()
      const report = page.locator('.narrative')
      await expect(report).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(report).toContainText(baseline)
      await expect(report).toContainText(ar ? 'أوضح على الظهر' : 'more noticeable on the back')
      await expect(report).toContainText(ar ? 'بحسب المرافق' : 'Collateral account')
      await expect(report).not.toContainText(
        /apn[o]?ea|diagnos|oxygen|AHI|emergency|انقطاع النفس النومي|تشخيص|أكسجين|الطوارئ/i,
      )
      await expect(page.locator('.safety')).toContainText(ar ? 'من لاحظها' : 'who observed')
      await report.getByText(new RegExp(marker)).click()
      await expect(report.locator('.evidence')).toContainText('pauseSequence')
      await width(page)
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-pauseSequence')).toBeFocused()
      await section(page, ar ? 'الوضعية والنوم' : 'Position and sleep')
      await choice(page, 'sleepWitness', no).click()
      await expect(strip).toHaveCount(0)
      await presentation.click()
      await expect(report).not.toContainText(marker)
      await expect(report).toContainText(baseline)
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(baseline)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'GI history, independent routes, current pain, evidence and offline clear in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar',
        yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (error) => logs.push(error.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      const choose = async (query: string, path: string) => {
        await page.locator('#complaint').fill(query)
        await page.locator('[data-path=' + path + ']').click()
      }
      const add = page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' })
      const digestive = ar ? 'الغثيان والقيء' : 'Nausea and vomiting'
      const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
      const strip = page.locator('.strip')
      await choose(ar ? 'غثيان' : 'queasy', 'nausea')
      await expect(page.locator('html')).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await section(page, digestive)
      await choice(page, 'giNausea', yes).click()
      await choice(page, 'nauseaPattern', ar ? 'على نوبات' : 'in spells').click()
      await expect(page.locator('#q-nauseaSpells .prompt')).toHaveAttribute('lang', lang)
      const spells = ar ? 'نوبتان خياليتان' : 'two fictional spells'
      await page.locator('#q-nauseaSpells input').fill(spells)
      await choice(page, 'dryHeaves', yes).click()
      await choice(page, 'giVomit', no).click()
      await expect(page.locator('#q-vomitAmount')).toHaveCount(0)
      await width(page)
      await add.click()
      await choose(ar ? 'استفراغ' : 'emesis', 'vomiting')
      await choice(page, 'abdNow', yes).click()
      await choice(page, 'cannotRetain', yes).click()
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await choice(page, 'cannotRetain', no).click()
      await expect(strip).toHaveCount(0)
      await section(page, digestive)
      await choice(page, 'regurgitation', yes).click()
      await choice(page, 'giVomit', yes).click()
      await choice(page, 'vomitFood', yes).click()
      await page.locator('#q-vomitMealGap input').fill('Fictional 3h')
      await expect(page.locator('#q-vomitMealGap .prompt')).toHaveAttribute('lang', lang)
      await width(page)
      await add.click()
      await choose(ar ? 'تقيؤ الدم' : 'hematemesis', 'haematemesis')
      await choice(page, 'haemNow', yes).click()
      await expect(strip).toContainText(ar ? 'دم محتمل' : 'Possible blood')
      await section(page, ar ? 'احتمال وجود دم' : 'Possible blood')
      await choice(
        page,
        'haemLook',
        ar ? 'حبيبات تشبه تفل القهوة' : 'granular like coffee grounds',
      ).click()
      await choice(page, 'haemSwallowed', yes).click()
      await choice(page, 'haemRepeat', yes).click()
      const marker = 'GI-Fictional-27'
      await page.locator('#q-haemTrend input').fill(marker)
      await width(page)
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      await presentation.click()
      const report = page.locator('.narrative')
      await expect(report).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(report).toContainText(spells)
      await expect(report).toContainText('Fictional 3h')
      await expect(report).toContainText(ar ? 'احتمال ابتلاع دم' : 'possibly swallowing blood')
      await expect(report).not.toContainText(
        /dehydrat|diagnos|shock|examination|ulcer|جفاف|تشخيص|صدمة|قرحة|الفحص/i,
      )
      const pair = page
        .locator('.safety .warning')
        .filter({ hasText: ar ? 'ورد احتمال وجود دم' : 'are both reported now' })
      await expect(pair.locator('button.link')).toHaveCount(2)
      await expect(pair).toContainText('#2')
      await expect(pair).toContainText('#3')
      await report.getByText(new RegExp(marker)).click()
      await expect(report.locator('.evidence')).toContainText('haemTrend')
      await width(page)
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-haemTrend')).toBeFocused()
      await section(page, initial)
      await choice(page, 'haemNow', no).click()
      await expect(strip).toHaveCount(0)
      await presentation.click()
      await expect(report).not.toContainText(marker)
      await expect(report).toContainText('Fictional 3h')
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(spells)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'bowel histories, duration, evidence, reversal and offline clear in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar',
        yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      const choose = async (query: string, path: string) => {
        await page.locator('#complaint').fill(query)
        await page.locator('[data-path=' + path + ']').click()
      }
      const add = page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' })
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      const report = page.locator('.narrative')
      const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
      const strip = page.locator('.strip')
      await choose(ar ? 'براز أسود' : 'black stool', 'melaena')
      await expect(page.locator('html')).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(page.locator('#q-blackNow .prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await choice(page, 'stickyStool', yes).click()
      await expect(strip).toHaveCount(0)
      await choice(page, 'blackNow', yes).click()
      await section(page, ar ? 'التعرّضات' : 'Exposures')
      await choice(page, 'stoolFoods', no).click()
      await choice(page, 'stoolIron', yes).click()
      await choice(page, 'stoolOtherMeds', no).click()
      const marker = 'Fictional-Iron-38'
      await page.locator('#q-ironTiming input').fill(marker)
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await width(page)
      await add.click()
      await choose(ar ? 'نزيف شرجي' : 'hematochezia', 'rectalBleeding')
      await choice(page, 'abdNow', yes).click()
      await choice(page, 'rectalEarlier', yes).click()
      await choice(
        page,
        'rectalClots',
        ar ? 'كتل كبيرة تشبه الدم المتخثّر' : 'large clot-like pieces',
      ).click()
      await section(page, ar ? 'احتمال وجود دم' : 'Possible blood')
      await choice(page, 'rectalRelation', ar ? 'على المنديل فقط' : 'on wiping only').click()
      await choice(page, 'rectalRepeat', yes).click()
      await page.locator('#q-rectalTrend input').fill('Fictional-Interval-38')
      await width(page)
      await presentation.click()
      const pair = page
        .locator('.safety .warning')
        .filter({ hasText: ar ? 'ورد خروج براز أسود' : 'Black stool and abdominal pain' })
      await expect(pair.locator('button.link')).toHaveCount(2)
      await expect(pair).toContainText('#1')
      await expect(pair).toContainText('#2')
      await expect(report).toContainText(ar ? 'على المنديل فقط' : 'on wiping only')
      await expect(report).toContainText(marker)
      await pair.locator('button.link').first().click()
      await expect(page.locator('#q-blackNow')).toBeFocused()
      await choice(page, 'blackNow', no).click()
      await presentation.click()
      await expect(pair).toHaveCount(0)
      await report.getByText(/Fictional-Interval-38/).click()
      await expect(report.locator('.evidence')).toContainText('rectalTrend')
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-rectalTrend')).toBeFocused()
      await section(page, initial)
      await choice(page, 'rectalClots', ar ? 'لم تُشاهد كتل' : 'none seen').click()
      await choice(page, 'rectalEarlier', no).click()
      await expect(strip).toHaveCount(0)
      await add.click()
      await choose(ar ? 'إسهال' : 'diarrhea', 'diarrhoea')
      await choice(page, 'looseEpisode', yes).click()
      await choice(page, 'looseDuration', ar ? 'أكثر من أربعة أسابيع' : 'over four weeks').click()
      await choice(page, 'looseNight', yes).click()
      await page.locator('#q-looseCount input').fill('5')
      await section(page, ar ? 'تاريخ التبرّز' : 'Bowel history')
      await expect(page.locator('#q-looseLong .prompt')).toHaveAttribute('lang', lang)
      await expect(page.locator('#q-looseEarly')).toHaveCount(0)
      await page.locator('#q-usualFrequency input').fill(ar ? 'مرة يوميًا' : 'once a day')
      await choice(page, 'looseForm', ar ? 'مائي' : 'watery').click()
      await section(page, ar ? 'الأعراض المصاحبة' : 'Associated symptoms')
      await choice(page, 'weightLoss', yes).click()
      await page.locator('#q-weightLossDetail input').fill('Fictional 4 kg / 7 weeks')
      await width(page)
      await presentation.click()
      await expect(report).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(report).toContainText(ar ? 'أكثر من أربعة أسابيع' : 'over four weeks')
      await expect(report).not.toContainText(
        /Fictional-Interval|dehydrat|diagnos|shock|examination|جفاف|تشخيص|صدمة|الفحص/i,
      )
      await report.getByText(/4 kg/).click()
      await expect(report.locator('.evidence')).toContainText('weightLossDetail')
      await width(page)
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-weightLossDetail')).toBeFocused()
      await choice(page, 'weightLoss', no).click()
      await presentation.click()
      await expect(report).not.toContainText('4 kg')
      await expect(report).toContainText(marker)
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'constipation, bowel habit and distension evidence with offline clear in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar',
        yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      const choose = async (query: string, path: string) => {
        await page.locator('#complaint').fill(query)
        await page.locator('[data-path=' + path + ']').click()
      }
      const add = page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' })
      const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
      const bowel = ar ? 'تاريخ التبرّز' : 'Bowel history'
      const present = tab(page, ar ? 'العرض' : 'Presentation')
      const report = page.locator('.narrative')
      const strip = page.locator('.strip')
      const dir = ar ? 'rtl' : 'ltr'
      const marker = 'Fictional-39'
      await choose(ar ? 'إمساك' : 'hard stools', 'constipation')
      await expect(page.locator('html')).toHaveAttribute('dir', dir)
      await expect(page.locator('#q-noGasNow .prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await choice(page, 'noGasNow', yes).click()
      await section(page, bowel)
      await page.locator('#q-stoolsWeek input').fill('0')
      await page.locator('#q-lastStool input').fill(ar ? 'قبل أسبوع' : 'one week ago')
      await choice(page, 'strain', yes).click()
      await page.locator('#q-strainDetail input').fill(marker + ' effort')
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await width(page)
      await add.click()
      await choose(ar ? 'تغير في التبرز' : 'bowel changes', 'bowelHabit')
      await choice(page, 'abdNow', yes).click()
      await section(page, bowel)
      await expect(page.locator('#q-strainDetail')).toHaveCount(0)
      await expect(page.locator('#q-habitCourse .prompt')).toHaveAttribute('lang', lang)
      await choice(
        page,
        'habitCourse',
        ar ? 'متغيّر على فترات مع عودة للمعتاد' : 'intermittently different with returns to usual',
      ).click()
      await page.locator('#q-habitGaps input').fill(marker + ' intervals')
      await choice(page, 'alternating', yes).click()
      await page.locator('#q-alternatingDetail input').fill(ar ? 'صلب ثم رخو' : 'hard then loose')
      await width(page)
      await present.click()
      const pair = page
        .locator('.safety .warning')
        .filter({ hasText: ar ? 'ورد تعذّر إخراج الغازات' : 'Inability to pass gas and abdominal pain' })
      await expect(pair.locator('button.link')).toHaveCount(2)
      await expect(pair).toContainText('#1')
      await expect(pair).toContainText('#2')
      await expect(report).toHaveAttribute('dir', dir)
      await expect(report).toContainText(marker + ' intervals')
      await pair.locator('button.link').first().click()
      await expect(page.locator('#q-noGasNow')).toBeFocused()
      await choice(page, 'noGasNow', no).click()
      await present.click()
      await expect(pair).toHaveCount(0)
      const trace = async (word: string, key: string) => {
        await report.getByText(marker + ' ' + word, { exact: false }).click()
        await expect(report.locator('.evidence')).toContainText(key)
        await report.locator('.evidence button').click()
        await expect(page.locator('#q-' + key)).toBeFocused()
      }
      await trace('intervals', 'habitGaps')
      await choice(page, 'habitCourse', ar ? 'دون تغيّر عن المعتاد' : 'unchanged from usual').click()
      await expect(strip).toHaveCount(0)
      await add.click()
      await choose(ar ? 'بطني منتفخ' : 'bloating', 'distension')
      await expect(page.locator('#q-feltBloat .prompt')).toHaveAttribute('lang', lang)
      await choice(page, 'feltBloat', yes).click()
      await choice(page, 'visibleNow', no).click()
      await expect(strip).toHaveCount(0)
      await choice(page, 'visibleNow', yes).click()
      await section(page, ar ? 'الإحساس بالانتفاخ والحجم' : 'Bloating and size')
      await page.locator('#q-sizeCourse input').fill(marker + ' larger')
      await choice(page, 'mealChange', yes).click()
      await page.locator('#q-mealDetail input').fill(ar ? 'بعد الغداء' : 'after lunch')
      await width(page)
      await present.click()
      await expect(report).not.toContainText(marker + ' intervals')
      await expect(report).toContainText(marker + ' effort')
      await expect(report).not.toContainText(
        /obstruct|diagnos|dehydrat|examination|انسداد|تشخيص|جفاف|الفحص/i,
      )
      await width(page)
      await trace('larger', 'sizeCourse')
      await section(page, initial)
      await choice(page, 'visibleNow', no).click()
      await expect(strip).toHaveCount(0)
      await present.click()
      await expect(report).not.toContainText(marker + ' larger')
      await expect(report).toContainText(ar ? 'بعد الغداء' : 'after lunch')
      await expect(report).toContainText(ar ? 'إحساس بالامتلاء' : 'a feeling of abdominal fullness')
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'swallowing and heartburn evidence, independent chest warnings and offline clear in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar',
        yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No',
        dir = ar ? 'rtl' : 'ltr'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      const choose = async (query: string, path: string) => {
        await page.locator('#complaint').fill(query)
        await page.locator('[data-path=' + path + ']').click()
      }
      const present = tab(page, ar ? 'العرض' : 'Presentation')
      const add = page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' })
      const report = page.locator('.narrative'),
        strip = page.locator('.strip')
      const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
      const marker = 'Fictional-310'
      const trace = async (word: string, key: string) => {
        await report.getByText(marker + ' ' + word, { exact: false }).click()
        await expect(report.locator('.evidence')).toContainText(key)
        await report.locator('.evidence button').click()
        await expect(page.locator('#q-' + key)).toBeFocused()
      }
      await choose(ar ? 'عسر البلع' : 'food sticks', 'dysphagia')
      await expect(page.locator('html')).toHaveAttribute('dir', dir)
      await expect(page.locator('#q-salivaBlocked .prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await choice(page, 'salivaBlocked', yes).click()
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await choice(page, 'salivaBlocked', no).click()
      await expect(strip).toHaveCount(0)
      await choice(page, 'swallowTrouble', yes).click()
      await section(page, ar ? 'تاريخ البلع' : 'Swallowing history')
      await choice(page, 'swallowPattern', ar ? 'متقطّعة' : 'intermittent').click()
      await page.locator('#q-swallowGaps input').fill(marker + ' intervals')
      await width(page)
      await present.click()
      await trace('intervals', 'swallowGaps')
      await choice(page, 'swallowPattern', ar ? 'مع كل بلعة' : 'present with every swallow').click()
      await add.click()
      await choose(ar ? 'ألم عند البلع' : 'pain on swallowing', 'odynophagia')
      await choice(page, 'swallowTrouble', no).click()
      await choice(page, 'swallowPain', yes).click()
      await choice(page, 'dyspNow', yes).click()
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await expect(page.locator('#q-swallowPainSite .prompt')).toHaveAttribute('lang', lang)
      await page.locator('#q-swallowPainSite input').fill(marker + ' throat')
      await page.locator('#q-swallowPeak input').fill('6')
      await width(page)
      await add.click()
      await choose(ar ? 'حرقان الصدر' : 'burning chest', 'heartburn')
      await choice(page, 'chestBurnNow', yes).click()
      await choice(page, 'now', no).click()
      await choice(page, 'chestHeavy', yes).click()
      await section(page, ar ? 'تاريخ الحرقة' : 'Burning symptoms')
      await expect(page.locator('#q-burnMeal .prompt')).toHaveAttribute('lang', lang)
      await choice(page, 'burnMeal', yes).click()
      await page
        .locator('#q-burnMealDetail input')
        .fill(marker + ' ' + (ar ? 'بعد العشاء' : 'after dinner'))
      await width(page)
      await present.click()
      const pair = page
        .locator('.safety .warning')
        .filter({ hasText: ar ? 'وردت حرقة في الصدر وضيق نفس' : 'Chest burning and breathlessness' })
      await expect(pair.locator('button.link')).toHaveCount(2)
      await expect(pair).toContainText('#2')
      await expect(pair).toContainText('#3')
      await expect(report).toHaveAttribute('dir', dir)
      await expect(report).not.toContainText(marker + ' intervals')
      await expect(report).toContainText(marker + ' throat')
      await expect(report).toContainText(ar ? 'بعد العشاء' : 'after dinner')
      await expect(report).not.toContainText(
        /reflux|aspirat|obstruct|cardiac|diagnos|ارتجاع|شفط|انسداد|قلبي|تشخيص/i,
      )
      await width(page)
      await pair.scrollIntoViewIfNeeded()
      await pair.locator('button.link').last().click()
      await expect(page.locator('#q-dyspNow')).toBeFocused()
      await present.click()
      await pair.locator('button.link').first().click()
      await expect(page.locator('#q-chestBurnNow')).toBeFocused()
      await choice(page, 'chestBurnNow', no).click()
      await present.click()
      await expect(pair).toHaveCount(0)
      await expect(
        page
          .locator('.safety .warning')
          .filter({ hasText: ar ? 'ضيق الصدر أو ثقله' : 'Current chest tightness' }),
      ).toBeVisible()
      await trace('throat', 'swallowPainSite')
      await section(page, initial)
      await choice(page, 'swallowPain', no).click()
      await present.click()
      await expect(report).not.toContainText(marker + ' throat')
      await expect(report).toContainText(ar ? 'بعد العشاء' : 'after dinner')
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'reported yellowing and corrected upper pain with independent warning evidence in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar',
        yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No',
        dir = ar ? 'rtl' : 'ltr'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      const choose = async (query: string, path: string) => {
        await page.locator('#complaint').fill(query)
        await page.locator('[data-path=' + path + ']').click()
      }
      const marker = 'Fictional-311'
      const report = page.locator('.narrative')
      const present = tab(page, ar ? 'العرض' : 'Presentation')
      const trace = async (word: string, key: string) => {
        await report.getByText(marker + ' ' + word, { exact: false }).click()
        await expect(report.locator('.evidence')).toContainText(key)
        await report.locator('.evidence button').click()
        await expect(page.locator('#q-' + key)).toBeFocused()
      }
      await choose(ar ? 'صفار العين' : 'yellow eyes', 'jaundice')
      await expect(page.locator('html')).toHaveAttribute('dir', dir)
      await expect(page.locator('#q-yellowEyes .prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((u) => u.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await choice(page, 'yellowEyes', yes).click()
      await choice(page, 'yellowSkin', no).click()
      await width(page)
      await choice(page, 'giAlertness', yes).click()
      await choice(page, 'yellowEyes', no).click()
      await expect(page.locator('.strip')).toBeVisible()
      await choice(page, 'giAlertness', no).click()
      await expect(page.locator('.strip')).toHaveCount(0)
      await choice(page, 'yellowEyes', yes).click()
      await page.locator('main .primary').click()
      await page.locator('#q-yellowStart input').fill(marker + ' onset')
      await choice(page, 'darkUrine', yes).click()
      await page.locator('#q-urineColourCourse input').fill(marker + ' earlier')
      await width(page)
      await present.click()
      await trace('onset', 'yellowStart')
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await choose(ar ? 'ألم تحت الضلوع اليمين' : 'RUQ pain', 'abdomen')
      await choice(page, 'now', yes).click()
      await choice(page, 'dyspNow', yes).click()
      await choice(page, 'dyspRest', yes).click()
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await choice(page, 'abdLocation', ar ? 'أعلى البطن' : 'the upper abdomen').click()
      await choice(page, 'upperSite', ar ? 'تحت الأضلاع اليمنى' : 'under the right ribs').click()
      await choice(page, 'rightSpread', yes).click()
      await page.locator('#q-rightSpreadDetail input').fill(marker + ' shoulder')
      await width(page)
      await present.click()
      await trace('shoulder', 'rightSpreadDetail')
      await choice(
        page,
        'upperSite',
        ar ? 'في الوسط تحت عظمة الصدر' : 'in the middle below the breastbone',
      ).click()
      await expect(page.locator('#q-rightSpreadDetail')).toHaveCount(0)
      await expect(page.locator('#q-middleSpread .prompt')).toHaveAttribute('lang', lang)
      await choice(page, 'middleSpread', yes).click()
      await page.locator('#q-middleSpreadDetail input').fill(marker + ' back')
      await width(page)
      await present.click()
      await expect(report).toHaveAttribute('dir', dir)
      await expect(report).not.toContainText(marker + ' shoulder')
      await expect(report).toContainText(marker + ' earlier')
      await expect(report).toContainText(marker + ' back')
      await expect(report).not.toContainText(
        /jaundice|diagnos|cardiac|hepat|pancrea|biliary|يرقان|تشخيص|قلبي|كبدي|بنكرياس/i,
      )
      const pair = page
        .locator('.safety .warning')
        .filter({ hasText: ar ? 'ورد وجود ألم الصدر وضيق النفس' : 'Chest pain and breathlessness' })
      await expect(pair.locator('button.link')).toHaveCount(2)
      await width(page)
      await pair.scrollIntoViewIfNeeded()
      await pair.locator('button.link').last().click()
      await expect(page.locator('#q-dyspNow')).toBeFocused()
      await present.click()
      await pair.locator('button.link').first().click()
      await expect(page.locator('#q-now')).toBeFocused()
      await choice(page, 'now', no).click()
      await present.click()
      await expect(pair).toHaveCount(0)
      await expect(
        page
          .locator('.safety .warning')
          .filter({ hasText: ar ? 'الاصفرار المذكور' : 'Reported yellowing' }),
      ).toBeVisible()
      await report.scrollIntoViewIfNeeded()
      await trace('back', 'middleSpreadDetail')
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      await context.setOffline(true)
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('.episodebar,.strip,.log,.narrative')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar']) {
  test(
    'four offline formats, cited contrasts and correction across episodes in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar',
        yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const marker = 'Fictional-M04'
      const requests: string[] = [],
        logs: string[] = []
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await page.evaluate(() => document.fonts.ready)
      context.on('request', (r) => requests.push(r.url()))
      await context.setOffline(true)
      await page.locator('#q-occupation input').fill(marker)
      await page.locator('.pathway').click()
      await choice(page, 'now', no).click()
      await page.locator('main .primary').click()
      await choice(page, 'exertion', yes).click()
      await choice(page, 'lessEffort', yes).click()
      await choice(page, 'rest', no).click()
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill('headache')
      await page.locator('[data-path=headache]').click()
      const present = tab(page, ar ? 'العرض' : 'Presentation')
      await present.click()
      const picker = page.locator('.format select')
      await expect(picker.locator('option')).toHaveCount(4)
      await expect(picker).toHaveValue('long')
      const narrative = page.locator('.narrative'),
        education = page.locator('.education')
      for (const mode of ['long', 'standard', 'brief']) {
        await picker.selectOption(mode)
        await width(page)
        await expect(narrative).toHaveAttribute('lang', lang)
        await expect(narrative).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
        await expect(narrative).toContainText('#2')
        await expect(narrative).not.toContainText(/angina|ذبحة/i)
        if (mode === 'long') await expect(narrative).toContainText(marker)
        else await expect(narrative).not.toContainText(marker)
        await narrative
          .locator('.statement')
          .filter({ hasText: ar ? 'ولا يخف' : 'rest does not relieve' })
          .click()
        await expect(narrative.locator('.evidence button')).toHaveCount(2)
        await expect(narrative.locator('.evidence')).toContainText('#1')
        await expect(page.locator('.strip')).toBeVisible()
      }
      await narrative.locator('.evidence button').last().click()
      await expect(page.locator('#q-rest')).toBeFocused()
      await present.click()
      await expect(picker).toHaveValue('brief')
      await picker.selectOption('reasoning')
      await expect(narrative).toHaveCount(0)
      await expect(education).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(education).toContainText(ar ? 'الذبحة الصدرية الجهدية' : 'Exertional angina')
      await expect(education).toContainText(ar ? 'سمات منفية' : 'contrasting features')
      await expect(education).toContainText(ar ? 'لم يُسأل' : 'Not asked')
      await education.locator('summary').click()
      await expect(education).toContainText('1.3.3.1–5')
      await expect(education).toContainText('nice.org.uk')
      await width(page)
      await education.locator('button').filter({ hasText: 'rest · r' }).click()
      await expect(page.locator('#q-rest')).toBeFocused()
      await choice(page, 'exertion', no).click()
      await expect(page.locator('.strip')).toHaveCount(0)
      await present.click()
      await expect(picker).toHaveValue('reasoning')
      await expect(education.locator('article')).toHaveCount(0)
      await picker.selectOption('brief')
      await expect(narrative).not.toContainText(/rest does not relieve|ولا يخف/)
      await narrative.locator('.link').click()
      await expect(page.locator('#clarify')).toBeFocused()
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('body')).not.toContainText(marker)
      await expect(page.locator('.format,.narrative,.education,.episodebar,.strip')).toHaveCount(0)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(logs).toEqual([])
      expect(requests).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'offline dizziness and vertigo, warning and corrected positional evidence in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar',
        yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No',
        dir = ar ? 'rtl' : 'ltr'
      const requests: string[] = [],
        logs: string[] = []
      context.on('request', (r) => requests.push(r.url()))
      page.on('console', (m) => logs.push(m.text()))
      page.on('pageerror', (e) => logs.push(e.message))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.nth(0).getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((u) => u.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await context.setOffline(true)
      const marker = ar ? 'تدريب خيالي ٠٤' : 'Fictional-M03-04'
      const triggers = ar ? 'المحفّزات وما يزيد الأعراض' : 'Triggers and aggravation'
      const timing = ar ? 'الإحساس والتوقيت' : 'Sensation and timing'
      const present = tab(page, ar ? 'العرض' : 'Presentation')
      const picker = page.locator('.format select'),
        report = page.locator('.narrative')
      await page.locator('#complaint').fill(ar ? 'دوخة' : 'dizziness')
      await page.locator('[data-path=dizziness]').click()
      await expect(page.locator('html')).toHaveAttribute('dir', dir)
      await expect(page.locator('#q-newUnsteady .prompt')).toHaveAttribute('lang', lang)
      await choice(page, 'newUnsteady', yes).click()
      await choice(page, 'loss', no).click()
      await section(page, triggers)
      await choice(page, 'standingTrigger', yes).click()
      await page.locator('#q-riseDelay input').fill(marker + ' A')
      await expect(page.locator('.strip')).toBeVisible()
      await width(page)
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill(ar ? 'دوار' : 'room spinning')
      await page.locator('[data-path=vertigo]').click()
      await expect(choice(page, 'loss', no)).toHaveAttribute('aria-pressed', 'false')
      await choice(page, 'spinning', yes).click()
      await section(page, timing)
      await expect(page.locator('#q-spinLength .prompt')).toHaveAttribute('lang', lang)
      const length = ar ? 'نحو عشر ثوان' : 'about ten seconds'
      await page.locator('#q-spinLength input').fill(length)
      await section(page, triggers)
      await choice(page, 'motionWorse', yes).click()
      await choice(page, 'headTrigger', yes).click()
      await choice(page, 'positionalSpin', yes).click()
      await page.locator('#q-spinRepeat input').fill(marker + ' B')
      await width(page)
      await present.click()
      for (const mode of ['long', 'standard', 'brief']) {
        await picker.selectOption(mode)
        await expect(report).toHaveAttribute('dir', dir)
        await expect(report).toContainText(length)
        await expect(report).toContainText(ar ? 'صعوبة في المشي' : 'difficulty walking')
        await expect(report).not.toContainText(/stroke|benign|سكتة|حميد|هبوط ضغط|hypotension/i)
        await report.locator('.statement').filter({ hasText: length }).click()
        await expect(report.locator('.evidence')).toContainText('spinLength')
        await expect(report.locator('.evidence')).toContainText('#2')
        await width(page)
      }
      await picker.selectOption('reasoning')
      const teaching = page.locator('.education')
      await expect(teaching).toHaveAttribute('dir', dir)
      await expect(teaching.locator('article')).toHaveCount(2)
      const positional = teaching
        .locator('article')
        .filter({ hasText: ar ? 'الانتيابي الحميد' : 'Benign paroxysmal' })
      await positional.locator('summary').click()
      await expect(positional).toContainText('www.aafp.org')
      await width(page)
      await positional.locator('button').filter({ hasText: 'headTrigger · r' }).click()
      await expect(page.locator('#q-headTrigger')).toBeFocused()
      await choice(page, 'headTrigger', no).click()
      await expect(page.locator('#q-positionalSpin')).toHaveCount(0)
      await present.click()
      await expect(positional).toHaveCount(0)
      await picker.selectOption('long')
      await expect(report).toContainText(marker + ' A')
      await expect(report).not.toContainText(marker + ' B')
      await expect(report).toContainText(length)
      await page.locator('.safety .warning button.link').click()
      await expect(page.locator('#q-newUnsteady')).toBeFocused()
      await expect(choice(page, 'loss', no)).toHaveAttribute('aria-pressed', 'true')
      await choice(page, 'newUnsteady', no).click()
      await expect(page.locator('.strip')).toHaveCount(0)
      await present.click()
      await report
        .locator('.statement')
        .filter({ hasText: marker + ' A' })
        .click()
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-riseDelay')).toBeFocused()
      expect(page.url()).not.toContain(marker)
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await page.getByRole('button', { name: ar ? 'مسح الجلسة' : 'Clear session' }).click()
      await expect(page.locator('body')).not.toContainText(marker)
      await expect(page.locator('.format,.narrative,.education,.episodebar,.strip')).toHaveCount(0)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(requests).toEqual([])
      expect(logs).toEqual([])
    },
  )
}
