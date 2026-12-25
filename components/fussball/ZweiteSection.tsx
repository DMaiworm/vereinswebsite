import { bild } from '@/lib/seite'
import type { ErgebnisZeile, SpielZeile } from '@/lib/spiele'
import { getWinner } from './SpieltagsZentraleHorizontal'

interface ZweiteSectionProps {
  teamName?: string
  liga: string
  ergebnisse: ErgebnisZeile[]
  naechsteSpiele: SpielZeile[]
}

export default function ZweiteSection({
  teamName = '2. Mannschaft',
  liga,
  ergebnisse,
  naechsteSpiele,
}: ZweiteSectionProps) {
  return (
    <section id="zweite" className="py-12 bg-surface">
      <div className="max-w-screen-2xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16">

        {/* 2. Mannschaft */}
        <div className="lg:col-span-8">
          <span className="text-primary font-headline font-bold text-lg">{liga}</span>
          <h2 className="text-5xl font-headline font-black tracking-tighter text-primary mt-2 mb-6">DIE ZWEITE</h2>
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-xl mb-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover"
              alt=""
              src={bild('fussball-freistoss')}
            />
            {/* from-primary/40 → rgba fix per CLAUDE.md */}
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,40,86,0.4)] to-transparent"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-surface-container rounded-2xl">
              <h4 className="font-headline font-bold text-primary text-xl mb-4">Spielpraxis statt Ersatzbank</h4>
              <p className="text-on-surface-variant">Hier sammeln junge Spieler Minuten im Herrenfußball, und erfahrene geben weiter, was sie können. Trainiert wird zusammen mit der Ersten.</p>
            </div>
            <div className="p-8 bg-surface-container rounded-2xl">
              <h4 className="font-headline font-bold text-primary text-xl mb-4">Neu im Ort?</h4>
              <p className="text-on-surface-variant">In der Zweiten bist du schnell dabei. Komm dienstags oder donnerstags zum Training, danach kennst du mindestens zwanzig Leute.</p>
            </div>
          </div>
        </div>

        {/* Spieltag-Zentrale */}
        <div className="lg:col-span-4">
          <div className="bg-surface-container-low rounded-3xl p-5 sticky top-32">
            <h3 className="text-xl font-headline font-extrabold text-primary mb-1 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">sports_soccer</span>
              Spieltag
            </h3>
            <p className="text-xs font-bold text-secondary-container bg-primary inline-block px-2 py-0.5 rounded-full mb-5 ml-8 tracking-wide">
              SG Hünstetten · {teamName}
            </p>

            <div className="mb-6">
              <h4 className="text-xs font-bold text-outline uppercase tracking-widest mb-3">Letzte Ergebnisse</h4>
              <div className="space-y-2">
                {ergebnisse.map((e, i) => {
                  const winner = getWinner(e.score)
                  return (
                    <div
                      key={i}
                      className="grid items-center gap-2 px-3 py-2.5 bg-white rounded-xl shadow-sm"
                      style={{ gridTemplateColumns: '1fr auto 1fr' }}
                    >
                      <span className={`text-sm text-right truncate ${winner === 'heim' ? 'font-bold text-primary' : 'font-medium text-on-surface-variant'}`}>
                        {e.heim}
                      </span>
                      <span className={`px-3 py-1 rounded-lg font-black text-white text-sm tabular-nums ${winner === 'draw' ? 'bg-outline' : 'bg-primary'}`}>
                        {e.score}
                      </span>
                      <span className={`text-sm text-left truncate ${winner === 'gast' ? 'font-bold text-primary' : 'font-medium text-on-surface-variant'}`}>
                        {e.gast}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-outline uppercase tracking-widest mb-3">Nächste Spiele</h4>
              <div className="space-y-3">
                {naechsteSpiele.map((s, i) => (
                  <div key={i} className={`p-3 border-l-4 bg-surface-container-highest rounded-r-xl ${i === 0 ? 'border-secondary-container' : 'border-outline-variant'}`}>
                    <p className="text-xs font-bold text-outline mb-1">{[`${s.tag}, ${s.datum}`, s.uhrzeit, s.typ].filter(Boolean).join(' · ')}</p>
                    <p className="text-xs font-bold text-primary leading-snug">{s.paarung}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
