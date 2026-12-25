import { fetchClubConfig, fetchPublicNews, fetchSponsors, fetchTeam } from '@/lib/api'
import AktuellesSection from '@/components/home/AktuellesSection'
import Knopf from '@/components/shared/Knopf'
import { probetrainingHref } from '@/lib/kontakt'
import { bild, seitenMetadata } from '@/lib/seite'
import { MANNSCHAFT_ID, ergebnisse, naechsteSpiele } from '@/lib/spiele'
import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import AlteHerrenBanner from '@/components/fussball/AlteHerrenBanner'
import ZweiteSection from '@/components/fussball/ZweiteSection'
import SpieltagsZentraleHorizontal from '@/components/fussball/SpieltagsZentraleHorizontal'
import StaffSection from '@/components/fussball/StaffSection'

export const metadata = seitenMetadata({
  titel: 'Fußball', text: 'Sonntags gehört der Platz uns. Zwei Mannschaften, Alte Herren und ein Kunstrasen, auf dem man auch im Winter spielt.',
  bild: 'fussball-lauf', pfad: '/fussball/',
})

const FUSSBALL_ID = '7ca78bec-5c43-4495-bd15-bb60534b961f'

const FUSSBALL_NAV = [
  { label: '1. Mannschaft', href: '#erste',   active: true },
  { label: '2. Mannschaft', href: '#zweite' },
  { label: 'Alte Herren',   href: '#alte-herren' },
  { label: 'Jugendfußball', href: '../JFV' },
]

export default async function FussballPage() {
  const [config, sponsors, erste, zweite, news] = await Promise.all([
    fetchClubConfig(), fetchSponsors(), fetchTeam(MANNSCHAFT_ID.erste), fetchTeam(MANNSCHAFT_ID.zweite),
    fetchPublicNews({ scope: 'abteilung', departmentId: FUSSBALL_ID }),
  ])
  const logoUrl = config.logoWebUrl ?? config.logoUrl ?? null
  const letztes = erste.ergebnisse[0]
  const spiele = erste.ergebnisse.slice(0, 5)

  return (
    <>
      <BaseNav
        logoUrl={logoUrl}
        departmentLabel="Fußball"
        navItems={FUSSBALL_NAV}
        ctaLabel="Probetraining"
        ctaHref="#kontakt"
      />

      <main className="pt-20">

        {/* Hero Section */}
        <section className="relative h-[65vh] max-h-[700px] flex items-center overflow-hidden kinetic-gradient">
          <div className="absolute inset-0 opacity-40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="w-full h-full object-cover mix-blend-overlay" alt="" src={bild('fussball-lauf')} />
          </div>
          <div className="relative z-10 max-w-screen-2xl mx-auto px-8 w-full">
            <div className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-widest uppercase">
              Biogrund Sportpark, Görsroth
            </div>
            <h1 className="font-headline font-black text-white leading-[0.9] max-w-4xl tracking-tighter" style={{ fontSize: 'clamp(2.25rem, 6vw, 5rem)' }}>
              Sonntags gehört <br />
              <span className="text-secondary-container">der Platz uns.</span>
            </h1>
            <p className="mt-8 text-on-primary-container text-xl md:text-2xl max-w-xl font-medium leading-relaxed">
              Zwei Mannschaften, Alte Herren und ein Kunstrasen, auf dem man auch im Januar spielt.
            </p>
            <Knopf
              cta={{ label: 'Ich will mitspielen', href: probetrainingHref('Fußball') }}
              className="mt-8 bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-headline font-extrabold text-lg hover:brightness-110 transition-all"
            />
          </div>
        </section>

        <SponsorBand sponsors={sponsors} />

        {/* 1. Mannschaft */}
        <section id="erste" className="py-12 bg-surface overflow-hidden scroll-mt-20">
          <div className="max-w-screen-2xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-6 gap-6">
              <div>
                <span className="text-primary font-headline font-bold text-lg">Kreisliga B Rheingau-Taunus</span>
                <h2 className="font-headline font-black tracking-tighter text-primary mt-2 uppercase" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>1. MANNSCHAFT</h2>
              </div>
              <div className="flex gap-4">
                {letztes && (
                  <div className="bg-surface-container-highest px-6 py-4 rounded-xl">
                    <span className="block text-xs uppercase font-bold text-on-surface-variant">Tore, letzte {spiele.length} Spiele</span>
                    <span className="text-3xl font-black text-primary">{spiele.reduce((n, e) => n + (e.toreHeimisch ?? 0), 0)}</span>
                  </div>
                )}
                <div className="bg-surface-container-highest px-6 py-4 rounded-xl">
                  <span className="block text-xs uppercase font-bold text-on-surface-variant">Training</span>
                  <span className="text-xl font-black text-primary">Di und Do, 19:30 Uhr</span>
                </div>
              </div>
            </div>
            <div className="relative w-full aspect-[21/9] rounded-2xl overflow-hidden shadow-2xl group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="" src={bild('fussball-strafraum')} />
              {/* from-primary/80 → rgba fix per CLAUDE.md */}
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,40,86,0.8)] to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <p className="text-white text-xl font-headline font-bold">Trainer: Lars Scheerer</p>
              </div>
            </div>
            <SpieltagsZentraleHorizontal
              ergebnisse={ergebnisse(erste, 'SG Hünstetten', 2)}
              naechsteSpiele={naechsteSpiele(erste, 'SG Hünstetten', 2)}
            />
          </div>
        </section>

        <AktuellesSection
          news={news.data}
          termine={[...naechsteSpiele(erste, 'SG Hünstetten', 2), ...naechsteSpiele(zweite, 'SG Hünstetten II', 2)]
            .sort((a, b) => a.iso.localeCompare(b.iso)).slice(0, 2)}
        />

        <StaffSection />

        <ZweiteSection
          liga="Kreisliga C Rheingau-Taunus, Gruppe 1"
          ergebnisse={ergebnisse(zweite, 'SG Hünstetten II', 3)}
          naechsteSpiele={naechsteSpiele(zweite, 'SG Hünstetten II', 2)}
        />

        <AlteHerrenBanner />

      </main>

      <SponsorBand sponsors={sponsors} />
      <SiteFooter logoUrl={logoUrl} departmentLabel="Fußball" />
    </>
  )
}
