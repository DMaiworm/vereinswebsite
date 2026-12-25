import { fetchTeam, type TeamProfile } from './api'
import { LEITUNG_OHNE_KONTO } from './leitungOhneKonto'
import { portrait } from './portraits'
import { bild } from './seite'
import { ortOder, slotsVon, zeitText } from './termine'

/** Alles, was eine Kursseite zeigt. Fehlt ein Teil im KlubHaus, ist er `null` und der Abschnitt entfällt. */
export interface Kursansicht {
  name: string
  kurz: string
  badge: string | null
  satz: string
  teaser: string
  knoepfe: { primaer: string; sekundaer: string }
  termine: { label?: string; zeiten: string[]; ort: string }[]
  mitbringen: string | null
  mitbringenIcon?: string
  fuerWen: { titel: string; absaetze: string[]; punkte: string[] } | null
  schwerpunkte: { titel: string; liste: { icon: string; title: string; description: string }[] }
  ablauf: { spruch: string | null; absaetze: string[]; tipp: string | null } | null
  leitung: { name: string; rolle: string; text: string; themen: string[]; foto: string | null }[]
  schluss: { titel: string; text: string } | null
  bilder: { hero: Foto | null; mitte: Foto | null; ablauf: Foto | null }
}
interface Foto { src: string; alt: string }

const absaetze = (text: string | null | undefined) => (text ?? '').split(/\n\s*\n/).map(a => a.trim()).filter(Boolean)
const foto = (src: string | null | undefined, alt: string | null | undefined): Foto | null => (src ? { src, alt: alt ?? '' } : null)

/** Übergang: Porträts, die noch nicht im KlubHaus liegen. Entfällt mit lib/portraits.ts. */
const altesPortrait = (name: string) => { const p = portrait(name); return p ? bild(p) : null }

function termineAus(t: TeamProfile): Kursansicht['termine'] {
  const gruppen = new Map<string, Kursansicht['termine'][number]>()
  for (const s of slotsVon(t)) {
    const g = gruppen.get(s.gruppe ?? '') ?? { label: s.gruppe ?? undefined, zeiten: [], ort: ortOder(s.ort, t.kursort ?? '') }
    g.zeiten.push(zeitText(s.wochentag, s.startTime, s.endTime))
    gruppen.set(s.gruppe ?? '', g)
  }
  const liste = gruppen.size > 0 ? [...gruppen.values()] : [{ zeiten: ['Termin auf Anfrage'], ort: ortOder(t.kursort, '') }]
  return liste.map(g => ({ ...g, zeiten: [...g.zeiten, ...(t.zeitraum ? [t.zeitraum] : [])] }))
}

type Kursleitung = Kursansicht['leitung'][number]

export function leitungVon(t: { slug?: string | null; trainer: TeamProfile['trainer'] }): Kursleitung[] {
  if (t.trainer.length === 0) return (LEITUNG_OHNE_KONTO[t.slug ?? ''] ?? []).map(l => ({ ...l, rolle: 'Kursleitung', foto: altesPortrait(l.name) }))
  return t.trainer.map(p => {
    const name = `${p.vorname} ${p.nachname}`
    return { name, rolle: p.rolle ?? 'Kursleitung', text: p.bio ?? '', themen: p.themen ?? [], foto: p.fotoUrl ?? altesPortrait(name) }
  })
}

export async function kursansicht(slug: string): Promise<Kursansicht> {
  const t = await fetchTeam(slug)
  const text = absaetze(t.description)
  const ablauf = absaetze(t.ablauf.text)
  return {
    name: t.name,
    kurz: t.shortName ?? t.name,
    badge: t.badge,
    satz: t.motto ?? t.name,
    teaser: t.kurztext ?? '',
    knoepfe: { primaer: t.heroCta.primaer ?? 'Ich will es ausprobieren', sekundaer: t.heroCta.sekundaer ?? 'Zeit und Ort' },
    termine: termineAus(t),
    mitbringen: t.mitbringsel,
    mitbringenIcon: t.mitbringselIcon ?? undefined,
    fuerWen: text.length > 0 ? { titel: t.beschreibungTitel ?? t.name, absaetze: text, punkte: t.punkte } : null,
    schwerpunkte: { titel: t.schwerpunkteTitel ?? 'Das erwartet dich', liste: t.schwerpunkte.map(s => ({ icon: s.icon ?? 'favorite', title: s.titel, description: s.text ?? '' })) },
    ablauf: ablauf.length > 0 ? { spruch: t.ablauf.zitat, absaetze: ablauf, tipp: t.ablauf.tipp } : null,
    leitung: leitungVon(t),
    schluss: t.schluss.titel ? { titel: t.schluss.titel, text: t.schluss.text ?? '' } : null,
    bilder: { hero: foto(t.photoUrl, t.photoAlt), mitte: foto(t.galerie?.[0]?.fotoUrl, t.galerie?.[0]?.fotoAlt), ablauf: foto(t.galerie?.[1]?.fotoUrl, t.galerie?.[1]?.fotoAlt) },
  }
}
