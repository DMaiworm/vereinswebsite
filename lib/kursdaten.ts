import { fetchAbteilung, type Mannschaft } from './api'
import { ABTEILUNG_ID, type Kurs, type KursGruppe, type Leitung } from './kurse'
import { ortOder, slotsVon, zeitText } from './termine'

export interface Termin { text: string; tag: string; zeit: string; sortierung: string }

const TAGE = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag']

const termin = (tag: string, von: string, bis: string): Termin => ({
  text: zeitText(tag, von, bis),
  tag,
  zeit: `${von.slice(0, 5)} bis ${bis.slice(0, 5)} Uhr`,
  sortierung: `${TAGE.indexOf(tag)} ${von}`,
})

/** Mannschaften, aus denen der Kurs seine Termine bezieht (Yoga ist im KlubHaus noch eine eigene Abteilung). */
export async function mannschaftenFuer(k: Kurs): Promise<Mannschaft[]> {
  if (!k.gruppen.some(g => g.teamId)) return []
  const ids = k.slug === 'yoga' ? [ABTEILUNG_ID.gesundheitssport, ABTEILUNG_ID.yoga]
    : [k.abteilung === 'fitness' ? ABTEILUNG_ID.fitness : ABTEILUNG_ID.gesundheitssport]
  return (await Promise.all(ids.map(fetchAbteilung))).flatMap(a => a.mannschaften)
}

export function termineDer(g: KursGruppe, mannschaften: Mannschaft[]): { zeiten: Termin[]; ort: string } {
  const slots = slotsVon(mannschaften.find(m => m.id === g.teamId))
  if (slots.length > 0) {
    return { zeiten: slots.map(s => termin(s.wochentag, s.startTime, s.endTime)), ort: ortOder(slots[0].ort, g.ort) }
  }
  if (g.zeit) return { zeiten: [termin(g.zeit.tag, g.zeit.von, g.zeit.bis)], ort: g.ort }
  return { zeiten: [{ text: 'Termin auf Anfrage', tag: 'Auf Anfrage', zeit: '', sortierung: '9' }], ort: g.ort }
}

/** Wer im KlubHaus als Leitung steht, geht vor; der Text kommt aus lib/kurse.ts, wenn die Person dort bekannt ist. */
export function leitungDer(k: Kurs, mannschaften: Mannschaft[]): Leitung[] {
  const trainer = k.gruppen.flatMap(g => mannschaften.find(m => m.id === g.teamId)?.trainer ?? [])
  const namen = [...new Set(trainer.map(t => `${t.vorname} ${t.nachname}`))]
  if (namen.length === 0) return k.leitung
  return namen.map(name => k.leitung.find(l => l.name === name)
    ?? { name, text: trainer.find(t => `${t.vorname} ${t.nachname}` === name)?.bio ?? '', themen: [] })
}
