/**
 * Google Consent Mode v2 en Tag Manager, als inline script bovenaan de <head>.
 *
 * Volgorde is belangrijk, niet omgooien:
 * 1. dataLayer en gtag aanmaken;
 * 2. consent 'default': alles 'denied' behalve security_storage;
 * 3. een eerder bewaarde keuze (cookie `cc_cookie` van vanilla-cookieconsent) direct als 'update' toepassen,
 *    zodat GA4 op de eerste pageview van een terugkerende bezoeker al de juiste status ziet;
 * 4. pas dan GTM laden.
 *
 * De banner zelf (src/components/Consent.tsx) stuurt bij een nieuwe keuze een 'update' en het event
 * `cookie_consent_update`. Geen Google Ads: de ad_*-signalen blijven altijd 'denied'.
 * Verhoog je `revision` in Consent.tsx, pas dan ook REVISION hieronder aan.
 */
const REVISION = 0

export function consentScript(gtmId: string | null): string {
  const gtm = gtmId
    ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`
    : ''

  return `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
try{var m=document.cookie.match(/(?:^|; )cc_cookie=([^;]*)/);if(m){var c=JSON.parse(decodeURIComponent(m[1]));if((c.revision||0)===${REVISION}&&c.categories&&c.categories.indexOf('analytics')>-1)gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
${gtm}`
}
