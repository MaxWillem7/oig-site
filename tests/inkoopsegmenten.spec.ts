import { expect, test } from '@playwright/test'

const PAD = '/dienst/ondersteuning-inkoop/inkoopsegmenten/'

test('inkoopsegmenten toont de 25 segmenten van de klant in volgorde', async ({ page }) => {
  await page.goto(PAD)
  await expect(page.getByRole('heading', { name: '25 inkoopsegmenten waarop wij u ondersteunen' })).toBeVisible()
  const namen = await page.locator('#segmenten article h3').allTextContents()
  expect(namen).toHaveLength(25)
  expect(namen[0]).toBe('Administratiekantoor')
  expect(namen[24]).toBe('ZW-premie')
  expect(namen).not.toContain('Payroll')
  // Oude ankers blijven werken
  for (const id of ['kopieerapparatuur', 'schoonmaak', 'automatisering', 'speelpleinen', 'speellokaal']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1)
  }
  await expect(page.getByRole('article').filter({ hasText: 'Fietsplan voor medewerkers' })).toContainText(
    'buiten de werkkostenregeling',
  )
})

test('vragen staan direct onder schoolmeubilair en voor de kennissectie', async ({ page }) => {
  await page.goto(PAD)
  const vragen = page.locator('#vragen')
  test.skip((await vragen.count()) === 0, 'Geen gepubliceerde vragen in het CMS')
  const volgende = await page
    .locator('#schoolmeubilair')
    .evaluate((el) => el.nextElementSibling?.id ?? '')
  expect(volgende).toBe('vragen')
})
