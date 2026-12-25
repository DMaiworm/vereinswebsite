import type { Trainer } from './api'
import { portrait } from './portraits'
import { bild } from './seite'

/** Trainer, die im KlubHaus noch fehlen. Porträt kommt aus `public/bilder/personen`. */
export function person(name: string, bio: string | null = null, isPrimary = true): Trainer {
  const [vorname, ...rest] = name.split(' ')
  const foto = portrait(name)
  return { id: `website-${name}`, vorname, nachname: rest.join(' '), email: null, telefon: null, bio, fotoUrl: foto ? bild(foto) : null, isPrimary }
}

/** KlubHaus-Eintrag mit Vereinsporträt; Platzhaltertexte („Lorem ipsum“) werden nicht gezeigt. */
export function mitPortrait(t: Trainer): Trainer {
  const foto = portrait(`${t.vorname} ${t.nachname}`)
  return { ...t, fotoUrl: foto ? bild(foto) : t.fotoUrl, bio: t.bio && !/lorem ipsum/i.test(t.bio) ? t.bio : null }
}
