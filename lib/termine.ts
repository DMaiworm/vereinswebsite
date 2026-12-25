import type { Mannschaft, TrainingSlot } from './api'

const MEHRZAHL: Record<string, string> = {
  Montag: 'montags', Dienstag: 'dienstags', Mittwoch: 'mittwochs', Donnerstag: 'donnerstags',
  Freitag: 'freitags', Samstag: 'samstags', Sonntag: 'sonntags',
}

const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export const wochentags = (tag: string) => gross(MEHRZAHL[tag] ?? tag)

/** Montag zuerst; das KlubHaus zählt ab Sonntag = 0. */
export const nachWoche = (a: Pick<TrainingSlot, 'wochentagNr' | 'startTime'>, b: Pick<TrainingSlot, 'wochentagNr' | 'startTime'>) =>
  ((a.wochentagNr + 6) % 7) - ((b.wochentagNr + 6) % 7) || a.startTime.localeCompare(b.startTime)

/** Schlüssel, nach dem Termine in Wochenfolge sortieren. */
export const sortierungVon = (s: Pick<TrainingSlot, 'wochentagNr' | 'startTime'>) => `${(s.wochentagNr + 6) % 7} ${s.startTime}`

const uhr = (zeit: string) => zeit.slice(0, 5).replace(/^0/, '')

export const zeitText = (tag: string, von: string, bis: string) => `${wochentags(tag)}, ${uhr(von)} bis ${uhr(bis)} Uhr`

/** Das KlubHaus liefert „Unbekannt“, wenn zu einem Termin keine Fläche hinterlegt ist. */
export const ortOder = (ort: string | null | undefined, ersatz: string) => {
  if (!ort || ort === 'Unbekannt') return ersatz
  return ort.endsWith('Mehrzweckhalle Görsroth') ? `${ort}, Panoramastraße 2` : ort
}

export const slotsVon = (m: Pick<Mannschaft, 'trainingSlots'> | undefined) => [...(m?.trainingSlots ?? [])].sort(nachWoche)

/** Fertige Zeilen wie „Montags, 20:00 bis 21:30 Uhr“; ohne gepflegte Zeit der Hinweis auf eine Anfrage. */
export function zeitenVon(m: Pick<Mannschaft, 'trainingSlots' | 'zeitraum'> | undefined): string[] {
  const zeiten = slotsVon(m).map(s => zeitText(s.wochentag, s.startTime, s.endTime))
  return zeiten.length > 0 ? zeiten : [m?.zeitraum ?? 'Termin auf Anfrage']
}
