import type { Trainer } from './api'
import { LEITUNG_OHNE_KONTO } from './leitungOhneKonto'
import { portrait } from './portraits'
import { bild } from './seite'

/** Übergang: Personen aus `leitungOhneKonto.ts`. Porträt kommt aus `public/bilder/personen`. */
function person(name: string, bio: string | null = null, isPrimary = true): Trainer {
  const [vorname, ...rest] = name.split(' ')
  const foto = portrait(name)
  return { id: `website-${name}`, vorname, nachname: rest.join(' '), email: null, telefon: null, bio, fotoUrl: foto ? bild(foto) : null, isPrimary }
}

/** KlubHaus-Eintrag mit Vereinsporträt; Platzhaltertexte („Lorem ipsum“) werden nicht gezeigt. */
export function mitPortrait(t: Trainer): Trainer {
  const foto = portrait(`${t.vorname} ${t.nachname}`)
  return { ...t, fotoUrl: foto ? bild(foto) : t.fotoUrl, bio: t.bio && !/lorem ipsum/i.test(t.bio) ? t.bio : null }
}

/** Wer eine Gruppe leitet: aus dem KlubHaus, sonst aus der Übergangsliste. */
export function trainerVon(slug: string, trainer: Trainer[] | undefined): Trainer[] {
  if (trainer?.length) return trainer.map(mitPortrait)
  return (LEITUNG_OHNE_KONTO[slug] ?? []).map(l => ({ ...person(l.name, l.text || null), rolle: l.rolle ?? null }))
}
