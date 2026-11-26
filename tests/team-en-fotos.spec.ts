import { expect, test } from '@playwright/test'

/** Klantfeedback 26 november: teampagina zonder afdelingen, grotere foto's en foto's in de hero's. */

test('teampagina: één overzicht zonder afdelingen, zonder "(algemeen)" en met nette e-mailadressen', async ({ page }) => {
  await page.goto('/ons-team/')
  const cards = page.locator('main article')
  await expect(cards.first()).toBeVisible()
  expect(await cards.count()).toBeGreaterThan(1)

  // Geen groepskoppen of filterknoppen per afdeling, wel het zoekveld
  await expect(page.locator('main h2', { hasText: /^(Inkoopadvies|Aanbestedingsdesk|Contracten en dossiers|Directie en sales|Kantoor)$/ })).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Iedereen/ })).toHaveCount(0)
  await expect(page.getByRole('searchbox')).toBeVisible()
  await expect(page.getByText('(algemeen)')).toHaveCount(0)

  // Volgorde uit het CMS: Cor van Stralen staat bovenaan
  await expect(cards.first().getByRole('heading')).toHaveText('Cor van Stralen')

  // Grote portretten (minstens 150 px breed, ook op de telefoon) en geen tekst die buiten de kaart valt
  const first = cards.first()
  const img = first.locator('img')
  expect((await img.boundingBox())!.width).toBeGreaterThan(150)
  const overflow = await page.evaluate(() =>
    [...document.querySelectorAll('main article')].flatMap((a) => {
      const right = a.getBoundingClientRect().right
      return [...a.querySelectorAll('a, h3, p')]
        .filter((el) => el.getBoundingClientRect().right > right + 1)
        .map((el) => el.textContent)
    }),
  )
  expect(overflow).toEqual([])
})

test('homepagina heeft een teamfoto in de hero en noemt primair en voortgezet onderwijs', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('main section').first().locator('img[src*="oig-119"]')).toBeVisible()
  await expect(page.getByText('scholen in het primair en voortgezet onderwijs').first()).toBeVisible()
  await expect(page.getByText('scholen in het primair onderwijs', { exact: true })).toHaveCount(0)
})

test('whitepapers-overzicht heeft een foto in de hero', async ({ page }) => {
  await page.goto('/whitepapers/')
  await expect(page.locator('main section').first().locator('img[src*="oig-121"]')).toBeVisible()
})

test('werkwijze toont geen foto\'s meer van oud-collega\'s', async ({ page }) => {
  await page.goto('/werkwijze/')
  const html = await page.content()
  expect(html).not.toContain('oig-110')
  expect(html).not.toContain('oig-116')
})
