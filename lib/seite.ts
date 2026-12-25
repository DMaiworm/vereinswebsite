import type { Metadata } from 'next'
import { asset } from './assetPath'

export type KursAbteilung = 'fitness' | 'gesundheitssport' | 'kinderturnen'

export const ABTEILUNGSNAME: Record<KursAbteilung, string> = {
  fitness: 'Fitness',
  gesundheitssport: 'Gesundheitssport',
  kinderturnen: 'Kinderturnen',
}

/** Name eines Vereinsfotos (`fit-gruppe`) oder ein fertiger Pfad/URL. */
export function bild(name: string) {
  if (/^https?:/.test(name)) return name
  return asset(name.startsWith('/') ? name : `/bilder/${name}.webp`)
}

/** Ursprung der ausgelieferten Seite, gebraucht für Vorschaubilder beim Teilen. */
export const SITE_ORIGIN = process.env.NEXT_PUBLIC_SITE_ORIGIN ?? 'https://dmaiworm.github.io'

export function seitenMetadata({ titel, text, bild: b, pfad }: { titel: string; text: string; bild: string; pfad: string }): Metadata {
  const title = `${titel} | SG Hünstetten`
  const quelle = bild(b)
  return {
    title,
    description: text,
    openGraph: {
      title, description: text, type: 'website', locale: 'de_DE', siteName: 'SG Hünstetten',
      url: SITE_ORIGIN + asset(pfad),
      images: [quelle.startsWith('http') ? quelle : SITE_ORIGIN + quelle],
    },
  }
}
