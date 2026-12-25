import { internalHref } from '@/lib/assetPath'

export interface KursplanZeile {
  schluessel: string
  sortierung: string
  tag: string
  zeit: string
  name: string
  zusatz: string | null
  fuerWen: string
  leitung: string
  ort: string
  href: string
}

const MARKEN = ['bg-secondary-fixed text-on-secondary-fixed-variant', 'bg-primary-fixed text-on-primary-fixed-variant']
const MARKE = 'px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest'
const VERWEIS = 'text-primary font-black text-xs uppercase tracking-widest border-b-2 border-secondary hover:text-secondary transition-colors'

export default function Kursplan({ zeilen }: { zeilen: KursplanZeile[] }) {
  return (
    <>
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-y-4">
          <thead className="bg-surface-container-low">
            <tr>
              {['Wann', 'Kurs', 'Für wen', 'Leitung', 'Wo'].map((t, i, a) => (
                <th key={t} className={`px-6 py-4 font-headline font-bold text-primary ${i === 0 ? 'rounded-l-2xl' : ''} ${i === a.length - 1 ? 'rounded-r-2xl' : ''}`}>{t}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {zeilen.map((z, i) => (
              <tr key={z.schluessel} className="bg-surface-container-lowest hover:scale-[1.01] transition-transform duration-200">
                <td className="px-6 py-6 rounded-l-2xl whitespace-nowrap">
                  <div className="font-headline font-black text-primary">{z.tag}</div>
                  {z.zeit && <div className="text-xs font-bold text-on-surface-variant">{z.zeit}</div>}
                </td>
                <td className="px-6 py-6">
                  <a href={internalHref(z.href)} className="font-bold text-lg text-primary hover:text-secondary transition-colors">{z.name}</a>
                  {z.zusatz && <div className="text-xs text-on-surface-variant">{z.zusatz}</div>}
                </td>
                <td className="px-6 py-6"><span className={`${MARKE} inline-block ${MARKEN[i % 2]}`}>{z.fuerWen}</span></td>
                <td className="px-6 py-6 font-medium text-on-surface">{z.leitung}</td>
                <td className="px-6 py-6 rounded-r-2xl text-sm text-on-surface-variant">{z.ort}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-4">
        {zeilen.map((z, i) => (
          <div key={z.schluessel} className="bg-surface-container-lowest rounded-2xl p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="shrink-0">
                <div className="font-headline font-black text-primary">{z.tag}</div>
                {z.zeit && <div className="text-xs font-bold text-on-surface-variant">{z.zeit}</div>}
              </div>
              <span className={`${MARKE} ${MARKEN[i % 2]} text-right`}>{z.fuerWen}</span>
            </div>
            <div className="font-bold text-lg text-primary">{z.name}</div>
            {z.zusatz && <div className="text-xs text-on-surface-variant">{z.zusatz}</div>}
            <div className="text-xs text-on-surface-variant mt-1 mb-4">{z.ort}</div>
            <div className="flex items-center justify-between gap-4">
              <span className="font-medium text-on-surface text-sm">{z.leitung}</span>
              <a href={internalHref(z.href)} className={`${VERWEIS} shrink-0`}>Zum Kurs</a>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
