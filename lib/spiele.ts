import type { Spielergebnis, Spielplan, TeamProfile } from './api'

export interface ErgebnisZeile { heim: string; gast: string; score: string; datum: string }
export interface SpielZeile { datum: string; tag: string; uhrzeit: string | null; typ: string; paarung: string; ort: string; iso: string }

const TAGE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']

const kurz = (iso: string) => { const [, m, t] = iso.split('-'); return `${t}.${m}.` }
const wochentag = (iso: string) => { const [j, m, t] = iso.split('-').map(Number); return TAGE[new Date(Date.UTC(j, m - 1, t)).getUTCDay()] }

/** `toreHeimisch` sind im KlubHaus die Tore der eigenen Mannschaft; angezeigt wird Heim : Gast. */
export function ergebnisse(team: TeamProfile, eigen: string, anzahl: number): ErgebnisZeile[] {
  return team.ergebnisse
    .filter((e): e is Spielergebnis & { toreHeimisch: number; toreGegner: number } => e.toreHeimisch != null && e.toreGegner != null)
    .slice(0, anzahl)
    .map(e => e.istHeimspiel
      ? { heim: eigen, gast: e.gegner, score: `${e.toreHeimisch}:${e.toreGegner}`, datum: kurz(e.datum) }
      : { heim: e.gegner, gast: eigen, score: `${e.toreGegner}:${e.toreHeimisch}`, datum: kurz(e.datum) })
}

export function naechsteSpiele(team: TeamProfile, eigen: string, anzahl: number, heute = new Date().toISOString().slice(0, 10)): SpielZeile[] {
  return team.spielplan
    .filter((s: Spielplan) => s.datum >= heute)
    .slice(0, anzahl)
    .map(s => ({
      iso: s.datum, datum: kurz(s.datum), tag: wochentag(s.datum),
      uhrzeit: s.uhrzeit ? `${s.uhrzeit.slice(0, 5)} Uhr` : null,
      typ: /freundschaft/i.test(s.wettbewerb ?? '') ? `Testspiel, ${s.istHeimspiel ? 'zu Hause' : 'auswärts'}` : s.istHeimspiel ? 'Heimspiel' : 'Auswärtsspiel',
      paarung: s.istHeimspiel ? `${eigen} gegen ${s.gegner}` : `${s.gegner} gegen ${eigen}`,
      ort: s.ort ?? (s.istHeimspiel ? 'Biogrund Sportpark' : 'auswärts'),
    }))
}

export const MANNSCHAFT_ID = {
  erste: '6d2244d9-06dc-4bb5-ad92-44774c216780',
  zweite: 'dbc1345f-3473-4ff6-94fd-7d0b44e0d89f',
} as const
