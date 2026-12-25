import type { ErgebnisZeile, SpielZeile } from '@/lib/spiele'

interface SpieltagsZentraleHorizontalProps {
  teamName?: string
  ergebnisse: ErgebnisZeile[]
  naechsteSpiele: SpielZeile[]
}

export function getWinner(score: string): 'heim' | 'gast' | 'draw' {
  const [h, g] = score.split(':').map(Number)
  if (h === g) return 'draw'
  return h > g ? 'heim' : 'gast'
}

export default function SpieltagsZentraleHorizontal({
  teamName = '1. Mannschaft',
  ergebnisse,
  naechsteSpiele,
}: SpieltagsZentraleHorizontalProps) {
  return (
    <div className="mt-4 bg-surface-container-low rounded-2xl px-6 py-4 grid grid-cols-1 lg:grid-cols-[auto_1fr_auto] gap-x-10 gap-y-4 items-center">

      {/* Title + team badge */}
      <div className="flex flex-col gap-1 shrink-0">
        <span className="flex items-center gap-2 text-base font-headline font-extrabold text-primary">
          <span className="material-symbols-outlined text-secondary text-lg">sports_soccer</span>
          Spieltag
        </span>
        <span className="text-xs font-bold text-secondary-container bg-primary inline-block px-2 py-0.5 rounded-full tracking-wide w-fit">
          SG Hünstetten · {teamName}
        </span>
      </div>

      {/* Letzte Ergebnisse — 2 breite Cards */}
      <div>
        <p className="text-[11px] font-bold text-outline uppercase tracking-widest mb-2">Letzte Ergebnisse</p>
        <div className="flex flex-col gap-2">
          {ergebnisse.map((e, i) => {
            const winner = getWinner(e.score)
            return (
              <div
                key={i}
                className="grid items-center gap-3 bg-white rounded-xl px-4 py-2.5 shadow-sm"
                style={{ gridTemplateColumns: '1fr auto 1fr' }}
              >
                <span className={`text-right text-sm truncate ${winner === 'heim' ? 'font-bold text-primary' : 'font-medium text-on-surface-variant'}`}>
                  {e.heim}
                </span>
                <span className={`px-3 py-1 rounded-lg font-black text-white tabular-nums text-sm ${winner === 'draw' ? 'bg-outline' : 'bg-primary'}`}>
                  {e.score}
                </span>
                <span className={`text-left text-sm truncate ${winner === 'gast' ? 'font-bold text-primary' : 'font-medium text-on-surface-variant'}`}>
                  {e.gast}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Nächste 2 Spiele */}
      <div className="shrink-0">
        <p className="text-[11px] font-bold text-outline uppercase tracking-widest mb-2">Nächste Spiele</p>
        <div className="flex flex-col sm:flex-row gap-2">
          {naechsteSpiele.map((s, i) => (
            <div key={i} className={`p-3 border-l-4 bg-surface-container-highest rounded-r-xl min-w-[180px] ${i === 0 ? 'border-secondary-container' : 'border-outline-variant'}`}>
              <div className="flex items-baseline gap-1.5 mb-1">
                <span className="text-xs font-black text-primary">{s.tag}, {s.datum}</span>
                {s.uhrzeit && <span className="text-xs font-bold text-outline">· {s.uhrzeit}</span>}
              </div>
              <p className="text-[11px] font-bold text-outline uppercase tracking-widest mb-1">{s.typ}</p>
              <p className="text-xs font-bold text-primary leading-snug">{s.paarung}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
