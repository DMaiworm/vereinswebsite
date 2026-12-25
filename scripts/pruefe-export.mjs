// Bricht den Bau ab, wenn die fertige Website fremde Bildserver oder bekannte Platzhalter enthält.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const WURZEL = process.argv[2] ?? 'out'
const VERBOTEN = [
  /lh3\.googleusercontent/, /transparenttextures/, /upload\.wikimedia/, /fonts\.(googleapis|gstatic)/, /images\.unsplash/, /placehold\.co/,
  /ROSENBAUM/, /Bäckerei Müller/, /SEIT 1944/i, /Seite folgt/, /href="#"/, /Lorem ipsum/i, /teststein/i,
]

// Kann aus gepflegten Texten im KlubHaus stammen und hält den Bau deshalb nicht auf.
const HINWEISE = [/80 Jahre/]

const alle = (o) => readdirSync(o, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? alle(join(o, e.name)) : [join(o, e.name)]))
const dateien = alle(WURZEL).filter((d) => /\.(html|css|js)$/.test(d))
const basis = process.env.NEXT_PUBLIC_BASE_PATH ?? '/vereinswebsite'
const BILDSERVER = 'https://zqjheewhgrmcwzjurjlg.supabase.co/'
const funde = []
let seiten = 0

for (const datei of dateien) {
  const text = readFileSync(datei, 'utf8')
  for (const muster of VERBOTEN) {
    if (datei.endsWith('.js') && !/\\\.|ROSENBAUM/.test(muster.source)) continue
    if (muster.test(text)) funde.push(`${datei}: ${muster}`)
  }
  if (!datei.endsWith('.html')) continue
  seiten++
  for (const [, src] of text.matchAll(/<img [^>]*?src="([^"]+)"/g)) {
    if (src.startsWith('data:') || src.startsWith(BILDSERVER)) continue
    if (!src.startsWith(`${basis}/`)) funde.push(`${datei}: fremdes Bild ${src}`)
    else if (!existsSync(join(WURZEL, decodeURIComponent(src.slice(basis.length))))) funde.push(`${datei}: Bild fehlt ${src}`)
  }
  const ids = [...text.replace(/<script[\s\S]*?<\/script>/g, '').matchAll(/ id="([^"]+)"/g)].map((t) => t[1])
  for (const id of ids.filter((id, i) => ids.indexOf(id) !== i)) funde.push(`${datei}: id doppelt ${id}`)
  const gesperrt = text.includes('content="noindex')
  if (!datei.endsWith('404.html') && !datei.includes('_not-found') && gesperrt === (process.env.NEXT_PUBLIC_INDEX === '1')) funde.push(`${datei}: Suchmaschinen-Sperre passt nicht`)
  for (const muster of HINWEISE) if (muster.test(text)) console.warn(`Bitte im KlubHaus prüfen: ${datei} enthält ${muster}`)
  for (const [, ziel] of text.matchAll(/<a [^>]*?href="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(ziel)) continue
    const [pfad, anker] = ziel.split('#')
    let seite = datei
    if (pfad) {
      if (!pfad.startsWith(`${basis}/`)) { funde.push(`${datei}: Link ohne Basis-Pfad ${ziel}`); continue }
      const lokal = join(WURZEL, decodeURIComponent(pfad.slice(basis.length)))
      seite = /\.\w+$/.test(lokal) ? lokal : join(lokal, 'index.html')
      if (!existsSync(seite)) { funde.push(`${datei}: toter Link ${ziel}`); continue }
    }
    if (anker && !readFileSync(seite, 'utf8').includes(`id="${anker}"`)) funde.push(`${datei}: Anker fehlt ${ziel}`)
  }
}
// S-1391/AC-7: Verein, Abteilungen und Kurse kommen über den Slug. Datenbank-Kennungen gehören nicht in den Quelltext.
for (const ordner of ['app', 'components', 'lib']) {
  for (const datei of alle(ordner)) {
    if (/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i.test(readFileSync(datei, 'utf8'))) funde.push(`${datei}: Datenbank-Kennung im Quelltext`)
  }
}
// S-1392/AC-4: Zeiten und Leitungen pflegt das KlubHaus. Namen ohne Konto stehen bis dahin nur in der Übergangsliste.
const UEBERGANG = join('lib', 'leitungOhneKonto.ts')
const NAMEN = [...readFileSync(UEBERGANG, 'utf8').matchAll(/name: '([^']+)'/g)].flatMap(([, n]) => n.split(' und '))
for (const ordner of ['app', 'components', 'lib']) {
  for (const datei of alle(ordner)) {
    if (datei === UEBERGANG) continue
    const text = readFileSync(datei, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    if (/\d{1,2}:\d{2} (bis|Uhr)/.test(text)) funde.push(`${datei}: Uhrzeit im Quelltext`)
    // Mitgliederverwaltung ist ein Amt, die Chronik nennt ihre Quelle: beides keine Gruppenleitung.
    if (/mitgliedschaft|geschichte/.test(datei)) continue
    for (const name of NAMEN) if (text.includes(name)) funde.push(`${datei}: ${name} im Quelltext`)
  }
}
if (seiten === 0) funde.push(`Keine Seiten in ${WURZEL}`)
if (funde.length > 0) { console.error([...new Set(funde)].join('\n')); process.exit(1) }
console.log(`Export geprüft: ${seiten} Seiten, keine Platzhalter, keine toten Links.`)
