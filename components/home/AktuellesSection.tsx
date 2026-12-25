import { internalHref } from '@/lib/assetPath';
import { bild } from '@/lib/seite';
import type { SpielZeile } from '@/lib/spiele';
import { VEREIN } from '@/lib/verein';

/** Ersatzbilder für Beiträge, zu denen im KlubHaus kein Bild hinterlegt ist. */
const ERSATZ = ['fussball-lauf', 'qigong-seite', 'sportpark-nacht'];

const WEGE = [
  { icon: 'how_to_reg', label: 'Mitglied werden', sub: 'Beiträge und Antrag', href: internalHref('/mitgliedschaft') },
  { icon: 'search', label: 'Fundgrube', sub: 'Etwas liegen gelassen?', href: internalHref('/fundgrube') },
  { icon: 'groups', label: 'Vorstand', sub: 'Wer macht was?', href: internalHref('/vorstand') },
  { icon: 'mail', label: 'Kontakt', sub: 'Schreib uns', href: `mailto:${VEREIN.email}` },
];

interface NewsItem {
  id: string;
  title: string;
  imageUrl: string | null;
  publishedAt: string;
}

interface AktuellesSectionProps {
  news?: NewsItem[];
  termine?: SpielZeile[];
}

export default function AktuellesSection({ news = [], termine = [] }: AktuellesSectionProps) {
  if (news.length === 0) return null;

  const karte = (i: number) => ({
    src: news[i]?.imageUrl ?? bild(ERSATZ[i]),
    href: news[i] ? `${internalHref('/aktuelles')}#beitrag-${news[i].id}` : internalHref('/aktuelles'),
    titel: news[i]?.title ?? 'Alle Beiträge',
  });

  return (
    <section className="py-12 px-6 bg-chalk">
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="flex justify-between items-end mb-6">
          <h2 className="font-display font-extrabold uppercase text-[#052856]" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
            Aktuelles
          </h2>
          <a href={internalHref('/aktuelles')} className="text-sm font-bold text-[#052856]/60 hover:text-[#052856] transition-colors">
            Alle Beiträge →
          </a>
        </div>

        {/* Main grid: 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Card 1 – big (spans 2 cols) */}
          <div className="md:col-span-2 relative group overflow-hidden rounded-lg cursor-pointer" style={{ height: '340px' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={karte(0).src}
              alt=""
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
              <span className="text-[#fde000] text-xs font-bold uppercase mb-2">Vereinsnews</span>
              <h3 className="text-3xl font-bold mb-4"><a href={karte(0).href} className="after:absolute after:inset-0">{karte(0).titel}</a></h3>
              <span className="text-sm text-white/60">{new Date(news[0].publishedAt).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' })}</span>
            </div>
          </div>

          {/* Card 2 – secondary */}
          <div className="relative group overflow-hidden rounded-lg cursor-pointer" style={{ height: '340px' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={karte(1).src}
              alt=""
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
              <span className="text-[#fde000] text-xs font-bold uppercase mb-2">Vereinsnews</span>
              <h3 className="text-2xl font-bold mb-4"><a href={karte(1).href} className="after:absolute after:inset-0">{karte(1).titel}</a></h3>
            </div>
          </div>

          {/* Schnelle Wege */}
          <div className="rounded-lg overflow-hidden flex flex-col" style={{ backgroundColor: '#052856', height: '272px' }}>
            <div className="px-6 pt-5 pb-3 border-b border-white/10">
              <p className="text-xs font-bold uppercase tracking-widest" style={{ color: '#FDE000' }}>Schnell gefunden</p>
            </div>
            <div className="flex flex-col justify-evenly flex-1 px-6 py-3">
              {WEGE.map((w) => (
                <a key={w.label} href={w.href} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                  <span className="material-symbols-outlined text-lg" style={{ color: '#FDE000' }}>{w.icon}</span>
                  <span className="text-white text-sm font-bold">{w.label}</span>
                  <span className="text-white/60 text-xs ml-auto text-right">{w.sub}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Nächste Spiele */}
          <div className="rounded-lg overflow-hidden flex flex-col" style={{ backgroundColor: '#052856', height: '272px' }}>
            <div className="px-6 pt-5 pb-3 border-b border-white/10 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-widest" style={{ color: '#FDE000' }}>Nächste Spiele</p>
              <a href={internalHref('/fussball')} className="text-xs font-bold text-white/70 hover:text-white transition-colors">Fußball →</a>
            </div>
            <div className="flex flex-col justify-evenly flex-1 px-6 py-4 gap-4">
              {termine.length === 0 && <p className="text-white/70 text-sm">Gerade ist Spielpause. Sobald es weitergeht, stehen die Termine hier.</p>}
              {termine.map((t) => (
                <div key={`${t.iso}-${t.paarung}`} className="flex gap-4 items-start">
                  <div className="rounded-lg text-center shrink-0 overflow-hidden" style={{ width: '52px', backgroundColor: 'rgba(253,224,0,0.12)', border: '1px solid rgba(253,224,0,0.2)' }}>
                    <div className="text-[9px] font-black uppercase tracking-widest py-0.5" style={{ backgroundColor: '#FDE000', color: '#052856' }}>{t.tag}</div>
                    <div className="py-1.5 text-white font-black text-sm leading-tight">{t.datum}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-bold text-sm leading-snug mb-1">{t.paarung}</p>
                    <p className="text-white/60 text-xs">{[t.uhrzeit, t.ort].filter(Boolean).join(' · ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Event image card */}
          <div className="relative group overflow-hidden rounded-lg cursor-pointer" style={{ height: '272px' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={karte(2).src}
              alt=""
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
              <span className="text-[#fde000] text-xs font-bold uppercase mb-2">Vereinsnews</span>
              <h3 className="text-xl font-bold"><a href={karte(2).href} className="after:absolute after:inset-0">{karte(2).titel}</a></h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
