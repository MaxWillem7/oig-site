/** Stuurt een melding via Postmark. Zonder POSTMARK_SERVER_TOKEN: niets versturen, status teruggeven. */
export async function sendNotification(opts: {
  to: string[]
  subject: string
  text: string
  replyTo?: string
}): Promise<string> {
  const token = process.env.POSTMARK_SERVER_TOKEN
  if (!token) return 'niet verstuurd: POSTMARK_SERVER_TOKEN ontbreekt'
  if (opts.to.length === 0) return 'niet verstuurd: geen ontvanger ingesteld'
  try {
    const res = await fetch('https://api.postmarkapp.com/email', {
      method: 'POST',
      headers: {
        'X-Postmark-Server-Token': token,
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        From: process.env.POSTMARK_FROM || 'Onderwijs Inkoop Groep <info@onderwijsinkoopgroep.nl>',
        To: opts.to.join(', '),
        Subject: opts.subject,
        TextBody: opts.text,
        ReplyTo: opts.replyTo,
        MessageStream: process.env.POSTMARK_MESSAGE_STREAM || 'outbound',
      }),
    })
    const body = (await res.json().catch(() => null)) as { ErrorCode?: number; Message?: string } | null
    if (!res.ok || (body?.ErrorCode ?? 0) !== 0) {
      return `fout ${res.status}${body?.ErrorCode ? ` (code ${body.ErrorCode})` : ''}: ${(body?.Message ?? '').slice(0, 200)}`
    }
    return `verstuurd naar ${opts.to.join(', ')}`
  } catch (e) {
    return `fout: ${(e as Error).message}`
  }
}

export const splitRecipients = (value?: string | null): string[] =>
  (value ?? '')
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter((s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s))
