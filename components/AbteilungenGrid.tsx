import Link from 'next/link';
import type { Department } from '@/lib/api';
import { asset } from '@/lib/assetPath';

/** Eigene Seite und Kartentitel, wo sie vom KlubHaus abweichen. */
const SEITE: Record<string, { pfad: string; titel: string }> = {
  'fussball-senioren': { pfad: 'fussball', titel: 'Fußball' },
};

/** Der Jugendfußball läuft beim JFV, einem eigenen Verein, und steht deshalb nicht in unseren Abteilungen. */
const JFV = { pfad: 'JFV', titel: 'Jugendfußball', bild: null, jfv: true };

/** Vereinsfoto je Seite, solange im KlubHaus kein Titelbild hinterlegt ist. */
const FOTO: Record<string, string> = {
  fussball: 'fussball-angriff',
  badminton: 'badminton-baelle',
  tischtennis: 'tischtennis-baelle',
  leichtathletik: 'lauf-schuhe',
};

interface AbteilungenGridProps {
  departments: Department[];
}

export default function AbteilungenGrid({ departments }: AbteilungenGridProps) {
  if (departments.length === 0) return null;

  // Reihenfolge wie im KlubHaus sortiert
  const cards = [
    ...departments.flatMap((d) => {
      if (!d.slug) return [];
      const { pfad, titel } = SEITE[d.slug] ?? { pfad: d.slug, titel: d.name };
      return [{ pfad, titel, bild: d.heroImageUrl ?? (FOTO[pfad] ? asset(`/bilder/${FOTO[pfad]}.webp`) : null), jfv: false }];
    }),
    JFV,
  ];

  return (
    <section id="abteilungen" className="bg-[#cbd5e1] py-10 px-6 text-[#1b1c1c]">

      {/* Header */}
      <div className="text-center mb-6">
        <span className="text-[#052856] uppercase tracking-[0.3em] text-xs font-bold block mb-4 text-center">
          Unser Verein
        </span>
        <h2 className="font-display font-extrabold mb-0 text-center text-[#052856]" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
          Abteilungen
        </h2>
      </div>

      {/* Cards */}
      <div className="flex flex-wrap justify-center gap-6 max-w-[1000px] mx-auto">
        {cards.map((karte) => (
          <Link key={karte.pfad} href={`/${karte.pfad}`}>
            <div
              className="group relative overflow-hidden rounded-lg shadow hover:shadow-lg transition-all duration-300"
              style={{ width: '300px', height: '150px' }}
            >
              {/* Background image or gradient */}
              {karte.bild ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={karte.bild}
                  alt={karte.titel}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : karte.jfv ? (
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #5388AF 0%, #3e6b8d 100%)' }} />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#052856] to-[#0a3568]" />
              )}

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#052856]/90 via-[#052856]/30 to-transparent" />

              {/* JFV Logo top-right */}
              {karte.jfv && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset('/jfv-logo.png')} alt="JFV Logo" className="absolute z-10 drop-shadow-lg" style={{ width: '48px', top: '12px', right: '12px' }} />
              )}

              {/* Content */}
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <h3 className="text-xl font-display font-black text-white italic uppercase tracking-tighter">
                  {karte.titel}
                </h3>
                <span className="inline-flex items-center gap-2 text-[#fde000] font-bold text-xs uppercase tracking-widest hover:gap-3 transition-all mt-1">
                  Entdecken →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
