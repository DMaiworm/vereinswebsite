/**
 * Lädt die benutzten Material Symbols als kleine lokale Schrift nach app/fonts/symbole.woff2,
 * damit die Website beim Besuch keinen Google-Server anspricht.
 * Aufruf nach `npm run build`, sobald ein neues Symbol dazugekommen ist: node scripts/hole-symbole.mjs
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const dateien = (ordner, endung) => readdirSync(ordner).flatMap(n => {
  const p = join(ordner, n)
  return statSync(p).isDirectory() ? dateien(p, endung) : p.endsWith(endung) ? [p] : []
})
const namen = new Set()
for (const p of dateien('out', '.html'))
  for (const m of readFileSync(p, 'utf8').matchAll(/material-symbols-outlined[^>]*>\s*([a-z][a-z0-9_]+)\s*</g)) namen.add(m[1])
// Symbole, die erst nach einem Klick erscheinen, stehen nur im Quelltext.
for (const p of [...dateien('app', '.tsx'), ...dateien('components', '.tsx')]) {
  const q = readFileSync(p, 'utf8')
  for (const m of q.matchAll(/material-symbols-outlined[^>]*>\s*([a-z][a-z0-9_]+)\s*</g)) namen.add(m[1])
  for (const m of q.matchAll(/material-symbols-outlined[^>]*>\s*\{[^}]*\?([^}]*)\}/g))
    for (const w of m[1].matchAll(/'([a-z][a-z0-9_]+)'/g)) namen.add(w[1])
}
const liste = [...namen].sort()
const url = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&icon_names=${liste.join(',')}&display=block`
const css = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/130 Safari/537.36' } })
if (!css.ok) throw new Error(`Google Fonts antwortet mit ${css.status}. Gibt es alle Symbole? ${liste.join(', ')}`)
const quelle = (await css.text()).match(/url\((https:[^)]+)\)/)?.[1]
if (!quelle) throw new Error('Keine Schriftdatei in der Antwort')
const schrift = Buffer.from(await (await fetch(quelle)).arrayBuffer())
writeFileSync('app/fonts/symbole.woff2', schrift)
console.log(`${liste.length} Symbole, ${Math.round(schrift.length / 1024)} KB`)
