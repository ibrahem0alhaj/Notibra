import { expect, test, type Page } from '@playwright/test'

async function practice(page: Page, ar: boolean) {
  const activity: string[] = []
  page.on('pageerror', () => activity.push('error'))
  page.on('console', () => activity.push('console'))
  await page.goto('/')
  if (ar) {
    await page.getByRole('button', { name: 'Languages' }).click()
    const settings = page.locator('dialog .langrow')
    await settings.nth(2).getByText('العربية').click()
    await settings.first().getByText('العربية').click()
    await page.keyboard.press('Escape')
  }
  await page.evaluate(() => document.fonts.ready)
  page.context().on('request', () => activity.push('network'))
  await page.context().setOffline(true)
  await page.locator('[data-path=chest]').click()
  await expect(page.locator('#q-now')).toBeFocused()
  return {
    present: page
      .locator('nav.tabs:visible, nav.bottom:visible')
      .getByRole('button', { name: ar ? 'العرض' : 'Presentation' }),
    async clear() {
      const storage = () =>
        page.evaluate(async () => [
          localStorage.length,
          sessionStorage.length,
          (await indexedDB.databases()).length,
          (await caches.keys()).length,
          (await navigator.serviceWorker.getRegistrations()).length,
          document.cookie,
        ])
      expect(await storage()).toEqual([0, 0, 0, 0, 0, ''])
      await page.locator('.tools .clear').click()
      await expect(page.locator('.timeline, .manual, .episodebar, textarea')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(/Fictional-|2024-/)
      await page.locator('[data-path=chest]').click()
      await page
        .locator('nav.tabs:visible, nav.bottom:visible')
        .getByRole('button', { name: ar ? 'العرض' : 'Presentation' })
        .click()
      await expect(page.locator('.manual')).toHaveCount(0)
      await expect(page.locator('body')).not.toContainText(/Fictional-|2024-/)
      expect(await storage()).toEqual([0, 0, 0, 0, 0, ''])
      expect(await page.context().cookies()).toEqual([])
      expect(activity).toEqual([])
    },
  }
}
async function fits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
}

for (const ar of [false, true]) {
  const lang = ar ? 'ar' : 'en'
  test('manual wording, terminology and changed evidence in all formats · ' + lang, async ({ page }) => {
    const { present, clear } = await practice(page, ar)
    await page.locator('#questionIndex').selectOption('breath')
    await page
      .locator('#q-breath')
      .getByRole('button', { name: ar ? 'نعم' : 'Yes', exact: true })
      .click()
    await present.click()
    const picker = page.locator('.format select')
    const narrative = page.locator('.narrative')
    await page.locator('.termChoice input').check()
    await expect(narrative).toContainText(ar ? 'ضيق التنفس المصاحب للألم' : 'associated dyspnoea')
    const marker = (mode: string) => 'Fictional-' + mode + (ar ? ' تعديل يدوي' : ' draft')
    const modes = ['long', 'brief', 'standard', 'reasoning']
    for (const mode of modes) {
      await picker.selectOption(mode)
      const teaching = mode === 'reasoning'
      const report = page.locator(teaching ? '.education' : '.narrative')
      await expect(report).not.toContainText('Fictional-')
      const section = report.locator('.sectionEditor').last()
      await section.locator('button').press('Enter')
      const field = section.locator('textarea')
      await expect(field).toBeFocused()
      await expect(field).toHaveAttribute('dir', ar ? 'rtl' : 'ltr')
      expect(await field.inputValue()).toContain(
        teaching
          ? ar
            ? 'المتلازمة التاجية'
            : 'Acute coronary'
          : ar
            ? 'ضيق التنفس المصاحب للألم'
            : 'associated dyspnoea',
      )
      await field.fill(marker(mode))
      await section.getByRole('button', { name: ar ? /^تم/ : /^Done/ }).click()
      await expect(section.locator('.draftText')).toHaveText(marker(mode))
      await expect(page.locator('.preview').filter({ hasText: 'Fictional-' })).toHaveCount(0)
      await expect(
        report.locator('.statement,.teaching article').filter({ hasText: 'Fictional-' }),
      ).toHaveCount(0)
      await fits(page)
    }
    await expect(page.locator('.teaching article')).toHaveCount(1)
    await page.locator('.teaching button').filter({ hasText: 'breath · r' }).press('Enter')
    await expect(page.locator('#q-breath')).toBeFocused()
    await page
      .locator('#q-breath')
      .getByRole('button', { name: ar ? 'لا' : 'No', exact: true })
      .click()
    await present.click()
    await expect(page.locator('.teaching article')).toHaveCount(0)
    for (const mode of modes) {
      await picker.selectOption(mode)
      const manual = page.locator('.manual')
      await expect(manual.locator('.draftText')).toHaveText(marker(mode))
      await expect(manual.locator('.comparison')).toBeVisible()
      await expect(manual.locator('del')).not.toBeEmpty()
      await expect(manual.locator('ins')).not.toBeEmpty()
      await fits(page)
    }
    await picker.selectOption('long')
    await narrative
      .locator('.statement')
      .filter({ hasText: ar ? 'نُفي وجود' : 'denies' })
      .click()
    await expect(narrative.locator('.evidence')).toContainText('breath · r')
    await page.locator('.manual button').click()
    await expect(page.locator('.comparison')).toHaveCount(0)
    await expect(page.locator('.draftText')).toHaveText(marker('long'))
    await page.locator('.tools button').first().click()
    const reportLanguage = page.locator('dialog .langrow').nth(2)
    await reportLanguage.getByText(ar ? 'English' : 'العربية').click()
    await expect(page.locator('.manual')).toHaveCount(0)
    await reportLanguage.getByText(ar ? 'العربية' : 'English').click()
    await page.keyboard.press('Escape')
    await expect(page.locator('.draftText')).toHaveText(marker('long'))
    await page
      .locator('.sectionEditor')
      .last()
      .getByRole('button', { name: ar ? 'إعادة توليد القسم' : 'Regenerate section' })
      .click()
    await expect(page.locator('.manual')).toBeVisible()
    await page
      .locator('.sectionEditor')
      .last()
      .getByRole('button', { name: ar ? 'حذف التعديل' : 'Remove edit' })
      .click()
    await expect(page.locator('.manual')).toHaveCount(0)
    await picker.selectOption('reasoning')
    await expect(page.locator('.draftText')).toHaveText(marker('reasoning'))
    // Withdrawing the last active finding must not discard its draft or leave a live evidence link.
    await picker.selectOption('standard')
    await narrative
      .locator('.statement')
      .filter({ hasText: ar ? 'نُفي وجود' : 'denies' })
      .click()
    await narrative.locator('.evidence button').click()
    await page.locator('#q-breath .state').selectOption('unknown')
    await present.click()
    await expect(narrative.locator('.manual, .evidence')).toHaveCount(0)
    await expect(page.locator('.draftText')).toHaveText(marker('standard'))
    await expect(page.locator('.comparison')).toContainText(
      ar ? 'لم يعد هذا القسم' : 'no longer generated',
    )
    await clear()
  })

  test('graphical and form edits, partial dates and source conflicts · ' + lang, async ({ page }) => {
    const { present, clear } = await practice(page, ar)
    await page.locator('.episodebar button').click()
    await page.locator('[data-path=headache]').click()
    await present.click()
    const timeline = page.locator('.timeline')
    await timeline.locator('summary').press('Enter')
    const nodes = timeline.locator('.timeNode'),
      fields = timeline.locator('.timeField')
    const start = fields.first().locator('input'),
      duration = fields.last().locator('input')
    const narrative = page.locator('.narrative')
    await expect(nodes).toHaveCount(3)
    await nodes.first().press('Enter')
    await start.fill('2024-05')
    await duration.fill('3 days')
    await fields.last().locator('.option').first().press('Space')
    await expect(narrative).toContainText(ar ? 'نحو' : 'approximately')
    await expect(narrative).toContainText('2024-05')
    await expect(narrative).not.toContainText('2024-05-01')
    await timeline.locator('input[type=checkbox]').press('Space')
    await expect(timeline.locator('input[type=checkbox]')).toBeChecked()
    await expect(timeline.locator('li > small')).toHaveText(
      ar ? ['صداع', 'ألم الصدر'] : ['Headache', 'Chest pain'],
    )
    await nodes.nth(1).click()
    await fields.first().locator('.option').last().click()
    await expect(nodes.nth(1)).toContainText(ar ? 'غير معروف' : 'Unknown')
    const mode = timeline.locator(':scope > .answers button')
    await mode.last().click()
    const event = timeline.locator('form > label select')
    await expect(fields.first().locator('.option').last()).toHaveAttribute('aria-pressed', 'true')
    await start.fill('2024-04-31')
    await expect(timeline.locator('form .danger')).toContainText(ar ? 'صحة التاريخ' : 'calendar date')
    await start.fill('2024-04-10')
    await expect(timeline.locator('form .danger')).toContainText(ar ? 'الترتيب' : 'order')
    await expect(narrative).not.toContainText('2024-')
    await timeline.locator('.timeEditor > label select').selectOption('0')
    await expect(narrative).toContainText('2024-04-10')
    await expect(narrative).toContainText('2024-05')
    await expect(timeline.locator('input[type=checkbox]')).toBeChecked()
    await fields.first().locator('.option').first().click()
    await fields.last().locator('.option').last().click()
    await event.selectOption({ index: 2 })
    await start.fill('2024-04-15')
    await expect(timeline.locator('form .danger')).toContainText(ar ? 'المقابلة' : 'after the encounter')
    await start.fill('2024-06-01')
    await event.selectOption({ index: 1 })
    await expect(duration).toHaveValue('3 days')
    await fields.first().locator('select').selectOption('collateral')
    await start.fill('2024-03')
    await expect(narrative).not.toContainText('2024-05')
    await mode.first().click()
    await expect(nodes.first()).toContainText(ar ? 'نحو' : 'approximately')
    await expect(nodes.first()).toContainText(ar ? 'غير معروف' : 'Unknown')
    await expect(fields.first().locator('.row')).toHaveCount(2)
    await fields.first().locator('.row').first().press('Enter')
    await expect(narrative).toContainText('2024-05')
    await expect(narrative).not.toContainText('2024-03')
    await timeline.locator('li').nth(1).locator('.icon').first().press('Enter')
    await expect(nodes.first()).toContainText('2024-05')
    await expect(narrative.locator('.scope')).toHaveText(
      ar ? ['قصة مشتركة', 'ألم الصدر', 'صداع'] : ['Shared history', 'Chest pain', 'Headache'],
    )
    await fits(page)
    await narrative.locator('.statement').filter({ hasText: '2024-05' }).click()
    await narrative.locator('.evidence button').press('Enter')
    await expect(page.locator('#q-onset')).toBeFocused()
    await expect(page.locator('#q-onset .entry')).toHaveValue('2024-05')
    await page.locator('#q-onset .entry').fill('2024-07')
    await present.click()
    await timeline.locator('summary').click()
    await nodes.first().click()
    // Changing an account reopens the disagreement before comparing the calendar.
    await expect(fields.first().locator('.row')).toHaveCount(2)
    await fields.first().locator('.row').first().click()
    await expect(timeline.locator('li').first()).toContainText(ar ? 'المقابلة' : 'after the encounter')
    await expect(narrative).not.toContainText('2024-07')
    await start.fill('2024-02-29')
    await expect(narrative).not.toContainText('2024-02-29')
    await fields.first().locator('.row').first().click()
    await expect(narrative).toContainText('2024-02-29')
    await page.locator('.tools .icon').click()
    await page.evaluate(() => (document.documentElement.style.fontSize = '125%'))
    await fits(page)
    await page.setViewportSize({ width: 768, height: 1024 })
    await fits(page)
    await clear()
  })
}
