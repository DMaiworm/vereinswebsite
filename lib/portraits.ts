/** Bilder der Personen, die auf der bisherigen Vereinswebsite gezeigt werden. */
const PORTRAITS = new Set([
  'armin-faust', 'bettina-wredenhagen', 'bianca-wittlich', 'daniel-maiworm', 'hanna-stein', 'hans-jung',
  'heike-schoenharting', 'inken-bandow', 'karsten-kever', 'marianne-schmicking', 'matthias-baehr',
  'michael-larisch', 'nadja-stalla', 'norman-eby', 'rainer-frankenbach', 'soeren-jung', 'stefanie-specht',
  'sven-theelen', 'thorge-loh', 'tobias-bruhn', 'werner-harasta',
])

export function portrait(name: string): string | null {
  const slug = name.toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .trim().replace(/\s+/g, '-')
  return PORTRAITS.has(slug) ? `/bilder/personen/${slug}.webp` : null
}
