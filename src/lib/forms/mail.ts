import type { EmailAdapter } from 'payload'

const DEFAULT_FROM = 'Onderwijs Inkoop Groep <info@onderwijsinkoopgroep.nl>'
const fromAddress = () => process.env.POSTMARK_FROM || DEFAULT_FROM

type Adres = string | { name?: string; address: string }
const adres = (a: Adres) => (typeof a === 'string' ? a : a.name ? `"${a.name}" <${a.address}>` : a.address)
const adressen = (a?: Adres | Adres[] | null) =>
  a == null ? undefined : (Array.isArray(a) ? a : [a]).map(adres).join(', ') || undefined

/** Verstuurt één mail via Postmark. Gooit een fout als dat niet lukt. */
async function postmark(msg: {
  from?: string
  to: string
  cc?: string
  bcc?: string
  subject: string
  text?: string
  html?: string
  replyTo?: string
}): Promise<void> {
  const token = process.env.POSTMARK_SERVER_TOKEN
  if (!token) throw new Error('POSTMARK_SERVER_TOKEN ontbreekt')
  const res = await fetch('https://api.postmarkapp.com/email', {
    method: 'POST',
    headers: {
      'X-Postmark-Server-Token': token,
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      From: msg.from || fromAddress(),
      To: msg.to,
      Cc: msg.cc,
      Bcc: msg.bcc,
      Subject: msg.subject,
      TextBody: msg.text,
      HtmlBody: msg.html,
      ReplyTo: msg.replyTo,
      MessageStream: process.env.POSTMARK_MESSAGE_STREAM || 'outbound',
    }),
  })
  const body = (await res.json().catch(() => null)) as { ErrorCode?: number; Message?: string } | null
  if (!res.ok || (body?.ErrorCode ?? 0) !== 0) {
    throw new Error(`fout ${res.status}${body?.ErrorCode ? ` (code ${body.ErrorCode})` : ''}: ${(body?.Message ?? '').slice(0, 200)}`)
  }
}

/** Stuurt een melding via Postmark. Zonder POSTMARK_SERVER_TOKEN: niets versturen, status teruggeven. */
export async function sendNotification(opts: {
  to: string[]
  subject: string
  text: string
  replyTo?: string
}): Promise<string> {
  if (!process.env.POSTMARK_SERVER_TOKEN) return 'niet verstuurd: POSTMARK_SERVER_TOKEN ontbreekt'
  if (opts.to.length === 0) return 'niet verstuurd: geen ontvanger ingesteld'
  try {
    await postmark({ to: opts.to.join(', '), subject: opts.subject, text: opts.text, replyTo: opts.replyTo })
    return `verstuurd naar ${opts.to.join(', ')}`
  } catch (e) {
    const m = (e as Error).message
    return m.startsWith('fout') ? m : `fout: ${m}`
  }
}

/** E-mailadapter voor Payload zelf (o.a. "Wachtwoord vergeten?"), ook via Postmark. */
export const postmarkAdapter: EmailAdapter = () => {
  const m = fromAddress().match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/)
  return {
    name: 'postmark',
    defaultFromName: m?.[1] || 'Onderwijs Inkoop Groep',
    defaultFromAddress: m?.[2] || fromAddress(),
    sendEmail: async (message) => {
      await postmark({
        from: adressen(message.from as Adres),
        to: adressen(message.to as Adres | Adres[]) ?? '',
        cc: adressen(message.cc as Adres | Adres[]),
        bcc: adressen(message.bcc as Adres | Adres[]),
        subject: String(message.subject ?? ''),
        text: typeof message.text === 'string' ? message.text : undefined,
        html: typeof message.html === 'string' ? message.html : undefined,
        replyTo: adressen(message.replyTo as Adres | Adres[]),
      })
    },
  }
}

export const splitRecipients = (value?: string | null): string[] =>
  (value ?? '')
    .split(/[,;\s]+/)
    .map((s) => s.trim())
    .filter((s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s))
