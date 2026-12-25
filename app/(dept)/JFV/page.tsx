import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import { fetchClubConfig, fetchSponsors } from '@/lib/api'
import { asset } from '@/lib/assetPath'
import Knopf from '@/components/shared/Knopf'
import { bild, seitenMetadata } from '@/lib/seite'

/** Fakten von jfv-huenstetten.de, abgerufen am 25.12.2026. */
const JFV = 'https://jfv-huenstetten.de'
const BENTO_IMG1 = bild('kunstrasen')
const BENTO_IMG2 = bild('sportpark-nacht')

export const metadata = seitenMetadata({
  titel: 'Jugendfußball im JFV', text: 'Eine Gemeinde, eine Jugend: zwölf Mannschaften von der G- bis zur A-Jugend. Erst schnuppern, dann anmelden.',
  bild: 'kunstrasen', pfad: '/JFV/',
})

const FAQ = [
  { q: 'Was ist der JFV?', a: 'Ein eigener Verein nur für den Jugendfußball. Fünf Vereine aus der Gemeinde tragen ihn: SG Hünstetten, SV Wallrabenstein, FC Limbach, TuS Beuerbach und SV Teutonia Bechtheim.' },
  { q: 'Wo wird mein Kind Mitglied?', a: 'In einem der fünf Stammvereine, zum Beispiel bei uns. Den Verein sucht ihr euch frei aus. Trainiert und gespielt wird dann im JFV.' },
  { q: 'Ab welchem Alter geht es los?', a: 'Die G-Jugend ist für Kinder von etwa 5 bis 6 Jahren. Oft klappt der Einstieg schon ab 4, frag einfach die Trainer.' },
  { q: 'Dürfen wir erst mal schnuppern?', a: 'Ja, unverbindlich und ohne Anmeldung. Meldet euch kurz beim JFV, dann nennt man euch die passende Mannschaft und die Trainingszeit.' },
  { q: 'Was muss mein Kind mitbringen?', a: 'Fußballschuhe, Schienbeinschoner, Sportsachen und etwas zu trinken. Bälle sind da, das Trikot für die Spiele stellt der JFV.' },
  { q: 'Wo wird trainiert?', a: 'Je nach Mannschaft im Biogrund Sportpark in Görsroth oder auf den Plätzen in Beuerbach und Wallrabenstein. Der aktuelle Plan steht auf der Seite des JFV.' },
]

export default async function JFVPage() {
  const [config, sponsors] = await Promise.all([fetchClubConfig(), fetchSponsors()])
  const logoUrl = config.logoWebUrl ?? config.logoUrl

  return (
    <div className="bg-white font-body text-on-background">
      <BaseNav
        logoUrl={logoUrl}
        clubName="Hünstetten"
        departmentLabel="Jugendfußball"
        navItems={[
          { label: 'Altersklassen', href: '#altersklassen', active: true },
          { label: 'Auf einen Blick', href: '#highlights' },
          { label: 'Fragen',        href: '#faq' },
        ]}
        ctaLabel="Schnuppern"
        ctaHref={`${JFV}/kontakt.html`}
      />

      <main className="pt-20">

        {/* Hero */}
        <section className="relative flex items-center overflow-hidden" style={{ minHeight: '78vh' }}>
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={bild('kunstrasen')} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(83,136,175,0.4) 0%, rgba(5,40,86,0.6) 100%)' }} />
          </div>
          <div className="max-w-screen-xl mx-auto px-6 md:px-16 relative z-10 w-full">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1 w-full">
                <h1 className="text-white font-body font-black uppercase tracking-tighter leading-none mb-6 break-words">
                  <span className="block" style={{ fontSize: 'clamp(1.8rem,4vw,2.8rem)' }}>JUGENDFUSSBALL BEIM</span>
                  <span className="block" style={{ fontSize: 'clamp(2.5rem,8vw,4.5rem)', color: '#FDE000' }}>JFV HÜNSTETTEN</span>
                </h1>
                <p className="text-lg md:text-xl leading-relaxed mb-10 break-words" style={{ color: 'rgba(255,255,255,0.9)' }}>
                  Eine Gemeinde, eine Jugend. Seit 2025 kicken alle Hünstetter Kinder in einem Verein,<br />von den Bambini bis zur A{'‑'}Jugend.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Knopf cta={{ label: 'Schnuppertraining anfragen', href: `${JFV}/kontakt.html` }} className="px-6 py-4 rounded-xl font-body font-black italic text-lg uppercase shadow-2xl hover:scale-105 transition-transform bg-[#FDE000] text-[#052856]" />
                  <Knopf cta={{ label: 'Zur Seite des JFV', href: JFV }} className="px-6 py-4 rounded-xl font-body font-black italic text-lg uppercase shadow-2xl hover:scale-105 transition-transform bg-[#8B2319] text-white" />
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset('/jfv-logo.png')} alt="JFV Hünstetten Logo" className="hidden md:block shrink-0 drop-shadow-2xl" style={{ width: 'clamp(180px,18vw,280px)' }} />
            </div>
          </div>
        </section>

        {/* Altersklassen */}
        <section id="altersklassen" className="py-12 overflow-hidden" style={{ backgroundColor: '#3e6b8d' }}>
          <div className="max-w-screen-xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-3xl">
<h2 className="font-body font-black uppercase leading-none text-[#FDE000]" style={{ fontSize: 'clamp(2rem,5vw,3rem)' }}>
                  Erst spielen, <span className="text-white">dann siegen</span>
                </h2>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Funinho – Taubenblau */}
              <div className="group p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden" style={{ backgroundColor: '#5388AF', borderBottom: '8px solid #FDE000' }}>
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="material-symbols-outlined text-8xl text-white">sports_soccer</span>
                </div>
                <div className="mb-6 text-white">
                  <span className="material-symbols-outlined text-5xl">child_care</span>
                </div>
                <h3 className="text-2xl font-body font-black uppercase text-white mb-2">FUNINHO – 3 gegen 3</h3>
                <p className="font-body font-bold italic mb-6" style={{ color: '#FDE000' }}>G- und F-Jugend</p>
                <div className="flex items-center gap-2 mb-8 px-4 py-2 rounded-full w-fit text-white" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  <span className="text-sm font-bold">etwa 5 bis 8 Jahre</span>
                </div>
                <p className="leading-relaxed" style={{ color: '#ffffff' }}>Kleine Teams, vier Minitore, keine Tabelle. Jedes Kind ist ständig am Ball, und am Ende weiß keiner mehr, wie es ausging.</p>
              </div>

              {/* Kleinfeld – Rot, featured */}
              <div className="group p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden md:-translate-y-8" style={{ backgroundColor: '#8B2319', borderBottom: '8px solid #FDE000' }}>
                <div className="mb-6" style={{ color: '#FDE000' }}>
                  <span className="material-symbols-outlined text-5xl">sports_soccer</span>
                </div>
                <h3 className="text-2xl font-body font-black uppercase text-white mb-2">KLEINFELD</h3>
                <p className="font-body font-bold italic mb-6" style={{ color: '#FDE000' }}>E- und D-Jugend</p>
                <div className="flex items-center gap-2 mb-8 text-white px-4 py-2 rounded-full w-fit" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  <span className="text-sm font-bold">etwa 9 bis 12 Jahre</span>
                </div>
                <p className="leading-relaxed" style={{ color: '#ffffff' }}>Das Feld wird größer, das Tor auch, und einer muss hinein. Jetzt lernen die Kinder, als Mannschaft zu spielen.</p>
              </div>

              {/* Großfeld – Taubenblau */}
              <div className="group p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden" style={{ backgroundColor: '#5388AF', borderBottom: '8px solid #FDE000' }}>
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="material-symbols-outlined text-8xl text-white">military_tech</span>
                </div>
                <div className="mb-6 text-white">
                  <span className="material-symbols-outlined text-5xl">stadium</span>
                </div>
                <h3 className="text-2xl font-body font-black uppercase text-white mb-2">GROSSFELD – 11 gegen 11</h3>
                <p className="font-body font-bold italic mb-6" style={{ color: '#FDE000' }}>C- bis A-Jugend</p>
                <div className="flex items-center gap-2 mb-8 px-4 py-2 rounded-full w-fit text-white" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}>
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  <span className="text-sm font-bold">etwa 13 bis 18 Jahre</span>
                </div>
                <p className="leading-relaxed" style={{ color: '#ffffff' }}>Elf gegen elf, Punktspiele, Auswärtsfahrten. Wer dabeibleibt, steht irgendwann bei unseren Herren auf dem Platz. Die B-Jugend pausiert in dieser Saison.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid / Highlights */}
        <section id="highlights" className="py-12" style={{ backgroundColor: '#FDE000' }}>
          <div className="max-w-screen-xl mx-auto px-6">
            <div style={{ gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: '300px 280px', gap: '16px' }} className="hidden md:grid">
              {/* Big card – spans 2 cols × 2 rows */}
              <div style={{ gridColumn: '1 / 3', gridRow: '1 / 3' }} className="relative overflow-hidden rounded-3xl group shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={BENTO_IMG1} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 flex flex-col justify-end p-8" style={{ background: 'linear-gradient(to top, rgba(5,40,86,0.9) 0%, transparent 100%)' }}>
                  <h4 className="text-white font-body font-black text-3xl mb-2 uppercase">Zuhause im Biogrund Sportpark</h4>
                  <p style={{ color: 'rgba(255,255,255,0.8)' }}>Kunstrasen, Kleinfeld und Laufbahn: Hier trainieren die meisten Mannschaften.</p>
                </div>
              </div>
              {/* Teamgeist – col 3–4, row 1 */}
              <div style={{ gridColumn: '3 / 5', gridRow: '1 / 2' }} className="relative overflow-hidden rounded-3xl group shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={BENTO_IMG2} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 flex flex-col justify-end p-6" style={{ background: 'linear-gradient(to top, rgba(83,136,175,0.8) 0%, transparent 100%)' }}>
                  <h4 className="text-white font-body font-black text-2xl uppercase">Flutlicht an, weiterspielen</h4>
                </div>
              </div>
              {/* Top Ausstattung – col 3, row 2 */}
              <div style={{ gridColumn: '3 / 4', gridRow: '2 / 3', backgroundColor: '#ffffff' }} className="relative overflow-hidden rounded-3xl shadow-lg flex flex-col items-center justify-center p-6 text-center">
                <span className="material-symbols-outlined text-6xl mb-4" style={{ color: '#052856' }}>handshake</span>
                <h4 className="font-body font-black text-xl uppercase" style={{ color: '#052856' }}>5 Stammvereine</h4>
              </div>
              {/* 10+ Teams – col 4, row 2 */}
              <div style={{ gridColumn: '4 / 5', gridRow: '2 / 3', backgroundColor: '#8B2319' }} className="relative overflow-hidden rounded-3xl shadow-lg flex flex-col items-center justify-center p-6 text-center">
                <span className="material-symbols-outlined text-6xl text-white mb-4">groups</span>
                <h4 className="text-white font-body font-black text-xl uppercase">12 Mannschaften</h4>
              </div>
            </div>
            {/* Mobile stacked */}
            <div className="flex flex-col gap-4 md:hidden">
              <div className="relative overflow-hidden rounded-3xl shadow-lg" style={{ height: '280px' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={BENTO_IMG1} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex flex-col justify-end p-6" style={{ background: 'linear-gradient(to top, rgba(5,40,86,0.9) 0%, transparent 100%)' }}>
                  <h4 className="text-white font-body font-black text-2xl uppercase">Zuhause im Biogrund Sportpark</h4>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-3xl shadow-lg" style={{ height: '220px' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={BENTO_IMG2} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex flex-col justify-end p-6" style={{ background: 'linear-gradient(to top, rgba(83,136,175,0.8) 0%, transparent 100%)' }}>
                  <h4 className="text-white font-body font-black text-xl uppercase">Flutlicht an, weiterspielen</h4>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-3xl shadow-lg flex flex-col items-center justify-center p-6 text-center bg-white" style={{ height: '180px' }}>
                  <span className="material-symbols-outlined text-5xl mb-3" style={{ color: '#052856' }}>handshake</span>
                  <h4 className="font-body font-black text-lg uppercase" style={{ color: '#052856' }}>5 Stammvereine</h4>
                </div>
                <div className="rounded-3xl shadow-lg flex flex-col items-center justify-center p-6 text-center" style={{ height: '180px', backgroundColor: '#8B2319' }}>
                  <span className="material-symbols-outlined text-5xl text-white mb-3">groups</span>
                  <h4 className="text-white font-body font-black text-lg uppercase">12 Mannschaften</h4>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-12" style={{ backgroundColor: '#8B2319' }}>
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex flex-row items-center justify-between mb-12 gap-6">
              <h2 className="font-body font-black uppercase" style={{ fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#FDE000' }}>
                Fragen, die Eltern stellen
              </h2>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset('/jfv-logo.png')} alt="JFV Hünstetten Logo" className="hidden md:block shrink-0 drop-shadow-2xl" style={{ width: 'clamp(100px,10vw,160px)' }} />
            </div>
            <div className="grid md:grid-cols-2 gap-4 items-start">
              <div className="space-y-4">
                {FAQ.slice(0, 3).map((item) => (
                  <div key={item.q} className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#3e6b8d' }}>
                    <div className="p-6 pb-2">
                      <span className="text-lg font-body font-black uppercase text-white">{item.q}</span>
                    </div>
                    <div className="px-6 pb-6 leading-relaxed text-white" style={{ opacity: 1 }}>{item.a}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                {FAQ.slice(3).map((item) => (
                  <div key={item.q} className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#3e6b8d' }}>
                    <div className="p-6 pb-2">
                      <span className="text-lg font-body font-black uppercase text-white">{item.q}</span>
                    </div>
                    <div className="px-6 pb-6 leading-relaxed text-white" style={{ opacity: 1 }}>{item.a}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>

      <SponsorBand sponsors={sponsors} variant="grey" />
      <SiteFooter logoUrl={logoUrl} departmentLabel="Jugendfußball" variant="dark" />
    </div>
  )
}
