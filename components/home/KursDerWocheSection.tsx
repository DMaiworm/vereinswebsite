import { internalHref } from '@/lib/assetPath'
import { fetchAbteilung, type Mannschaft } from '@/lib/api'
import TeamRow from '@/components/shared/sections/TeamRow'

/** Wechselt mit jeder Kalenderwoche; die Seite wird mindestens wöchentlich neu gebaut. */
function pickKurs(pool: Mannschaft[]) {
  const woche = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000))
  return { kurs: pool[woche % pool.length], imageLeft: woche % 2 === 0 }
}

export default async function KursDerWocheSection() {
  const abteilungen = await Promise.all(['fitness', 'gesundheitssport'].map(fetchAbteilung))
  const pool = abteilungen.flatMap(a => a.mannschaften).filter(m => m.slug)
  if (pool.length === 0) return null
  const { kurs, imageLeft } = pickKurs(pool)

  return (
    <section className="bg-surface-container-low py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-6">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-black uppercase tracking-widest mb-4">
            Kurs der Woche
          </span>
          <h2 className="font-headline font-black text-primary" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>{kurs.motto ?? kurs.name}</h2>
        </div>
        <TeamRow
          imageUrl={kurs.photoUrl ?? ''}
          imageAlt={kurs.photoAlt ?? ''}
          tag={kurs.badge ?? ''}
          title={kurs.name}
          description={kurs.kurztext ?? ''}
          href={internalHref(`/${kurs.slug}`)}
          imageLeft={imageLeft}
        />
      </div>
    </section>
  )
}
