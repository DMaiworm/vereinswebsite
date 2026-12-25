import Link from 'next/link'
import { VEREIN } from '@/lib/verein'
import { renderMarkdownInline } from '@/lib/markdown'

interface ZahlenTraditionSectionProps {
  aboutText?: string | null;
  aboutText2?: string | null;
  statsMitglieder?: string | null;
  statsKurseProWoche?: string | null;
}

export default function ZahlenTraditionSection({
  aboutText,
  aboutText2,
  statsMitglieder,
  statsKurseProWoche,
}: ZahlenTraditionSectionProps) {
  const stats = [
    { value: String(new Date().getFullYear() - VEREIN.gruendungsjahr), label: 'Jahre Vereinsgeschichte' },
    ...(statsMitglieder ? [{ value: statsMitglieder, label: 'Mitglieder' }] : []),
    ...(statsKurseProWoche ? [{ value: statsKurseProWoche, label: 'Termine pro Woche' }] : []),
    { value: '7', label: 'Abteilungen' },
  ];

  return (
    <section className="bg-white py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <div>
          <h2 className="font-display font-extrabold uppercase mb-6 leading-none text-[#052856]" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
            Seit{' '}
            <span style={{ WebkitTextStroke: '2px #052856', color: 'transparent' }}>{VEREIN.gruendungsjahr}</span>
            {' '}bewegt sich hier was
          </h2>
          <p
            className="text-sm text-[#1b1c1c] font-bold mb-6"
            dangerouslySetInnerHTML={{ __html: renderMarkdownInline(aboutText ?? 'Angefangen hat es mit Fußball. Heute turnen bei uns Krabbelkinder, schwitzen Tanzbegeisterte und schmettern Hobbyspieler, manchmal alle am selben Abend unter einem Dach.') }}
          />
          <p
            className="text-sm text-[#44474f] italic"
            dangerouslySetInnerHTML={{ __html: renderMarkdownInline(aboutText2 ?? 'Möglich machen das Menschen aus dem Ort, die nach Feierabend die Halle aufschließen. Vielleicht gehörst du bald dazu.') }}
          />
        </div>

        {/* Right: stat grid + buttons */}
        <div>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="bg-[#f0eded] p-10 text-center shadow-sm rounded-lg"
              >
                <p className="text-4xl font-display font-extrabold text-[#052856] mb-2">{value}</p>
                <p className="text-[11px] uppercase font-bold tracking-widest text-[#5b5e66]">{label}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-3">
            <Link
              href="/geschichte"
              className="label-cap flex-1 text-center px-6 py-3 bg-[#052856] text-white rounded-sm hover:bg-[#0a3568] transition-colors"
            >
              Unsere Geschichte
            </Link>
            <Link
              href="/vorstand"
              className="label-cap flex-1 text-center px-6 py-3 border-2 border-[#052856] text-[#052856] rounded-sm hover:bg-[#052856] hover:text-white transition-colors"
            >
              Das Team im Hintergrund
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
