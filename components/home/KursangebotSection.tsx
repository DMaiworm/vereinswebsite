'use client';

import { useState } from 'react';
import Link from 'next/link';
import { kurseVon, type KursAbteilung } from '@/lib/kurse';

interface Kurs {
  name: string;
  motto: string;
  beschreibung: string;
  href: string;
}

interface Kategorie {
  key: string;
  label: string;
  kurse: Kurs[];
}

const ausKursen = (abteilung: KursAbteilung): Kurs[] =>
  kurseVon(abteilung).map(k => ({ name: k.name, motto: k.badge, beschreibung: k.teaser, href: `/${k.slug}` }));

const KATEGORIEN: Kategorie[] = [
  { key: 'kinder', label: 'Kinder', kurse: ausKursen('kinderturnen') },
  {
    key: 'jugend',
    label: 'Jugend',
    kurse: [
      { name: 'Jugendfußball im JFV', motto: 'G- bis A-Jugend', beschreibung: 'Kicken mit Freunden aus dem ganzen Ort. Hünstettens Fußballnachwuchs spielt gemeinsam im Jugendförderverein.', href: '/JFV' },
      { name: 'Badminton-Jugend', motto: 'Ab der 5. Klasse', beschreibung: 'Schnelle Beine, scharfe Augen, gute Freunde. Zwei Trainingszeiten pro Woche, Schläger hoch!', href: '/badminton' },
      { name: 'Kinder- und Jugendleichtathletik', motto: '6 bis 16 Jahre', beschreibung: 'Laufen, springen, werfen. Mit den „Wirbelwinden“ geht es spielerisch los, später auch zu Wettkämpfen.', href: '/leichtathletik' },
    ],
  },
  { key: 'fitness', label: 'Fitness', kurse: ausKursen('fitness') },
  { key: 'gesundheit', label: 'Gesundheit', kurse: ausKursen('gesundheitssport') },
  {
    key: 'ballsport',
    label: 'Ballsport',
    kurse: [
      { name: 'Badminton', motto: 'Hobbyrunde und Jugend', beschreibung: 'Montagabend spielen Frauen und Männer auf Hobbyniveau. Wer besser werden will, bekommt Tipps vom ehemaligen Bundesligaspieler.', href: '/badminton' },
      { name: 'Tischtennis', motto: 'Hobbyrunde für Erwachsene', beschreibung: 'Freitagabend, bis zu fünf Platten, kein Ligastress. Schläger und Bälle kannst du bei uns leihen.', href: '/tischtennis' },
      { name: 'Fußball', motto: 'Zwei Mannschaften und Alte Herren', beschreibung: 'Vom Ligaspiel am Sonntag bis zum Kick unter Freunden, auf Kunstrasen im Biogrund Sportpark.', href: '/fussball' },
    ],
  },
];

export default function KursangebotSection() {
  const [activeKey, setActiveKey] = useState('kinder');

  const active = KATEGORIEN.find((k) => k.key === activeKey) ?? KATEGORIEN[0];

  return (
    <section id="kursangebot" className="py-12 bg-[#052856]">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="mb-6">
          <h2 className="font-display font-extrabold uppercase leading-none text-white" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
            Für jeden das{' '}
            <br />
            <span style={{ WebkitTextStrokeWidth: '2px', WebkitTextStrokeColor: '#fde000', color: '#fde000' }}>
              RICHTIGE ANGEBOT
            </span>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-4 mb-6">
          {KATEGORIEN.map((kat) => (
            <button
              key={kat.key}
              onClick={() => setActiveKey(kat.key)}
              className={`text-xs font-bold uppercase tracking-widest px-6 py-2 rounded-lg transition-colors ${
                kat.key === activeKey
                  ? 'bg-[#fde000] text-[#052856]'
                  : 'text-white/50 hover:bg-white/10 hover:text-white'
              }`}
            >
              {kat.label}
            </button>
          ))}
        </div>

        {/* Course grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {active.kurse.map((kurs) => (
            <Link
              key={kurs.name}
              href={kurs.href}
              className="p-8 flex flex-col h-full rounded-lg bg-white hover:shadow-lg transition-shadow"
            >
              <span className="text-[11px] font-bold uppercase tracking-widest mb-2" style={{ color: '#3e6b8d' }}>
                {kurs.motto}
              </span>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#052856' }}>{kurs.name}</h3>
              <p className="text-sm mb-10 leading-relaxed line-clamp-4" style={{ color: '#1b1c1c' }}>{kurs.beschreibung}</p>
              <span className="mt-auto text-[10px] font-bold uppercase tracking-widest flex items-center gap-2" style={{ color: '#052856' }}>
                Mehr erfahren
                <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
