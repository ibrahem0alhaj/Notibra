import { test, expect, type Page } from '@playwright/test'
import { catalog } from '../src/content/catalog'
async function start(page: Page) {
  await page.goto('/')
  await page.locator('[data-path=chest]').click()
  await expect(page.locator('#q-now')).toBeVisible()
}
function tab(page: Page, name: string) {
  return page
    .locator('nav.tabs:visible, nav.bottom:visible')
    .getByRole('button', { name: new RegExp(name) })
}
async function question(page: Page, key: string) {
  const card = page.locator('#q-' + key)
  if (!(await card.isVisible())) await page.locator('#questionIndex').selectOption(key)
  return card
}
async function chooseAnswer(page: Page, key: string, name: string) {
  await (await choice(page, key, name)).click()
}
async function choice(page: Page, key: string, name: string) {
  return (await question(page, key)).getByRole('button', { name, exact: true })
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
  await section(page, 'Patient context')
  const age = await question(page, 'age')
  await expect(age).toBeFocused()
  await age.locator('input').pressSequentially('56')
  await expect(age.locator('input')).toHaveValue('56')
  await section(page, 'Chief complaint')
  await page.locator('#complaint').fill('CP')
  await page.locator('[data-path=chest]').click()
  await chooseAnswer(page, 'now', 'No')
  await expect(await question(page, 'last')).toBeVisible()
  await chooseAnswer(page, 'breath', 'Unknown')
  await page.locator('.nextSection').click()
  await expect(page.locator('#questionIndex option[value=rest]')).toHaveCount(0)
  await chooseAnswer(page, 'exertion', 'Yes')
  await chooseAnswer(page, 'lessEffort', 'Yes')
  await chooseAnswer(page, 'rest', 'Yes')
  await (await question(page, 'restTime')).locator('input').fill('4')
  await (await question(page, 'walk')).locator('input').fill('350')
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
  await chooseAnswer(page, 'exertion', 'No')
  await expect(page.locator('.strip')).toHaveCount(0)
  await expect(page.locator('#questionIndex option[value=walk]')).toHaveCount(0)
  await tab(page, 'Presentation').click()
  await expect(narrative).not.toContainText('350')
  await expect(narrative).not.toContainText('4 min')
  await expect(page.locator('main')).toContainText('Inactive answers')
  await tab(page, 'Interview').click()
  await chooseAnswer(page, 'exertion', 'Yes')
  await expect((await question(page, 'walk')).locator('input')).toHaveValue('')
  await expect(page.locator('.strip')).toHaveCount(0)
  await chooseAnswer(page, 'walk', 'Confirm again')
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
  await expect((await question(page, 'now')).locator('.prompt')).toHaveAttribute('lang', 'ar')
  await page.locator('#q-now').getByRole('button', { name: 'Yes', exact: true }).focus()
  await page.keyboard.press('Enter')
  await page.locator('.strip').click()
  await expect(page.locator('.alarm')).toContainText('Ongoing chest pain')
  await page.locator('.chips').getByText('Prolonged pain').click()
  await expect(page.locator('#q-prolonged')).toBeFocused()
  await (await question(page, 'prolonged')).locator('select').selectOption('declined')
  await page.getByRole('button', { name: 'Languages' }).click()
  const settings = page.locator('dialog .langrow')
  await settings.nth(1).getByText('English').click()
  await settings.nth(0).getByText('العربية').click()
  await page.keyboard.press('Escape')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect((await question(page, 'now')).locator('.prompt')).toHaveAttribute('lang', 'en')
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
  await chooseAnswer(page, 'now', 'No')
  await (await question(page, 'last')).locator('input').fill(marker)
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
  await page.locator('[data-path=chest]').click()
  await chooseAnswer(page, 'now', 'No')
  await expect((await question(page, 'last')).locator('input')).toHaveValue('')
  await (await question(page, 'last')).locator('input').fill(marker)
  await context.setOffline(false)
  await page.reload()
  await expect(page.locator('#questionIndex option[value=last]')).toHaveCount(0)
  await expect(page.locator('[data-path=chest]')).toBeVisible()
  expect(requests.join('')).not.toContain(marker)
})
test('two episodes, disagreement, explicit review, retained alerts, merge and split', async ({
  page,
}) => {
  await start(page)
  await chooseAnswer(page, 'now', 'Yes')
  await page.locator('.strip').click()
  await page.getByRole('button', { name: 'Mark as seen' }).click()
  await expect(page.locator('.strip')).toBeVisible()
  await tab(page, 'Interview').click()
  await (await question(page, 'now')).locator('summary').click()
  await chooseAnswer(page, 'now', 'Collateral')
  await chooseAnswer(page, 'now', 'No')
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
  await page.locator('[data-path=chest]').click()
  await chooseAnswer(page, 'now', 'Yes')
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
  await expect(page.locator('.strip')).toContainText('Chest pain · Entry 3')
  await page.locator('.episodebar select').selectOption({ index: 0 })
  await expect(await choice(page, 'now', 'Yes')).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('.strip')).toContainText('Chest pain · Entry 3')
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
  await chooseAnswer(page, 'now', 'Yes')
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.locator('#complaint').fill('SOB')
  await page.locator('[data-path=dyspnoea]').click()
  await chooseAnswer(page, 'dyspNow', 'Yes')
  const marker = 'Fictional-Probe-B7'
  await (await question(page, 'respOnset')).locator('input').fill(marker)
  await page.locator('.strip').click()
  const joint = page.locator('.warning').filter({ hasText: 'both reported now' })
  await expect(joint).toContainText('Chest pain · Current chest pain')
  await expect(joint).toContainText('Shortness of breath · Current breathlessness')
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
  await chooseAnswer(page, 'now', 'لا')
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
  const next = async () => page.locator('main .nextSection').click()
  await page.locator('[data-path=cough]').click()
  await chooseAnswer(page, 'coughType', 'productive')
  await next()
  await (await question(page, 'colour')).locator('input').fill('fictional amber')
  await page.locator('main .controls .link:first-child').click()
  await chooseAnswer(page, 'coughType', 'dry')
  await next()
  await expect(page.locator('#questionIndex option[value=colour]')).toHaveCount(0)
  await add('fever')
  await next()
  await chooseAnswer(page, 'measured', 'Yes')
  await (await question(page, 'temperature')).locator('input').fill('38.4 °C')
  await add('abdomen')
  await next()
  await chooseAnswer(page, 'abdLocation', 'the lower abdomen')
  await (await question(page, 'lowerAbd')).locator('input').fill('right side')
  await (await question(page, 'peak')).locator('input').fill('6')
  await add('headache')
  await chooseAnswer(page, 'rapidPeak', 'Yes')
  await expect(page.locator('.strip')).toContainText('Sudden headache')
  await next()
  await expect((await question(page, 'peak')).locator('input')).toHaveValue('')
  await (await question(page, 'peak')).locator('input').fill('10')
  await (await question(page, 'headLocation')).locator('input').fill('both temples')
  await tab(page, 'Presentation').click()
  const report = page.locator('.narrative')
  await expect(report).toContainText('cough is dry')
  await expect(report).not.toContainText('fictional amber')
  await expect(report).toContainText('38.4 °C')
  await expect(report).toContainText('both temples')
  await expect(report).toContainText('10/10')
  await report.getByText(/6\/10/).click()
  await expect(report.locator('.evidence')).toContainText('Abdominal pain · Patient')
  await report.locator('.evidence button').click()
  await expect((await question(page, 'lowerAbd')).locator('input')).toHaveValue('right side')
  await expect((await question(page, 'peak')).locator('input')).toHaveValue('6')
  await expect(page.locator('.strip')).toContainText('Headache · Sudden headache')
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
  await expect((await question(page, 'palNow')).locator('.prompt')).toContainText('الخفقان')
  await chooseAnswer(page, 'palNow', 'Yes')
  await chooseAnswer(page, 'palPersistent', 'Yes')
  await expect(page.locator('.strip')).toContainText('Persistent palpitations')
  await chooseAnswer(page, 'palNow', 'No')
  await expect(page.locator('.strip')).toHaveCount(0)
  await chooseAnswer(page, 'episodeExercise', 'just after stopping exercise')
  await chooseAnswer(page, 'loss', 'No')
  await section(page, 'Heartbeat pattern')
  await chooseAnswer(page, 'palEnd', 'gradually')
  await chooseAnswer(page, 'palCadence', 'irregular')
  await section(page, 'Family history')
  await chooseAnswer(page, 'suddenDeath', 'Yes')
  await chooseAnswer(page, 'youngCardiacDeath', 'Yes')
  await expect(page.locator('.strip')).toContainText('Shared history')
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.locator('#complaint').fill('blackout')
  await page.locator('[data-path=syncope]').click()
  await expect(await choice(page, 'loss', 'No')).toHaveAttribute('aria-pressed', 'false')
  await chooseAnswer(page, 'loss', 'Yes')
  await chooseAnswer(page, 'recoveryState', 'incomplete')
  await section(page, 'Recovery')
  await (await question(page, 'residual')).locator('input').fill('fictional recovery marker')
  await tab(page, 'Presentation').click()
  const report = page.locator('.narrative')
  await expect(report).toContainText('felt irregular')
  await expect(report).not.toContainText('diagnosis')
  await expect(report).toContainText('fictional recovery marker')
  await expect(report.getByText(/sudden cardiac death before age 40/)).toHaveCount(1)
  const alert = page.locator('.warning').filter({ hasText: 'urgent cardiovascular assessment' })
  await expect(alert).toContainText('Syncope / blackout · Loss of consciousness')
  await expect(alert).toContainText('Shared history')
  await alert.getByText(/Loss of consciousness · Yes/).click()
  await expect(page.locator('#q-loss')).toBeFocused()
  await chooseAnswer(page, 'recoveryState', 'complete')
  await section(page, 'Recovery')
  await expect(page.locator('#questionIndex option[value=residual]')).toHaveCount(0)
  await (await question(page, 'recoveryTime')).locator('input').fill('about 15 minutes')
  await page.getByRole('button', { name: 'Languages' }).click()
  const settings = page.locator('dialog .langrow')
  await settings.nth(1).getByText('English').click()
  await settings.nth(2).getByText('العربية').click()
  await settings.nth(0).getByText('العربية').click()
  await page.keyboard.press('Escape')
  await expect((await question(page, 'recoveryTime')).locator('.prompt')).toHaveAttribute('lang', 'en')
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
  await chooseAnswer(page, 'loss', 'غير معروف')
  await section(page, 'إفادة الشاهد')
  await chooseAnswer(page, 'witnessed', 'نعم')
  await chooseAnswer(page, 'witnessAvailable', 'لا')
  await expect(page.locator('#questionIndex option[value=witnessStory]')).toHaveCount(0)
  await chooseAnswer(page, 'witnessAvailable', 'نعم')
  await expect((await question(page, 'witnessStory')).locator('.accounts')).toContainText('شاهد مباشر')
  const marker = 'Fictional-Witness-03'
  await (await question(page, 'witnessStory')).locator('input').fill(marker)
  await chooseAnswer(page, 'jerking', 'نعم')
  await (await question(page, 'jerkDuration')).locator('input').fill('لحظات')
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
  await chooseAnswer(page, 'witnessAvailable', 'لا')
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
  await chooseAnswer(page, 'dyspNow', 'Yes')
  await section(page, 'Breathing history')
  await expect((await question(page, 'flat')).locator('.prompt')).toHaveAttribute('lang', 'ar')
  await chooseAnswer(page, 'flat', 'Yes')
  await (await question(page, 'pillows')).locator('input').fill('0')
  await chooseAnswer(page, 'wake', 'Yes')
  await chooseAnswer(page, 'flatWorse', 'Yes')
  await expect(page.locator('.strip')).toContainText('New or worsening')
  await section(page, 'Position and sleep')
  await chooseAnswer(page, 'sitRelief', 'Yes')
  await (await question(page, 'sitDelay')).locator('input').fill('a few moments')
  await (await question(page, 'wakeDelay')).locator('input').fill('about two hours')
  await width(page)
  await tab(page, 'Presentation').click()
  const report = page.locator('.narrative')
  await expect(report).toContainText('about two hours')
  await expect(report).toContainText('a few moments')
  await report.getByText(/comfort was 0/).click()
  await expect(report.locator('.evidence')).toContainText('Orthopnoea · Patient')
  await report.locator('.evidence button').click()
  await expect(page.locator('#q-pillows')).toBeFocused()
  await chooseAnswer(page, 'flat', 'No')
  await expect(page.locator('.strip')).toHaveCount(0)
  await tab(page, 'Presentation').click()
  await expect(report).not.toContainText('comfort was')
  await expect(report).not.toContainText('a few moments')
  await expect(report).toContainText('about two hours')
  await tab(page, 'Interview').click()
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.locator('[data-path=dyspnoea]').click()
  await expect(await choice(page, 'dyspNow', 'Yes')).toHaveAttribute('aria-pressed', 'false')
  await page.getByRole('button', { name: 'Add complaint' }).click()
  await page.locator('#complaint').fill('oedema')
  await page.locator('[data-path=oedema]').click()
  await chooseAnswer(page, 'oedemaNow', 'Yes')
  await page.locator('.strip').click()
  const joint = page.locator('.warning').filter({ hasText: 'both reported now' })
  await expect(joint).toContainText('Peripheral oedema · Swelling now')
  await expect(joint).toContainText('Orthopnoea · Current breathlessness')
  await expect(joint).not.toContainText('Shortness of breath')
  await joint.getByText('Mark as seen').click()
  await joint.getByText(/Current breathlessness/).click()
  await expect(page.locator('#q-dyspNow')).toBeFocused()
  await chooseAnswer(page, 'dyspNow', 'Unknown')
  await expect(page.locator('.strip')).toHaveCount(0)
  await tab(page, 'Review').click()
  await expect(page.locator('.log')).toContainText('Seen this session')
  await expect(page.locator('.safety .chips')).toContainText('Orthopnoea · Current breathlessness')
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
  await expect((await question(page, 'oedemaBreath')).locator('.prompt')).toHaveAttribute('lang', 'en')
  await page.evaluate(() => document.fonts.ready)
  expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
  requests.length = 0
  const marker = 'Fictional-Oedema-03'
  await chooseAnswer(page, 'oedemaBreath', 'نعم')
  await (await question(page, 'oedemaBreathPattern')).locator('input').fill(marker)
  await expect(page.locator('.strip')).toContainText('ضيق النفس مع التورّم')
  await section(page, 'توزّع التورّم')
  await chooseAnswer(page, 'legSide', 'اليسرى فقط')
  await chooseAnswer(page, 'legTender', 'نعم')
  await (await question(page, 'legExtent')).locator('input').fill('إلى الركبة')
  await width(page)
  await section(page, 'تغيّر التورّم مع الوقت')
  await chooseAnswer(page, 'oedemaCourse', 'متقلّب')
  await chooseAnswer(page, 'oedemaIntervals', 'نعم')
  await (await question(page, 'oedemaFrequency')).locator('input').fill('مرتين في الأسبوع')
  await tab(page, 'العرض').click()
  const report = page.locator('.narrative')
  await expect(report).toHaveAttribute('dir', 'rtl')
  await expect(report).toContainText(marker)
  await expect(report).toContainText('مرتين في الأسبوع')
  await report.getByText(/إلى الركبة/).click()
  await report.locator('.evidence button').click()
  await chooseAnswer(page, 'legSide', 'الجهتان')
  await expect(page.locator('#questionIndex option[value=legTender]')).toHaveCount(0)
  await expect((await question(page, 'legExtent')).locator('input')).toHaveValue('')
  await chooseAnswer(page, 'legDifference', 'أشد في الجهة اليمنى')
  await section(page, 'التقييم الأولي')
  await chooseAnswer(page, 'oedemaBreath', 'لا')
  await expect(page.locator('.strip')).toHaveCount(0)
  await page.getByRole('button', { name: 'إضافة شكوى' }).click()
  await page.locator('#complaint').fill('يضيق نفسي إذا انسدحت')
  await page.locator('[data-path=orthopnoea]').click()
  await section(page, 'تاريخ التنفس')
  await chooseAnswer(page, 'wake', 'نعم')
  await section(page, 'الوضعية والنوم')
  await chooseAnswer(page, 'wakeGasping', 'نعم')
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
      await expect((await question(page, 'legCold')).locator('.prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await chooseAnswer(page, 'legCold', yes)
      await expect(page.locator('.strip')).toContainText(ar ? 'برودة مفاجئة' : 'Suddenly cold limb')
      const marker = 'Fictional-Limb-03'
      await (await question(page, 'limbChangeTime')).locator('input').fill(marker)
      await width(page)
      await chooseAnswer(page, 'legCold', no)
      await expect(page.locator('.strip')).toHaveCount(0)
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await chooseAnswer(page, 'legSideSymptoms', ar ? 'الجهتان' : 'both sides')
      await chooseAnswer(page, 'legComparison', ar ? 'أشد في اليمين' : 'worse on the right')
      await (await question(page, 'legSite')).locator('input').fill(ar ? 'بطة الساق' : 'calves')
      await section(page, ar ? 'العلاقة بالمجهود' : 'Exertional pattern')
      await chooseAnswer(page, 'legEffort', yes)
      await chooseAnswer(page, 'legWalking', yes)
      await (await question(page, 'legDistance')).locator('input').fill('120')
      await chooseAnswer(page, 'legRelief', yes)
      await (await question(page, 'legReliefTime')).locator('input').fill(ar ? 'دقيقتين' : 'two minutes')
      await width(page)
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill(ar ? 'أتعب بسرعة' : 'exercise intolerance')
      await page.locator('[data-path=exercise]').click()
      await expect((await question(page, 'activityDrop')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await chooseAnswer(page, 'dailyBreath', yes)
      await section(page, ar ? 'القدرة على النشاط اليومي' : 'Daily function')
      await chooseAnswer(page, 'walkingLimit', yes)
      await (await question(page, 'walkBefore')).locator('input').fill('850')
      await (await question(page, 'walkNow')).locator('input').fill('220')
      await width(page)
      await section(page, ar ? 'التعافي' : 'Recovery')
      await chooseAnswer(page, 'activityRecovered', no)
      await (
        await question(page, 'activityResidual')
      )
        .locator('input')
        .fill(ar ? 'تعب حتى الظهر' : 'tired until noon')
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
      await expect(report.locator('.evidence')).toContainText(catalog.claudication.label[lang])
      await width(page)
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-legDistance')).toBeFocused()
      await chooseAnswer(page, 'legEffort', no)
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
      await expect((await question(page, 'blueNow')).locator('.prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await chooseAnswer(page, 'blueNow', ar ? 'غير معروف' : 'Unknown')
      await chooseAnswer(page, 'blueSudden', yes)
      await expect(page.locator('.strip')).toContainText(ar ? 'تغيّر مفاجئ' : 'Sudden colour change')
      const timing = (await question(page, 'blueLastUsual')).locator('input')
      await timing.fill(ar ? 'الشفتان قبل ساعة' : 'lips an hour ago')
      if (await page.locator('nav.bottom').isVisible()) {
        const tabsTop = await page.locator('nav.bottom').evaluate((el) => el.getBoundingClientRect().top)
        expect(await timing.evaluate((el) => el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(
          tabsTop,
        )
      }
      await width(page)
      await chooseAnswer(page, 'blueSudden', no)
      await expect(page.locator('.strip')).toHaveCount(0)
      await chooseAnswer(page, 'colourDistal', yes)
      const colourSection = ar ? 'تاريخ تغيّر اللون' : 'Colour history'
      await section(page, colourSection)
      await expect((await question(page, 'colourVisibility')).locator('.prompt')).toContainText(
        ar ? 'البشرة البنية أو السوداء' : 'brown or black skin',
      )
      await chooseAnswer(page, 'colourConfidence', ar ? 'صعبة' : 'difficult')
      const limit = ar ? 'إضاءة خافتة' : 'dim light'
      await (await question(page, 'colourLimits')).locator('input').fill(limit)
      await chooseAnswer(page, 'colourObserver', ar ? 'شخص آخر' : 'someone else')
      await chooseAnswer(page, 'colourWitnessAvailable', yes)
      await width(page)
      await section(page, ar ? 'إفادة الشاهد' : 'Witness account')
      await expect((await question(page, 'colourWitness')).locator('.accounts')).toContainText(
        ar ? 'شاهد مباشر' : 'Direct witness',
      )
      const marker = 'Fictional-Colour-04'
      await (await question(page, 'colourWitness')).locator('input').fill(marker)
      await section(page, ar ? 'التعرّضات' : 'Exposures')
      await chooseAnswer(page, 'colourCold', yes)
      await (
        await question(page, 'colourColdCourse')
      )
        .locator('input')
        .fill(ar ? 'بعد السباحة' : 'after swimming')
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
      await chooseAnswer(page, 'colourWitnessAvailable', no)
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
      await expect((await question(page, 'bloodNow')).locator('.prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((r) => r.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await chooseAnswer(page, 'bloodNow', no)
      await chooseAnswer(page, 'bloodOther', no)
      await expect(page.locator('#questionIndex option[value=bloodBeyond]')).toHaveCount(0)
      await chooseAnswer(page, 'dyspNow', yes)
      await section(page, ar ? 'السعال والبلغم' : 'Cough and sputum')
      await chooseAnswer(page, 'phlegmRaised', yes)
      await chooseAnswer(page, 'phlegmOrigin', ar ? 'مختلط أو غير واضح' : 'mixed or unclear')
      await (await question(page, 'phlegmDay')).locator('input').fill(ar ? 'نصف كوب' : 'half a cup')
      await (await question(page, 'phlegmLook')).locator('input').fill(ar ? 'أخضر ولزج' : 'sticky green')
      await chooseAnswer(page, 'phlegmUsual', yes)
      await (
        await question(page, 'phlegmBaseline')
      )
        .locator('input')
        .fill(ar ? 'أقل عادة' : 'usually less')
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
      await chooseAnswer(page, 'bloodNow', yes)
      await chooseAnswer(page, 'bloodOther', no)
      await expect(page.locator('.strip')).toContainText(
        ar ? 'ضيق النفس الحالي' : 'Current breathlessness',
      )
      await chooseAnswer(page, 'bloodBeyond', yes)
      await width(page)
      await section(page, ar ? 'احتمال وجود دم' : 'Possible blood')
      await chooseAnswer(
        page,
        'bloodOrigin',
        ar ? 'غير واضح أو قد يكون أكثر من موضع' : 'unclear or possibly more than one site',
      )
      const marker = 'Fictional-Source-05'
      await (await question(page, 'bloodClues')).locator('input').fill(marker)
      await (
        await question(page, 'bloodAmount')
      )
        .locator('input')
        .fill(ar ? 'صعب التقدير' : 'hard to estimate')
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
      await chooseAnswer(page, 'bloodNow', no)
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
      await expect((await question(page, 'throatChange')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await chooseAnswer(page, 'throatChange', yes)
      await expect(page.locator('.strip')).toBeVisible()
      await chooseAnswer(page, 'throatChange', no)
      await chooseAnswer(page, 'wheezeNow', yes)
      await section(page, ar ? 'تاريخ التنفس' : 'Breathing history')
      await chooseAnswer(page, 'soundCertainty', ar ? 'صوت يصعب تحديده' : 'difficult to identify')
      await (
        await question(page, 'soundLimits')
      )
        .locator('input')
        .fill(ar ? 'ضجيج المروحة' : 'fan noise')
      await chooseAnswer(page, 'soundPhase', ar ? 'مع الزفير' : 'on breathing out')
      await chooseAnswer(page, 'soundBefore', yes)
      const baseline = ar ? 'مرة في الشتاء' : 'once in winter'
      await (await question(page, 'soundBaseline')).locator('input').fill(baseline)
      await expect(page.locator('.strip')).toHaveCount(0)
      await width(page)
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill(ar ? 'ألم مع الشهيق' : 'pleuritic pain')
      await page.locator('[data-path=pleuritic]').click()
      await chooseAnswer(page, 'dyspNow', yes)
      const strip = page.locator('.strip')
      await expect(strip).toContainText(ar ? 'صفير الآن' : 'Whistling now')
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await expect((await question(page, 'pleuritic')).locator('.prompt')).toHaveAttribute('lang', lang)
      await chooseAnswer(page, 'pleuritic', yes)
      await chooseAnswer(
        page,
        'painPhase',
        ar ? 'دون زيادة في أي من المرحلتين' : 'no worsening in either phase',
      )
      const marker = 'Fictional-Deep-06'
      const input = (await question(page, 'inspirationDetail')).locator('input')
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
      await chooseAnswer(page, 'pleuritic', no)
      await expect(input).toHaveCount(0)
      await expect(strip).toContainText(ar ? 'صفير الآن' : 'Whistling now')
      await section(page, ar ? 'التقييم الأولي' : 'Initial assessment')
      await chooseAnswer(page, 'dyspNow', no)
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
      await expect((await question(page, 'unresponsiveNow')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await expect((await question(page, 'unresponsiveNow')).locator('.accounts')).toContainText(
        ar ? 'الطالب' : 'Student',
      )
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await section(page, ar ? 'الوضعية والنوم' : 'Position and sleep')
      await chooseAnswer(page, 'snoreReport', yes)
      const baseline = ar ? 'أعلى من الصيف الماضي' : 'louder than last summer'
      await (await question(page, 'snoreChange')).locator('input').fill(baseline)
      await chooseAnswer(page, 'positionEffect', ar ? 'أوضح على الظهر' : 'more noticeable on the back')
      await chooseAnswer(page, 'sleepWitness', yes)
      await section(page, ar ? 'إفادة الشاهد' : 'Witness account')
      await expect((await question(page, 'sawPause')).locator('.accounts')).toContainText(
        ar ? 'شاهد مباشر' : 'Direct witness',
      )
      await chooseAnswer(page, 'sawPause', yes)
      const marker = 'Fictional-Pause-12'
      await (await question(page, 'pauseSequence')).locator('input').fill(marker)
      const strip = page.locator('.strip')
      const review = ar ? 'راجع الحالة' : 'Review with'
      await expect(strip).toContainText(review)
      await expect(strip).not.toContainText(/emergency|الطوارئ/)
      await width(page)
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill(ar ? 'ينقطع نفسي وأنا نايم' : 'breathing pauses')
      await page.locator('[data-path=sleepBreathing]').click()
      await chooseAnswer(page, 'unresponsiveNow', yes)
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await expect(strip).toContainText(ar ? 'عدم الاستجابة الآن' : 'Unresponsive now')
      await chooseAnswer(page, 'unresponsiveNow', no)
      await expect(strip).toContainText(review)
      await section(page, ar ? 'تاريخ التنفس' : 'Breathing history')
      await chooseAnswer(page, 'wakingChoke', yes)
      await expect((await question(page, 'chokeCourse')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await chooseAnswer(page, 'wakingChoke', no)
      await section(page, ar ? 'القدرة على النشاط اليومي' : 'Daily function')
      await chooseAnswer(page, 'unsafeSleepiness', yes)
      await expect(await question(page, 'unsafeTask')).toBeVisible()
      await chooseAnswer(page, 'unsafeSleepiness', no)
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
      await chooseAnswer(page, 'sleepWitness', no)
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
      await chooseAnswer(page, 'giNausea', yes)
      await chooseAnswer(page, 'nauseaPattern', ar ? 'على نوبات' : 'in spells')
      await expect((await question(page, 'nauseaSpells')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      const spells = ar ? 'نوبتان خياليتان' : 'two fictional spells'
      await (await question(page, 'nauseaSpells')).locator('input').fill(spells)
      await chooseAnswer(page, 'dryHeaves', yes)
      await chooseAnswer(page, 'giVomit', no)
      await expect(page.locator('#questionIndex option[value=vomitAmount]')).toHaveCount(0)
      await width(page)
      await add.click()
      await choose(ar ? 'استفراغ' : 'emesis', 'vomiting')
      await chooseAnswer(page, 'abdNow', yes)
      await chooseAnswer(page, 'cannotRetain', yes)
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await chooseAnswer(page, 'cannotRetain', no)
      await expect(strip).toHaveCount(0)
      await section(page, digestive)
      await chooseAnswer(page, 'regurgitation', yes)
      await chooseAnswer(page, 'giVomit', yes)
      await chooseAnswer(page, 'vomitFood', yes)
      await (await question(page, 'vomitMealGap')).locator('input').fill('Fictional 3h')
      await expect((await question(page, 'vomitMealGap')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await width(page)
      await add.click()
      await choose(ar ? 'تقيؤ الدم' : 'hematemesis', 'haematemesis')
      await chooseAnswer(page, 'haemNow', yes)
      await expect(strip).toContainText(ar ? 'دم محتمل' : 'Possible blood')
      await section(page, ar ? 'احتمال وجود دم' : 'Possible blood')
      await chooseAnswer(
        page,
        'haemLook',
        ar ? 'حبيبات تشبه تفل القهوة' : 'granular like coffee grounds',
      )
      await chooseAnswer(page, 'haemSwallowed', yes)
      await chooseAnswer(page, 'haemRepeat', yes)
      const marker = 'GI-Fictional-27'
      await (await question(page, 'haemTrend')).locator('input').fill(marker)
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
      await expect(pair).toContainText(catalog.vomiting.label[lang])
      await expect(pair).toContainText(catalog.haematemesis.label[lang])
      await report.getByText(new RegExp(marker)).click()
      await expect(report.locator('.evidence')).toContainText('haemTrend')
      await width(page)
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-haemTrend')).toBeFocused()
      await section(page, initial)
      await chooseAnswer(page, 'haemNow', no)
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
      await expect((await question(page, 'blackNow')).locator('.prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await chooseAnswer(page, 'stickyStool', yes)
      await expect(strip).toHaveCount(0)
      await chooseAnswer(page, 'blackNow', yes)
      await section(page, ar ? 'التعرّضات' : 'Exposures')
      await chooseAnswer(page, 'stoolFoods', no)
      await chooseAnswer(page, 'stoolIron', yes)
      await chooseAnswer(page, 'stoolOtherMeds', no)
      const marker = 'Fictional-Iron-38'
      await (await question(page, 'ironTiming')).locator('input').fill(marker)
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await width(page)
      await add.click()
      await choose(ar ? 'نزيف شرجي' : 'hematochezia', 'rectalBleeding')
      await chooseAnswer(page, 'abdNow', yes)
      await chooseAnswer(page, 'rectalEarlier', yes)
      await chooseAnswer(
        page,
        'rectalClots',
        ar ? 'كتل كبيرة تشبه الدم المتخثّر' : 'large clot-like pieces',
      )
      await section(page, ar ? 'احتمال وجود دم' : 'Possible blood')
      await chooseAnswer(page, 'rectalRelation', ar ? 'على المنديل فقط' : 'on wiping only')
      await chooseAnswer(page, 'rectalRepeat', yes)
      await (await question(page, 'rectalTrend')).locator('input').fill('Fictional-Interval-38')
      await width(page)
      await presentation.click()
      const pair = page
        .locator('.safety .warning')
        .filter({ hasText: ar ? 'ورد خروج براز أسود' : 'Black stool and abdominal pain' })
      await expect(pair.locator('button.link')).toHaveCount(2)
      await expect(pair).toContainText(catalog.melaena.label[lang])
      await expect(pair).toContainText(catalog.rectalBleeding.label[lang])
      await expect(report).toContainText(ar ? 'على المنديل فقط' : 'on wiping only')
      await expect(report).toContainText(marker)
      await pair.locator('button.link').first().click()
      await expect(page.locator('#q-blackNow')).toBeFocused()
      await chooseAnswer(page, 'blackNow', no)
      await presentation.click()
      await expect(pair).toHaveCount(0)
      await report.getByText(/Fictional-Interval-38/).click()
      await expect(report.locator('.evidence')).toContainText('rectalTrend')
      await report.locator('.evidence button').click()
      await expect(page.locator('#q-rectalTrend')).toBeFocused()
      await section(page, initial)
      await chooseAnswer(page, 'rectalClots', ar ? 'لم تُشاهد كتل' : 'none seen')
      await chooseAnswer(page, 'rectalEarlier', no)
      await expect(strip).toHaveCount(0)
      await add.click()
      await choose(ar ? 'إسهال' : 'diarrhea', 'diarrhoea')
      await chooseAnswer(page, 'looseEpisode', yes)
      await chooseAnswer(page, 'looseDuration', ar ? 'أكثر من أربعة أسابيع' : 'over four weeks')
      await chooseAnswer(page, 'looseNight', yes)
      await (await question(page, 'looseCount')).locator('input').fill('5')
      await section(page, ar ? 'تاريخ التبرّز' : 'Bowel history')
      await expect((await question(page, 'looseLong')).locator('.prompt')).toHaveAttribute('lang', lang)
      await expect(page.locator('#questionIndex option[value=looseEarly]')).toHaveCount(0)
      await (
        await question(page, 'usualFrequency')
      )
        .locator('input')
        .fill(ar ? 'مرة يوميًا' : 'once a day')
      await chooseAnswer(page, 'looseForm', ar ? 'مائي' : 'watery')
      await section(page, ar ? 'الأعراض المصاحبة' : 'Associated symptoms')
      await chooseAnswer(page, 'weightLoss', yes)
      await (await question(page, 'weightLossDetail')).locator('input').fill('Fictional 4 kg / 7 weeks')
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
      await chooseAnswer(page, 'weightLoss', no)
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
      await expect((await question(page, 'noGasNow')).locator('.prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await chooseAnswer(page, 'noGasNow', yes)
      await section(page, bowel)
      await (await question(page, 'stoolsWeek')).locator('input').fill('0')
      await (await question(page, 'lastStool')).locator('input').fill(ar ? 'قبل أسبوع' : 'one week ago')
      await chooseAnswer(page, 'strain', yes)
      await (await question(page, 'strainDetail')).locator('input').fill(marker + ' effort')
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await width(page)
      await add.click()
      await choose(ar ? 'تغير في التبرز' : 'bowel changes', 'bowelHabit')
      await chooseAnswer(page, 'abdNow', yes)
      await section(page, bowel)
      await expect(page.locator('#questionIndex option[value=strainDetail]')).toHaveCount(0)
      await expect((await question(page, 'habitCourse')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await chooseAnswer(
        page,
        'habitCourse',
        ar ? 'متغيّر على فترات مع عودة للمعتاد' : 'intermittently different with returns to usual',
      )
      await (await question(page, 'habitGaps')).locator('input').fill(marker + ' intervals')
      await chooseAnswer(page, 'alternating', yes)
      await (
        await question(page, 'alternatingDetail')
      )
        .locator('input')
        .fill(ar ? 'صلب ثم رخو' : 'hard then loose')
      await width(page)
      await present.click()
      const pair = page
        .locator('.safety .warning')
        .filter({ hasText: ar ? 'ورد تعذّر إخراج الغازات' : 'Inability to pass gas and abdominal pain' })
      await expect(pair.locator('button.link')).toHaveCount(2)
      await expect(pair).toContainText(catalog.constipation.label[lang])
      await expect(pair).toContainText(catalog.bowelHabit.label[lang])
      await expect(report).toHaveAttribute('dir', dir)
      await expect(report).toContainText(marker + ' intervals')
      await pair.locator('button.link').first().click()
      await expect(page.locator('#q-noGasNow')).toBeFocused()
      await chooseAnswer(page, 'noGasNow', no)
      await present.click()
      await expect(pair).toHaveCount(0)
      const trace = async (word: string, key: string) => {
        await report.getByText(marker + ' ' + word, { exact: false }).click()
        await expect(report.locator('.evidence')).toContainText(key)
        await report.locator('.evidence button').click()
        await expect(page.locator('#q-' + key)).toBeFocused()
      }
      await trace('intervals', 'habitGaps')
      await chooseAnswer(page, 'habitCourse', ar ? 'دون تغيّر عن المعتاد' : 'unchanged from usual')
      await expect(strip).toHaveCount(0)
      await add.click()
      await choose(ar ? 'بطني منتفخ' : 'bloating', 'distension')
      await expect((await question(page, 'feltBloat')).locator('.prompt')).toHaveAttribute('lang', lang)
      await chooseAnswer(page, 'feltBloat', yes)
      await chooseAnswer(page, 'visibleNow', no)
      await expect(strip).toHaveCount(0)
      await chooseAnswer(page, 'visibleNow', yes)
      await section(page, ar ? 'الإحساس بالانتفاخ والحجم' : 'Bloating and size')
      await (await question(page, 'sizeCourse')).locator('input').fill(marker + ' larger')
      await chooseAnswer(page, 'mealChange', yes)
      await (await question(page, 'mealDetail')).locator('input').fill(ar ? 'بعد الغداء' : 'after lunch')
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
      await chooseAnswer(page, 'visibleNow', no)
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
      await expect((await question(page, 'salivaBlocked')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((url) => url.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await chooseAnswer(page, 'salivaBlocked', yes)
      await expect(strip).toContainText(ar ? 'الطوارئ' : 'emergency')
      await chooseAnswer(page, 'salivaBlocked', no)
      await expect(strip).toHaveCount(0)
      await chooseAnswer(page, 'swallowTrouble', yes)
      await section(page, ar ? 'تاريخ البلع' : 'Swallowing history')
      await chooseAnswer(page, 'swallowPattern', ar ? 'متقطّعة' : 'intermittent')
      await (await question(page, 'swallowGaps')).locator('input').fill(marker + ' intervals')
      await width(page)
      await present.click()
      await trace('intervals', 'swallowGaps')
      await chooseAnswer(page, 'swallowPattern', ar ? 'مع كل بلعة' : 'present with every swallow')
      await add.click()
      await choose(ar ? 'ألم عند البلع' : 'pain on swallowing', 'odynophagia')
      await chooseAnswer(page, 'swallowTrouble', no)
      await chooseAnswer(page, 'swallowPain', yes)
      await chooseAnswer(page, 'dyspNow', yes)
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await expect((await question(page, 'swallowPainSite')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await (await question(page, 'swallowPainSite')).locator('input').fill(marker + ' throat')
      await (await question(page, 'swallowPeak')).locator('input').fill('6')
      await width(page)
      await add.click()
      await choose(ar ? 'حرقان الصدر' : 'burning chest', 'heartburn')
      await chooseAnswer(page, 'chestBurnNow', yes)
      await chooseAnswer(page, 'now', no)
      await chooseAnswer(page, 'chestHeavy', yes)
      await section(page, ar ? 'تاريخ الحرقة' : 'Burning symptoms')
      await expect((await question(page, 'burnMeal')).locator('.prompt')).toHaveAttribute('lang', lang)
      await chooseAnswer(page, 'burnMeal', yes)
      await (
        await question(page, 'burnMealDetail')
      )
        .locator('input')
        .fill(marker + ' ' + (ar ? 'بعد العشاء' : 'after dinner'))
      await width(page)
      await present.click()
      const pair = page
        .locator('.safety .warning')
        .filter({ hasText: ar ? 'وردت حرقة في الصدر وضيق نفس' : 'Chest burning and breathlessness' })
      await expect(pair.locator('button.link')).toHaveCount(2)
      await expect(pair).toContainText(catalog.odynophagia.label[lang])
      await expect(pair).toContainText(catalog.heartburn.label[lang])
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
      await chooseAnswer(page, 'chestBurnNow', no)
      await present.click()
      await expect(pair).toHaveCount(0)
      await expect(
        page
          .locator('.safety .warning')
          .filter({ hasText: ar ? 'ضيق الصدر أو ثقله' : 'Current chest tightness' }),
      ).toBeVisible()
      await trace('throat', 'swallowPainSite')
      await section(page, initial)
      await chooseAnswer(page, 'swallowPain', no)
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
      await expect((await question(page, 'yellowEyes')).locator('.prompt')).toHaveAttribute('lang', lang)
      await page.evaluate(() => document.fonts.ready)
      expect(requests.every((u) => u.startsWith('http://127.0.0.1:4173/'))).toBe(true)
      requests.length = 0
      await chooseAnswer(page, 'yellowEyes', yes)
      await chooseAnswer(page, 'yellowSkin', no)
      await width(page)
      await chooseAnswer(page, 'giAlertness', yes)
      await chooseAnswer(page, 'yellowEyes', no)
      await expect(page.locator('.strip')).toBeVisible()
      await chooseAnswer(page, 'giAlertness', no)
      await expect(page.locator('.strip')).toHaveCount(0)
      await chooseAnswer(page, 'yellowEyes', yes)
      await page.locator('main .nextSection').click()
      await (await question(page, 'yellowStart')).locator('input').fill(marker + ' onset')
      await chooseAnswer(page, 'darkUrine', yes)
      await (await question(page, 'urineColourCourse')).locator('input').fill(marker + ' earlier')
      await width(page)
      await present.click()
      await trace('onset', 'yellowStart')
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await choose(ar ? 'ألم تحت الضلوع اليمين' : 'RUQ pain', 'abdomen')
      await chooseAnswer(page, 'now', yes)
      await chooseAnswer(page, 'dyspNow', yes)
      await chooseAnswer(page, 'dyspRest', yes)
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await chooseAnswer(page, 'abdLocation', ar ? 'أعلى البطن' : 'the upper abdomen')
      await chooseAnswer(page, 'upperSite', ar ? 'تحت الأضلاع اليمنى' : 'under the right ribs')
      await chooseAnswer(page, 'rightSpread', yes)
      await (await question(page, 'rightSpreadDetail')).locator('input').fill(marker + ' shoulder')
      await width(page)
      await present.click()
      await trace('shoulder', 'rightSpreadDetail')
      await chooseAnswer(
        page,
        'upperSite',
        ar ? 'في الوسط تحت عظمة الصدر' : 'in the middle below the breastbone',
      )
      await expect(page.locator('#questionIndex option[value=rightSpreadDetail]')).toHaveCount(0)
      await expect((await question(page, 'middleSpread')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await chooseAnswer(page, 'middleSpread', yes)
      await (await question(page, 'middleSpreadDetail')).locator('input').fill(marker + ' back')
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
      await chooseAnswer(page, 'now', no)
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

for (const lang of ['en', 'ar'] as const) {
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
      await section(page, ar ? 'بيانات الحالة' : 'Patient context')
      await (await question(page, 'occupation')).locator('input').fill(marker)
      await section(page, ar ? 'الشكوى الرئيسية' : 'Chief complaint')
      await page.locator('[data-path=chest]').click()
      await chooseAnswer(page, 'now', no)
      await page.locator('main .nextSection').click()
      await chooseAnswer(page, 'exertion', yes)
      await chooseAnswer(page, 'lessEffort', yes)
      await chooseAnswer(page, 'rest', no)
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
        await expect(narrative.locator('.scope').last()).toHaveText(catalog.headache.label[lang])
        await expect(narrative).not.toContainText(/angina|ذبحة/i)
        if (mode === 'long') await expect(narrative).toContainText(marker)
        else await expect(narrative).not.toContainText(marker)
        await narrative
          .locator('.statement')
          .filter({ hasText: ar ? 'ولا يخف' : 'rest does not relieve' })
          .click()
        await expect(narrative.locator('.evidence button')).toHaveCount(2)
        await expect(narrative.locator('.evidence')).toContainText(catalog.chest.label[lang])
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
      await chooseAnswer(page, 'exertion', no)
      await expect(page.locator('.strip')).toHaveCount(0)
      await present.click()
      await expect(picker).toHaveValue('reasoning')
      await expect(education.locator('article')).toHaveCount(0)
      await picker.selectOption('brief')
      await expect(narrative).not.toContainText(/rest does not relieve|ولا يخف/)
      await narrative
        .getByRole('button', { name: ar ? /^بحاجة إلى توضيح/ : /^Needs clarification/ })
        .click()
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
      await expect((await question(page, 'newUnsteady')).locator('.prompt')).toHaveAttribute(
        'lang',
        lang,
      )
      await chooseAnswer(page, 'newUnsteady', yes)
      await chooseAnswer(page, 'loss', no)
      await section(page, triggers)
      await chooseAnswer(page, 'standingTrigger', yes)
      await (await question(page, 'riseDelay')).locator('input').fill(marker + ' A')
      await expect(page.locator('.strip')).toBeVisible()
      await width(page)
      await page.getByRole('button', { name: ar ? 'إضافة شكوى' : 'Add complaint' }).click()
      await page.locator('#complaint').fill(ar ? 'دوار' : 'room spinning')
      await page.locator('[data-path=vertigo]').click()
      await expect(await choice(page, 'loss', no)).toHaveAttribute('aria-pressed', 'false')
      await chooseAnswer(page, 'spinning', yes)
      await section(page, timing)
      await expect((await question(page, 'spinLength')).locator('.prompt')).toHaveAttribute('lang', lang)
      const length = ar ? 'نحو عشر ثوان' : 'about ten seconds'
      await (await question(page, 'spinLength')).locator('input').fill(length)
      await section(page, triggers)
      await chooseAnswer(page, 'motionWorse', yes)
      await chooseAnswer(page, 'headTrigger', yes)
      await chooseAnswer(page, 'positionalSpin', yes)
      await (await question(page, 'spinRepeat')).locator('input').fill(marker + ' B')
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
        await expect(report.locator('.evidence')).toContainText(catalog.vertigo.label[lang])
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
      await chooseAnswer(page, 'headTrigger', no)
      await expect(page.locator('#questionIndex option[value=positionalSpin]')).toHaveCount(0)
      await present.click()
      await expect(positional).toHaveCount(0)
      await picker.selectOption('long')
      await expect(report).toContainText(marker + ' A')
      await expect(report).not.toContainText(marker + ' B')
      await expect(report).toContainText(length)
      await page.locator('.safety .warning button.link').click()
      await expect(page.locator('#q-newUnsteady')).toBeFocused()
      await expect(await choice(page, 'loss', no)).toHaveAttribute('aria-pressed', 'true')
      await chooseAnswer(page, 'newUnsteady', no)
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

for (const lang of ['en', 'ar'] as const) {
  test(
    'Not applicable covers only the marked chest pain episode in ' + lang,
    async ({ page, context, isMobile }) => {
      const ar = lang === 'ar'
      const yes = ar ? 'نعم' : 'Yes'
      const no = ar ? 'لا' : 'No'
      const na = ar ? 'لا ينطبق' : 'Not applicable'
      const unasked = ar ? 'لم يُسأل' : 'Not asked'
      const nausea = ar ? 'الغثيان' : 'Nausea'
      const first = ar ? 'الإدخال ١' : 'Entry 1'
      const second = ar ? 'الإدخال ٢' : 'Entry 2'
      const review = tab(page, ar ? 'المراجعة' : 'Review')
      const present = tab(page, ar ? 'العرض' : 'Presentation')
      const picker = page.locator('.episodebar select')
      const activity: string[] = []
      page.on('console', () => activity.push('console'))
      page.on('pageerror', () => activity.push('error'))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.first().getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await expect(page.locator('html')).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await page.evaluate(() => document.fonts.ready)
      context.on('request', () => activity.push('network'))
      await context.setOffline(true)
      const chest = page.locator('[data-path=chest]')
      await chest.click()
      const a = await picker.inputValue()
      await chooseAnswer(page, 'now', yes)
      await page.locator('.episodebar button').click()
      await chest.click()
      const b = await picker.inputValue()
      const gaps = page.locator('#clarify ~ button')
      const safety = page.locator('.safety .chips button')
      const coverage = page.locator('section:has(.coverage)')
      const symptoms = coverage.locator('details button').filter({ hasText: nausea })
      const warning = page.locator('.warning .link').filter({ hasText: first })
      const narrative = page.locator('.narrative')
      await review.click()
      const missing = await gaps.count()
      const unassessed = await safety.count()
      const associated = await coverage.locator('details button').count()
      for (const [index, status] of [unasked, na, no, na, unasked].entries()) {
        if (index > 0) {
          if (status === no) await chooseAnswer(page, 'nausea', no)
          else await page.locator('#q-nausea .state').selectOption(status === na ? 'na' : 'unasked')
          await review.click()
        }
        // Two complaints and one independent current-pain answer are already documented.
        const covered = Number(status !== unasked)
        const count = missing - covered
        const progress = `${3 + covered}/${missing + 3}`
        await expect(page.locator(isMobile ? '.case.mobile bdi' : '.left .progress span')).toHaveText(
          isMobile ? progress : progress.replace('/', ' / '),
        )
        await expect(coverage.locator('h3')).toContainText(progress)
        await coverage.locator('.coverageHeader button').press('Enter')
        await expect(coverage.locator('.coverage')).toBeVisible()
        await expect(coverage.locator('.chips')).toContainText(
          (ar ? 'مراجعة علامات الخطر' : 'Safety review') +
            ' · ' +
            (1 + covered) +
            '/' +
            (1 + unassessed),
        )
        await expect(coverage.locator('.chips')).toContainText(
          (ar ? 'الأعراض المصاحبة' : 'Associated symptoms') + ' · ' + covered + '/' + associated,
        )
        await expect(review).toContainText(String(count))
        await expect(gaps).toHaveCount(count)
        await expect(safety).toHaveCount(unassessed - covered)
        for (const list of [gaps, safety]) {
          const rows = list.filter({ hasText: nausea })
          await expect(rows.first()).toContainText(first)
          await expect(rows.filter({ hasText: second })).toHaveCount(1 - covered)
        }
        await expect(page.locator('.strip')).toBeInViewport()
        await expect(warning).toContainText(ar ? 'ألم الصدر الحالي' : 'Current chest pain')
        await coverage.locator('summary').press('Enter')
        await expect(symptoms.locator('bdi')).toHaveText([unasked, status])
        await width(page)
        await symptoms.filter({ hasText: second }).press('Enter')
        await expect(picker).toHaveValue(b)
        await expect(page.locator('#q-nausea')).toBeFocused()
        await expect(page.locator('.questionIndex bdi')).toHaveText(`${covered}/${associated / 2}`)
        await present.click()
        await expect(
          narrative.getByRole('button', { name: /Needs clarification|بحاجة إلى توضيح/ }),
        ).toContainText(String(count))
        if (status === no) {
          await narrative.getByText(ar ? /نُفي وجود غثيان/ : /denies associated nausea/).click()
          const evidence = narrative.locator('.evidence button')
          await expect(evidence).toContainText(second)
          await evidence.press('Enter')
          await expect(picker).toHaveValue(b)
          await expect(page.locator('#q-nausea')).toBeFocused()
          await expect(await choice(page, 'nausea', no)).toHaveAttribute('aria-pressed', 'true')
        } else {
          await expect(narrative).not.toContainText(/nausea|غثيان|denies|نُفي وجود/)
          await tab(page, ar ? 'المقابلة' : 'Interview').click()
        }
      }
      await chooseAnswer(page, 'nausea', yes)
      await review.click()
      await expect(page.locator('.warning')).toHaveCount(2)
      await warning.press('Enter')
      await expect(picker).toHaveValue(a)
      await expect(page.locator('#q-now')).toBeFocused()
      await review.click()
      await page.locator('.warning .link').filter({ hasText: second }).press('Enter')
      await expect(picker).toHaveValue(b)
      await expect(page.locator('#q-nausea')).toBeFocused()
      await page.locator('#q-nausea .state').selectOption('na')
      await present.click()
      await expect(page.locator('.warning')).toHaveCount(1)
      await narrative.getByText(ar ? /ألم في الصدر حاليًا/ : /ongoing chest pain/).click()
      await narrative.locator('.evidence button').press('Enter')
      await expect(picker).toHaveValue(a)
      await expect(page.locator('#q-now')).toBeFocused()
      await page.locator('#questionIndex').selectOption('sweat')
      await page.locator('#q-sweat .state').selectOption('na')
      await review.click()
      const sweat = ar ? 'التعرق الشديد' : 'Marked sweating'
      const row = coverage.getByRole('button').filter({ hasText: sweat })
      await expect(row).toContainText(na)
      await expect(row).toContainText(first)
      await expect(gaps.filter({ hasText: sweat })).toHaveCount(1)
      await row.press('Enter')
      await expect(page.locator('#q-sweat')).toBeFocused()
      await expect(picker).toHaveValue(a)
      await page.locator('.tools .clear').click()
      await expect(page.locator('.strip, .episodebar')).toHaveCount(0)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(activity).toEqual([])
    },
  )

  test(
    'clean startup, repeated complaints and corrected evidence in all four formats in ' + lang,
    async ({ page, context, isMobile }) => {
      const ar = lang === 'ar'
      const yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No'
      const body = page.locator('body')
      const reminders =
        /fictional|practice|no clinical approval|real patient|for teaching only|تدريب|افتراضي|دون اعتماد سريري|مرضى حقيقيين|للتعليم فقط|#[\d٠-٩]|#[A-F\d]{5}/i
      await page.goto('/')
      if (ar) {
        await page.getByRole('button', { name: 'Languages' }).click()
        const rows = page.locator('dialog .langrow')
        for (const i of [2, 0]) await rows.nth(i).getByText('العربية').click()
        await page.keyboard.press('Escape')
      }
      await expect(page.locator('html')).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      await expect(body).not.toContainText(reminders)
      await expect(page.locator('.subbar')).not.toContainText('#')
      await expect(page.locator(isMobile ? '.privacy' : '.aside-note')).toContainText(
        ar ? 'التحديث' : 'Reloading',
      )
      await page.evaluate(() => document.fonts.ready)
      await context.setOffline(true)
      await section(page, ar ? 'بيانات الحالة' : 'Patient context')
      const date = await question(page, 'visitDate')
      await date.locator('.icon').click()
      await expect(date.locator('input')).not.toHaveAttribute('placeholder', reminders)
      await expect(body).not.toContainText(reminders)
      await section(page, ar ? 'الشكوى الرئيسية' : 'Chief complaint')
      const chest = page.locator('[data-path=chest]')
      const picker = page.locator('.episodebar select')
      await chest.click()
      await expect(picker.locator('option')).toHaveText([catalog.chest.label[lang]])
      await chooseAnswer(page, 'now', no)
      await page.locator('.episodebar button').click()
      await chest.click()
      await expect(picker.locator('option')).toHaveText(
        ar
          ? ['الإدخال ١ · ألم الصدر', 'الإدخال ٢ · ألم الصدر']
          : ['Entry 1 · Chest pain', 'Entry 2 · Chest pain'],
      )
      const second = await picker.inputValue()
      await chooseAnswer(page, 'now', yes)
      await chooseAnswer(page, 'prolonged', yes)
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      const location = ar ? 'الجانب الأيمن من الصدر' : 'right chest'
      await chooseAnswer(page, 'site', location)
      await picker.selectOption({ index: 0 })
      await expect(page.locator('#q-now')).toBeFocused()
      await expect(page.locator('.strip')).toContainText(location)
      await page.locator('.strip').press('Enter')
      await expect(page.locator('.safety')).toBeVisible()
      const warning = page
        .locator('.warning')
        .filter({ hasText: ar ? 'ألم الصدر الحالي' : 'Current chest pain' })
      await warning.locator('.option').click()
      await expect(warning).toContainText(ar ? 'تم الاطلاع' : 'Seen only')
      await warning.locator('.link').press('Enter')
      await expect(page.locator('#q-now')).toBeFocused()
      await expect(picker).toHaveValue(second)
      const present = tab(page, ar ? 'العرض' : 'Presentation')
      for (const answer of [yes, no]) {
        if (answer === no) await chooseAnswer(page, 'now', no)
        for (const mode of ['brief', 'standard', 'long', 'reasoning']) {
          // Start on the other episode so a jump to the active complaint cannot pass.
          await picker.selectOption({ index: 0 })
          await expect(picker).not.toHaveValue(second)
          await present.click()
          await page.locator('.format select').selectOption(mode)
          const teaching = mode === 'reasoning'
          const report = page.locator(teaching ? '.education' : '.narrative')
          await expect(report).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
          await expect(report.locator('.scope, .teaching h4')).toHaveText(
            ar
              ? ['ألم الصدر · الإدخال ١', 'ألم الصدر · ' + location]
              : ['Chest pain · Entry 1', 'Chest pain · ' + location],
          )
          await expect(warning).toHaveCount(answer === yes ? 1 : 0)
          if (!teaching) {
            await report
              .locator('.statement')
              .filter({ hasText: ar ? 'ألم في الصدر حاليًا' : 'ongoing chest pain' })
              .last()
              .click()
          }
          const link = report
            .locator(teaching ? '.teaching button' : '.evidence button')
            .filter({ hasText: 'now · r' })
          await expect(link).toContainText(location)
          await expect(body).not.toContainText(reminders)
          await width(page)
          await link.press('Enter')
          await expect(page.locator('#q-now')).toBeFocused()
          await expect(picker).toHaveValue(second)
          await expect(await choice(page, 'now', answer)).toHaveAttribute('aria-pressed', 'true')
        }
      }
      await chooseAnswer(page, 'prolonged', no)
      await expect(page.locator('.strip')).toHaveCount(0)
      await page.locator('.tools .clear').click()
      await expect(picker).toHaveCount(0)
      await expect(body).not.toContainText(reminders)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
    },
  )
}

test('body map and keyboard list share bilingual episode evidence', async ({ page }) => {
  await start(page)
  await chooseAnswer(page, 'radiation', 'Yes')
  await section(page, 'Body map')
  const map = page.locator('.bodyMap')
  const shape = map.locator('[data-region=front-chest-left]')
  const check = map.getByRole('checkbox', { name: 'Chest · Patient’s left' })
  await shape.click()
  await expect(check).toBeChecked()
  await check.press('Space')
  await expect(shape).toHaveAttribute('aria-pressed', 'false')
  await expect(shape).toHaveAttribute('fill', 'url(#surface)')
  await check.press('Space')
  await map.getByRole('button', { name: 'Back' }).press('Enter')
  await map.locator('[data-region=back-arm-right]').click()
  await map.getByRole('textbox').fill('fictional detail')
  await width(page)
  await page.locator('button.link').filter({ hasText: 'Site of radiation' }).click()
  await map.getByRole('checkbox', { name: 'Neck' }).press('Space')
  await tab(page, 'Presentation').click()
  const narrative = page.locator('.narrative')
  await expect(narrative).toContainText('Front — Neck')
  await narrative.getByText(/fictional detail/).click()
  await narrative.locator('.evidence button').click()
  await expect(check).toBeChecked()
  await page.getByRole('button', { name: 'Languages' }).click()
  const settings = page.locator('dialog .langrow')
  await settings.nth(2).getByText('العربية').click()
  await settings.nth(0).getByText('العربية').click()
  await page.keyboard.press('Escape')
  await expect(map.locator('.mapSides bdi').first()).toHaveText('يمين المريض')
  await map.getByRole('button', { name: 'الخلف' }).press('Enter')
  await expect(map.locator('.mapSides bdi').first()).toHaveText('يسار المريض')
  const arm = map.getByRole('checkbox', { name: 'العضد · يمين المريض' })
  await expect(arm).toBeChecked()
  await arm.press('Space')
  await expect(map.getByRole('status')).not.toContainText('العضد')
  await expect(map.getByRole('status')).toContainText('الصدر')
  await width(page)
  expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
})

for (const lang of ['en', 'ar'] as const) {
  test(
    'body map layers, keyboard, review and repeated episode corrections · ' + lang,
    async ({ page, context, isMobile }) => {
      const ar = lang === 'ar'
      const activity: string[] = []
      page.on('console', () => activity.push('console'))
      page.on('pageerror', () => activity.push('error'))
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const rows = page.locator('dialog .langrow')
      if (ar) {
        await rows.nth(2).getByText('العربية').click()
        await rows.first().getByText('العربية').click()
      } else await rows.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await page.evaluate(() => document.fonts.ready)
      context.on('request', () => activity.push('network'))
      await context.setOffline(true)
      const chest = page.locator('[data-path=chest]')
      await chest.click()
      const picker = page.locator('.episodebar select')
      const first = await picker.inputValue()
      const safety = page.locator('#safety')
      await page.locator('.safetyLink').press('Enter')
      await expect(safety).toBeFocused()
      await page.locator('.safetyQuestions summary').press('Enter')
      await expect(page.locator('.safetyQuestions details button').first()).toBeVisible()
      await page.locator('.reviewLinks button').press('Enter')
      await expect(page.locator('#clarify')).toBeFocused()
      const filter = page.getByRole('combobox', {
        name: ar ? 'تصفية حسب الأولوية' : 'Filter by priority',
      })
      await filter.selectOption('critical')
      const critical = page.locator('#clarify ~ button')
      await expect(critical).toHaveCount(await page.locator('.safetyQuestions button').count())
      await critical.filter({ hasText: ar ? 'انتشار الألم' : 'Pain radiation' }).press('Enter')
      await expect(page.locator('#q-radiation')).toBeFocused()
      await chooseAnswer(page, 'radiation', ar ? 'نعم' : 'Yes')
      await expect(page.getByRole('alert').locator('.strip')).toBeInViewport()

      const body = ar ? 'خريطة الجسم' : 'Body map'
      const map = page.locator('.bodyMap')
      const figure = map.getByRole('toolbar')
      const list = map.getByRole('checkbox')
      const origin = ar ? 'البداية' : 'Origin'
      const spread = ar ? 'الانتشار' : 'Spread'
      const left = ar ? 'يسار المريض' : 'Patient’s left'
      const right = ar ? 'يمين المريض' : 'Patient’s right'
      const front = ar ? 'الأمام' : 'Front'
      const back = ar ? 'الخلف' : 'Back'
      const view = (name: string) => map.getByRole('button', { name, exact: true })
      await section(page, body)
      await expect(page.locator('#q-bodyOrigin')).toBeFocused()
      await expect(figure).toHaveAccessibleName(front + ' · ' + origin)
      // A translated label must stay on the correct physical half of the drawing.
      const checkSides = async (viewerLeft: string) => {
        const regions = await figure.getByRole('button').evaluateAll((paths) =>
          paths.map((p) => {
            const svg = p.closest('svg')!.getBoundingClientRect()
            const box = p.getBoundingClientRect()
            return {
              name: p.getAttribute('aria-label'),
              left: box.x + box.width / 2 < svg.x + svg.width / 2,
            }
          }),
        )
        expect(regions).toHaveLength(24)
        expect(regions.filter((r) => r.name?.endsWith(viewerLeft))).toHaveLength(11)
        for (const region of regions) {
          if (region.name?.includes(' · ')) expect(region.left).toBe(region.name.endsWith(viewerLeft))
        }
        expect(await map.locator('.regionList label').allTextContents()).toEqual(
          regions.map((r) => r.name),
        )
      }
      await checkSides(right)
      await expect(figure).toHaveAccessibleDescription(ar ? /الأسهم/ : /Arrow keys/)
      await expect(view(front)).toHaveAttribute('aria-pressed', 'true')
      await expect(map.locator('.mapSides bdi')).toHaveText([right, left])
      await expect(figure.getByRole('button', { pressed: false })).toHaveCount(24)
      await expect(list).toHaveCount(24)
      await view(back).focus()
      await page.keyboard.press('Tab')
      await expect(figure.locator('[data-region=front-head]')).toBeFocused()
      await page.keyboard.press('ArrowDown')
      const neck = view(ar ? 'الرقبة' : 'Neck')
      await expect(neck).toBeFocused()
      await page.keyboard.press('Space')
      await expect(neck).toHaveAttribute('aria-pressed', 'true')
      await expect(list.nth(1)).toBeChecked()
      await page.keyboard.press('Enter')
      await expect(list.nth(1)).not.toBeChecked()
      await page.keyboard.press('End')
      await expect(figure.locator('[data-region=front-foot-left]')).toBeFocused()
      await page.keyboard.press('Tab')
      await expect(list.first()).toBeFocused()

      const name = (ar ? 'الصدر' : 'Chest') + ' · ' + left
      const site = view(name)
      const check = map.getByRole('checkbox', { name })
      if (isMobile) await site.tap()
      else await site.click()
      await expect(check).toBeChecked()
      await expect(figure.locator('.marks circle')).toHaveCount(1)
      await map.getByRole('textbox').fill('Fictional-A')
      await view(ar ? 'موضع انتشار الألم' : 'Site of radiation').press('Enter')
      await expect(page.locator('#q-whereTo')).toBeFocused()
      await expect(figure).toHaveAccessibleName(front + ' · ' + spread)
      await expect(site).toHaveAttribute('aria-pressed', 'false')
      await expect(check).not.toBeChecked()
      await expect(check).toHaveAccessibleDescription(new RegExp(origin))
      await check.press('Space')
      await expect(site).toHaveAttribute('aria-pressed', 'true')
      await expect(figure.locator('.marks circle')).toHaveCount(1)
      await expect(figure.locator('.marks path')).toHaveCount(1)
      await check.press('Space')
      await expect(figure.locator('.marks path')).toHaveCount(0)
      await expect(figure.locator('.marks circle')).toHaveCount(1)
      await view(back).press('Enter')
      await checkSides(left)
      await expect(map.locator('.mapSides bdi')).toHaveText([left, right])
      await expect(view(back)).toHaveAttribute('aria-pressed', 'true')
      const arm = (ar ? 'العضد' : 'Upper arm') + ' · ' + right
      await view(arm).press('Space')
      await expect(map.getByRole('checkbox', { name: arm })).toBeChecked()
      await expect(map.getByRole('status')).toContainText(arm)
      await map.getByRole('textbox').fill('Fictional-B')
      await width(page)

      await page.locator('.episodebar button').click()
      await chest.click()
      const second = await picker.inputValue()
      await section(page, body)
      await expect(figure.locator('.marks > g')).toHaveCount(0)
      await expect(map.getByRole('status')).not.toContainText(arm)
      await view(ar ? 'الرأس' : 'Head').press('Enter')
      await map.getByRole('textbox').fill('Fictional-C')
      const report = tab(page, ar ? 'العرض' : 'Presentation')
      const narrative = page.locator('.narrative')
      const evidence = async (marker: string, id: string, key: string) => {
        await report.click()
        await narrative.locator('.statement').filter({ hasText: marker }).press('Enter')
        const source = narrative.locator('.evidence button')
        await expect(source).toContainText(key)
        await source.press('Enter')
        await expect(picker).toHaveValue(id)
        await expect(page.locator('#q-' + key)).toBeFocused()
        await expect(map.getByRole('textbox')).toHaveValue(marker)
      }
      await evidence('Fictional-B', first, 'whereTo')
      await expect(view(arm)).toHaveAttribute('aria-pressed', 'true')
      await evidence('Fictional-C', second, 'bodyOrigin')
      await expect(list.first()).toBeChecked()
      await evidence('Fictional-A', first, 'bodyOrigin')
      await check.press('Space')
      await expect(site).toHaveAttribute('aria-pressed', 'false')
      await map.getByRole('textbox').clear()
      await expect(page.locator('.state')).toHaveValue('unasked')
      await report.click()
      await expect(narrative).not.toContainText('Fictional-A')
      await expect(narrative).toContainText('Fictional-B')
      await expect(narrative).toContainText('Fictional-C')
      await page.locator('.strip').press('Enter')
      await expect(safety).toBeFocused()
      await page.locator('.warning .link').press('Enter')
      await expect(picker).toHaveValue(first)
      await chooseAnswer(page, 'radiation', ar ? 'لا' : 'No')
      await expect(page.locator('.strip')).toHaveCount(0)
      await section(page, body)
      await expect(map.getByRole('status')).not.toContainText(arm)
      await report.click()
      await expect(narrative).not.toContainText('Fictional-B')
      await expect(narrative).toContainText('Fictional-C')
      await page.locator('.tools .clear').click()
      await expect(page.locator('body')).not.toContainText('Fictional-')
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(activity).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'offline urinary histories with separate evidence in all four formats in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar',
        yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No',
        dir = ar ? 'rtl' : 'ltr'
      const activity: string[] = []
      context.on('request', (r) => {
        if (!r.url().startsWith('http://127.0.0.1:4173/')) activity.push('external')
      })
      page.on('console', () => activity.push('console'))
      page.on('pageerror', () => activity.push('error'))
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).click()
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.first().getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await expect(page.locator('html')).toHaveAttribute('dir', dir)
      await page.evaluate(() => document.fonts.ready)
      context.on('request', () => activity.push('network'))
      await context.setOffline(true)
      const marker = ar ? 'مثال خيالي ٠٥' : 'Fictional-M03-05'
      const picker = page.locator('.episodebar select')
      const add = async (term: string, id: string) => {
        if (await picker.isVisible()) await page.locator('.episodebar button').click()
        await page.locator('#complaint').fill(term)
        await page.locator('[data-path=' + id + ']').press('Enter')
        await expect(page.locator('.question .prompt')).toHaveAttribute('lang', lang)
        await width(page)
        return picker.inputValue()
      }
      const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
      const urinary = ar ? 'تاريخ الأعراض البولية' : 'Urinary history'
      const present = tab(page, ar ? 'العرض' : 'Presentation')
      const mode = page.locator('.format select')
      const report = page.locator('.narrative')
      const warnings = page.locator('.safety .warning')
      const first = await add(ar ? 'حرقة البول' : 'dysuria', 'dysuria')
      await (await choice(page, 'voidPain', yes)).press('Enter')
      await expect(await choice(page, 'voidPain', yes)).toBeFocused()
      await chooseAnswer(page, 'flankPain', yes)
      await expect(page.locator('.strip')).toBeInViewport()
      await section(page, urinary)
      const onset = await question(page, 'urinaryStart')
      await onset.locator('input').fill(marker)
      await onset.getByRole('button', { name: ar ? 'تقريبي' : 'Approximate', exact: true }).click()
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await chooseAnswer(page, 'voidPhase', ar ? 'مع نهاية التبوّل' : 'at the end of urination')
      await section(page, ar ? 'الأعراض المصاحبة' : 'Associated symptoms')
      const privateCard = await question(page, 'vaginalDischarge')
      await expect(privateCard.locator('.prompt')).toContainText(ar ? 'على انفراد' : 'In private')
      await privateCard.locator('.state').selectOption('declined')
      await section(page, ar ? 'التاريخ الطبي' : 'Medical history')
      await chooseAnswer(page, 'urinaryProcedure', yes)
      const frequency = await add(ar ? 'تكرار التبول' : 'frequent urination', 'urinaryFrequency')
      await chooseAnswer(page, 'voidFrequency', yes)
      await section(page, urinary)
      await chooseAnswer(page, 'voidVolume', ar ? 'أقلّ' : 'smaller')
      await (await question(page, 'dayVoids')).locator('input').fill('8')
      await (await question(page, 'usualNightVoids')).locator('input').fill('0')
      await (await question(page, 'nightVoids')).locator('input').fill('1')
      await expect(await question(page, 'procedureRelation')).toBeVisible()
      const urgency = await add(ar ? 'إلحاح بولي' : 'urinary urgency', 'urinaryUrgency')
      await chooseAnswer(page, 'voidUrgency', yes)
      await chooseAnswer(page, 'voidFrequency', yes)
      await section(page, urinary)
      await chooseAnswer(page, 'voidLeak', yes)
      await chooseAnswer(page, 'urgeLeak', no)
      const last = await add(ar ? 'ألم عند التبول' : 'painful urination', 'dysuria')
      await expect(await choice(page, 'voidPain', yes)).toHaveAttribute('aria-pressed', 'false')
      await chooseAnswer(page, 'voidPain', no)
      await chooseAnswer(page, 'noUrineNow', yes)
      await expect(page.locator('.strip')).toBeInViewport()
      await width(page)
      await present.click()
      await expect(warnings).toHaveCount(2)
      const pain = report
        .locator('.statement')
        .filter({ hasText: ar ? 'ألم أو حرقة عند التبوّل' : 'pain or burning on urination' })
      const denial = ar ? 'نُفي وجود' : 'denies'
      for (const format of ['long', 'standard', 'brief']) {
        await mode.selectOption(format)
        await expect(report).toHaveAttribute('dir', dir)
        await expect(report).toContainText(marker)
        await expect(report).toContainText(ar ? 'مع نهاية التبوّل' : 'at the end of urination')
        await expect(report).toContainText(ar ? 'تسرّب البول بعد إلحاح' : 'leakage after a sudden urge')
        await expect(report).not.toContainText(/infection|إفرازات|discharge|عدوى|overactive|فرط نشاط/i)
        await expect(pain).toHaveCount(2)
        await expect(pain.first()).not.toContainText(denial)
        await expect(pain.last()).toContainText(denial)
        await pain.last().press('Enter')
        await report.locator('.evidence button').filter({ hasText: 'voidPain · r' }).press('Enter')
        await expect(picker).toHaveValue(last)
        await expect(page.locator('#q-voidPain')).toBeFocused()
        await expect(await choice(page, 'voidPain', no)).toHaveAttribute('aria-pressed', 'true')
        await present.click()
        await report
          .locator('.statement')
          .filter({ hasText: ar ? 'مقابل 0' : 'compared with 0' })
          .press('Enter')
        const counts = report.locator('.evidence button')
        await expect(counts).toHaveCount(2)
        await expect(counts.first()).toContainText('nightVoids · r')
        await expect(counts.last()).toContainText('usualNightVoids · r')
        await counts.last().press('Enter')
        await expect(picker).toHaveValue(frequency)
        await expect(page.locator('#q-usualNightVoids')).toBeFocused()
        await expect(page.locator('#q-usualNightVoids input')).toHaveValue('0')
        await present.click()
        await report
          .locator('.statement')
          .filter({ hasText: ar ? 'كمية البول في كل مرّة' : 'amount per void' })
          .press('Enter')
        const link = report.locator('.evidence button')
        await expect(link).toContainText('voidVolume')
        await width(page)
        await link.press('Enter')
        await expect(page.locator('#q-voidVolume')).toBeFocused()
        await expect(picker).toHaveValue(frequency)
        await present.click()
      }
      await mode.selectOption('reasoning')
      const education = page.locator('.education')
      await expect(education).toHaveAttribute('dir', dir)
      await expect(education.locator('article')).toHaveCount(3)
      await expect(education.locator('article').last()).toContainText(
        ar ? 'أعراض تخزين البول' : 'Bladder storage symptoms',
      )
      await expect(report).toHaveCount(0)
      await expect(
        page.locator('.preview').filter({ hasText: /overactive|infection|فرط نشاط|عدوى/i }),
      ).toHaveCount(0)
      const frequencySource = education.locator('summary').filter({ hasText: 'bladderHistory' })
      await expect(frequencySource).toContainText(ar ? 'المراجع السريرية' : 'Clinical references')
      await expect(frequencySource.locator('bdi[lang="en"][dir="ltr"]')).toContainText(
        'National Institute of Diabetes and Digestive and Kidney Diseases',
      )
      await education.locator('summary').first().press('Enter')
      await expect(education).toContainText(ar ? 'مقتطف من صاحب المشروع' : 'Owner-supplied excerpt')
      await expect(education).toContainText('www.aafp.org')
      await width(page)
      await education.locator('button').filter({ hasText: 'voidUrgency · r' }).press('Enter')
      await expect(picker).toHaveValue(urgency)
      await expect(page.locator('#q-voidUrgency')).toBeFocused()
      await chooseAnswer(page, 'voidUrgency', no)
      await present.click()
      await expect(education.locator('article')).toHaveCount(2)
      await mode.selectOption('long')
      await expect(report).not.toContainText(ar ? 'تسرّب البول بعد إلحاح' : 'leakage after a sudden urge')
      await warnings.filter({ hasText: 'retentionEmergency' }).locator('.link').press('Enter')
      await expect(picker).toHaveValue(last)
      await expect(page.locator('#q-noUrineNow')).toBeFocused()
      await chooseAnswer(page, 'noUrineNow', no)
      await present.click()
      await expect(warnings).toHaveCount(1)
      await warnings.locator('.link').press('Enter')
      await expect(picker).toHaveValue(first)
      await expect(page.locator('#q-flankPain')).toBeFocused()
      await chooseAnswer(page, 'flankPain', no)
      await expect(page.locator('.strip')).toHaveCount(0)
      await section(page, initial)
      await chooseAnswer(page, 'voidPain', no)
      await present.click()
      await expect(report).not.toContainText(ar ? 'مع نهاية التبوّل' : 'at the end of urination')
      await expect(pain.filter({ hasText: denial })).toHaveCount(2)
      await expect(report).toContainText(marker)
      expect(page.url()).toBe('http://127.0.0.1:4173/')
      expect(await page.title()).not.toContain(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await page.locator('.tools .clear').click()
      await expect(page.locator('.narrative,.education,.episodebar,.strip,.log')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(marker)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(activity).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test('offline endocrine histories, corrections and evidence in ' + lang, async ({ page, context }) => {
    const ar = lang === 'ar',
      yes = ar ? 'نعم' : 'Yes',
      no = ar ? 'لا' : 'No',
      dir = ar ? 'rtl' : 'ltr'
    const activity: string[] = []
    context.on('request', (r) => {
      if (new URL(r.url()).origin !== 'http://127.0.0.1:4173') activity.push('external')
    })
    page.on('pageerror', () => activity.push('error'))
    page.on('console', () => activity.push('console'))
    await page.goto('/')
    await page.getByRole('button', { name: 'Languages' }).click()
    const settings = page.locator('dialog .langrow')
    if (ar) {
      await settings.nth(2).getByText('العربية').click()
      await settings.first().getByText('العربية').click()
    } else await settings.nth(1).getByText('English').click()
    await page.keyboard.press('Escape')
    await expect(page.locator('html')).toHaveAttribute('dir', dir)
    await page.evaluate(() => document.fonts.ready)
    await context.setOffline(true)
    context.on('request', () => activity.push('network'))
    const picker = page.locator('.episodebar select')
    const add = async (term: string, id: string) => {
      if (await picker.isVisible()) await page.locator('.episodebar button').click()
      await page.locator('#complaint').fill(term)
      await page.locator('[data-path=' + id + ']').press('Enter')
      await expect(page.locator('.question .prompt')).toHaveAttribute('lang', lang)
      await width(page)
      return picker.inputValue()
    }
    const weight = ar ? 'تاريخ تغيّر الوزن' : 'Weight history'
    const urinary = ar ? 'تاريخ الأعراض البولية' : 'Urinary history'
    const present = tab(page, ar ? 'العرض' : 'Presentation')
    const warnings = page.locator('.safety .warning')
    const report = page.locator('.narrative')
    const mode = page.locator('.format select')
    const marker = ar ? 'مثال خيالي ٤ كغ' : 'Fictional loss 4 kg'
    const loss = await add(ar ? 'نحفت' : 'weight loss', 'weightLoss')
    await (await choice(page, 'weightDown', yes)).press('Enter')
    await expect(await choice(page, 'weightDown', yes)).toBeFocused()
    await chooseAnswer(page, 'lossIntent', ar ? 'غير مقصود' : 'unintentional')
    await section(page, weight)
    await (await question(page, 'lossAmount')).locator('input').fill(marker)
    await chooseAnswer(page, 'weightMeasured', no)
    await expect(await question(page, 'weightClues')).toBeVisible()
    const gain = await add(ar ? 'زاد وزني' : 'weight gain', 'weightGain')
    await chooseAnswer(page, 'weightUp', yes)
    await chooseAnswer(page, 'suddenGain', yes)
    await section(page, weight)
    await (await question(page, 'gainAmount')).locator('input').fill('2 kg')
    const volume = await add(ar ? 'زيادة كمية البول' : 'polyuria', 'polyuria')
    await chooseAnswer(page, 'excessThirst', yes)
    await section(page, urinary)
    await chooseAnswer(page, 'voidDailyAmount', ar ? 'أكثر من المعتاد' : 'more than usual')
    await (await question(page, 'voidEstimate')).locator('input').fill('3.6 L / 24 h')
    await expect(page.locator('#questionIndex option:checked')).toContainText('\u20683.6 L / 24 h\u2069')
    await expect(page.locator('.strip')).toBeInViewport()
    await section(page, ar ? 'التاريخ الطبي' : 'Medical history')
    await chooseAnswer(page, 'kidneyDisease', no)
    const thirst = await add(ar ? 'عطش شديد' : 'polydipsia', 'polydipsia')
    await expect(await choice(page, 'excessThirst', yes)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'excessThirst', yes)
    await section(page, ar ? 'السوائل والفاقد' : 'Intake and losses')
    await chooseAnswer(page, 'drinkingMore', yes)
    await chooseAnswer(page, 'thirstRelief', ar ? 'يعود العطش بسرعة' : 'returns quickly')
    await section(page, ar ? 'التاريخ الطبي' : 'Medical history')
    await expect(await choice(page, 'kidneyDisease', no)).toHaveAttribute('aria-pressed', 'true')
    await add(ar ? 'تكرار التبول' : 'urinary frequency', 'urinaryFrequency')
    await chooseAnswer(page, 'voidFrequency', yes)
    await section(page, urinary)
    await chooseAnswer(page, 'voidDailyAmount', ar ? 'مماثل للمعتاد' : 'similar to usual')
    await present.click()
    await expect(warnings).toHaveCount(3)
    await expect(warnings.filter({ hasText: 'outputHistory' }).locator('.link')).toHaveCount(2)
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      await expect(report).toContainText(marker)
      await expect(report).toContainText('2 kg')
      await expect(report).toContainText('3.6 L / 24 h')
      await expect(report).toContainText(ar ? 'مماثل للمعتاد' : 'similar to usual')
      await expect(report).not.toContainText(
        /diabetes|polyuria|polydipsia|hyperglycaemia|السكري|البوال|ارتفاع سكر الدم/i,
      )
      await width(page)
    }
    await report.locator('.statement').filter({ hasText: marker }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'lossAmount · r' }).press('Enter')
    await expect(picker).toHaveValue(loss)
    await expect(page.locator('#q-lossAmount')).toBeFocused()
    await section(page, ar ? 'التقييم الأولي' : 'Initial assessment')
    await chooseAnswer(page, 'weightDown', no)
    await present.click()
    await expect(report).not.toContainText(marker)
    await expect(warnings).toHaveCount(2)
    await mode.selectOption('reasoning')
    const education = page.locator('.education')
    await expect(education).toHaveAttribute('dir', dir)
    await expect(report).toHaveCount(0)
    const ref = education.locator('summary').filter({ hasText: 'outputHistory' })
    await ref.press('Enter')
    await expect(education).toContainText('www.msdmanuals.com')
    await width(page)
    await education.locator('button').filter({ hasText: 'thirstRelief · r' }).last().press('Enter')
    await expect(picker).toHaveValue(thirst)
    await expect(page.locator('#q-thirstRelief')).toBeFocused()
    await present.click()
    await warnings.filter({ hasText: 'outputHistory' }).locator('.link').last().press('Enter')
    await expect(picker).toHaveValue(volume)
    await expect(page.locator('#q-voidDailyAmount')).toBeFocused()
    await chooseAnswer(page, 'voidDailyAmount', ar ? 'مماثل للمعتاد' : 'similar to usual')
    await present.click()
    await expect(education.locator('summary').filter({ hasText: 'outputHistory' })).toHaveCount(0)
    await mode.selectOption('long')
    await expect(report).not.toContainText('3.6 L')
    await expect(report).toContainText('2 kg')
    await expect(warnings).toHaveCount(1)
    await warnings.locator('.link').press('Enter')
    await expect(picker).toHaveValue(gain)
    await expect(page.locator('#q-suddenGain')).toBeFocused()
    await chooseAnswer(page, 'suddenGain', no)
    await expect(page.locator('.strip')).toHaveCount(0)
    await width(page)
    expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
    await page.locator('.tools .clear').click()
    await expect(page.locator('.narrative,.education,.episodebar,.strip,.log')).toHaveCount(0)
    await expect(page.locator('body')).not.toContainText(marker)
    expect(page.url()).toBe('http://127.0.0.1:4173/')
    expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
    expect(await context.cookies()).toEqual([])
    expect(activity).toEqual([])
  })
}

test('Arabic and English controls, prompts, warning evidence and four reports switch independently offline', async ({
  page,
  context,
}) => {
  await start(page)
  await page.evaluate(() => document.fonts.ready)
  await context.setOffline(true)
  const requests: string[] = []
  context.on('request', () => requests.push('network'))
  const languages = page.getByRole('button', { name: /^(Languages|اللغات)$/ })
  async function switchLanguage(row: number, name: string) {
    await languages.press('Enter')
    await page.locator('dialog .langrow').nth(row).getByRole('button', { name }).press('Enter')
    await page.keyboard.press('Escape')
  }
  const prompt = page.locator('.question .prompt')
  const strip = page.locator('.strip')
  await chooseAnswer(page, 'now', 'No')
  await chooseAnswer(page, 'prolonged', 'Yes')
  await (await question(page, 'breath')).locator('.state').selectOption('unsure')
  await chooseAnswer(page, 'radiation', 'Yes')
  const map = await question(page, 'whereTo')
  await expect(prompt).toContainText('يمينك ويسارك أنت')
  await map.getByRole('checkbox', { name: 'Upper arm · Patient’s left' }).press('Space')
  await map.locator('input.entry').fill('3.6 cm')
  await expect(strip).toContainText('Prolonged pain')
  await switchLanguage(0, 'العربية')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(map.getByRole('checkbox', { name: 'العضد · يسار المريض' })).toBeChecked()
  await expect(strip).toContainText('أكثر من ١٥ دقيقة')
  await expect(strip).toContainText('فورًا')
  await switchLanguage(1, 'English')
  await expect(prompt).toHaveAttribute('dir', 'ltr')
  await expect(prompt).toContainText('Where exactly')
  await expect(map.locator('input.entry')).toHaveValue('3.6 cm')
  await width(page)

  await tab(page, 'العرض').click()
  const format = page.locator('.format select')
  const report = page.locator('.narrative')
  const teaching = page.locator('.education')
  await expect(report).toHaveAttribute('lang', 'en')
  await expect(report).toContainText('denies ongoing chest pain')
  await format.selectOption('reasoning')
  await expect(teaching).toHaveAttribute('dir', 'ltr')
  await expect(teaching.locator('.forward').first()).toHaveCSS('transform', 'none')
  await expect(teaching).toContainText('Patient unsure')
  await switchLanguage(2, 'العربية')
  await expect(teaching).toHaveAttribute('dir', 'rtl')
  await expect(teaching).toContainText('المتلازمة التاجية الحادة')
  await expect(teaching).toContainText('المريض غير متأكد')
  await expect(teaching).toContainText('لا تثبت هذه المقارنات')
  await expect(teaching.locator('.forward').first()).not.toHaveCSS('transform', 'none')
  await expect(report).toHaveCount(0)
  await width(page)

  const warning = page.locator('.warning').filter({ hasText: 'أكثر من ١٥ دقيقة' })
  await warning.getByRole('button', { name: 'تسجيل الاطلاع' }).press('Enter')
  await expect(warning).toContainText('لا يعني زوال الخطر')
  await switchLanguage(0, 'English')
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
  await expect(strip).toContainText('Prolonged pain')
  await expect(teaching.locator('.forward').first()).not.toHaveCSS('transform', 'none')
  for (const name of ['brief', 'standard', 'long']) {
    await format.selectOption(name)
    await expect(report).toHaveAttribute('dir', 'rtl')
    await expect(report).toContainText('نُفي وجود ألم في الصدر حاليًا')
    await expect(report).toContainText('العضد · يسار المريض')
    await expect(report).not.toContainText(/المتلازمة التاجية|ضيق نفس|يمين المريض/)
    await width(page)
  }
  const note = report.locator('.statement').filter({ hasText: '3.6 cm' })
  // Check visual order. textContent alone also passes when Chromium renders “cm 3.6”.
  const positions = await note.evaluate((button) => {
    const node = button.firstChild!
    return ['3.6', 'cm'].map((part) => {
      const at = node.textContent!.indexOf(part)
      const range = document.createRange()
      range.setStart(node, at)
      range.setEnd(node, at + part.length)
      const { x, y } = range.getBoundingClientRect()
      return { x, y }
    })
  })
  const [number, unit] = positions
  expect(number.y < unit.y || (number.y === unit.y && number.x < unit.x)).toBe(true)
  await note.press('Enter')
  const evidence = report.locator('.evidence')
  await expect(evidence).toHaveAttribute('dir', 'ltr')
  await expect(evidence.locator('.forward')).toHaveCSS('transform', 'none')
  await evidence.getByRole('button', { name: /whereTo/ }).press('Enter')
  await expect(map).toBeFocused()
  await expect(prompt).toHaveAttribute('lang', 'en')
  await expect(map.locator('input.entry')).toHaveValue('3.6 cm')
  await chooseAnswer(page, 'radiation', 'No')
  await tab(page, 'Presentation').click()
  await expect(report).not.toContainText('3.6 cm')
  await expect(page.locator('.warning')).toHaveCount(1)
  await expect(page.locator('.warning')).toContainText('Seen only')
  await page.locator('.warning .link').press('Enter')
  await expect(page.locator('#q-prolonged')).toBeFocused()
  await chooseAnswer(page, 'prolonged', 'No')
  await expect(strip).toHaveCount(0)
  await page.locator('.tools .clear').click()
  await expect(page.locator('.episodebar,.strip,.log')).toHaveCount(0)
  expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
  expect(requests).toEqual([])
})

for (const lang of ['en', 'ar'] as const) {
  test(
    'offline joint histories, episode evidence and warning corrections in ' + lang,
    async ({ page, context, isMobile }) => {
      const ar = lang === 'ar'
      const yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No',
        dir = ar ? 'rtl' : 'ltr'
      const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
      const joints = ar ? 'تاريخ أعراض المفاصل' : 'Joint history'
      const past = ar ? 'التاريخ الطبي' : 'Medical history'
      const activity: string[] = []
      context.on('request', (r) => {
        if (new URL(r.url()).origin !== 'http://127.0.0.1:4173') activity.push('external')
      })
      page.on('console', () => activity.push('console'))
      page.on('pageerror', () => activity.push('error'))
      await page.goto('/')
      if (isMobile) expect(page.viewportSize()?.width).toBe(360)
      await page.getByRole('button', { name: 'Languages' }).press('Enter')
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.first().getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await expect(page.locator('html')).toHaveAttribute('dir', dir)
      await page.evaluate(() => document.fonts.ready)
      await context.setOffline(true)
      context.on('request', () => activity.push('offline request'))
      const picker = page.locator('.episodebar select')
      const add = async (term: string, id: string) => {
        if (await picker.isVisible()) await page.locator('.episodebar button').click()
        await page.locator('#complaint').fill(term)
        await page.locator('[data-path=' + id + ']').press('Enter')
        await expect(page.locator('#q-jointHot')).toBeFocused()
        await expect(page.locator('.question .prompt')).toHaveAttribute('lang', lang)
        await width(page)
        return picker.inputValue()
      }
      const pair = ar ? 'الرسغان ومفاصل الأصابع' : 'both wrists and finger joints'
      const knee = ar ? 'الركبة اليسرى' : 'left knee'
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      const report = page.locator('.narrative')
      const warnings = page.locator('.safety .warning')
      const mode = page.locator('.format select')
      const pain = await add(ar ? 'مفاصلي تعورني' : 'arthralgia', 'jointPain')
      await (await choice(page, 'jointAche', yes)).press('Space')
      await expect(await choice(page, 'jointAche', yes)).toBeFocused()
      await chooseAnswer(page, 'jointMorning', yes)
      await chooseAnswer(page, 'jointSwell', yes)
      await section(page, joints)
      await (await question(page, 'jointSites')).locator('input').fill(pair)
      await chooseAnswer(page, 'jointMultiple', yes)
      await chooseAnswer(page, 'jointSymmetry', yes)
      await chooseAnswer(
        page,
        'stiffLength',
        ar ? 'يخفّ بعد دقيقة أو أكثر' : 'eases after a minute or more',
      )
      await (await question(page, 'stiffMinutes')).locator('input').fill('55')
      await expect(page.locator('.strip')).toBeInViewport()
      await width(page)
      await section(page, ar ? 'خصائص الألم' : 'Pain profile')
      await (await question(page, 'jointPeak')).locator('input').fill('7')
      await (await question(page, 'jointCurrent')).locator('input').fill('0')
      await section(page, past)
      await chooseAnswer(page, 'replacedJoint', no)
      const swelling = await add(ar ? 'ركبتي وارمة' : 'swollen knee', 'jointSwelling')
      await expect(await choice(page, 'jointMorning', yes)).toHaveAttribute('aria-pressed', 'false')
      await chooseAnswer(page, 'jointSwell', yes)
      await chooseAnswer(page, 'jointHot', yes)
      await section(page, joints)
      await (await question(page, 'swellSites')).locator('input').fill(knee)
      await chooseAnswer(page, 'swellLimited', yes)
      await expect(await question(page, 'swellLimitedDetail')).toBeVisible()
      await section(page, past)
      await expect(await choice(page, 'replacedJoint', no)).toHaveAttribute('aria-pressed', 'true')
      const stiffness = await add(ar ? 'تيبس صباحي' : 'morning stiffness', 'morningStiffness')
      await chooseAnswer(page, 'jointMorning', yes)
      await chooseAnswer(page, 'jointSwell', no)
      await section(page, joints)
      await chooseAnswer(
        page,
        'stiffLength',
        ar ? 'يخفّ خلال أقلّ من دقيقة' : 'eases in less than a minute',
      )
      await expect(page.locator('#questionIndex option[value=stiffMinutes]')).toHaveCount(0)
      await chooseAnswer(page, 'stiffAfterRest', yes)
      await expect(await question(page, 'daytimePattern')).toBeVisible()
      await presentation.click()
      await expect(warnings).toHaveCount(2)
      const review = warnings.filter({ hasText: 'jointInflammation' })
      const immediate = warnings.filter({ hasText: 'jointInfection' })
      await expect(review.locator('.link')).toHaveCount(2)
      await expect(immediate.locator('.link')).toHaveCount(1)
      await immediate.locator('.option').press('Enter')
      await expect(page.locator('.strip')).toBeVisible()
      for (const format of ['brief', 'standard', 'long']) {
        await mode.selectOption(format)
        await expect(report).toHaveAttribute('dir', dir)
        for (const value of [
          pair,
          knee,
          ar ? '55 دقيقة' : '55 min',
          ar ? 'أقلّ من دقيقة' : 'less than a minute',
          ar ? '0 من ١٠' : '0/10',
        ])
          await expect(report).toContainText(value)
        await expect(report).not.toContainText(/arthritis|effusion|infection|التهاب|انصباب|عدوى/i)
        await width(page)
      }
      await report.locator('.statement').filter({ hasText: '55' }).press('Enter')
      await expect(report.locator('.evidence')).toContainText('stiffLength')
      await report.locator('.evidence button').filter({ hasText: 'stiffMinutes · r' }).press('Enter')
      await expect(picker).toHaveValue(pain)
      await expect(page.locator('#q-stiffMinutes')).toBeFocused()
      await presentation.click()
      await mode.selectOption('reasoning')
      const education = page.locator('.education')
      await expect(education).toHaveAttribute('dir', dir)
      await expect(report).toHaveCount(0)
      await education.locator('summary').filter({ hasText: 'jointInflammation' }).first().press('Enter')
      await expect(education).toContainText('rheumatology-rheumatoid-arthritis.md')
      await width(page)
      await education.locator('button').filter({ hasText: 'stiffLength · r' }).last().press('Enter')
      await expect(picker).toHaveValue(stiffness)
      await expect(page.locator('#q-stiffLength')).toBeFocused()
      await presentation.click()
      await review.locator('.link').first().press('Enter')
      await expect(picker).toHaveValue(pain)
      await expect(page.locator('#q-jointMorning')).toBeFocused()
      await chooseAnswer(page, 'jointMorning', no)
      await section(page, joints)
      await expect(page.locator('#questionIndex option[value=stiffMinutes]')).toHaveCount(0)
      await presentation.click()
      await expect(education.locator('summary').filter({ hasText: 'jointInflammation' })).toHaveCount(1)
      await expect(education).not.toContainText('55')
      await expect(warnings).toHaveCount(1)
      await immediate.locator('.link').press('Enter')
      await expect(picker).toHaveValue(swelling)
      await expect(page.locator('#q-jointHot')).toBeFocused()
      await chooseAnswer(page, 'jointHot', no)
      await expect(page.locator('.strip')).toHaveCount(0)
      await picker.selectOption(pain)
      await section(page, initial)
      await chooseAnswer(page, 'jointMorning', yes)
      await section(page, joints)
      await expect(page.locator('#questionIndex option[value=stiffMinutes]')).toHaveCount(0)
      await presentation.click()
      await expect(warnings).toHaveCount(1)
      await expect(page.locator('.log')).toBeVisible()
      for (const format of ['brief', 'standard', 'long']) {
        await mode.selectOption(format)
        await expect(report).not.toContainText('55')
        await expect(report).toContainText(knee)
        await expect(report).toContainText(ar ? 'أقلّ من دقيقة' : 'less than a minute')
        await width(page)
      }
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      await page.locator('.tools .clear').click()
      await expect(page.locator('.episodebar,.education,.narrative,.strip,.log')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(pair)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(page.url()).toBe('http://127.0.0.1:4173/')
      expect(activity).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'offline back and muscle histories with reversible evidence in ' + lang,
    async ({ page, context, isMobile }) => {
      const ar = lang === 'ar'
      const yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No',
        dir = ar ? 'rtl' : 'ltr'
      const pain = ar ? 'خصائص الألم' : 'Pain profile'
      const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
      const medicines = ar ? 'الأدوية' : 'Medicines'
      const exposure = ar ? 'التعرّضات' : 'Exposures'
      const daily = ar ? 'القدرة على النشاط اليومي' : 'Daily function'
      const activity: string[] = []
      page.on('console', () => activity.push('console'))
      page.on('pageerror', () => activity.push('error'))
      context.on('request', (r) => {
        if (new URL(r.url()).origin !== 'http://127.0.0.1:4173') activity.push('external')
      })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto('/')
      if (isMobile) expect(page.viewportSize()?.width).toBe(360)
      await page.getByRole('button', { name: 'Languages' }).press('Enter')
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.first().getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await expect(page.locator('html')).toHaveAttribute('dir', dir)
      await page.evaluate(() => document.fonts.ready)
      await context.setOffline(true)
      context.on('request', () => activity.push('offline request'))
      const picker = page.locator('.episodebar select')
      const add = async (term: string, id: string) => {
        if (await picker.isVisible()) await page.locator('.episodebar button').click()
        await page.locator('#complaint').fill(term)
        await page.locator('[data-path=' + id + ']').press('Enter')
        await expect(page.locator(id === 'backPain' ? '#q-backSaddle' : '#q-muscleSudden')).toBeFocused()
        await expect(page.locator('.question .prompt')).toHaveAttribute('lang', lang)
        await width(page)
        return picker.inputValue()
      }
      const fill = async (key: string, value: string) =>
        (await question(page, key)).locator('input').fill(value)
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      const report = page.locator('.narrative')
      const mode = page.locator('.format select')
      const warnings = page.locator('.safety .warning')
      const lower = ar ? 'أسفل الظهر' : 'low back'
      const shoulder = ar ? 'الكتفان' : 'both shoulders'
      const thigh = ar ? 'الفخذ الأيمن' : 'right thigh'
      const relief = ar ? 'خمس دقائق' : 'five minutes'
      const side = ar ? 'الساق اليسرى' : 'the left leg'
      const back = await add(ar ? 'ظهري يعورني' : 'backache', 'backPain')
      await (await choice(page, 'backSaddle', yes)).press('Space')
      await expect(page.locator('.strip')).toBeInViewport()
      await chooseAnswer(page, 'backEpisode', yes)
      await section(page, pain)
      await fill('backSites', lower)
      await fill('backPeak', '7')
      await fill('backCurrent', '0')
      await chooseAnswer(page, 'backLegPain', yes)
      await chooseAnswer(page, 'backLegSide', side)
      await width(page)

      const weak = await add(ar ? 'عضلاتي ضعيفة' : 'weak muscles', 'muscleWeakness')
      await chooseAnswer(page, 'muscleLoss', yes)
      await chooseAnswer(page, 'muscleAche', no)
      await section(page, daily)
      await fill('weakSites', shoulder)
      await chooseAnswer(page, 'weakUse', ar ? 'تقلّ القوة' : 'declines')
      await fill('weakRest', relief)
      await section(page, medicines)
      await chooseAnswer(page, 'statinUse', yes)
      await section(page, exposure)
      await chooseAnswer(page, 'statinDuring', no)
      await expect(page.locator('.strip')).toBeInViewport()

      const ache = await add(ar ? 'عضلاتي تعورني' : 'myalgia', 'musclePain')
      await expect(await choice(page, 'muscleLoss', yes)).toHaveAttribute('aria-pressed', 'false')
      await chooseAnswer(page, 'muscleAche', yes)
      await chooseAnswer(page, 'muscleDark', yes)
      await section(page, pain)
      await fill('muscleSites', thigh)
      await fill('musclePeak', '8')
      await fill('muscleCurrent', '3')
      await chooseAnswer(page, 'muscleLoad', ar ? 'بعد النشاط فقط' : 'after activity only')
      await expect(await question(page, 'muscleRecovery')).toBeVisible()
      await section(page, medicines)
      await expect(await choice(page, 'statinUse', yes)).toHaveAttribute('aria-pressed', 'true')
      await section(page, exposure)
      await expect(await choice(page, 'statinDuring', no)).toHaveAttribute('aria-pressed', 'false')
      await chooseAnswer(page, 'statinDuring', yes)
      await page.locator('.strip').press('Enter')
      await expect(page.locator('#safety')).toBeFocused()
      await expect(warnings).toHaveCount(3)
      const spine = warnings.filter({ hasText: 'spinalBladder' })
      const kidney = warnings.filter({ hasText: 'muscleKidney' })
      const statin = warnings.filter({ hasText: 'muscleStatin' })
      await expect(statin.locator('.link')).toHaveCount(3)
      await spine.locator('.option').press('Enter')
      await expect(page.locator('.strip')).toBeVisible()
      await expect(page.locator('.safetyQuestions')).toContainText(
        ar ? 'توقيت التغيّرات العصبية' : 'Timing of neurological changes',
      )
      await width(page)

      await presentation.click()
      for (const format of ['brief', 'standard', 'long']) {
        await mode.selectOption(format)
        await expect(report).toHaveAttribute('dir', dir)
        for (const value of [
          lower,
          shoulder,
          thigh,
          side,
          ar ? '0 من ١٠' : '0/10',
          ar ? '3 من ١٠' : '3/10',
        ])
          await expect(report).toContainText(value)
        await expect(report).not.toContainText(/rhabdo|compression|stroke|انضغاط|سكتة|انحلال/i)
        await width(page)
      }
      await report.locator('.statement').filter({ hasText: side }).press('Enter')
      const evidence = report.locator('.evidence')
      await expect(evidence).toContainText('backLegSide')
      await evidence.locator('button').filter({ hasText: 'backLegPain · r' }).press('Enter')
      await expect(picker).toHaveValue(back)
      await expect(page.locator('#q-backLegPain')).toBeFocused()
      await chooseAnswer(page, 'backLegPain', no)
      await expect(page.locator('#questionIndex option[value=backLegSide]')).toHaveCount(0)
      await presentation.click()
      await mode.selectOption('reasoning')
      const education = page.locator('.education')
      await expect(education).toHaveAttribute('dir', dir)
      await expect(report).toHaveCount(0)
      await education.locator('summary').filter({ hasText: 'muscleBreathing' }).press('Enter')
      await expect(education).toContainText('neurology-myasthenia-lambert-eaton.md')
      await expect(education).toContainText(relief)
      await width(page)
      await education.locator('button').filter({ hasText: 'weakUse · r' }).press('Enter')
      await expect(picker).toHaveValue(weak)
      await expect(page.locator('#q-weakUse')).toBeFocused()
      await chooseAnswer(page, 'weakUse', ar ? 'لا تتغيّر القوة' : 'stays the same')
      await expect(page.locator('#questionIndex option[value=weakRest]')).toHaveCount(0)
      await presentation.click()
      await expect(education).not.toContainText(relief)
      await spine.locator('.link').press('Enter')
      await expect(picker).toHaveValue(back)
      await chooseAnswer(page, 'backSaddle', no)
      await presentation.click()
      await expect(warnings).toHaveCount(2)
      await statin.locator('.link').first().press('Enter')
      await expect(picker).toHaveValue(ache)
      await expect(page.locator('#q-statinUse')).toBeFocused()
      await chooseAnswer(page, 'statinUse', no)
      await presentation.click()
      await expect(warnings).toHaveCount(1)
      await kidney.locator('.link').press('Enter')
      await expect(picker).toHaveValue(ache)
      await expect(page.locator('#q-muscleDark')).toBeFocused()
      await chooseAnswer(page, 'muscleDark', no)
      await expect(page.locator('.strip')).toHaveCount(0)
      await section(page, medicines)
      await chooseAnswer(page, 'statinUse', yes)
      await section(page, exposure)
      await expect(await choice(page, 'statinDuring', yes)).toHaveAttribute('aria-pressed', 'false')
      await picker.selectOption(weak)
      await section(page, initial)
      await expect(await choice(page, 'muscleAche', no)).toHaveAttribute('aria-pressed', 'true')
      await presentation.click()
      await expect(warnings).toHaveCount(0)
      await expect(page.locator('.log')).toBeVisible()
      for (const format of ['brief', 'standard', 'long']) {
        await mode.selectOption(format)
        for (const value of [lower, shoulder, thigh]) await expect(report).toContainText(value)
        for (const old of [side, relief, ar ? 'الستاتين قرب' : 'statin use around'])
          await expect(report).not.toContainText(old)
        await width(page)
      }
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      await page.locator('.tools .clear').click()
      await expect(page.locator('.episodebar,.education,.narrative,.strip,.log')).toHaveCount(0)
      for (const value of [lower, shoulder, thigh])
        await expect(page.locator('body')).not.toContainText(value)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(page.url()).toBe('http://127.0.0.1:4173/')
      expect(activity).toEqual([])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'offline movement, skin, digital colour and oral evidence in ' + lang,
    async ({ page, context, isMobile }) => {
      const ar = lang === 'ar'
      const yes = ar ? 'نعم' : 'Yes',
        no = ar ? 'لا' : 'No',
        dir = ar ? 'rtl' : 'ltr'
      const activity: string[] = []
      page.on('console', () => activity.push('console'))
      page.on('pageerror', () => activity.push('error'))
      context.on('request', (r) => {
        if (new URL(r.url()).origin !== 'http://127.0.0.1:4173') activity.push('external')
      })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto('/')
      if (isMobile) expect(page.viewportSize()?.width).toBe(360)
      await page.getByRole('button', { name: 'Languages' }).press('Enter')
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.first().getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await expect(page.locator('html')).toHaveAttribute('dir', dir)
      await page.evaluate(() => document.fonts.ready)
      await context.setOffline(true)
      context.on('request', () => activity.push('offline request'))
      const picker = page.locator('.episodebar select')
      const add = async (term: string, id: string, first: string) => {
        if (await picker.isVisible()) await page.locator('.episodebar button').click()
        await page.locator('#complaint').fill(term)
        await page.locator('[data-path=' + id + ']').press('Enter')
        await expect(page.locator('#q-' + first)).toBeFocused()
        await expect(page.locator('.question .prompt')).toHaveAttribute('lang', lang)
        await width(page)
        return picker.inputValue()
      }
      const fill = async (key: string, value: string) =>
        (await question(page, key)).locator('input').fill(value)
      const past = ar ? 'التاريخ الطبي' : 'Medical history'
      const shoulder = ar ? 'الكتف الأيسر' : 'left shoulder'
      const cheeks = ar ? 'الخدّان' : 'both cheeks'
      const finger = ar ? 'السبّابة اليمنى' : 'right index finger'
      const mouth = ar ? 'باطن الخد' : 'inner cheek'
      const sun = ar ? 'بعد ساعة في الخارج' : 'after an hour outside'
      const movement = await add(
        ar ? 'مفصلي يعلق' : 'limited movement',
        'restrictedMovement',
        'moveAfterInjury',
      )
      await (await choice(page, 'moveAfterInjury', yes)).press('Space')
      await expect(page.locator('.strip')).toBeInViewport()
      await chooseAnswer(page, 'moveLimited', yes)
      await section(page, ar ? 'تاريخ أعراض المفاصل' : 'Joint history')
      await fill('jointSites', shoulder)
      await chooseAnswer(page, 'moveCatch', yes)
      await expect(await question(page, 'moveRelease')).toBeVisible()
      await width(page)
      const skin = await add(ar ? 'طفح جلدي' : 'skin rash', 'skinChanges', 'skinPeel')
      await chooseAnswer(page, 'skinEpisode', yes)
      await chooseAnswer(page, 'skinPeel', yes)
      await section(page, ar ? 'تاريخ الأعراض الجلدية' : 'Skin history')
      await fill('skinSites', cheeks)
      await chooseAnswer(page, 'skinSun', yes)
      await fill('skinSunDetail', sun)
      await section(page, past)
      await chooseAnswer(page, 'connectiveHistory', yes)
      const digit = await add(ar ? 'أصابعي تبيض مع البرد' : 'Raynaud', 'raynaud', 'rayPersistent')
      await chooseAnswer(page, 'rayEpisode', yes)
      await section(page, ar ? 'تاريخ تغيّر اللون' : 'Colour history')
      await fill('raySites', finger)
      await chooseAnswer(page, 'rayCold', yes)
      await expect(await question(page, 'rayWarm')).toBeVisible()
      await width(page)
      await section(page, past)
      await expect(await choice(page, 'connectiveHistory', yes)).toHaveAttribute('aria-pressed', 'true')
      const oral = await add(ar ? 'تقرحات الفم' : 'mouth sores', 'oralUlcers', 'skinPeel')
      await expect(await choice(page, 'skinPeel', yes)).toHaveAttribute('aria-pressed', 'false')
      await chooseAnswer(page, 'oralEpisode', yes)
      await chooseAnswer(page, 'oralPersistent', yes)
      await section(page, ar ? 'قرح الفم' : 'Mouth ulcers')
      await fill('oralSites', mouth)
      await chooseAnswer(page, 'oralPain', no)
      await expect(page.locator('#questionIndex option[value=oralPainDetail]')).toHaveCount(0)
      await expect(await question(page, 'oralLongest')).toBeVisible()
      await width(page)
      await page.locator('.strip').press('Enter')
      await expect(page.locator('#safety')).toBeFocused()
      const warnings = page.locator('.safety .warning')
      await expect(warnings).toHaveCount(4)
      const injury = warnings.filter({ hasText: 'jointInjury' })
      const peeling = warnings.filter({ hasText: 'skinEmergency' })
      const circulation = warnings.filter({ hasText: 'rayHistory' })
      const ulcer = warnings.filter({ hasText: 'oralPersistence' })
      await expect(circulation.locator('.link')).toHaveCount(2)
      await injury.locator('.option').press('Enter')
      await expect(page.locator('.strip')).toBeVisible()
      await expect(page.locator('.safetyQuestions')).toContainText(
        ar ? 'فقدان مفاجئ للبصر' : 'Sudden loss of vision',
      )
      await width(page)

      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      const mode = page.locator('.format select')
      const report = page.locator('.narrative')
      const compare = async () => {
        for (const format of ['brief', 'standard', 'long']) {
          await mode.selectOption(format)
          await expect(report).toHaveAttribute('dir', dir)
          for (const value of [shoulder, cheeks, finger, mouth])
            await expect(report).toContainText(value)
          await expect(report).not.toContainText(
            /lupus|arthritis|ischaemia|الذئبة|التهاب المفاصل|نقص التروية/i,
          )
          await width(page)
        }
      }
      await presentation.click()
      await compare()
      await report.locator('.statement').filter({ hasText: sun }).press('Enter')
      await report.locator('.evidence button').filter({ hasText: 'skinSunDetail · r' }).press('Enter')
      await expect(picker).toHaveValue(skin)
      await expect(page.locator('#q-skinSunDetail')).toBeFocused()
      await chooseAnswer(page, 'skinSun', no)
      await expect(page.locator('#questionIndex option[value=skinSunDetail]')).toHaveCount(0)
      await presentation.click()
      await mode.selectOption('reasoning')
      const teaching = page.locator('.education')
      await expect(teaching).toHaveAttribute('dir', dir)
      await expect(teaching.locator('article')).toHaveCount(4)
      await expect(teaching).not.toContainText(sun)
      await expect(report).toHaveCount(0)
      await teaching.locator('summary').filter({ hasText: 'rayHistory' }).press('Enter')
      await expect(teaching).toContainText('MONDO:0008364')
      await width(page)
      await teaching.locator('button').filter({ hasText: 'rayCold · r' }).press('Enter')
      await expect(picker).toHaveValue(digit)
      await expect(page.locator('#q-rayCold')).toBeFocused()
      await chooseAnswer(page, 'rayCold', no)
      await expect(page.locator('#questionIndex option[value=rayWarm]')).toHaveCount(0)
      for (const [warning, id, key, left] of [
        [circulation, digit, 'connectiveHistory', 3],
        [ulcer, oral, 'oralPersistent', 2],
        [peeling, skin, 'skinPeel', 1],
        [injury, movement, 'moveAfterInjury', 0],
      ] as const) {
        await presentation.click()
        await warning.locator('.link').last().press('Enter')
        await expect(picker).toHaveValue(id)
        await expect(page.locator('#q-' + key)).toBeFocused()
        await chooseAnswer(page, key, no)
        await presentation.click()
        await expect(warnings).toHaveCount(left)
      }
      await expect(page.locator('.log')).toBeVisible()
      await expect(page.locator('.strip')).toHaveCount(0)
      await compare()
      await expect(report).not.toContainText(sun)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      await page.locator('.tools .clear').click()
      await expect(page.locator('.episodebar,.education,.narrative,.strip,.log')).toHaveCount(0)
      for (const value of [shoulder, cheeks, finger, mouth, sun])
        await expect(page.locator('body')).not.toContainText(value)
      expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
      expect(await context.cookies()).toEqual([])
      expect(page.url()).toBe('http://127.0.0.1:4173/')
      expect(activity).toEqual([])
    },
  )
}

async function offlineHistory(page: Page, isMobile: boolean, lang: 'ar' | 'en', first: string) {
  const context = page.context()
  const ar = lang === 'ar'
  const yes = ar ? 'نعم' : 'Yes',
    no = ar ? 'لا' : 'No',
    dir = ar ? 'rtl' : 'ltr'
  const activity: string[] = []
  page.on('console', () => activity.push('console'))
  page.on('pageerror', () => activity.push('error'))
  context.on('request', (r) => {
    if (new URL(r.url()).origin !== 'http://127.0.0.1:4173') activity.push('external')
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  if (isMobile) expect(page.viewportSize()?.width).toBe(360)
  await page.getByRole('button', { name: 'Languages' }).press('Enter')
  const settings = page.locator('dialog .langrow')
  if (ar) {
    await settings.nth(2).getByText('العربية').click()
    await settings.first().getByText('العربية').click()
  } else await settings.nth(1).getByText('English').click()
  await page.keyboard.press('Escape')
  await expect(page.locator('html')).toHaveAttribute('dir', dir)
  await page.evaluate(() => document.fonts.ready)
  await context.setOffline(true)
  context.on('request', () => activity.push('request while offline'))
  const picker = page.locator('.episodebar select')
  const add = async (term: string, id: string, initial = first) => {
    if (await picker.isVisible()) await page.locator('.episodebar button').click()
    await page.locator('#complaint').fill(term)
    await page.locator('[data-path=' + id + ']').press('Enter')
    await expect(page.locator('#q-' + initial)).toBeFocused()
    await expect(page.locator('.question .prompt')).toHaveAttribute('lang', lang)
    await width(page)
    return picker.inputValue()
  }
  const fill = async (key: string, value: string) =>
    (await question(page, key)).locator('input').fill(value)
  const emptyStores = async () => {
    expect(await stores(page)).toEqual([0, 0, 0, 0, 0, ''])
    expect(await context.cookies()).toEqual([])
    expect(page.url()).toBe('http://127.0.0.1:4173/')
  }
  const clear = async (values: string[]) => {
    await emptyStores()
    await page.locator('.tools .clear').click()
    await expect(page.locator('.episodebar,.narrative,.education,.strip,.log')).toHaveCount(0)
    for (const value of values) await expect(page.locator('body')).not.toContainText(value)
    await emptyStores()
    expect(activity).toEqual([])
  }
  return { ar, yes, no, dir, picker, add, fill, clear }
}

for (const lang of ['en', 'ar'] as const) {
  test('offline bruising and bleeding evidence in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'bleedUncontrolled',
    )
    const skinSite = ar ? 'الساعد الأيمن' : 'right forearm'
    const noseSite = ar ? 'فتحة الأنف اليسرى' : 'left nostril'
    const amount = ar ? 'بضع قطرات' : 'a few drops'
    const injury = ar ? 'طرف الطاولة' : 'table edge'
    const intervals = ar ? 'بعد نصف ساعة' : 'after half an hour'
    const firstDose = ar ? 'قبل ظهور الكدمة' : 'before the mark'
    const secondDose = ar ? 'صباح اليوم' : 'this morning'
    const medicines = ar ? 'الأدوية' : 'Medicines'
    const exposures = ar ? 'التعرّضات' : 'Exposures'
    const bruising = await add(ar ? 'تطلع لي كدمات بسهولة' : 'bruise easily', 'easyBruising')
    await (await choice(page, 'bruiseEasy', yes)).press('Space')
    await chooseAnswer(page, 'newBruises', yes)
    await section(page, ar ? 'تاريخ الأعراض الجلدية' : 'Skin history')
    await fill('bruiseSites', skinSite)
    await chooseAnswer(page, 'bruiseKnock', yes)
    await fill('bruiseInjury', injury)
    await width(page)
    await section(page, medicines)
    await chooseAnswer(page, 'antithrombotic', yes)
    await section(page, exposures)
    await fill('bloodMedicineTiming', firstDose)

    const bleeding = await add(ar ? 'رعاف' : 'nosebleed', 'bleeding')
    await expect(await choice(page, 'bruiseEasy', yes)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'bleedEpisode', yes)
    await chooseAnswer(page, 'bleedNow', yes)
    await expect(page.locator('.strip')).toBeInViewport()
    await chooseAnswer(page, 'bleedProcedure', yes)
    await expect(await question(page, 'bleedDelay')).toBeVisible()
    await section(page, ar ? 'احتمال وجود دم' : 'Possible blood')
    await fill('bleedSites', noseSite)
    await fill('bleedAmount', amount)
    await chooseAnswer(page, 'bleedRestart', yes)
    await fill('bleedIntervals', intervals)
    await width(page)
    await section(page, medicines)
    await expect(await choice(page, 'antithrombotic', yes)).toHaveAttribute('aria-pressed', 'true')
    await section(page, exposures)
    await expect((await question(page, 'bloodMedicineTiming')).locator('input')).toHaveValue('')
    await fill('bloodMedicineTiming', secondDose)

    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    const risk = warnings.filter({ hasText: 'bloodLoss' })
    const procedure = warnings.filter({ hasText: 'procedureBleeding' })
    const bruise = warnings.filter({ hasText: 'bruiseHistory' })
    await expect(warnings).toHaveCount(3)
    await expect(risk.locator('.link')).toHaveCount(2)
    await risk.locator('.option').press('Enter')
    await expect(page.locator('.strip')).toBeVisible()
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'تغيّر التنفس الآن' : 'Breathing changes now',
    )
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    const compare = async () => {
      for (const format of ['brief', 'standard', 'long']) {
        await mode.selectOption(format)
        await expect(report).toHaveAttribute('dir', dir)
        for (const value of [skinSite, noseSite, amount]) await expect(report).toContainText(value)
        await expect(report).not.toContainText(
          /platelet problems|clotting factor|اضطرابات الصفائح|عوامل التخثّر/i,
        )
        await width(page)
      }
    }
    await compare()
    for (const value of [firstDose, secondDose, injury, intervals])
      await expect(report).toContainText(value)
    await report.locator('.statement').filter({ hasText: injury }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'bruiseInjury · r' }).press('Enter')
    await expect(picker).toHaveValue(bruising)
    await expect(page.locator('#q-bruiseInjury')).toBeFocused()
    await chooseAnswer(page, 'bruiseKnock', no)
    await expect(page.locator('#questionIndex option[value=bruiseInjury]')).toHaveCount(0)
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await teaching.locator('summary').filter({ hasText: 'bleedingPatterns' }).press('Enter')
    await expect(teaching).toContainText('Bleeding Coagulopathies')
    await width(page)
    await teaching.locator('button').filter({ hasText: 'bleedSites · r' }).press('Enter')
    await expect(picker).toHaveValue(bleeding)
    await expect(page.locator('#q-bleedSites')).toBeFocused()
    await chooseAnswer(page, 'bleedRestart', no)
    await expect(page.locator('#questionIndex option[value=bleedIntervals]')).toHaveCount(0)
    for (const [warning, id, key, left] of [
      [risk, bleeding, 'antithrombotic', 2],
      [procedure, bleeding, 'bleedProcedure', 1],
      [bruise, bruising, 'newBruises', 0],
    ] as const) {
      await presentation.click()
      await warning.locator('.link').last().press('Enter')
      await expect(picker).toHaveValue(id)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.log')).toBeVisible()
    await expect(page.locator('.strip')).toHaveCount(0)
    await mode.selectOption('long')
    for (const value of [skinSite, injury, intervals, firstDose, secondDose])
      await expect(report).not.toContainText(value)
    await expect(report).toContainText(noseSite)
    await clear([skinSite, noseSite, amount, injury, intervals, firstDose, secondDose])
  })

  test('offline fatigue and pallor evidence in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'paleSudden',
    )
    const associated = ar ? 'الأعراض المصاحبة' : 'Associated symptoms'
    const medical = ar ? 'التاريخ الطبي' : 'Medical history'
    const medicines = ar ? 'الأدوية' : 'Medicines'
    const exposures = ar ? 'التعرّضات' : 'Exposures'
    const tasks = ar ? 'مشي لمسافة أقصر' : 'shorter walks'
    const recovery = ar ? 'حتى صباح اليوم التالي' : 'until the next morning'
    const sites = ar ? 'كلتا اليدين' : 'both hands'
    const interval = ar ? 'فاصل ساعتين' : 'two hours apart'
    const previous = ar ? 'قبل عام' : 'one year ago'
    const firstDose = ar ? 'قبل بدء التعب' : 'before the fatigue'
    const secondDose = ar ? 'صباح اليوم' : 'this morning'
    const fatigue = await add(ar ? 'ما عندي طاقة' : 'low energy', 'fatigue')
    await section(page, associated)
    await (await choice(page, 'haemFatigue', yes)).press('Space')
    await chooseAnswer(page, 'giFever', yes)
    await section(page, ar ? 'القدرة على النشاط اليومي' : 'Daily function')
    await fill('fatigueTasks', tasks)
    await chooseAnswer(page, 'fatigueEffort', yes)
    await fill('fatigueRecovery', recovery)
    await width(page)
    await section(page, medical)
    await chooseAnswer(page, 'priorAnaemia', yes)
    await fill('anaemiaDetail', previous)
    await section(page, medicines)
    await chooseAnswer(page, 'antithrombotic', yes)
    await section(page, exposures)
    await fill('bloodMedicineTiming', firstDose)

    const pallor = await add(ar ? 'وجهي باهت' : 'pale skin', 'pallor')
    await chooseAnswer(page, 'paleSudden', yes)
    await expect(page.locator('.strip')).toBeInViewport()
    await chooseAnswer(page, 'paleEpisode', yes)
    await section(page, associated)
    await expect(await choice(page, 'haemFatigue', yes)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'haemFatigue', yes)
    await section(page, ar ? 'تاريخ تغيّر اللون' : 'Colour history')
    await fill('paleSites', sites)
    await chooseAnswer(page, 'paleSpells', yes)
    await fill('paleIntervals', interval)
    await chooseAnswer(page, 'paleTogether', yes)
    await width(page)
    await section(page, medical)
    await expect((await question(page, 'anaemiaDetail')).locator('input')).toHaveValue(previous)
    await section(page, exposures)
    await expect((await question(page, 'bloodMedicineTiming')).locator('input')).toHaveValue('')
    await fill('bloodMedicineTiming', secondDose)
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    const sudden = warnings.filter({ hasText: 'perfusionChanges' })
    const overlap = warnings.filter({ hasText: 'anaemiaHistory' })
    const systemic = warnings.filter({ hasText: 'bloodContext' })
    await expect(warnings).toHaveCount(3)
    await expect(systemic.locator('.link')).toHaveCount(2)
    await sudden.locator('.option').press('Enter')
    await expect(page.locator('.strip')).toBeVisible()
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'تغيّر التنفس الآن' : 'Breathing changes now',
    )
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [sites, tasks, ar ? 'تزامن الإرهاق والشحوب' : 'concurrent fatigue and pallor'])
        await expect(report).toContainText(value)
      await expect(report).not.toContainText(/sleep disruption|اضطراب النوم|thyroid|الدرقية/i)
      await width(page)
    }
    for (const value of [firstDose, secondDose, recovery, interval, previous])
      await expect(report).toContainText(value)
    const follow = async (value: string, key: string, id: string) => {
      await report.locator('.statement').filter({ hasText: value }).press('Enter')
      await report
        .locator('.evidence button')
        .filter({ hasText: key + ' · r' })
        .press('Enter')
      await expect(picker).toHaveValue(id)
      await expect(page.locator('#q-' + key)).toBeFocused()
    }
    await follow(recovery, 'fatigueRecovery', fatigue)
    await chooseAnswer(page, 'fatigueEffort', no)
    await expect(page.locator('#questionIndex option[value=fatigueRecovery]')).toHaveCount(0)
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await teaching.locator('summary').filter({ hasText: 'anaemiaHistory' }).press('Enter')
    await expect(teaching).toContainText('Anemia')
    await width(page)
    await teaching.locator('button').filter({ hasText: 'paleSites · r' }).press('Enter')
    await expect(picker).toHaveValue(pallor)
    await expect(page.locator('#q-paleSites')).toBeFocused()
    await chooseAnswer(page, 'paleSpells', no)
    await expect(page.locator('#questionIndex option[value=paleIntervals]')).toHaveCount(0)
    await section(page, medicines)
    await chooseAnswer(page, 'antithrombotic', no)
    await presentation.click()
    for (const [warning, key, id, left] of [
      [systemic, 'giFever', fatigue, 2],
      [overlap, 'paleTogether', pallor, 1],
      [sudden, 'paleSudden', pallor, 0],
    ] as const) {
      await warning.locator('.link').last().press('Enter')
      await expect(picker).toHaveValue(id)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.log')).toBeVisible()
    await expect(page.locator('.strip')).toHaveCount(0)
    await mode.selectOption('long')
    for (const value of [firstDose, secondDose, recovery, interval])
      await expect(report).not.toContainText(value)
    for (const value of [sites, tasks, previous]) await expect(report).toContainText(value)
    await width(page)
    await clear([sites, tasks, recovery, interval, previous, firstDose, secondDose])
  })

  test('offline lymphadenopathy and night sweats in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'nodeSwallow',
    )
    const associated = ar ? 'الأعراض المصاحبة' : 'Associated symptoms'
    const medical = ar ? 'التاريخ الطبي' : 'Medical history'
    const exposures = ar ? 'التعرّضات' : 'Exposures'
    const site = ar ? 'تحت الفك الأيسر' : 'under the left jaw'
    const pain = ar ? 'ألم عند اللمس' : 'sore to touch'
    const contact = ar ? 'مخالطة قبل عام' : 'contact last year'
    const bedding = ar ? 'تبديل الغطاء مرّتين' : 'changed covers twice'
    const delay = ar ? 'ساعة حتى عاد النوم' : 'one hour to fall back asleep'
    const language = async (row: number, arabic: boolean) => {
      await page.getByRole('button', { name: ar ? 'اللغات' : 'Languages' }).press('Enter')
      await page
        .locator('dialog .langrow')
        .nth(row)
        .getByText(arabic ? 'العربية' : 'English')
        .click()
      await page.keyboard.press('Escape')
      await expect(page.locator('html')).toHaveAttribute('dir', dir)
    }
    const gland = await add(ar ? 'غدد رقبتي منتفخة' : 'swollen glands', 'lymphadenopathy')
    await (await choice(page, 'nodeSwallow', yes)).press('Space')
    await expect(page.locator('.strip')).toBeInViewport()
    await chooseAnswer(page, 'nodeEpisode', yes)
    await section(page, ar ? 'توزّع التورّم' : 'Swelling distribution')
    await fill('nodeSites', site)
    await chooseAnswer(page, 'nodeTender', yes)
    await fill('nodePainDetail', pain)
    await width(page)
    await section(page, associated)
    await chooseAnswer(page, 'nightSweats', yes)
    await chooseAnswer(page, 'nodeSweatOverlap', yes)
    await section(page, medical)
    await chooseAnswer(page, 'tbContact', yes)
    await fill('tbContext', contact)
    await section(page, exposures)
    await chooseAnswer(page, 'tbEpisodeTiming', yes)

    const sweating = await add(ar ? 'أعرق بالليل' : 'sweating at night', 'nightSweats')
    await expect(await choice(page, 'nodeEpisode', yes)).toHaveAttribute('aria-pressed', 'false')
    await section(page, medical)
    await expect((await question(page, 'tbContext')).locator('input')).toHaveValue(contact)
    await section(page, exposures)
    await expect(await choice(page, 'tbEpisodeTiming', yes)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'tbEpisodeTiming', no)
    await section(page, associated)
    await expect(await choice(page, 'nightSweats', yes)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'nightSweats', yes)
    await section(page, ar ? 'الوضعية والنوم' : 'Position and sleep')
    await chooseAnswer(page, 'sweatSoaked', yes)
    await fill('sweatChange', bedding)
    await chooseAnswer(page, 'sweatRegular', yes)
    await chooseAnswer(page, 'sweatWakes', yes)
    await fill('sweatSleep', delay)
    await language(1, !ar)
    await expect(page.locator('#q-sweatSleep .prompt')).toHaveAttribute('lang', ar ? 'en' : 'ar')
    await language(1, ar)
    await width(page)

    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    const airway = warnings.filter({ hasText: 'breathing' })
    const systemic = warnings.filter({ hasText: 'nodeReview' })
    const regular = warnings.filter({ hasText: 'nightAdvice' })
    await expect(warnings).toHaveCount(3)
    await expect(systemic.locator('.link')).toHaveCount(2)
    await airway.locator('.option').press('Enter')
    await expect(page.locator('.strip')).toBeVisible()
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'ضيق النفس الحالي' : 'Current breathlessness',
    )
    await width(page)

    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      await expect(report).toContainText(site)
      await expect(report).toContainText(ar ? 'ابتلال ملابس النوم' : 'sweat soaking through')
      await expect(report).toContainText(ar ? 'أثناء وجود الكتلة' : 'while the lump was present')
      await expect(report).not.toContainText(/lymphoma|malignancy|لمفومة|مرضًا خبيثًا/i)
      await width(page)
    }
    for (const value of [contact, pain, bedding, delay]) await expect(report).toContainText(value)
    await language(2, !ar)
    await expect(report).toHaveAttribute('dir', ar ? 'ltr' : 'rtl')
    await expect(report).toContainText(site)
    await language(2, ar)
    await report.locator('.statement').filter({ hasText: pain }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'nodePainDetail · r' }).press('Enter')
    await expect(picker).toHaveValue(gland)
    await expect(page.locator('#q-nodePainDetail')).toBeFocused()
    await chooseAnswer(page, 'nodeTender', no)
    await expect(page.locator('#questionIndex option[value=nodePainDetail]')).toHaveCount(0)
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await teaching.locator('summary').filter({ hasText: 'nightHistory' }).press('Enter')
    await expect(teaching).toContainText('Persistent Night Sweats')
    await width(page)
    await teaching.locator('button').filter({ hasText: 'sweatSleep · r' }).press('Enter')
    await expect(picker).toHaveValue(sweating)
    await expect(page.locator('#q-sweatSleep')).toBeFocused()
    await chooseAnswer(page, 'sweatSoaked', no)
    await expect(page.locator('#questionIndex option[value=sweatChange]')).toHaveCount(0)
    await section(page, medical)
    await chooseAnswer(page, 'tbContact', no)
    await presentation.click()
    for (const [warning, key, id, left] of [
      [regular, 'sweatWakes', sweating, 2],
      [systemic, 'nightSweats', gland, 1],
      [airway, 'nodeSwallow', gland, 0],
    ] as const) {
      await warning.locator('.link').last().press('Enter')
      await expect(picker).toHaveValue(id)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.log')).toBeVisible()
    await expect(page.locator('.strip')).toHaveCount(0)
    await mode.selectOption('long')
    for (const value of [
      contact,
      delay,
      pain,
      bedding,
      ar ? 'أثناء وجود الكتلة' : 'while the lump was present',
      ar ? 'قبل هذه النوبة' : 'before this episode',
    ])
      await expect(report).not.toContainText(value)
    await expect(report).toContainText(site)
    await width(page)
    await clear([site, contact, pain, bedding, delay])
  })
  test(
    'offline oncology weight loss and recurrent infections in ' + lang,
    async ({ page, isMobile }) => {
      const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
        page,
        isMobile,
        lang,
        'weightDown',
      )
      const associated = ar ? 'الأعراض المصاحبة' : 'Associated symptoms'
      const medical = ar ? 'التاريخ الطبي' : 'Medical history'
      const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
      const loss = ar ? 'أربعة كيلوجرامات خلال شهرين' : 'four kilograms over two months'
      const beyond = ar ? 'كيلوجرام إضافي' : 'one extra kilogram'
      const care = ar ? 'متابعة قبل خمس سنوات' : 'follow-up five years ago'
      const timing = ar ? 'نقص منذ الربيع' : 'loss since spring'
      const site = ar ? 'الجلد والصدر' : 'skin and chest'
      const interval = ar ? 'شهر بين النوبات' : 'one month between bouts'
      const weight = await add(ar ? 'نزل وزني بدون قصد' : 'unintentional weight loss', 'weightLoss')
      await (await choice(page, 'weightDown', yes)).press('Space')
      await chooseAnswer(page, 'lossIntent', ar ? 'مقصودًا جزئيًا فقط' : 'only partly intentional')
      await expect(page.locator('.strip')).toBeInViewport()
      await section(page, ar ? 'تاريخ تغيّر الوزن' : 'Weight history')
      await fill('lossAmount', loss)
      await fill('lossBeyondPlan', beyond)
      await chooseAnswer(page, 'lossAssessed', yes)
      await chooseAnswer(
        page,
        'lossExplanation',
        ar ? 'ما زال التقييم جاريًا' : 'the assessment was still in progress',
      )
      await width(page)
      await section(page, medical)
      await chooseAnswer(page, 'pastCancer', yes)
      await fill('oncologyCare', care)
      await section(page, associated)
      await fill('oncologyTiming', timing)
      await chooseAnswer(page, 'haemInfections', no)

      const infections = await add(
        ar ? 'عدوى متكررة' : 'recurrent infections',
        'recurrentInfections',
        'infectionUnwell',
      )
      await chooseAnswer(page, 'infectionUnwell', yes)
      await chooseAnswer(page, 'feverImmune', yes)
      await section(page, medical)
      await expect((await question(page, 'oncologyCare')).locator('input')).toHaveValue(care)
      await section(page, associated)
      await expect((await question(page, 'oncologyTiming')).locator('input')).toHaveValue('')
      await expect(await choice(page, 'haemInfections', no)).toHaveAttribute('aria-pressed', 'false')
      await chooseAnswer(page, 'haemInfections', yes)
      await chooseAnswer(page, 'weightLoss', yes)
      await section(page, ar ? 'تاريخ العدوى' : 'Infection history')
      await fill('infectionSites', site)
      await chooseAnswer(page, 'infectionClear', yes)
      await fill('infectionIntervals', interval)
      await chooseAnswer(page, 'infectionWeightOverlap', no)
      await width(page)
      await page.locator('.strip').press('Enter')
      await expect(page.locator('#safety')).toBeFocused()
      const warnings = page.locator('.safety .warning')
      const immune = warnings.filter({ hasText: 'infectionTreatment' })
      const repeated = warnings.filter({ hasText: 'infectionCourse' })
      const unintended = warnings.filter({ hasText: 'lossReview' })
      await expect(warnings).toHaveCount(3)
      await expect(immune.locator('.link')).toHaveCount(2)
      await immune.locator('.option').press('Enter')
      await expect(page.locator('.strip')).toBeVisible()
      await expect(page.locator('.safetyQuestions')).toContainText(ar ? 'تدهور سريع' : 'Rapid worsening')
      await width(page)
      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      const mode = page.locator('.format select')
      const report = page.locator('.narrative')
      await presentation.click()
      for (const format of ['brief', 'standard', 'long']) {
        await mode.selectOption(format)
        await expect(report).toHaveAttribute('dir', dir)
        for (const value of [
          site,
          loss,
          beyond,
          ar ? 'تزامن نوبات العدوى' : 'overlapping the reported weight loss',
        ])
          await expect(report).toContainText(value)
        await expect(report).not.toContainText(/lymphoma|leukemia|sepsis|لمفومة|ابيضاض|إنتان/i)
        await width(page)
      }
      for (const value of [care, timing, interval]) await expect(report).toContainText(value)
      await report.locator('.statement').filter({ hasText: beyond }).press('Enter')
      await report.locator('.evidence button').filter({ hasText: 'lossBeyondPlan · r' }).press('Enter')
      await expect(picker).toHaveValue(weight)
      await expect(page.locator('#q-lossBeyondPlan')).toBeFocused()
      await section(page, initial)
      await chooseAnswer(page, 'lossIntent', ar ? 'غير مقصود' : 'unintentional')
      await presentation.click()
      await mode.selectOption('reasoning')
      const teaching = page.locator('.education')
      await expect(teaching).toHaveAttribute('dir', dir)
      await expect(teaching.locator('article')).toHaveCount(2)
      await expect(report).toHaveCount(0)
      await teaching.locator('summary').filter({ hasText: 'bloodContext' }).press('Enter')
      await expect(teaching).toContainText('Pancytopenia')
      await width(page)
      await teaching.locator('button').filter({ hasText: 'infectionIntervals · r' }).press('Enter')
      await expect(picker).toHaveValue(infections)
      await expect(page.locator('#q-infectionIntervals')).toBeFocused()
      await chooseAnswer(page, 'infectionClear', no)
      await expect(page.locator('#questionIndex option[value=infectionIntervals]')).toHaveCount(0)
      await expect(await question(page, 'infectionResidual')).toBeVisible()
      await section(page, medical)
      await chooseAnswer(page, 'pastCancer', no)
      await presentation.click()
      for (const [warning, key, id, answer, left] of [
        [immune, 'feverImmune', infections, no, 2],
        [repeated, 'haemInfections', infections, no, 1],
        [unintended, 'lossIntent', weight, ar ? 'مقصودًا' : 'intentional', 0],
      ] as const) {
        await warning.locator('.link').last().press('Enter')
        await expect(picker).toHaveValue(id)
        await expect(page.locator('#q-' + key)).toBeFocused()
        await chooseAnswer(page, key, answer)
        await presentation.click()
        await expect(warnings).toHaveCount(left)
      }
      await expect(page.locator('.log')).toBeVisible()
      await expect(page.locator('.strip')).toHaveCount(0)
      await mode.selectOption('long')
      for (const value of [
        beyond,
        site,
        care,
        timing,
        interval,
        ar ? 'ما زال التقييم جاريًا' : 'the assessment was still in progress',
      ])
        await expect(report).not.toContainText(value)
      await expect(report).toContainText(loss)
      await width(page)
      await clear([loss, beyond, site, care, timing, interval])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test('offline chills and rigors alongside fever in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'chillEpisode',
    )
    const spells = ar ? 'القشعريرة والرجفة' : 'Chills and shaking'
    const medical = ar ? 'التاريخ الطبي' : 'Medical history'
    const fever = ar ? 'تاريخ الحمى' : 'Fever history'
    const cold = ar ? 'خمس دقائق' : 'five minutes'
    const interval = ar ? 'مرّتان بفاصل أسبوع' : 'twice a week apart'
    const background = ar ? 'علاج في الربيع' : 'treatment in spring'
    const shaking = ar ? 'دقيقتان' : 'two minutes'
    const observed = ar ? 'حركة اليدين' : 'both hands shaking'
    const residual = ar ? 'إرهاق بعد الرجفة' : 'tired after shaking'
    const reading = '38.4 °C'
    const chills = await add(ar ? 'جتني قشعريرة' : 'chills', 'chills')
    await (await choice(page, 'chillEpisode', yes)).press('Space')
    await chooseAnswer(page, 'shakeEpisode', no)
    await section(page, spells)
    await fill('chillLength', cold)
    await chooseAnswer(page, 'chillShiver', no)
    await chooseAnswer(page, 'chillRepeated', yes)
    await fill('chillInterval', interval)
    await section(page, medical)
    await chooseAnswer(page, 'immuneHistory', yes)
    await fill('immuneDetails', background)
    await width(page)
    const rigors = await add(ar ? 'رجفة قوية' : 'shaking chills', 'rigors')
    await expect(await choice(page, 'chillEpisode', yes)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'chillEpisode', yes)
    await chooseAnswer(page, 'shakeEpisode', yes)
    await expect(page.locator('.strip')).toBeInViewport()
    await chooseAnswer(page, 'shakeNow', no)
    await chooseAnswer(page, 'infectionUnwell', yes)
    await chooseAnswer(page, 'immuneDuring', yes)
    await section(page, medical)
    await expect((await question(page, 'immuneDetails')).locator('input')).toHaveValue(background)
    await section(page, spells)
    await expect((await question(page, 'chillLength')).locator('input')).toHaveValue('')
    await fill('shakeLength', shaking)
    await chooseAnswer(page, 'shakeOverlap', no)
    await expect(page.locator('#questionIndex option[value=shakeSequence]')).toHaveCount(0)
    await chooseAnswer(page, 'shakeRecovery', no)
    await fill('shakeResidual', residual)
    await chooseAnswer(page, 'shakeWitness', yes)
    await section(page, ar ? 'إفادة الشاهد' : 'Witness account')
    await expect((await question(page, 'shakeAccount')).locator('.accounts')).toContainText(
      ar ? 'شاهد مباشر' : 'Direct witness',
    )
    await fill('shakeAccount', observed)
    await chooseAnswer(page, 'shakeUnresponsive', yes)
    await width(page)
    await add(ar ? 'حمى' : 'fever', 'fever', 'respOnset')
    await section(page, fever)
    await chooseAnswer(page, 'measured', yes)
    await fill('temperature', reading)
    await chooseAnswer(page, 'rigors', no)
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    const severe = warnings.filter({ hasText: 'rigorPattern' })
    const immune = warnings.filter({ hasText: 'infectionTreatment' })
    const awareness = warnings.filter({ hasText: 'shakeAwareness' })
    await expect(warnings).toHaveCount(3)
    await expect(immune.locator('.link')).toHaveCount(3)
    await severe.locator('.option').press('Enter')
    await expect(severe).toBeVisible()
    await expect(page.locator('.safetyQuestions')).toContainText(ar ? 'تدهور سريع' : 'Rapid worsening')
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const evidence of [
        cold,
        shaking,
        ar ? 'تزامن الرجفة الشديدة' : 'severe shaking coinciding',
        ar ? 'انقطاع الاستجابة للكلام' : 'without response to speech',
      ])
        await expect(report).toContainText(evidence)
      await expect(report).not.toContainText(/seizure|sepsis|صرع|إنتان/i)
      await width(page)
    }
    for (const evidence of [reading, interval, background, observed, residual])
      await expect(report).toContainText(evidence)
    await report.locator('.statement').filter({ hasText: interval }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'chillInterval · r' }).press('Enter')
    await expect(picker).toHaveValue(chills)
    await expect(page.locator('#q-chillInterval')).toBeFocused()
    await chooseAnswer(page, 'chillRepeated', no)
    await expect(page.locator('#questionIndex option[value=chillInterval]')).toHaveCount(0)
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await teaching.locator('summary').filter({ hasText: 'rigorPattern' }).press('Enter')
    await expect(teaching).toContainText('HP:0025145')
    await width(page)
    await teaching.locator('button').filter({ hasText: 'shakeResidual · r' }).press('Enter')
    await expect(picker).toHaveValue(rigors)
    await expect(page.locator('#q-shakeResidual')).toBeFocused()
    await chooseAnswer(page, 'shakeRecovery', yes)
    await presentation.click()
    for (const [warning, key, left] of [
      [awareness, 'shakeUnresponsive', 2],
      [immune, 'immuneDuring', 1],
      [severe, 'shakeEpisode', 0],
    ] as const) {
      await warning.locator('.link').last().press('Enter')
      await expect(picker).toHaveValue(rigors)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    for (const value of [shaking, interval, residual]) await expect(report).not.toContainText(value)
    for (const value of [cold, reading, observed, background]) await expect(report).toContainText(value)
    await width(page)
    await clear([cold, reading, observed, background, shaking, interval, residual])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test('offline travel, exposure and contact histories in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'tripTaken',
    )
    const medical = ar ? 'التاريخ الطبي' : 'Medical history'
    const route = ar ? 'المنطقة الساحلية' : 'coastal region'
    const returned = ar ? 'الأسبوع الماضي' : 'last week'
    const timing = ar ? 'قبل ساعتين' : 'two hours earlier'
    const injury = ar ? 'طرف الإصبع' : 'fingertip'
    const period = ar ? 'منذ ثلاثة أيام' : 'three days ago'
    const background = ar ? 'علاج سابق' : 'earlier treatment'
    const trip = await add(ar ? 'رجعت من السفر' : 'travel', 'travelHistory')
    await (await choice(page, 'tripTaken', yes)).press('Space')
    await chooseAnswer(page, 'tripFever', yes)
    await expect(page.locator('.strip')).toBeInViewport()
    await section(page, ar ? 'تفاصيل السفر' : 'Travel details')
    await fill('tripRoute', route)
    await chooseAnswer(page, 'tripReturned', yes)
    await fill('tripReturnDate', returned)
    await section(page, medical)
    await chooseAnswer(page, 'immuneHistory', yes)
    await fill('immuneDetails', background)
    await width(page)

    const exposure = await add(ar ? 'وخزة إبرة' : 'needlestick', 'exposureHistory', 'exposureConcern')
    await chooseAnswer(page, 'exposureConcern', yes)
    await expect(await question(page, 'usedSharp')).toContainText(ar ? 'على انفراد' : 'privately')
    await chooseAnswer(page, 'usedSharp', yes)
    await fill('fluidTime', timing)
    await chooseAnswer(page, 'immuneDuring', no)
    await section(page, ar ? 'التعرّضات' : 'Exposures')
    await fill('sharpDetail', injury)
    await width(page)

    const contact = await add(ar ? 'خالطت مريض' : 'sick contact', 'contactHistory', 'contactEpisode')
    await chooseAnswer(page, 'contactEpisode', yes)
    await chooseAnswer(page, 'contactTB', yes)
    await expect(await choice(page, 'immuneDuring', no)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'immuneDuring', yes)
    await chooseAnswer(page, 'infectionUnwell', yes)
    await section(page, medical)
    await expect((await question(page, 'immuneDetails')).locator('input')).toHaveValue(background)
    await section(page, ar ? 'تفاصيل المخالطة' : 'Contact circumstances')
    await fill('contactDates', period)
    await chooseAnswer(page, 'contactRepeated', no)
    await expect(page.locator('#questionIndex option[value=contactFrequency]')).toHaveCount(0)
    await width(page)

    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(4)
    const fluid = warnings.filter({ hasText: 'fluidRoutes' })
    const fever = warnings.filter({ hasText: 'returnTraveller' })
    const immune = warnings.filter({ hasText: 'infectionTreatment' })
    const tb = warnings.filter({ hasText: 'pulmonaryContact' })
    await expect(immune.locator('.link')).toHaveCount(3)
    await fluid.locator('.option').press('Enter')
    await expect(fluid).toBeVisible()
    await expect(page.locator('.safetyQuestions')).toContainText(ar ? 'تدهور سريع' : 'Rapid worsening')
    await width(page)

    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [route, returned, timing, injury, period])
        await expect(report).toContainText(value)
      await expect(report).not.toContainText(/malaria|ملاريا|transmission|انتقال العدوى/i)
      await width(page)
    }
    await expect(report).toContainText(background)
    await report.locator('.statement').filter({ hasText: returned }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'tripReturnDate · r' }).press('Enter')
    await expect(picker).toHaveValue(trip)
    await expect(page.locator('#q-tripReturnDate')).toBeFocused()
    await chooseAnswer(page, 'tripReturned', no)
    await expect(page.locator('#questionIndex option[value=tripReturnDate]')).toHaveCount(0)
    await expect(await question(page, 'tripCurrent')).toBeVisible()
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(3)
    await expect(report).toHaveCount(0)
    await teaching.locator('summary').filter({ hasText: 'returnTraveller' }).press('Enter')
    await expect(teaching).toContainText('Fever in a Return Traveler')
    await width(page)
    await teaching.locator('button').filter({ hasText: 'contactDates · r' }).press('Enter')
    await expect(picker).toHaveValue(contact)
    await expect(page.locator('#q-contactDates')).toBeFocused()
    await presentation.click()

    for (const [warning, key, id, left] of [
      [fluid, 'usedSharp', exposure, 3],
      [immune, 'immuneDuring', contact, 2],
      [fever, 'tripFever', trip, 1],
      [tb, 'contactTB', contact, 0],
    ] as const) {
      await warning.locator('.link').last().press('Enter')
      await expect(picker).toHaveValue(id)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    for (const value of [injury, returned, timing]) await expect(report).not.toContainText(value)
    for (const value of [background, route, period]) await expect(report).toContainText(value)
    await width(page)
    await clear([route, returned, timing, injury, period, background])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test(
    'offline vaccination, animal contact and food and water histories in ' + lang,
    async ({ page, isMobile }) => {
      const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
        page,
        isMobile,
        lang,
        'vaccineSwellingNow',
      )
      const medical = ar ? 'التاريخ الطبي' : 'Medical history'
      const prior = ar ? 'علاج سابق' : 'earlier therapy'
      const dose = ar ? 'بداية الشتاء' : 'early winter'
      const symptom = ar ? 'ألم الذراع' : 'sore arm'
      const animal = ar ? 'قطة منزلية' : 'house cat'
      const wound = ar ? 'الإبهام الأيمن' : 'right thumb'
      const meal = ar ? 'غداء مشترك' : 'shared lunch'
      const water = ar ? 'بئر خاصة' : 'private well'
      const swim = ar ? 'سباحة صباحية' : 'morning swim'

      const vaccination = await add(ar ? 'تطعيم' : 'vaccination', 'vaccinationHistory')
      await (await choice(page, 'vaccineSwellingNow', yes)).press('Space')
      await expect(page.locator('.strip')).toBeInViewport()
      await chooseAnswer(page, 'vaccineReceived', yes)
      await section(page, ar ? 'تفاصيل التطعيم' : 'Vaccination details')
      await fill('vaccineDate', dose)
      await fill('vaccinePrior', '0')
      await expect(page.locator('#questionIndex option[value=vaccinePriorDates]')).toHaveCount(0)
      await chooseAnswer(page, 'vaccineChanges', yes)
      await fill('vaccineSymptoms', symptom)
      await section(page, medical)
      await chooseAnswer(page, 'immuneHistory', yes)
      await fill('immuneDetails', prior)
      await width(page)

      const pet = await add(ar ? 'خدش قطة' : 'cat scratch', 'animalExposure', 'animalContact')
      await chooseAnswer(page, 'animalContact', yes)
      await chooseAnswer(page, 'animalScratch', yes)
      await fill('animalWoundSite', wound)
      await chooseAnswer(page, 'immuneDuring', no)
      await section(page, ar ? 'تفاصيل مخالطة الحيوان' : 'Animal contact')
      await fill('animalSpecies', animal)
      await width(page)

      const food = await add(ar ? 'وجبة مشتركة' : 'shared meal', 'foodWaterExposure', 'profuseLoose')
      await chooseAnswer(page, 'profuseLoose', yes)
      await expect(await choice(page, 'immuneDuring', no)).toHaveAttribute('aria-pressed', 'false')
      await chooseAnswer(page, 'immuneDuring', yes)
      await chooseAnswer(page, 'infectionUnwell', yes)
      await section(page, medical)
      await expect((await question(page, 'immuneDetails')).locator('input')).toHaveValue(prior)
      await section(page, ar ? 'تفاصيل الطعام والماء' : 'Food and water details')
      await chooseAnswer(page, 'foodConcern', yes)
      await fill('foodMeal', meal)
      await chooseAnswer(page, 'waterConcern', yes)
      await fill('waterSource', water)
      await chooseAnswer(page, 'waterRecreation', yes)
      await fill('waterActivity', swim)
      await chooseAnswer(page, 'intakeShared', yes)
      await chooseAnswer(page, 'intakeOthersIll', no)
      await expect(page.locator('#questionIndex option[value=intakeOthersDetail]')).toHaveCount(0)
      await width(page)
      await page.locator('.strip').press('Enter')
      await expect(page.locator('#safety')).toBeFocused()
      const warnings = page.locator('.safety .warning')
      await expect(warnings).toHaveCount(4)
      const scratch = warnings.filter({ hasText: 'animalRisk' })
      await scratch.locator('.option').press('Enter')
      await expect(scratch).toBeVisible()
      await expect(page.locator('.safetyQuestions')).toContainText(ar ? 'تدهور سريع' : 'Rapid worsening')
      await width(page)

      const presentation = tab(page, ar ? 'العرض' : 'Presentation')
      const mode = page.locator('.format select')
      const report = page.locator('.narrative')
      await presentation.click()
      for (const format of ['brief', 'standard', 'long']) {
        await mode.selectOption(format)
        await expect(report).toHaveAttribute('dir', dir)
        for (const value of [dose, symptom, animal, wound, meal, water, swim])
          await expect(report).toContainText(value)
        await expect(report).not.toContainText(/rabies|داء الكَلَب|outbreak|تفشّ/i)
        await width(page)
      }
      await expect(report).toContainText(prior)
      await report.locator('.statement').filter({ hasText: symptom }).press('Enter')
      await report.locator('.evidence button').filter({ hasText: 'vaccineSymptoms · r' }).press('Enter')
      await expect(picker).toHaveValue(vaccination)
      await expect(page.locator('#q-vaccineSymptoms')).toBeFocused()
      await chooseAnswer(page, 'vaccineChanges', no)
      await expect(page.locator('#questionIndex option[value=vaccineSymptoms]')).toHaveCount(0)
      await presentation.click()
      await mode.selectOption('reasoning')
      const teaching = page.locator('.education')
      await expect(teaching).toHaveAttribute('dir', dir)
      await expect(teaching.locator('article')).toHaveCount(3)
      await expect(report).toHaveCount(0)
      await teaching.locator('summary').filter({ hasText: 'vaccineRecord' }).press('Enter')
      await expect(teaching).toContainText('WHO Immunization Implementation Guide')
      await width(page)
      await teaching.locator('button').filter({ hasText: 'waterSource · r' }).press('Enter')
      await expect(picker).toHaveValue(food)
      await expect(page.locator('#q-waterSource')).toBeFocused()
      await chooseAnswer(page, 'waterConcern', no)
      await expect(page.locator('#questionIndex option[value=waterSource]')).toHaveCount(0)
      await presentation.click()
      for (const [ref, key, id, left] of [
        ['animalRisk', 'animalScratch', pet, 3],
        ['infectionTreatment', 'immuneDuring', food, 2],
        ['airwaySwelling', 'vaccineSwellingNow', vaccination, 1],
        ['foodRisk', 'profuseLoose', food, 0],
      ] as const) {
        await warnings.filter({ hasText: ref }).locator('.link').last().press('Enter')
        await expect(picker).toHaveValue(id)
        await expect(page.locator('#q-' + key)).toBeFocused()
        await chooseAnswer(page, key, no)
        await presentation.click()
        await expect(warnings).toHaveCount(left)
      }
      await expect(page.locator('.strip')).toHaveCount(0)
      await expect(page.locator('.log')).toBeVisible()
      await mode.selectOption('long')
      for (const value of [symptom, water, wound]) await expect(report).not.toContainText(value)
      for (const value of [prior, dose, animal, meal, swim]) await expect(report).toContainText(value)
      await width(page)
      await clear([prior, dose, symptom, animal, wound, meal, water, swim])
    },
  )
}

for (const lang of ['en', 'ar'] as const) {
  test('offline mental health · case 8 and anxiety in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'lowMood',
    )
    const safety = ar ? 'السلامة الشخصية' : 'Personal safety'
    const functionSection = ar ? 'القدرة على النشاط اليومي' : 'Daily function'
    const baseline = ar ? 'غياب عن الدراسة' : 'missed classes'
    const timing = ar ? 'الأسبوع الماضي' : 'last week'
    const avoided = ar ? 'رحلات الحافلة' : 'bus journeys'
    const support = ar ? 'زيارة قريب' : 'a relative visiting'
    const mood = await add(ar ? 'نفسيتي تعبانة' : 'low mood', 'depressiveSymptoms')
    await expect(page.locator('#private-lowMood')).toContainText(ar ? 'على انفراد' : 'in private')
    await chooseAnswer(page, 'lowMood', yes)
    await chooseAnswer(page, 'lostInterest', yes)
    await section(page, safety)
    const now = await question(page, 'suicideNow')
    await expect(now.locator('.prompt')).toContainText(ar ? 'الانتحار' : 'ending your life')
    await expect(now.locator('.prompt')).toHaveAttribute('dir', dir)
    await now.locator('button.icon').press('Enter')
    await expect(now).toContainText('safetyInquiry')
    await expect(now).toContainText('privateInterview')
    await now.locator('button.icon').press('Enter')
    await (await choice(page, 'suicideNow', yes)).press('Space')
    await expect(page.locator('.strip')).toBeInViewport()
    await expect(page.locator('.strip')).toContainText(ar ? 'فورًا' : 'immediately')
    await chooseAnswer(page, 'suicidePlan', no)
    await (await question(page, 'suicideIntent')).locator('.state').selectOption('declined')
    await chooseAnswer(page, 'supportNow', yes)
    await fill('supportKind', support)
    await chooseAnswer(page, 'deathWish', yes)
    await fill('thoughtTiming', timing)
    await section(page, functionSection)
    await chooseAnswer(page, 'dailyLimit', yes)
    await fill('dailyTasks', baseline)
    await width(page)

    const anxiety = await add(ar ? 'قلق' : 'anxiety', 'anxiety', 'anxious')
    await chooseAnswer(page, 'anxious', yes)
    await chooseAnswer(page, 'worry', yes)
    await section(page, safety)
    await expect(await choice(page, 'suicideNow', yes)).toHaveAttribute('aria-pressed', 'true')
    await expect((await question(page, 'suicideIntent')).locator('.state')).toHaveValue('declined')
    await expect(await choice(page, 'deathWish', yes)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('#questionIndex option[value=thoughtTiming]')).toHaveCount(0)
    await chooseAnswer(page, 'harmEarlier', yes)
    await section(page, ar ? 'القلق والخوف' : 'Worry and fear')
    await chooseAnswer(page, 'worryControl', yes)
    await chooseAnswer(page, 'avoidance', yes)
    await fill('avoidedActivities', avoided)
    await section(page, functionSection)
    await expect(await choice(page, 'dailyLimit', yes)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'dailyLimit', no)
    await width(page)
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(3)
    const current = warnings.filter({ hasText: ar ? 'أفكار انتحارية الآن' : 'Suicidal thoughts now' })
    await current.locator('.option').press('Enter')
    await expect(current).toBeVisible()
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'نيّة الانتحار حاليًا' : 'Current suicidal intent',
    )
    await width(page)

    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [timing, baseline, avoided]) await expect(report).toContainText(value)
      await expect(
        report
          .locator('.statement')
          .filter({ hasText: ar ? 'أفكار انتحارية حاليًا' : 'current thoughts of suicide' }),
      ).toHaveCount(1)
      await expect(report).not.toContainText(/risk|triage|diagnos|خطر|تشخيص|نيّة الانتحار|intent to die/i)
      await width(page)
    }
    await expect(report).toContainText(support)
    await report.locator('.statement').filter({ hasText: baseline }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'dailyTasks · r' }).press('Enter')
    await expect(picker).toHaveValue(mood)
    await expect(page.locator('#q-dailyTasks')).toBeFocused()
    await chooseAnswer(page, 'dailyLimit', no)
    await chooseAnswer(page, 'dailyLimit', yes)
    await expect((await question(page, 'dailyTasks')).locator('input')).toHaveValue('')
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await teaching.locator('summary').filter({ hasText: 'anxietyHistory' }).press('Enter')
    await expect(teaching).toContainText('Psychology 2e')
    await width(page)
    await teaching.locator('button').filter({ hasText: 'avoidedActivities · r' }).press('Enter')
    await expect(picker).toHaveValue(anxiety)
    await expect(page.locator('#q-avoidedActivities')).toBeFocused()
    await chooseAnswer(page, 'avoidance', no)
    await presentation.click()
    for (const [key, label, id, left] of [
      ['suicideNow', ar ? 'أفكار انتحارية الآن' : 'Suicidal thoughts now', anxiety, 2],
      ['deathWish', ar ? 'تمنّي الموت خلال هذه الفترة' : 'Wish to die during this period', mood, 1],
      ['harmEarlier', ar ? 'أفكار سابقة بإيذاء النفس' : 'Earlier self-harm thoughts', anxiety, 0],
    ] as const) {
      await warnings.locator('.link').filter({ hasText: label }).press('Enter')
      await expect(picker).toHaveValue(id)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    for (const value of [baseline, timing, avoided]) await expect(report).not.toContainText(value)
    await expect(report).toContainText(support)
    await width(page)
    await clear([baseline, timing, avoided, support])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test('offline panic, perceptions and beliefs in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'panicSurge',
    )
    const safety = ar ? 'السلامة الشخصية' : 'Personal safety'
    const peak = ar ? 'دقيقتان' : 'two minutes'
    const response = ar ? 'طلبت المساعدة' : 'asked for help'
    const context = ar ? 'عادة عائلية' : 'a family custom'
    const observation = ar ? 'توقّف عن الكلام' : 'stopped speaking'
    const panic = await add(ar ? 'نوبة هلع' : 'panic attack', 'panicAttacks')
    await expect(page.locator('#private-panicSurge')).toContainText(ar ? 'على انفراد' : 'in private')
    await (await choice(page, 'panicSurge', yes)).press('Space')
    await chooseAnswer(page, 'episodePain', yes)
    await expect(page.locator('.strip')).toBeInViewport()
    await section(page, ar ? 'نوبات الهلع' : 'Panic episodes')
    await fill('panicPeak', peak)
    await section(page, safety)
    await chooseAnswer(page, 'dangerNow', yes)
    await (await question(page, 'suicidePlan')).locator('.state').selectOption('declined')
    await width(page)

    const voices = await add(ar ? 'أسمع أصوات' : 'hearing voices', 'hallucinations', 'hearVoices')
    await chooseAnswer(page, 'hearVoices', yes)
    const command = await question(page, 'voiceSelf')
    await expect(command.locator('.prompt')).toHaveAttribute('dir', dir)
    await expect(command.locator('.hint')).toContainText(ar ? 'على انفراد' : 'in private')
    await command.locator('button.icon').press('Enter')
    await expect(command).toContainText('sensoryChanges')
    await command.locator('button.icon').press('Enter')
    await chooseAnswer(page, 'voiceSelf', yes)
    await fill('voiceResponse', response)
    await section(page, ar ? 'إفادة الشاهد' : 'Witness account')
    await chooseAnswer(page, 'mentalWitness', yes)
    await fill('observedCourse', observation)
    await expect(page.locator('.accounts')).toContainText(ar ? 'شاهد مباشر' : 'Direct witness')
    await chooseAnswer(page, 'observedConfusion', yes)
    await width(page)

    const beliefs = await add(ar ? 'ضلالات' : 'unusual beliefs', 'delusions', 'beliefConcern')
    await expect(page.locator('#private-beliefConcern')).toContainText(ar ? 'على انفراد' : 'in private')
    await chooseAnswer(page, 'beliefConcern', yes)
    await chooseAnswer(page, 'urgentAction', yes)
    await section(page, ar ? 'الأفكار والمخاوف' : 'Beliefs and concerns')
    await fill('beliefContext', context)
    await section(page, ar ? 'إفادة الشاهد' : 'Witness account')
    await expect(page.locator('#questionIndex option[value=observedConfusion]')).toHaveCount(0)
    await section(page, safety)
    await expect(await choice(page, 'dangerNow', yes)).toHaveAttribute('aria-pressed', 'true')
    await expect((await question(page, 'suicidePlan')).locator('.state')).toHaveValue('declined')
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(6)
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'خطّة انتحار حالية' : 'Current suicide plan',
    )
    const harm = warnings.filter({
      hasText: ar ? 'صوت يأمر بإيذاء النفس' : 'Voice telling you to hurt yourself',
    })
    await harm.locator('.option').press('Enter')
    await expect(harm).toBeVisible()
    await width(page)

    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const detail of [peak, context, response]) await expect(report).toContainText(detail)
      await expect(
        report.locator('.statement').filter({
          hasText: ar ? 'خشية من أذى فوري من شخص آخر' : 'immediate harm from another person',
        }),
      ).toHaveCount(1)
      await expect(report).not.toContainText(
        /panic disorder|psychosis|risk score|suicide plan|ذهان|خطّة حالية للانتحار/i,
      )
      await width(page)
    }
    await report.locator('.statement').filter({ hasText: observation }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'observedCourse · r' }).press('Enter')
    await expect(picker).toHaveValue(voices)
    await expect(page.locator('#q-observedCourse')).toBeFocused()
    await chooseAnswer(page, 'mentalWitness', no)
    await chooseAnswer(page, 'mentalWitness', yes)
    await expect((await question(page, 'observedCourse')).locator('input')).toHaveValue('')
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(3)
    await expect(report).toHaveCount(0)
    await width(page)
    await teaching.locator('button').filter({ hasText: 'beliefContext · r' }).press('Enter')
    await expect(picker).toHaveValue(beliefs)
    await expect(page.locator('#q-beliefContext')).toBeFocused()
    await section(page, ar ? 'التقييم الأولي' : 'Initial assessment')
    await chooseAnswer(page, 'beliefConcern', no)
    await presentation.click()
    for (const [key, label, episode, left] of [
      ['voiceSelf', ar ? 'صوت يأمر بإيذاء النفس' : 'Voice telling you to hurt yourself', voices, 4],
      ['hearVoices', ar ? 'سماع أصوات تتكلّم' : 'Hearing voices', voices, 3],
      [
        'urgentAction',
        ar ? 'احتمال تصرّف مؤذٍ طلبًا للحماية' : 'Possible harmful action for protection',
        beliefs,
        2,
      ],
      ['episodePain', ar ? 'ألم الصدر قبيل النوبة' : 'Chest pain around the event', panic, 1],
      ['dangerNow', ar ? 'خطر فوري من الآخرين' : 'Immediate danger from others', panic, 0],
    ] as const) {
      await warnings.locator('.link').filter({ hasText: label }).press('Enter')
      await expect(picker).toHaveValue(episode)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    for (const detail of [response, observation, context]) await expect(report).not.toContainText(detail)
    await expect(report).toContainText(peak)
    await width(page)
    await clear([peak, response, observation, context])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test('offline mania and sleep evidence in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'energyRise',
    )
    const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
    const safety = ar ? 'السلامة الشخصية' : 'Personal safety'
    const activity = ar ? 'المزاج والنشاط' : 'Mood and activity'
    const sleep = ar ? 'نمط النوم' : 'Sleep pattern'
    const witness = ar ? 'إفادة الشاهد' : 'Witness account'
    const timing = ar ? 'عاد النشاط للمعتاد' : 'activity back to usual'
    const awakenings = ar ? 'صحوت مرتين' : 'awake twice'
    const watched = ar ? 'مستيقظ عند الفجر' : 'awake at dawn'
    const first = await add(ar ? 'نوبة هوس' : 'mania', 'mania')
    await expect(page.locator('#private-energyRise')).toContainText(ar ? 'على انفراد' : 'in private')
    await (await choice(page, 'energyRise', yes)).press('Space')
    await chooseAnswer(page, 'sleepDifficulty', no)
    await expect(page.locator('.strip')).toHaveCount(0)
    await chooseAnswer(page, 'sleepNeed', yes)
    await expect(page.locator('.strip')).toBeInViewport()
    await section(page, activity)
    await fill('activityCourse', timing)
    await section(page, safety)
    await chooseAnswer(page, 'dangerNow', yes)
    await (await question(page, 'suicideIntent')).locator('.state').selectOption('declined')
    await width(page)

    const second = await add(ar ? 'نومي متقطع' : 'insomnia', 'sleepDisturbance', 'sleepHazardNow')
    await expect(page.locator('#private-sleepHazardNow')).toContainText(ar ? 'على انفراد' : 'in private')
    await chooseAnswer(page, 'sleepHazardNow', yes)
    await expect(await choice(page, 'sleepNeed', yes)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'sleepNeed', no)
    await chooseAnswer(page, 'sleepDifficulty', yes)
    await section(page, sleep)
    const interrupted = await question(page, 'sleepInterrupted')
    await expect(interrupted.locator('.prompt')).toHaveAttribute('dir', dir)
    await interrupted.locator('button.icon').press('Enter')
    await expect(interrupted).toContainText('insomniaSymptoms')
    await interrupted.locator('button.icon').press('Enter')
    await chooseAnswer(page, 'sleepInterrupted', yes)
    await fill('sleepContinuity', awakenings)
    await section(page, witness)
    await chooseAnswer(page, 'mentalWitness', yes)
    await fill('observedNights', watched)
    await expect(page.locator('.accounts')).toContainText(ar ? 'شاهد مباشر' : 'Direct witness')
    await chooseAnswer(page, 'observedBreathingChange', yes)
    await section(page, safety)
    await expect(await choice(page, 'dangerNow', yes)).toHaveAttribute('aria-pressed', 'true')
    await expect((await question(page, 'suicideIntent')).locator('.state')).toHaveValue('declined')
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(4)
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'نيّة الانتحار حاليًا' : 'Current suicidal intent',
    )
    const hazard = ar ? 'خطر فوري بسبب النعاس' : 'Immediate danger from sleepiness'
    await warnings.filter({ hasText: hazard }).locator('.option').press('Enter')
    await expect(warnings).toHaveCount(4)
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [timing, awakenings]) await expect(report).toContainText(value)
      await expect(
        report.locator('.statement').filter({
          hasText: ar ? 'خشية من أذى فوري من شخص آخر' : 'immediate harm from another person',
        }),
      ).toHaveCount(1)
      await expect(report).not.toContainText(
        /bipolar|mania|insomnia|risk score|suicidal intent|ثنائي القطب|هوس|أرق|نيّة الانتحار/i,
      )
      await width(page)
    }
    await report.locator('.statement').filter({ hasText: watched }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'observedNights · r' }).press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-observedNights')).toBeFocused()
    await chooseAnswer(page, 'mentalWitness', no)
    await chooseAnswer(page, 'mentalWitness', yes)
    await expect((await question(page, 'observedNights')).locator('input')).toHaveValue('')
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await width(page)
    await teaching.locator('button').filter({ hasText: 'sleepContinuity · r' }).press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-sleepContinuity')).toBeFocused()
    await section(page, initial)
    await chooseAnswer(page, 'sleepDifficulty', no)
    await presentation.click()
    for (const [key, label, episode, left] of [
      ['sleepHazardNow', hazard, second, 2],
      ['sleepNeed', ar ? 'الشعور بالراحة مع نوم أقلّ' : 'Feeling rested on less sleep', first, 1],
      ['dangerNow', ar ? 'خطر فوري من الآخرين' : 'Immediate danger from others', first, 0],
    ] as const) {
      await warnings.locator('.link').filter({ hasText: label }).press('Enter')
      await expect(picker).toHaveValue(episode)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    await expect(report).toContainText(timing)
    for (const value of [watched, awakenings]) await expect(report).not.toContainText(value)
    await width(page)
    await clear([timing, watched, awakenings])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test('offline substance use and behaviour change evidence in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'useEpisode',
    )
    const initial = ar ? 'التقييم الأولي' : 'Initial assessment'
    const safety = ar ? 'السلامة الشخصية' : 'Personal safety'
    const use = ar ? 'استخدام المواد' : 'Substance use'
    const behaviour = ar ? 'السلوك والروتين' : 'Behaviour and routine'
    const witness = ar ? 'إفادة الشاهد' : 'Witness account'
    const timing = ar ? 'آخر استخدام مساء أمس' : 'last used yesterday evening'
    const baseline = ar ? 'اعتاد المشي صباحًا' : 'usually walked each morning'
    const watched = ar ? 'كالمعتاد عند الفجر' : 'as usual at dawn'
    const first = await add(ar ? 'تعاطي المخدرات' : 'drug use', 'substanceUse')
    await expect(page.locator('#private-useEpisode')).toContainText(ar ? 'على انفراد' : 'in private')
    await (await choice(page, 'useEpisode', yes)).press('Space')
    await chooseAnswer(page, 'possiblePoison', yes)
    await expect(page.locator('.strip')).toBeInViewport()
    await section(page, use)
    const last = await question(page, 'lastUse')
    await expect(last.locator('.prompt')).toHaveAttribute('dir', dir)
    await last.locator('button.icon').press('Enter')
    await expect(last).toContainText('substanceHistory')
    await last.locator('button.icon').press('Enter')
    await fill('lastUse', timing)
    await chooseAnswer(page, 'injectedUse', yes)
    await chooseAnswer(page, 'sharedKit', yes)
    await section(page, safety)
    await chooseAnswer(page, 'dangerNow', yes)
    await (await question(page, 'suicideIntent')).locator('.state').selectOption('declined')
    await width(page)
    const second = await add(
      ar ? 'تغير السلوك' : 'change in behavior',
      'behaviourChange',
      'behaviourEpisode',
    )
    await expect(page.locator('#private-behaviourEpisode')).toContainText(
      ar ? 'على انفراد' : 'in private',
    )
    await chooseAnswer(page, 'behaviourEpisode', yes)
    await chooseAnswer(page, 'suddenBehaviour', yes)
    await section(page, behaviour)
    await fill('behaviourBaseline', baseline)
    await section(page, witness)
    await chooseAnswer(page, 'mentalWitness', yes)
    await fill('observedBaseline', watched)
    await expect(page.locator('.accounts')).toContainText(ar ? 'شاهد مباشر' : 'Direct witness')
    await chooseAnswer(page, 'observedSlowing', yes)
    await section(page, safety)
    await expect(await choice(page, 'dangerNow', yes)).toHaveAttribute('aria-pressed', 'true')
    await expect((await question(page, 'suicideIntent')).locator('.state')).toHaveValue('declined')
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(5)
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'نيّة الانتحار حاليًا' : 'Current suicidal intent',
    )
    const poison = ar ? 'احتمال التعرّض لمادة مؤذية' : 'Possible harmful exposure'
    await warnings.filter({ hasText: poison }).locator('.option').press('Enter')
    await expect(warnings).toHaveCount(5)
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [timing, baseline, watched]) await expect(report).toContainText(value)
      await expect(
        report.locator('.statement').filter({
          hasText: ar ? 'خشية من أذى فوري من شخص آخر' : 'immediate harm from another person',
        }),
      ).toHaveCount(1)
      await expect(report).not.toContainText(
        /dependence|addiction|risk score|delirium|suicidal intent|إدمان|هذيان|نيّة الانتحار/i,
      )
      await width(page)
    }
    await report.locator('.statement').filter({ hasText: watched }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'observedBaseline · r' }).press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-observedBaseline')).toBeFocused()
    await chooseAnswer(page, 'mentalWitness', no)
    await chooseAnswer(page, 'mentalWitness', yes)
    await expect((await question(page, 'observedBaseline')).locator('input')).toHaveValue('')
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await width(page)
    await teaching.locator('button').filter({ hasText: 'lastUse · r' }).press('Enter')
    await expect(picker).toHaveValue(first)
    await expect(page.locator('#q-lastUse')).toBeFocused()
    await section(page, initial)
    await chooseAnswer(page, 'useEpisode', no)
    await presentation.click()
    for (const [key, label, episode, left] of [
      ['suddenBehaviour', ar ? 'تغيّر مفاجئ في السلوك' : 'Sudden change in behaviour', second, 2],
      ['possiblePoison', poison, first, 1],
      ['dangerNow', ar ? 'خطر فوري من الآخرين' : 'Immediate danger from others', first, 0],
    ] as const) {
      await warnings.locator('.link').filter({ hasText: label }).press('Enter')
      await expect(picker).toHaveValue(episode)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    await expect(report).toContainText(baseline)
    for (const value of [watched, timing]) await expect(report).not.toContainText(value)
    await width(page)
    await clear([timing, watched, baseline])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test('offline self-harm and suicide evidence in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'harmEpisode',
    )
    const safety = ar ? 'السلامة الشخصية' : 'Personal safety'
    const witness = ar ? 'إفادة الشاهد' : 'Witness account'
    const time = ar ? 'مساء الجمعة' : 'Friday evening'
    const current = ar ? 'الدعم العاجل مطلوب' : 'requests immediate support'
    const earlier = ar ? 'قبل أسبوعين' : 'two weeks earlier'
    const heard = ar ? 'صباح أمس' : 'yesterday morning'
    const first = await add(ar ? 'أذيت نفسي' : 'self harm', 'selfHarm')
    await expect(page.locator('#private-harmEpisode')).toContainText(ar ? 'على انفراد' : 'in private')
    await (await choice(page, 'harmEpisode', yes)).press('Space')
    await expect(page.locator('.strip')).toBeInViewport()
    await chooseAnswer(page, 'harmIntentThen', no)
    await section(page, ar ? 'تاريخ إيذاء النفس' : 'Self-harm history')
    const event = await question(page, 'harmTime')
    await expect(event.locator('.prompt')).toHaveAttribute('dir', dir)
    await event.locator('button.icon').press('Enter')
    await expect(event).toContainText('harmContext')
    await event.locator('button.icon').press('Enter')
    await fill('harmTime', time)
    await section(page, safety)
    await chooseAnswer(page, 'actSoon', yes)
    await fill('urgentSupport', current)
    await (await question(page, 'suicideIntent')).locator('.state').selectOption('declined')
    await width(page)
    const second = await add(ar ? 'أفكار انتحارية' : 'suicidal thoughts', 'suicide', 'earlierIntent')
    await expect(page.locator('#private-earlierIntent')).toContainText(ar ? 'تجاوز' : 'skip')
    await chooseAnswer(page, 'earlierIntent', yes)
    await chooseAnswer(page, 'suicidePreparation', yes)
    await section(page, ar ? 'تاريخ أفكار الانتحار وأفعاله' : 'Suicide history')
    await fill('preparationTime', earlier)
    await section(page, witness)
    await chooseAnswer(page, 'mentalWitness', yes)
    await chooseAnswer(page, 'heardSuicide', yes)
    await fill('heardTiming', heard)
    await expect(page.locator('.accounts')).toContainText(ar ? 'شاهد مباشر' : 'Direct witness')
    await section(page, safety)
    await expect(await choice(page, 'actSoon', yes)).toHaveAttribute('aria-pressed', 'true')
    await expect((await question(page, 'suicideIntent')).locator('.state')).toHaveValue('declined')
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(5)
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'نيّة الانتحار حاليًا' : 'Current suicidal intent',
    )
    const act = ar ? 'خشية من الإقدام على الإيذاء قريبًا' : 'Concern about acting soon'
    await warnings.filter({ hasText: act }).locator('.option').press('Enter')
    await expect(warnings).toHaveCount(5)
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [time, earlier, heard]) await expect(report).toContainText(value)
      await expect(report.locator('.statement').filter({ hasText: current })).toHaveCount(1)
      await expect(report).toContainText(
        ar ? 'نُفي وجود نيّة للموت وقت' : 'denies intent to die at the time',
      )
      await expect(report).toContainText(ar ? 'نيّة سابقة للانتحار' : 'suicidal intent earlier')
      await expect(report).toContainText(ar ? 'بحسب المرافق' : 'Collateral account')
      await expect(report).not.toContainText(
        /suicide attempt|current intent|risk score|low risk|محاولة انتحار|نيّة الانتحار حاليًا|خطورة منخفضة/i,
      )
      await width(page)
    }
    await report.locator('.statement').filter({ hasText: heard }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'heardTiming · r' }).press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-heardTiming')).toBeFocused()
    await chooseAnswer(page, 'mentalWitness', no)
    await chooseAnswer(page, 'mentalWitness', yes)
    await expect(await choice(page, 'heardSuicide', yes)).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('#questionIndex option[value=heardTiming]')).toHaveCount(0)
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await width(page)
    await teaching.locator('button').filter({ hasText: 'harmTime · r' }).press('Enter')
    await expect(picker).toHaveValue(first)
    await expect(page.locator('#q-harmTime')).toBeFocused()
    await presentation.click()
    for (const [key, label, episode, left] of [
      ['harmEpisode', ar ? 'إيذاء النفس في هذه الفترة' : 'Self-harm during this episode', first, 3],
      ['earlierIntent', ar ? 'نيّة الانتحار سابقًا في هذه الفترة' : 'Earlier intent to die', second, 2],
      [
        'suicidePreparation',
        ar ? 'الاستعدادات خلال هذه الفترة' : 'Preparations during this period',
        second,
        1,
      ],
      // Shared safety evidence opens in the active episode.
      ['actSoon', act, second, 0],
    ] as const) {
      await warnings.locator('.link').filter({ hasText: label }).press('Enter')
      await expect(picker).toHaveValue(episode)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    for (const value of [heard, time, earlier, current]) await expect(report).not.toContainText(value)
    await width(page)
    await clear([time, heard, earlier, current])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test('offline functional impairment evidence in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'functionLoss',
    )
    const daily = ar ? 'القدرة على النشاط اليومي' : 'Daily function'
    const safety = ar ? 'السلامة الشخصية' : 'Personal safety'
    const baseline = ar ? 'أجهّز الفطور بنفسي' : 'usually makes breakfast'
    const care = ar ? 'مساعدة في اللبس' : 'help getting dressed'
    const work = ar ? 'مهام أقصر' : 'shorter assignments'
    const contact = ar ? 'زيارات أقلّ' : 'fewer visits'
    const help = ar ? 'توصيل الوجبات' : 'meal delivery'
    const witness = ar ? 'لاحظت صعوبة تجهيز العشاء' : 'saw difficulty preparing dinner'
    const concern = ar ? 'تراجع مفاجئ لاحظه الشاهد' : 'Abrupt decline observed'
    const first = await add(ar ? 'صعوبة العناية بالنفس' : 'functional decline', 'functionalImpairment')
    await expect(page.locator('#private-functionLoss')).toContainText(ar ? 'على انفراد' : 'in private')
    await (await choice(page, 'functionLoss', no)).press('Space')
    await chooseAnswer(page, 'basicNeeds', yes)
    await expect(page.locator('.strip')).toBeInViewport()
    await section(page, daily)
    const usual = await question(page, 'functionBaseline')
    await expect(usual.locator('.prompt')).toHaveAttribute('dir', dir)
    await usual.locator('button.icon').press('Enter')
    await expect(usual).toContainText('functionalStatus')
    await usual.locator('button.icon').press('Enter')
    await fill('functionBaseline', baseline)
    await chooseAnswer(page, 'selfCareChange', yes)
    await fill('selfCareNeeds', care)
    await chooseAnswer(page, 'workImpact', yes)
    await fill('workDetail', work)
    await fill('daysMissed', '0')
    await chooseAnswer(page, 'socialChange', yes)
    await fill('socialDetail', contact)
    await section(page, safety)
    await chooseAnswer(page, 'supportNow', yes)
    await fill('supportKind', help)
    await (await question(page, 'suicideIntent')).locator('.state').selectOption('declined')
    await chooseAnswer(page, 'unsafeNow', yes)
    const second = await add(ar ? 'صعوبة أداء الأنشطة اليومية' : 'ADLs', 'functionalImpairment')
    await chooseAnswer(page, 'functionLoss', yes)
    await section(page, daily)
    await expect((await question(page, 'functionBaseline')).locator('input')).toHaveValue('')
    await expect(await choice(page, 'workImpact', yes)).toHaveAttribute('aria-pressed', 'false')
    await section(page, ar ? 'إفادة الشاهد' : 'Witness account')
    await chooseAnswer(page, 'mentalWitness', yes)
    await chooseAnswer(page, 'observedDrop', yes)
    await fill('observedFunction', witness)
    await expect(page.locator('.accounts')).toContainText(ar ? 'شاهد مباشر' : 'Direct witness')
    await section(page, safety)
    await expect((await question(page, 'supportKind')).locator('input')).toHaveValue(help)
    await expect((await question(page, 'suicideIntent')).locator('.state')).toHaveValue('declined')
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(3)
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'نيّة الانتحار حاليًا' : 'Current suicidal intent',
    )
    await warnings.filter({ hasText: concern }).locator('.option').press('Enter')
    await expect(warnings).toHaveCount(3)
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    await presentation.click()
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [baseline, care, witness]) await expect(report).toContainText(value)
      await expect(report).toContainText(ar ? 'بحسب المرافق' : 'Collateral account')
      await expect(report).not.toContainText(
        /current intent|risk score|neglect|نيّة الانتحار حاليًا|إهمال/i,
      )
      if (format !== 'brief') {
        for (const value of [work, contact, '0']) await expect(report).toContainText(value)
        await expect(report.locator('.statement').filter({ hasText: help })).toHaveCount(1)
      }
      await width(page)
    }
    await report.locator('.statement').filter({ hasText: work }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'workDetail · r' }).press('Enter')
    await expect(picker).toHaveValue(first)
    await expect(page.locator('#q-workDetail')).toBeFocused()
    await chooseAnswer(page, 'workImpact', no)
    await chooseAnswer(page, 'workImpact', yes)
    await expect((await question(page, 'daysMissed')).locator('input')).toHaveValue('')
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await width(page)
    await teaching.locator('button').filter({ hasText: 'observedFunction · r' }).press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-observedFunction')).toBeFocused()
    await chooseAnswer(page, 'mentalWitness', no)
    await chooseAnswer(page, 'mentalWitness', yes)
    await expect(await choice(page, 'observedDrop', yes)).toHaveAttribute('aria-pressed', 'false')
    await presentation.click()
    await expect(warnings).toHaveCount(2)
    for (const [key, label, episode, left] of [
      ['unsafeNow', ar ? 'خشية على السلامة الآن' : 'Concern about staying safe', second, 1],
      [
        'basicNeeds',
        ar ? 'تعذّر تلبية الاحتياجات الأساسية الآن' : 'Unable to meet basic needs now',
        first,
        0,
      ],
    ] as const) {
      await warnings.locator('.link').filter({ hasText: label }).press('Enter')
      await expect(picker).toHaveValue(episode)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(left)
    }
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    for (const value of [work, witness]) await expect(report).not.toContainText(value)
    for (const value of [baseline, care, contact, help]) await expect(report).toContainText(value)
    await width(page)
    await clear([baseline, care, work, contact, help, witness])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test('offline seizure and loss of consciousness evidence in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'eventBreathing',
    )
    const before = ar ? 'قبل النوبة' : 'Before the event'
    const during = ar ? 'أثناء النوبة' : 'During the event'
    const after = ar ? 'التعافي' : 'Recovery'
    const witness = ar ? 'إفادة الشاهد' : 'Witness account'
    const medical = ar ? 'التاريخ الطبي' : 'Medical history'
    const situation = ar ? 'أقرأ كتابًا' : 'reading a book'
    const recall = ar ? 'سمعت الكلام' : 'heard the conversation'
    const movement = ar ? 'بدأت باليد اليسرى' : 'left hand first'
    const response = ar ? 'ردّ بهدوء' : 'answered quietly'
    const period = ar ? 'عشرون ثانية' : 'twenty seconds'
    const residual = ar ? 'نعاس مستمر' : 'still drowsy'
    const prodrome = ar ? 'غشاوة في النظر' : 'dim vision'
    const waiting = ar ? 'نصف دقيقة' : 'half a minute'
    const first = await add(ar ? 'نوبة تشنج' : 'seizure', 'seizure')
    const initial = await question(page, 'eventBreathing')
    await expect(initial.locator('.accounts')).toContainText(ar ? 'الطالب' : 'Student')
    await initial.locator('button.icon').press('Enter')
    await expect(initial).toContainText('seizureEmergency')
    await initial.locator('button.icon').press('Enter')
    await (await choice(page, 'convulsingNow', yes)).press('Space')
    await expect(page.locator('.strip')).toBeInViewport()
    await chooseAnswer(page, 'loss', no)
    await (await question(page, 'eventDeficit')).locator('.state').selectOption('declined')
    await section(page, before)
    await fill('eventContext', situation)
    await section(page, during)
    await fill('eventRecall', recall)
    await expect(page.locator('.prompt')).toHaveAttribute('dir', dir)
    await section(page, witness)
    await chooseAnswer(page, 'eventWitness', yes)
    await expect(page.locator('#questionIndex option[value=observedJerks]')).toHaveCount(0)
    await chooseAnswer(page, 'eventPermission', yes)
    await chooseAnswer(page, 'observedJerks', yes)
    await fill('movementSequence', movement)
    await expect(page.locator('.accounts')).toContainText(ar ? 'شاهد مباشر' : 'Direct witness')
    await fill('observedAfter', response)
    await section(page, medical)
    await chooseAnswer(page, 'seizureHistory', no)
    const second = await add(ar ? 'فقدان الوعي' : 'loss of consciousness', 'lossOfConsciousness')
    await expect(await choice(page, 'loss', no)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'loss', yes)
    await chooseAnswer(page, 'eventRecovered', no)
    await section(page, before)
    await chooseAnswer(page, 'prodrome', yes)
    await fill('prodromeDetails', prodrome)
    await section(page, during)
    await expect((await question(page, 'eventRecall')).locator('input')).toHaveValue('')
    await section(page, witness)
    await expect(await choice(page, 'eventWitness', yes)).toHaveAttribute('aria-pressed', 'false')
    await chooseAnswer(page, 'eventWitness', yes)
    await chooseAnswer(page, 'eventPermission', yes)
    await chooseAnswer(page, 'observedResponse', yes)
    await fill('responseInterval', waiting)
    await section(page, after)
    await fill('lossDuration', period)
    await fill('eventResidual', residual)
    await section(page, medical)
    await expect(await choice(page, 'seizureHistory', no)).toHaveAttribute('aria-pressed', 'true')
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(3)
    const ongoing = ar ? 'استمرار التشنّجات الآن' : 'Convulsions continuing now'
    await warnings.filter({ hasText: ongoing }).locator('.option').press('Enter')
    await expect(warnings).toHaveCount(3)
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'ضعف جديد أو تغيّر في الكلام' : 'New weakness or speech change',
    )
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    await presentation.click()
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [situation, recall, movement, response, prodrome, waiting, period, residual])
        await expect(report).toContainText(value)
      await expect(report).toContainText(ar ? 'استمرار التشنّجات حاليًا' : 'ongoing convulsions')
      await expect(report).toContainText(ar ? 'بحسب المرافق' : 'Collateral account')
      await expect(report).not.toContainText(
        /emergency|supervisor|الطوارئ|المشرف|new weakness|ضعف جديد/i,
      )
      await width(page)
    }
    await report.locator('.statement').filter({ hasText: period }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'lossDuration · r' }).press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-lossDuration')).toBeFocused()
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await width(page)
    await teaching.locator('button').filter({ hasText: 'movementSequence · r' }).press('Enter')
    await expect(picker).toHaveValue(first)
    await expect(page.locator('#q-movementSequence')).toBeFocused()
    await chooseAnswer(page, 'eventPermission', no)
    await chooseAnswer(page, 'eventPermission', yes)
    await expect(await choice(page, 'observedJerks', yes)).toHaveAttribute('aria-pressed', 'false')
    await presentation.click()
    await expect(warnings).toHaveCount(2)
    await warnings.locator('.link').filter({ hasText: ongoing }).press('Enter')
    await expect(picker).toHaveValue(first)
    await expect(page.locator('#q-convulsingNow')).toBeFocused()
    await chooseAnswer(page, 'convulsingNow', no)
    await presentation.click()
    await expect(warnings).toHaveCount(1)
    await warnings.locator('.link').press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-eventRecovered')).toBeFocused()
    await chooseAnswer(page, 'eventRecovered', yes)
    await chooseAnswer(page, 'loss', no)
    await presentation.click()
    await expect(warnings).toHaveCount(0)
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    for (const value of [movement, response, period, residual])
      await expect(report).not.toContainText(value)
    for (const value of [situation, recall, prodrome, waiting]) await expect(report).toContainText(value)
    await width(page)
    await clear([situation, recall, movement, response, prodrome, waiting, period, residual])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test('offline neurological weakness and numbness evidence in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'neuroFocal',
    )
    const during = ar ? 'أثناء النوبة' : 'During the event'
    const daily = ar ? 'القدرة على النشاط اليومي' : 'Daily function'
    const medical = ar ? 'التاريخ الطبي' : 'Medical history'
    const usual = ar ? 'بعد العشاء' : 'after dinner'
    const noticed = ar ? 'وقت الفطور' : 'at breakfast'
    const site = ar ? 'الذراع اليسرى' : 'left arm'
    const task = ar ? 'احتجت مساعدة باللبس' : 'needed help dressing'
    const earlier = ar ? 'من الشتاء الماضي' : 'last winter'
    const region = ar ? 'أطراف أصابع القدم' : 'tips of toes'
    const spread = ar ? 'وصل للكاحلين' : 'reached both ankles'
    const tingling = ar ? 'الكعب آخر الليل' : 'heel late at night'
    const baseline = ar ? 'ألبس بنفسي' : 'dressing independently'
    const historyDetail = ar ? 'إصابة قديمة بالرأس' : 'old head injury'
    const first = await add(ar ? 'ضعف' : 'weakness', 'neurologicalWeakness')
    const initial = await question(page, 'neuroFocal')
    await expect(initial.locator('.prompt')).toHaveAttribute('dir', dir)
    await initial.locator('button.icon').press('Enter')
    await expect(initial).toContainText('neuroTiming')
    await initial.locator('button.icon').press('Enter')
    await (await choice(page, 'muscleSudden', yes)).press('Space')
    await expect(page.locator('.strip')).toBeInViewport()
    await chooseAnswer(page, 'muscleLoss', yes)
    await chooseAnswer(page, 'suddenSpeech', no)
    await fill('neuroLastUsual', usual)
    await (await choice(page, 'neuroLastUsual', ar ? 'تقريبي' : 'Approximate')).press('Space')
    await fill('neuroNoticed', noticed)
    await (await question(page, 'neuroStart')).locator('.state').selectOption('unknown')
    await section(page, daily)
    await chooseAnswer(page, 'motorSide', ar ? 'الجهة اليسرى فقط' : 'the left side only')
    await fill('motorSite', site)
    await fill('motorTask', task)
    await section(page, during)
    await fill('neuroBaseline', baseline)
    await section(page, medical)
    await chooseAnswer(page, 'brainHistory', yes)
    await fill('brainHistoryDetail', historyDetail)
    const second = await add(ar ? 'تنميل' : 'pins and needles', 'numbness')
    await expect(await choice(page, 'muscleLoss', yes)).toHaveAttribute('aria-pressed', 'false')
    await expect((await question(page, 'neuroLastUsual')).locator('input')).toHaveValue('')
    await fill('neuroStart', earlier)
    await chooseAnswer(page, 'senseLoss', yes)
    await chooseAnswer(page, 'numbRapid', yes)
    await section(page, during)
    await chooseAnswer(page, 'sensorySide', ar ? 'جانبي الجسم' : 'both sides')
    await fill('sensorySite', region)
    await chooseAnswer(page, 'feetFirst', yes)
    await fill('feetSpread', spread)
    await chooseAnswer(page, 'sensoryTingle', yes)
    await fill('tinglingSite', tingling)
    await section(page, medical)
    await expect((await question(page, 'brainHistoryDetail')).locator('input')).toHaveValue(
      historyDetail,
    )
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(2)
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'وقت البداية إن عُرف' : 'Onset if known',
    )
    const sudden = ar ? 'ضعف مفاجئ' : 'Sudden loss of strength'
    await warnings.filter({ hasText: sudden }).locator('.option').press('Enter')
    await expect(warnings).toHaveCount(2)
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    await presentation.click()
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [usual, noticed, site, task, baseline, earlier, region, tingling])
        await expect(report).toContainText(value)
      await expect(report).toContainText(ar ? 'نحو' : 'approximately')
      // The shared history explicitly lists stroke as one of several prior conditions.
      const historyPhrase = ar
        ? 'إصابة سابقة شديدة في الرأس أو سكتة دماغية أو مرض عصبي آخر'
        : 'a previous serious head injury, stroke or other neurological illness'
      const rendered = await report.innerText()
      expect(rendered.replace(historyPhrase, '')).not.toMatch(
        /supervisor|stroke|neuropathy|المشرف|سكتة|اعتلال الأعصاب/i,
      )
      await width(page)
    }
    await expect(report).toContainText(historyDetail)
    await report.locator('.statement').filter({ hasText: spread }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'feetSpread · r' }).press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-feetSpread')).toBeFocused()
    await chooseAnswer(page, 'feetFirst', no)
    await chooseAnswer(page, 'feetFirst', yes)
    await expect((await question(page, 'feetSpread')).locator('input')).toHaveValue('')
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(2)
    await expect(report).toHaveCount(0)
    await expect(teaching).not.toContainText(spread)
    await width(page)
    await teaching.locator('button').filter({ hasText: 'motorSite · r' }).press('Enter')
    await expect(picker).toHaveValue(first)
    await expect(page.locator('#q-motorSite')).toBeFocused()
    await presentation.click()
    await warnings.locator('.link').filter({ hasText: sudden }).press('Enter')
    await expect(picker).toHaveValue(first)
    await expect(page.locator('#q-muscleSudden')).toBeFocused()
    await chooseAnswer(page, 'muscleSudden', no)
    await chooseAnswer(page, 'muscleLoss', no)
    await presentation.click()
    await expect(warnings).toHaveCount(1)
    await warnings.locator('.link').press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-numbRapid')).toBeFocused()
    await chooseAnswer(page, 'numbRapid', no)
    await presentation.click()
    await expect(warnings).toHaveCount(0)
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await mode.selectOption('long')
    for (const value of [site, task, spread]) await expect(report).not.toContainText(value)
    for (const value of [usual, noticed, baseline, earlier, region, tingling, historyDetail])
      await expect(report).toContainText(value)
    await width(page)
    await clear([usual, noticed, site, task, baseline, earlier, region, spread, tingling, historyDetail])
  })
}

for (const lang of ['en', 'ar'] as const) {
  test('offline tremor, gait and fall evidence in ' + lang, async ({ page, isMobile }) => {
    const { ar, yes, no, dir, picker, add, fill, clear } = await offlineHistory(
      page,
      isMobile,
      lang,
      'tremorSudden',
    )
    const during = ar ? 'أثناء النوبة' : 'During the event'
    const daily = ar ? 'القدرة على النشاط اليومي' : 'Daily function'
    const medical = ar ? 'التاريخ الطبي' : 'Medical history'
    const usual = ar ? 'وقت السحور' : 'before dawn'
    const noticed = ar ? 'عند الفطور' : 'at breakfast'
    const rest = ar ? 'تخفّ مع الحركة' : 'eases on moving'
    const task = ar ? 'صبّ القهوة' : 'pouring coffee'
    const prior = ar ? 'إصابة قديمة بالرأس' : 'old head injury'
    const onset = ar ? 'الشهر الماضي' : 'last month'
    const baseline = ar ? 'أمشي إلى السوق' : 'walk to the market'
    const current = ar ? 'أحتاج مساعدة' : 'help from a friend'
    const steps = ar ? 'خطوات قصيرة' : 'shorter steps'
    const fall = ar ? 'أمس على الدرج' : 'yesterday on stairs'
    const first = await add(ar ? 'يدي ترجف' : 'shaky hands', 'tremor')
    await (await choice(page, 'tremorSudden', yes)).press('Space')
    await expect(page.locator('.strip')).toBeInViewport()
    await fill('neuroLastUsual', usual)
    await (await choice(page, 'neuroLastUsual', ar ? 'تقريبي' : 'Approximate')).press('Space')
    await fill('neuroNoticed', noticed)
    await (await question(page, 'neuroStart')).locator('.state').selectOption('unknown')
    await chooseAnswer(page, 'tremorEpisode', yes)
    await section(page, during)
    const atRest = await question(page, 'tremorRest')
    await expect(atRest.locator('.prompt')).toHaveAttribute('dir', dir)
    await atRest.locator('button.icon').press('Enter')
    await expect(atRest).toContainText('movementTypes')
    await atRest.locator('button.icon').press('Enter')
    await chooseAnswer(page, 'tremorRest', yes)
    await fill('tremorRestDetail', rest)
    await chooseAnswer(page, 'tremorPosture', no)
    await chooseAnswer(page, 'tremorAction', yes)
    await fill('tremorTask', task)
    await chooseAnswer(page, 'tremorTarget', yes)
    await width(page)
    await section(page, medical)
    await chooseAnswer(page, 'brainHistory', yes)
    await fill('brainHistoryDetail', prior)
    const second = await add(ar ? 'تغيرت مشيتي' : 'unsteady gait', 'gaitDisturbance', 'gaitSudden')
    await expect(await choice(page, 'tremorEpisode', yes)).toHaveAttribute('aria-pressed', 'false')
    await expect((await question(page, 'neuroLastUsual')).locator('input')).toHaveValue('')
    await fill('neuroStart', onset)
    await chooseAnswer(page, 'gaitChange', yes)
    await chooseAnswer(page, 'gaitFallHead', yes)
    await section(page, during)
    await fill('gaitBaseline', baseline)
    await fill('gaitCurrent', current)
    await fill('gaitSteps', steps)
    await section(page, daily)
    await fill('gaitFallCount', '2')
    await fill('gaitFallWhen', fall)
    await expect(page.locator('#questionIndex option[value=gaitFallPattern]')).toHaveCount(1)
    await section(page, medical)
    await expect((await question(page, 'brainHistoryDetail')).locator('input')).toHaveValue(prior)
    await page.locator('.strip').press('Enter')
    await expect(page.locator('#safety')).toBeFocused()
    const warnings = page.locator('.safety .warning')
    await expect(warnings).toHaveCount(3)
    await expect(page.locator('.safetyQuestions')).toContainText(
      ar ? 'وقت البداية إن عُرف' : 'Onset if known',
    )
    const sudden = ar ? 'رجفة مفاجئة' : 'Sudden shaking'
    const head = ar ? 'ارتطام الرأس في سقوط حديث' : 'Recent fall with head impact'
    await warnings.filter({ hasText: sudden }).locator('.option').press('Enter')
    await expect(warnings).toHaveCount(3)
    await width(page)
    const presentation = tab(page, ar ? 'العرض' : 'Presentation')
    await presentation.click()
    const mode = page.locator('.format select')
    const report = page.locator('.narrative')
    for (const format of ['brief', 'standard', 'long']) {
      await mode.selectOption(format)
      await expect(report).toHaveAttribute('dir', dir)
      for (const value of [usual, noticed, rest, task, onset, baseline, current, steps, fall])
        await expect(report).toContainText(value)
      await expect(report).not.toContainText(/Parkinson|باركنسون|supervisor|المشرف|fracture|كسر/i)
      await width(page)
    }
    await expect(report).toContainText(prior)
    await report.locator('.statement').filter({ hasText: task }).press('Enter')
    await report.locator('.evidence button').filter({ hasText: 'tremorTask · r' }).press('Enter')
    await expect(picker).toHaveValue(first)
    await expect(page.locator('#q-tremorTask')).toBeFocused()
    await chooseAnswer(page, 'tremorAction', no)
    await expect(page.locator('#questionIndex option[value=tremorTask]')).toHaveCount(0)
    await chooseAnswer(page, 'tremorAction', yes)
    await expect((await question(page, 'tremorTask')).locator('input')).toHaveValue('')
    await presentation.click()
    await mode.selectOption('reasoning')
    const teaching = page.locator('.education')
    await expect(teaching).toHaveAttribute('dir', dir)
    await expect(teaching.locator('article')).toHaveCount(3)
    await expect(report).toHaveCount(0)
    await expect(teaching).not.toContainText(task)
    await teaching.locator('summary').filter({ hasText: 'fallHistory' }).press('Enter')
    await expect(teaching).toContainText('Vanderbilt University Medical Center')
    await width(page)
    await teaching.locator('button').filter({ hasText: 'gaitFallWhen · r' }).press('Enter')
    await expect(picker).toHaveValue(second)
    await expect(page.locator('#q-gaitFallWhen')).toBeFocused()
    await presentation.click()
    for (const [label, key, entry, count] of [
      [sudden, 'tremorSudden', first, 2],
      [head, 'gaitFallHead', second, 1],
    ] as const) {
      await warnings.locator('.link').filter({ hasText: label }).press('Enter')
      await expect(picker).toHaveValue(entry)
      await expect(page.locator('#q-' + key)).toBeFocused()
      await chooseAnswer(page, key, no)
      await presentation.click()
      await expect(warnings).toHaveCount(count)
    }
    await warnings.locator('.link').press('Enter')
    await expect(page.locator('#q-gaitFallCount')).toBeFocused()
    await fill('gaitFallCount', '0')
    await expect(page.locator('#questionIndex option[value=gaitFallWhen]')).toHaveCount(0)
    await presentation.click()
    await expect(warnings).toHaveCount(0)
    await expect(page.locator('.strip')).toHaveCount(0)
    await expect(page.locator('.log')).toBeVisible()
    await expect(teaching.locator('article')).toHaveCount(2)
    await mode.selectOption('long')
    for (const value of [task, fall]) await expect(report).not.toContainText(value)
    for (const value of [prior, rest, noticed, usual, onset, baseline, current, steps])
      await expect(report).toContainText(value)
    await width(page)
    await clear([prior, rest, task, noticed, usual, onset, baseline, current, steps, fall])
  })
}
