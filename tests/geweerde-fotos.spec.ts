import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'

/**
 * Foto's uit de shoot van 2024 waarop iemand staat die niet meer bij de OIG werkt (Joel, beige colbert;
 * feedback Arjan 26 november, besluit Max 1 december). Deze nummers mogen nergens op de site of in de seed
 * terugkomen. Zie ook docs/BOUWEN.md onder "Beeld". Het CMS (beeldbank) is op 1 december opgeschoond.
 * 079 staat erbij omdat Arjan meldde dat iemand op die foto niet meer bij de OIG werkt.
 */
const GEWEERD = ['028', '029', '030', '049', '050', '079', '081', '093', '096', '109', '110', '111', '112']

function bestanden(map: string): string[] {
  return readdirSync(map).flatMap((naam) => {
    const pad = join(map, naam)
    return statSync(pad).isDirectory() ? bestanden(pad) : [pad]
  })
}

const patroon = new RegExp(`oig-0*(${GEWEERD.map((n) => String(Number(n))).join('|')})(?![0-9])`)

test('geen geweerde foto in public/beeld', () => {
  const fout = bestanden('public/beeld').filter((p) => patroon.test(p))
  expect(fout).toEqual([])
})

test('geen verwijzing naar een geweerde foto in de broncode', () => {
  const fout = bestanden('src')
    .filter((p) => /\.(ts|tsx|css|json)$/.test(p))
    .filter((p) => patroon.test(readFileSync(p, 'utf8')))
  expect(fout).toEqual([])
})
