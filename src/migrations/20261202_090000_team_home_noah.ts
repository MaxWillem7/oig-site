import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

/**
 * Datamigratie 2 december 2026 (geen schemawijziging), na feedback van OIG: op de homepage (Team, "Wie wij zijn")
 * staat Noah van Vlastuin voortaan op de plek van Mika Valk. Alleen het vinkje "Tonen op de homepage" verandert.
 * Elke stap kijkt eerst wat er al staat, dus nog een keer draaien verandert niets.
 */
const UIT = 'm.valk@onderwijsinkoopgroep.nl'
const AAN = 'n.vanvlastuin@onderwijsinkoopgroep.nl'

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const log = (msg: string) => payload.logger.info(`[team home 2 dec] ${msg}`)

  for (const [email, onHome] of [
    [UIT, false],
    [AAN, true],
  ] as const) {
    const found = await payload.find({ collection: 'team', where: { email: { equals: email } }, limit: 1, depth: 0, req })
    const doc = found.docs[0]
    if (!doc) {
      log(`${email} niet gevonden, overgeslagen`)
      continue
    }
    if (Boolean(doc.onHome) === onHome) {
      log(`${doc.name}: staat al ${onHome ? 'aan' : 'uit'} op de homepage, niet gewijzigd`)
      continue
    }
    await payload.update({ collection: 'team', id: doc.id, data: { onHome }, req })
    log(`${doc.name}: ${onHome ? 'aan' : 'uit'} op de homepage`)
  }
}

export async function down({ payload }: MigrateDownArgs): Promise<void> {
  // Inhoud terugzetten gebeurt in het CMS; deze migratie verandert geen schema.
  payload.logger.info('[team home 2 dec] niets terug te draaien')
}
