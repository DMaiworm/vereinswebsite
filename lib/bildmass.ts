import sharp from 'sharp'

/** Breite und Höhe eines Bildes aus dem KlubHaus, beim Bau gemessen. So springt die Seite beim Laden nicht. */
export async function bildMass(url: string): Promise<[number, number]> {
  const antwort = await fetch(url)
  if (!antwort.ok) throw new Error(`Bild nicht ladbar (${antwort.status}): ${url}`)
  const { info: { width, height } } = await sharp(Buffer.from(await antwort.arrayBuffer())).rotate().toBuffer({ resolveWithObject: true })
  return [width, height]
}
