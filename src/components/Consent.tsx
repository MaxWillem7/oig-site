'use client'

import { useEffect } from 'react'
import * as CookieConsent from 'vanilla-cookieconsent'
import 'vanilla-cookieconsent/dist/cookieconsent.css'
import { nl } from './cookie-translations'

// dataLayer en gtag zet het consent-script in de <head> (src/lib/consent-script.ts) vóór GTM laadt.
// clarity bestaat alleen als GTM Clarity na toestemming heeft geladen.
declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: (...args: unknown[]) => void
    clarity?: (...args: unknown[]) => void
  }
}

function syncConsent(notifyGtm: boolean) {
  const analytics = CookieConsent.acceptedCategory('analytics') ? 'granted' : 'denied'

  // Geen Google Ads: de ad_*-signalen blijven altijd 'denied'.
  window.gtag?.('consent', 'update', {
    analytics_storage: analytics,
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })

  // Clarity leest Consent Mode ook zelf; dit is de expliciete Consent API voor als hij al geladen is.
  window.clarity?.('consentv2', { analytics_Storage: analytics, ad_Storage: 'denied' })

  // Alleen na een echte klik, zodat GTM tags kan afvuren op de pagina waar toestemming is gegeven
  if (notifyGtm) window.dataLayer?.push({ event: 'cookie_consent_update' })
}

let started = false

export function Consent() {
  useEffect(() => {
    if (started) return // React strict mode draait effects in dev twee keer
    started = true

    CookieConsent.run({
      // Verhoog bij een nieuwe categorie of dienst; pas dan ook REVISION in src/lib/consent-script.ts aan
      revision: 0,
      guiOptions: {
        consentModal: { layout: 'box', position: 'bottom left', equalWeightButtons: true },
        preferencesModal: { layout: 'box', equalWeightButtons: true },
      },
      categories: {
        necessary: { enabled: true, readOnly: true },
        analytics: { autoClear: { cookies: [{ name: /^_ga/ }, { name: /^_cl(ck|sk)$/ }] } },
      },
      onFirstConsent: () => syncConsent(true),
      onConsent: () => syncConsent(false),
      onChange: () => syncConsent(true),
      language: { default: 'nl', translations: { nl } },
    })
  }, [])

  return null
}

/** Opent de cookievoorkeuren opnieuw (footer, cookiebeleid). vanilla-cookieconsent pakt data-cc zelf op. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} data-cc="show-preferencesModal">
      Cookievoorkeuren
    </button>
  )
}
