import type { Translation } from 'vanilla-cookieconsent'

const headers = { name: 'Cookie', service: 'Dienst', duration: 'Bewaartermijn' }

// Geen marketingcategorie: OIG draait geen advertenties. Komt dat er wel, voeg dan de categorie `marketing` toe
// in Consent.tsx (met de ad_*-signalen), hier een sectie, en pas het cookiebeleid aan.
export const nl: Translation = {
  consentModal: {
    title: 'Cookies',
    description:
      'Noodzakelijke cookies zorgen dat de site werkt. Met uw toestemming gebruiken wij ook cookies voor statistieken (Google Analytics, Microsoft Clarity) om te zien hoe de site gebruikt wordt en hem te verbeteren.',
    acceptAllBtn: 'Alles accepteren',
    acceptNecessaryBtn: 'Alleen noodzakelijk',
    showPreferencesBtn: 'Voorkeuren instellen',
    footer: '<a href="/juridisch/cookiebeleid/">Cookiebeleid</a> <a href="/juridisch/privacy-beleid/">Privacybeleid</a>',
  },
  preferencesModal: {
    title: 'Cookievoorkeuren',
    acceptAllBtn: 'Alles accepteren',
    acceptNecessaryBtn: 'Alleen noodzakelijk',
    savePreferencesBtn: 'Keuze opslaan',
    closeIconLabel: 'Sluiten',
    sections: [
      {
        title: 'Noodzakelijk',
        description: 'Nodig om de site te laten werken en uw cookiekeuze te onthouden. Altijd aan.',
        linkedCategory: 'necessary',
        cookieTable: {
          headers,
          body: [{ name: 'cc_cookie', service: 'Deze website', duration: '6 maanden' }],
        },
      },
      {
        title: 'Statistieken',
        description: "Laat ons zien welke pagina's bezocht worden en waar bezoekers vastlopen.",
        linkedCategory: 'analytics',
        cookieTable: {
          headers,
          body: [
            { name: '_ga, _ga_*', service: 'Google Analytics', duration: '2 jaar' },
            { name: '_clck', service: 'Microsoft Clarity', duration: '1 jaar' },
            { name: '_clsk', service: 'Microsoft Clarity', duration: '1 dag' },
          ],
        },
      },
      {
        title: 'Meer informatie',
        description: 'Lees ons <a href="/juridisch/cookiebeleid/">cookiebeleid</a> voor alle details.',
      },
    ],
  },
}
