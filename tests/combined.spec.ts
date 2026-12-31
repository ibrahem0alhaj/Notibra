import { expect, test, type Page } from '@playwright/test'

async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
}

for (const lang of ['en', 'ar']) {
  test(
    'one episode, one answer and reversible safety evidence in ' + lang,
    async ({ page, context }) => {
      const ar = lang === 'ar'
      const activity: string[] = []
      page.on('console', () => activity.push('console'))
      page.on('pageerror', () => activity.push('error'))
      context.on('request', (r) => {
        if (new URL(r.url()).hostname !== '127.0.0.1') activity.push('external')
      })
      await page.goto('/')
      await page.getByRole('button', { name: 'Languages' }).press('Enter')
      const settings = page.locator('dialog .langrow')
      if (ar) {
        await settings.nth(2).getByText('العربية').click()
        await settings.first().getByText('العربية').click()
      } else await settings.nth(1).getByText('English').click()
      await page.keyboard.press('Escape')
      await page.evaluate(() => document.fonts.ready)
      await context.setOffline(true)
      context.on('request', () => activity.push('offline'))
      const index = page.locator('#questionIndex')
      const options = page.locator('.episodebar option')
      const add = page.locator('.episodebar button')
      const yes = page
        .locator('.question')
        .getByRole('button', { name: ar ? 'نعم' : 'Yes', exact: true })
      const no = page.locator('.question').getByRole('button', { name: ar ? 'لا' : 'No', exact: true })
      const input = page.locator('#complaint')
      await input.fill(ar ? 'مفاصلي تعورني' : 'joint pain')
      await page.locator('[data-path=jointPain]').press('Enter')
      await no.press('Space')
      const initial = await page.locator('.episodebar select').inputValue()
      for (const [i, path] of ['jointSwelling', 'jointSwelling', 'morningStiffness'].entries()) {
        if (i !== 1) await add.click()
        if (path === 'jointSwelling') {
          await input.fill(ar ? 'ركبتي وارمة' : 'swollen knee')
          await expect(page.locator('[data-path=jointSwelling]')).toBeVisible()
        }
        await fits(page)
        await page.locator('[data-together=' + path + ']').press('Enter')
        await expect(page.locator('#q-jointRed')).toBeFocused()
        await expect(options).toHaveCount(1)
        await expect(page.locator('.episodebar select')).toHaveValue(initial)
        await expect(index.locator('option[value=jointHot]')).toContainText(ar ? 'لا' : 'No')
        await fits(page)
        if (i === 0) {
          // Exercise undo once before recording anything about the added symptom.
          await page.locator('.undoExtension').click()
          await expect(page.locator('[data-together=jointSwelling]')).toBeVisible()
        }
      }
      await index.selectOption('jointSwell')
      await expect(yes).toHaveAttribute('aria-pressed', 'false')
      await yes.click()
      await expect(page.locator('.undoExtension')).toHaveCount(0)
      await index.selectOption('jointHot')
      await yes.press('Space')
      await expect(page.locator('.strip')).toBeInViewport()
      await page
        .locator('nav.tabs:visible,nav.bottom:visible')
        .getByRole('button', { name: ar ? 'العرض' : 'Presentation' })
        .click()
      const mode = page.locator('.format select')
      const lines = page
        .locator('.narrative .statement')
        .filter({ hasText: ar ? 'سخونة غير معتادة' : 'unusual warmth' })
      for (const format of ['brief', 'standard', 'long']) {
        await mode.selectOption(format)
        await expect(lines).toHaveCount(1)
        await fits(page)
      }
      await lines.click()
      await page.locator('.narrative .evidence button').filter({ hasText: 'jointHot' }).click()
      await expect(page.locator('#q-jointHot')).toBeFocused()
      await expect(yes).toHaveAttribute('aria-pressed', 'true')
      await no.click()
      await expect(page.locator('.strip')).toHaveCount(0)
      await add.click()
      await input.fill(ar ? 'مفاصلي تعورني' : 'joint pain')
      await page.locator('[data-path=jointPain]').click()
      await expect(options).toHaveCount(2)
      await expect(page.locator('#q-jointHot')).toBeFocused()
      await expect(no).toHaveAttribute('aria-pressed', 'false')
      await fits(page)
      await page.locator('.tools .clear').click()
      await expect(page.locator('.episodebar,.narrative,.strip,.undoExtension')).toHaveCount(0)
      expect(
        await page.evaluate(async () => [
          localStorage.length,
          sessionStorage.length,
          (await indexedDB.databases()).length,
          (await caches.keys()).length,
          (await navigator.serviceWorker.getRegistrations()).length,
          document.cookie,
        ]),
      ).toEqual([0, 0, 0, 0, 0, ''])
      expect(activity).toEqual([])
    },
  )
}

test('forward navigation skips recorded shared answers and retains deliberate review', async ({
  page,
}) => {
  await page.goto('/')
  async function past() {
    if (!(await page.locator('aside.left').isVisible()))
      await page.getByRole('button', { name: 'History sections', exact: true }).first().click()
    await page.locator('.sections:visible .navbtn').filter({ hasText: 'Medical history' }).click()
  }
  const index = page.locator('#questionIndex')
  const next = page.locator('.steps .primary')
  const no = page.locator('.question').getByRole('button', { name: 'No', exact: true })
  await page.locator('[data-path=chest]').click()
  await past()
  await expect(index).toHaveValue('diabetes')
  await no.click()
  await next.click()
  await expect(index).toHaveValue('hypertension')
  await page.locator('.question').getByRole('button', { name: 'Unknown', exact: true }).click()
  await page.locator('.episodebar button').click()
  await page.locator('[data-path=cough]').click()
  await past()
  await expect(index).toHaveValue('lipids')
  await index.selectOption('diabetes')
  await expect(no).toHaveAttribute('aria-pressed', 'true')
  await next.click()
  await expect(index).toHaveValue('lipids')
  await expect(index.locator('[value=hypertension]')).toContainText('Unknown')
})
