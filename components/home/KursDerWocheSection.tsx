import { internalHref } from '@/lib/assetPath'
import { KURSE } from '@/lib/kurse'
import { bild } from '@/lib/seite'
import TeamRow from '@/components/shared/sections/TeamRow'

const POOL = KURSE.filter(k => k.abteilung !== 'kinderturnen')

/** Wechselt mit jeder Kalenderwoche; die Seite wird mindestens wöchentlich neu gebaut. */
function pickKurs() {
  const woche = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000))
  return { kurs: POOL[woche % POOL.length], imageLeft: woche % 2 === 0 }
}

export default function KursDerWocheSection() {
  const { kurs, imageLeft } = pickKurs()

  return (
    <section className="bg-surface-container-low py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-6">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-xs font-black uppercase tracking-widest mb-4">
            Kurs der Woche
          </span>
          <h2 className="font-headline font-black text-primary" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>{kurs.satz}</h2>
        </div>
        <TeamRow
          imageUrl={bild(kurs.bilder.karte ?? kurs.bilder.hero)}
          imageAlt=""
          tag={kurs.badge}
          title={kurs.name}
          description={kurs.teaser}
          href={internalHref(`/${kurs.slug}`)}
          imageLeft={imageLeft}
        />
      </div>
    </section>
  )
}
