import BaseNav from '@/components/shared/layout/BaseNav'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import GalerieSnapshots from '@/components/shared/sections/GalerieSnapshots'
import TrainerCta from '@/components/shared/sections/TrainerCta'
import AktuellesSection from '@/components/home/AktuellesSection'
import Knopf from '@/components/shared/Knopf'
import TrainerSection from '@/components/tischtennis/TrainerSection'
import { fetchAbteilung, fetchClubConfig, fetchPublicNews, fetchSponsors } from '@/lib/api'
import { mailHref, probetrainingHref } from '@/lib/kontakt'
import { bild, seitenMetadata } from '@/lib/seite'
import { slotsVon, zeitText } from '@/lib/termine'

const ABTEILUNG = 'd0ad41ec-29ec-4adb-ad07-d680f24d71d5'

const TT_NAV = [
  { label: 'Ansprechpartner', href: '#trainer' },
  { label: 'Hobbyrunde',      href: '#hobbyrunde' },
  { label: 'Galerie',         href: '#galerie' },
]

export const metadata = seitenMetadata({
  titel: 'Tischtennis', text: 'Freitagabend, bis zu fünf Platten, kein Ligastress. Schläger und Bälle kannst du bei uns leihen.',
  bild: 'tischtennis-spiel', pfad: '/tischtennis/',
})

export default async function TischtennisPage() {
  const [config, abteilung, sponsors, news] = await Promise.all([
    fetchClubConfig(), fetchAbteilung(ABTEILUNG), fetchSponsors(), fetchPublicNews({ scope: 'abteilung', departmentId: ABTEILUNG }),
  ])
  const logoSrc = config.logoWebUrl ?? config.logoUrl
  const slots = abteilung.mannschaften.flatMap(m => slotsVon(m))
  const zeit = slots.length ? slots.map(t => zeitText(t.wochentag, t.startTime, t.endTime)).join(' · ') : 'Freitags, 20:00 bis 22:00 Uhr'
  const schnuppern = probetrainingHref('Tischtennis', 'tischtennis')

  return (
    <div className="bg-surface text-on-surface font-body selection:bg-secondary-container selection:text-on-secondary-container">

      <BaseNav logoUrl={logoSrc} clubName="Hünstetten" departmentLabel="Tischtennis" navItems={TT_NAV} ctaLabel="Probetraining" ctaHref={schnuppern} />

      <main className="pt-16">

        {/* Hero Section */}
        <header className="relative h-[65vh] min-h-[720px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="w-full h-full object-cover object-center scale-105" src={bild('tischtennis-spiel')} />
            <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,40,86,0.92)] via-[rgba(5,40,86,0.45)] to-transparent" />
          </div>
          <div className="relative z-10 max-w-[1440px] mx-auto px-8 w-full">
            <div className="max-w-3xl">
              <span className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase mb-6">{zeit}</span>
              <h1 className="font-headline font-black text-white leading-[0.9] tracking-tighter mb-8 drop-shadow-2xl" style={{ fontSize: 'clamp(2.25rem, 6vw, 5rem)' }}>
                Erst Topspin, <br /> <span className="text-secondary-container">dann Feierabend.</span>
              </h1>
              <p className="text-xl text-white max-w-xl leading-relaxed">Eine Halle, bis zu fünf Platten und Leute, die das Wochenende mit ein paar schnellen Ballwechseln beginnen.</p>
              <Knopf
                cta={{ label: 'Zur Schnupperstunde', href: schnuppern }}
                className="mt-10 bg-secondary-container text-on-secondary-container px-10 py-5 rounded-xl font-headline font-extrabold text-xl shadow-2xl hover:translate-y-[-4px] transition-all"
              />
            </div>
          </div>
        </header>

        <AktuellesSection news={news.data} />

        <TrainerSection />

        {/* Hobbyrunde */}
        <section id="hobbyrunde" className="scroll-mt-20 py-12 bg-primary text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-container opacity-30 transform skew-x-12" />
          <div className="max-w-[1440px] mx-auto px-8 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-end mb-6 gap-8">
              <div>
                <h2 className="font-headline font-black leading-none mb-4 text-white uppercase tracking-tighter" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>Die Hobbyrunde</h2>
                <p className="text-xl text-white opacity-90 font-medium max-w-xl">Einzel oder Doppel, mit Zählen oder ohne. Wer lange nicht gespielt hat, ist nach zehn Minuten wieder drin.</p>
              </div>
              <p className="text-2xl md:text-4xl font-headline font-black text-secondary-container md:text-right">{zeit}</p>
            </div>
            <div className="relative rounded-[3rem] overflow-hidden group shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="w-full aspect-[4/5] sm:aspect-[21/9] object-cover object-[50%_20%] group-hover:scale-105 transition-transform duration-1000" src={bild('tischtennis-gruppe')} />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex items-end p-6 md:p-12">
                <div className="max-w-2xl">
                  <p className="text-xl md:text-2xl font-bold text-white mb-2">Danach bleibt noch jemand sitzen.</p>
                  <p className="text-white leading-relaxed">Nach dem Spielen reden wir noch eine Weile, im Sommer auch beim Grillen, im Advent bei Plätzchen. Mitbringen musst du nur Hallenschuhe und bequeme Sachen. Schläger und Bälle leihen wir dir.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <GalerieSnapshots
          title="Ping und Pong"
          main={{ alt: '', src: bild('tischtennis-baelle') }}
          topRight1={{ alt: '', src: bild('tischtennis-hand') }}
          topRight2={{ alt: '', src: bild('tischtennis-ball') }}
          bottom={{ alt: '', src: bild('tischtennis-platte') }}
        />

        <TrainerCta
          imageSrc={bild('halle')}
          headline="Fünf Platten warten."
          subline="Und auf wen?"
          body="Auf Kinder und Jugendliche. Wir möchten wieder eine Jugendgruppe aufbauen und suchen dafür jemanden, der sie ein- bis zweimal pro Woche trainiert. Eine Lizenz brauchst du nicht, die Ausbildung unterstützen wir, eine Vergütung gibt es auch."
          cta={{ label: 'Erzähl mir mehr', href: mailHref('Tischtennis: Jugendtraining', 'tischtennis') }}
        />

      </main>

      <SponsorBand sponsors={sponsors} />

      <SiteFooter logoUrl={logoSrc} departmentLabel="Tischtennis" />

    </div>
  )
}
