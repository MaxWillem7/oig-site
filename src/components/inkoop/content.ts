/**
 * Vaste inhoud van de pagina's Ondersteuning bij inkoop en Inkoopsegmenten.
 * Bronnen per regel: docs/bronnen/ondersteuning-inkoop.md en docs/bronnen/inkoopsegmenten.md.
 */

export const INKOOP_PATH = '/dienst/ondersteuning-inkoop/'
export const SEGMENTEN_PATH = '/dienst/ondersteuning-inkoop/inkoopsegmenten/'

export type Segment = {
  /** Anker op de pagina Inkoopsegmenten */
  id: string
  name: string
  text: string
  link?: { href: string; label: string }
}

/**
 * De 25 segmenten in de volgorde die de klant opgaf (feedback november 2026).
 * Bestaande ankers zijn behouden waar het segment overeenkomt; er kan van buiten naar gelinkt worden.
 */
export const segments: Segment[] = [
  {
    id: 'administratiekantoor',
    name: 'Administratiekantoor',
    text: 'Een administratiekantoor is meer dan een leverancier: het is een partner die u ondersteunt en begeleidt. Dienstverlening en kosten gaan daarbij hand in hand.',
  },
  {
    id: 'afval',
    name: 'Afvalverwijdering',
    text: 'Wij hebben afspraken met de grote afvalverwerkers van Nederland. Of u nu rolcontainers of ondergrondse afvalcontainers gebruikt, wij helpen u bij het afsluiten van de scherpste deal.',
  },
  {
    id: 'arbodienstverlening',
    name: 'Arbodienstverlening',
    text: 'Een arbodienst kan een belangrijke bijdrage leveren aan een veiligere en gezondere werkomgeving. Wij helpen u graag bij het vinden van de juiste partij.',
  },
  {
    id: 'beveiliging',
    name: 'Beveiliging object',
    text: 'Beveiliging van uw gebouwen kan ongemerkt onnodig hoge kosten met zich meebrengen. Een scan geeft inzicht in uw situatie.',
  },
  {
    id: 'bhv-cursus',
    name: 'BHV-cursus',
    text: 'Wij helpen u aan een passende partij voor de BHV-cursussen van uw medewerkers, tegen een scherp tarief.',
  },
  {
    id: 'brandbeveiliging',
    name: 'Controle brand- en blusmiddelen',
    text: 'De controle van uw blusmiddelen komt elk jaar terug. Wij hebben contacten met meerdere landelijke en lokale bedrijven.',
  },
  {
    id: 'speellokaal',
    name: 'Controle speellokaal',
    text: 'Veilige gymmaterialen in gym- en speellokalen zijn een voorwaarde om zorgeloos te bewegen. Onze partners voeren vakkundige inspecties uit en adviseren over onderhoud en reparaties.',
  },
  {
    id: 'speelpleinen',
    name: 'Controle speelplein',
    text: 'Veilige speeltoestellen op het schoolplein zijn een voorwaarde om zorgeloos te spelen. Onze partners voeren vakkundige inspecties uit en adviseren over onderhoud en reparaties.',
  },
  {
    id: 'energie',
    name: 'Energie',
    text: '"Geef Scholen Energie" is ons inkoopcollectief voor energie: een zeer scherp tarief, zonder dat u zich voor meerdere jaren hoeft vast te leggen.',
  },
  {
    id: 'automatisering',
    name: 'ICT-hardware',
    text: 'Nieuwe hardware voor uw school nodig? Wij helpen u aan de beste offerte. Heeft u al een offerte? Stuur hem door, dan onderhandelen wij hem verder voor u uit.',
  },
  {
    id: 'ict',
    name: 'ICT-netwerkbeheer',
    text: 'Wij helpen u graag met de inkoop van al uw ICT-diensten, waaronder het beheer van uw netwerk.',
  },
  {
    id: 'koffie-en-thee',
    name: 'Koffie- en theefaciliteiten',
    text: 'Wij helpen u aan een passende partij voor koffie- en theefaciliteiten op uw school, tegen een scherp tarief.',
  },
  {
    id: 'kopieerapparatuur',
    name: 'Kopieermachines',
    text: 'Wij delen graag onze inzichten op het gebied van kopieercontracten, zodat u verborgen kosten voorkomt.',
    link: { href: '/lp/kopieerapparaat/', label: 'Whitepaper kopieerapparatuur' },
  },
  {
    id: 'leasefiets',
    name: 'Leasefiets',
    text: 'Met een leasefiets biedt u uw medewerkers een duurzaam en gezond alternatief voor woon-werkverkeer, buiten de werkkostenregeling.',
    link: { href: '/fietsplan-onderwijs/', label: 'Fietsplan in het onderwijs' },
  },
  {
    id: 'ledverlichting',
    name: 'Ledverlichting',
    text: 'Met ledverlichting kunt u tot 70% besparen op uw energieverbruik, met een terugverdientijd van gemiddeld 3 jaar.',
  },
  {
    id: 'leermiddelen',
    name: 'Leermiddelen',
    text: 'Wij hebben veel expertise en een netwerk opgebouwd in de inkoop van het onderwijsleerpakket. Ook bij de grote leveranciers ontvangt u via de OIG de scherpste tarieven.',
  },
  {
    id: 'meubilair',
    name: 'Meubilair',
    text: 'Via ons dynamisch aankoopsysteem kiest u rechtmatig en efficiënt nieuw schoolmeubilair, op basis van een meubilairplan dat wij vooraf samen met u opstellen.',
    link: { href: '#schoolmeubilair', label: 'Meer over schoolmeubilair' },
  },
  {
    id: 'papier',
    name: 'Papier',
    text: 'Het juiste papier. Altijd op voorraad en scherp geprijsd.',
    link: { href: 'https://onderwijspapier.nl/', label: 'Naar onderwijspapier.nl' },
  },
  {
    id: 'sanitair',
    name: 'Sanitaire middelen',
    text: 'Hygiënisch en fris sanitair is voor veel ouders belangrijk. Wij helpen u aan schone toiletruimtes tegen een laag tarief.',
  },
  {
    id: 'schoonmaak',
    name: 'Schoonmaakbedrijf',
    text: 'Een schone school is een visitekaartje voor bezoekers. Wij geven u inzicht in de kosten en weten de weg naar kwalitatief goede bedrijven.',
    link: { href: '/lp/schoonmaak/', label: 'Whitepaper schoonmaak' },
  },
  {
    id: 'subsidies',
    name: 'Subsidies',
    text: 'Via onze Subsidiedesk helpen wij u bij het vinden, aanvragen en verantwoorden van subsidies voor uw organisatie.',
    link: { href: '/dienst/subsidiedesk/', label: 'Naar de Subsidiedesk' },
  },
  {
    id: 'telefonie',
    name: 'Telefonie',
    text: 'Wij helpen u aan een passende partij voor telefonie, tegen een scherp tarief.',
  },
  {
    id: 'wga-scan',
    name: 'WGA-scan',
    text: 'Met de WGA-scan van onze Premiedesk sporen wij onjuistheden in uw Whk-beschikking op die leiden tot een onnodig hoge WGA-premie.',
    link: { href: '/dienst/premiedesk/', label: 'Naar de Premiedesk' },
  },
  {
    id: 'zonnepanelen',
    name: 'Zonnepanelen',
    text: 'Wij helpen u aan een passende partij voor zonnepanelen op uw schoolgebouw, tegen een scherp tarief.',
  },
  {
    id: 'zw-premie',
    name: 'ZW-premie',
    text: 'Onze Premiedesk helpt u grip te krijgen op de ZW-premie en onnodige opslagen na uitval van ex-medewerkers.',
    link: { href: '/dienst/premiedesk/', label: 'Naar de Premiedesk' },
  },
]

/**
 * Gemiddelde besparing per segment, letterlijk overgenomen uit de afbeelding
 * screenshot-2025-05-12-at-14.00.45.png op de live pagina /inkoopbeleid/.
 */
export const savings: { name: string; pct: number }[] = [
  { name: 'Kopieerapparaten', pct: 59 },
  { name: 'Sanitaire middelen', pct: 46 },
  { name: 'BHV', pct: 41 },
  { name: 'Afvalverwijdering', pct: 39 },
  { name: 'Controle speellokaal / gymzaal', pct: 37 },
  { name: 'Controle speeltoestellen plein', pct: 35 },
  { name: 'Beveiliging gebouw', pct: 33 },
  { name: 'Koffie- en theefaciliteiten', pct: 32 },
  { name: 'Papier', pct: 25 },
  { name: 'Brandbeveiliging', pct: 24 },
  { name: 'Energie', pct: 20 },
  { name: 'Schoonmaak', pct: 19 },
  { name: 'Arbodienst', pct: 16 },
  { name: 'Administratiekantoor', pct: 14 },
  { name: 'ICT en automatisering', pct: 11 },
  { name: 'Onderwijs leerpakket', pct: 9 },
]
