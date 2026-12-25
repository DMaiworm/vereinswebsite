/**
 * Feste Angaben zum Verein. Quellen: Impressum auf www.sg-huenstetten.de (abgerufen 25.12.2026),
 * Satzung vom 31.03.2023 (Gründungsjahr § 1, Vertretung § 11) und das Beitragsblatt des Vereins.
 */
export const VEREIN = {
  name: 'Sportgemeinschaft Hünstetten e. V.',
  strasse: 'Poststraße 1',
  ort: '65510 Hünstetten-Görsroth',
  gruendungsjahr: 1947,
  register: 'VR 4982',
  gericht: 'Amtsgericht Wiesbaden',
  email: 'vorstand@sg-huenstetten.de',
  emailMitglieder: 'mitgliederverwaltung@sg-huenstetten.de',
  emailDatenschutz: 'datenschutz@sg-huenstetten.de',
  antragOnline: 'https://verein.dfbnet.org/mitgliedsantrag.php?verein=sg-huenstetten-de',
  shop: 'https://sghuenstetten.sportgoettert.de',
} as const

/** Monatsbeiträge in Euro laut `public/dokumente/mitgliedsbeitraege.pdf`. */
export const BEITRAEGE = [
  { name: 'Erwachsene', euro: 10, hinweis: null },
  { name: 'Kinder und Jugendliche', euro: 7, hinweis: 'Bis 18 Jahre' },
  { name: 'Familie', euro: 16, hinweis: 'Ab 3 Personen. Kinder in Ausbildung bis zum 23. Lebensjahr.' },
  { name: 'Passiv', euro: 5, hinweis: null },
] as const

export const DOKUMENTE = {
  satzung: { titel: 'Satzung', stand: 'Stand 31.03.2023', pfad: '/dokumente/satzung-2023.pdf' },
  datenschutzordnung: { titel: 'Datenschutzordnung', stand: 'Stand Februar 2023', pfad: '/dokumente/datenschutzordnung-2023.pdf' },
  beitraege: { titel: 'Mitgliedsbeiträge', stand: 'Übersicht des Vereins', pfad: '/dokumente/mitgliedsbeitraege.pdf' },
} as const

/**
 * Vorstand und Abteilungsleitungen (Stand 25.12.2026). Im KlubHaus sind noch nicht alle erfasst;
 * sobald sie es sind, kann diese Liste entfallen und die Seite liest nur noch `public-vorstand`.
 */
export const VORSTAND = [
  { name: 'Daniel Maiworm', amt: '1. Vorsitzender' },
  { name: 'Armin Faust', amt: '2. Vorsitzender' },
  { name: 'Rainer Frankenbach', amt: 'Hauptkassierer' },
  { name: 'Sven Theelen', amt: 'Schriftführer' },
  { name: 'Till Kehrein', amt: 'Öffentlichkeitsarbeit' },
] as const

export const ABTEILUNGSLEITUNG = [
  { name: 'Norman Eby', amt: 'Badminton' },
  { name: 'Hans Jung', amt: 'Fußball' },
  { name: 'Thorge Loh', amt: 'Leichtathletik' },
  { name: 'Michael Larisch', amt: 'Tischtennis' },
] as const
