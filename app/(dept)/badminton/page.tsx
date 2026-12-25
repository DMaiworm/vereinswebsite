import BadmintonNav from '@/components/badminton/BadmintonNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import AktuellesSection from '@/components/home/AktuellesSection'
import GalerieGrid from '@/components/shared/sections/GalerieGrid'
import Knopf from '@/components/shared/Knopf'
import { abteilungMetadata } from '@/components/shared/AbteilungsSeite'
import TeamIntro1 from '@/components/shared/team/TeamIntro1'
import TeamIntro from '@/components/shared/team/TeamIntro'
import { fetchAbteilung, fetchClubConfig, fetchPublicNews, fetchSponsors } from '@/lib/api'
import type { AbteilungProfile, Mannschaft, Trainer } from '@/lib/api'
import { mailHref, probetrainingHref } from '@/lib/kontakt'
import { trainerVon } from '@/lib/personen'
import { zeitenVon } from '@/lib/termine'
import { ueberschriftTeile } from '@/lib/ueberschrift'

const ABTEILUNG = 'badminton'
const ERWACHSENE = 'badminton-erwachsene'
const JUGEND = 'badminton-jugend'

export const generateMetadata = () => abteilungMetadata(ABTEILUNG)

export default async function BadmintonPage() {
  const [config, abteilung, sponsors, news] = await Promise.all([
    fetchClubConfig(), fetchAbteilung(ABTEILUNG), fetchSponsors(), fetchPublicNews({ scope: 'abteilung', department: ABTEILUNG }),
  ])
  const erwachsene = abteilung.mannschaften.find(m => m.slug === ERWACHSENE)
  const jugend = abteilung.mannschaften.find(m => m.slug === JUGEND)
  const zeitErwachsene = zeitenVon(erwachsene)
  const zeitJugend = zeitenVon(jugend)
  const probetraining = { label: abteilung.heroCta.primaer ?? 'Probetraining', href: probetrainingHref('Badminton', 'badminton') }

  return (
    <>
      <BadmintonNav logoUrl={config.logoWebUrl ?? config.logoUrl} clubName={config.name} />
      <main>
        <Hero abteilung={abteilung} zeitErwachsene={zeitErwachsene} zeitJugend={zeitJugend} />
        <AktuellesSection news={news.data} />
        <div id="erwachsene" className="scroll-mt-20">
          {erwachsene && <ErwachseneSection gruppe={erwachsene} leitung={trainerVon(ERWACHSENE, erwachsene.trainer)} zeiten={zeitErwachsene} />}
        </div>
        <GalerieGrid
          sectionNum="Galerie"
          title={<>Aus der <span className="text-outline-navy">Halle</span></>}
          background="bg-chalk"
          galerie={erwachsene?.galerie}
          einladung={{ text: 'Schläger in die Hand?', cta: probetraining }}
        />
        <div id="jugend" className="scroll-mt-20">
          {jugend && <JugendSection gruppe={jugend} trainers={trainerVon(JUGEND, jugend.trainer)} zeiten={zeitJugend} />}
        </div>
        {abteilung.mitmachen.titel && <EngagementSection titel={abteilung.mitmachen.titel} text={abteilung.mitmachen.text} foto={abteilung.textFotoUrl} />}
        <SponsorBand sponsors={sponsors} />
      </main>
      <SiteFooter logoUrl={config.logoWebUrl ?? config.logoUrl} departmentLabel="Badminton" />
    </>
  )
}

/* ─── Hero ─────────────────────────────────────────────────────────────────── */

function Hero({ abteilung, zeitErwachsene, zeitJugend }: { abteilung: AbteilungProfile; zeitErwachsene: string[]; zeitJugend: string[] }) {
  const [titel, betont] = ueberschriftTeile(abteilung.tagline ?? abteilung.name, 3)
  return (
    <header className="relative flex flex-col justify-end overflow-hidden bg-navy noise" style={{ height: '65vh', maxHeight: '760px', minHeight: '560px' }}>

      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt={abteilung.heroImageAlt ?? ''}
          className="w-full h-full object-cover object-center"
          src={abteilung.heroImageUrl ?? ''}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/20 to-transparent" />
      </div>

      <div className="absolute inset-0 z-0 flex items-center justify-end pointer-events-none pr-8 md:pr-16 overflow-hidden">
        <span
          className="text-outline-chalk font-display font-black uppercase leading-none select-none"
          style={{ fontSize: 'clamp(50px, 11vw, 160px)', letterSpacing: '-0.04em', opacity: 0.3 }}
        >
          BADMINTON
        </span>
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto w-full px-6 md:px-10 pb-0">
        <div className="anim-up mb-6">
          <span className="inline-flex items-center gap-2 border border-gold/40 text-gold label-cap px-3 py-1.5 rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
            {abteilung.badge}
          </span>
        </div>

        <h1 className="anim-up-2 display-giant text-chalk mb-8" style={{ fontSize: 'clamp(2.25rem, 6vw, 5rem)' }}>
          {titel}<br />
          <span className="text-gold">{betont}</span>
        </h1>

        <div className="anim-up-3 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/15 mt-2">
          <div className="py-5 pr-6">
            <p className="label-cap text-gold mb-2">Erwachsene</p>
            {zeitErwachsene.map(z => <p key={z} className="text-chalk font-display font-semibold text-sm tracking-display">{z}</p>)}
          </div>
          <div className="py-5 px-6 md:col-span-2">
            <p className="label-cap text-gold mb-2">Jugend ab der 5. Klasse</p>
            {zeitJugend.map(z => <p key={z} className="text-chalk font-display font-semibold text-sm tracking-display">{z}</p>)}
          </div>
          <div className="py-5 md:pl-6 col-span-2 md:col-span-1 flex items-center">
            <Knopf
              cta={{ label: abteilung.heroCta.primaer ?? 'Probetraining', href: probetrainingHref('Badminton', 'badminton') }}
              className="bg-gold text-navy font-display font-bold label-cap px-6 py-3 rounded-sm hover:bg-gold-dim active:scale-95 transition-all w-full md:w-auto"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

/* ─── Erwachsene ────────────────────────────────────────────────────────────── */

function ErwachseneSection({ gruppe, leitung, zeiten }: { gruppe: Mannschaft; leitung: Trainer[]; zeiten: string[] }) {
  const [titel, betont] = ueberschriftTeile(gruppe.beschreibungTitel ?? gruppe.name)
  return (
    <section className="bg-navy noise relative overflow-hidden">
      <div className="absolute top-0 left-0 pointer-events-none overflow-hidden w-full" style={{ zIndex: 0 }}>
        <span
          className="font-display font-black uppercase leading-none select-none block text-outline-chalk"
          style={{ fontSize: 'clamp(40px, 9vw, 130px)', letterSpacing: '-0.04em', opacity: 0.06, marginTop: '-0.1em', whiteSpace: 'nowrap' }}
        >
          ERWACHSENE
        </span>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 md:px-10 py-16 relative" style={{ zIndex: 2 }}>
        <div className="flex items-end justify-between mb-6 gap-6 flex-wrap">
          <div>
            <p className="sec-num text-chalk/80 mb-3">{gruppe.badge}</p>
            <h2 className="display-giant text-chalk" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
              {titel} <span className="text-gold">{betont}</span>
            </h2>
            <p className="text-chalk/80 mt-4 max-w-2xl leading-relaxed">{gruppe.kurztext}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TeamIntro1
            trainers={leitung.slice(0, 1)}
            theme="dark"
            rolePrimary="Abteilungsleiter"
          />
          <div className="img-zoom relative rounded-lg overflow-hidden" style={{ minHeight: 320 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={gruppe.photoAlt ?? ''} className="absolute inset-0 w-full h-full object-cover" src={gruppe.photoUrl ?? ''} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent flex flex-col justify-end p-8">
              <p className="label-cap text-gold mb-2">{zeiten.join(' · ')}</p>
              <h4 className="font-display font-black text-chalk text-xl tracking-display mb-5">{gruppe.schluss.titel}</h4>
              <Knopf
                cta={{ label: gruppe.heroCta.primaer ?? 'Ich will mitspielen', href: probetrainingHref('Badminton für Erwachsene', 'badminton') }}
                className="self-start bg-gold text-navy label-cap px-6 py-2.5 rounded-sm hover:bg-gold-dim active:scale-95 transition-all"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Jugend ────────────────────────────────────────────────────────────────── */

function JugendSection({ gruppe, trainers, zeiten }: { gruppe: Mannschaft; trainers: Trainer[]; zeiten: string[] }) {
  const [titel, betont] = ueberschriftTeile(gruppe.beschreibungTitel ?? gruppe.name, 1)
  return (
    <section className="py-12 bg-mist">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">

        <div className="mb-6">
          <p className="sec-num mb-3">{gruppe.badge}</p>
          <div className="flex items-end gap-8 flex-wrap">
            <h2 className="display-giant text-navy" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
              {titel} <span className="text-gold" style={{ WebkitTextStroke: '1px #052856' }}>{betont}</span>
            </h2>
            <p className="text-ink-soft text-sm max-w-md leading-relaxed mb-2 font-body">
              {gruppe.kurztext}
            </p>
          </div>
        </div>

        <TeamIntro
          trainers={trainers}
          theme="light"
          rolePrimary="Jugendtraining"
          className="mb-6"
        />

        <div className="img-zoom relative rounded-lg overflow-hidden" style={{ height: 440 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={gruppe.photoAlt ?? ''} className="w-full h-full object-cover" src={gruppe.photoUrl ?? ''} />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 to-transparent flex flex-col justify-end p-10">
            <h4 className="font-display font-black text-chalk text-3xl tracking-display mb-3">{gruppe.schluss.titel}</h4>
            <p className="text-chalk/90 max-w-xl mb-5 leading-relaxed">{zeiten.join(' und ')}. {gruppe.schluss.text}</p>
            <div className="flex items-center gap-4 flex-wrap">
              <Knopf
                cta={{ label: gruppe.heroCta.primaer ?? 'Nach einem Platz fragen', href: probetrainingHref('Badminton für Jugendliche', 'badminton') }}
                className="bg-gold text-navy label-cap px-6 py-2.5 rounded-sm hover:bg-gold-dim transition-all"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Engagement ────────────────────────────────────────────────────────────── */

function EngagementSection({ titel, text, foto }: { titel: string; text: string | null; foto: string | null }) {
  const [eins, zwei] = ueberschriftTeile(titel)
  return (
    <section className="py-12 bg-chalk">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="label-cap text-ink-soft">Mitmachen</span>
            </div>
            <h2 className="font-display font-black uppercase text-navy mb-6" style={{ fontSize: 'clamp(22px, 3vw, 42px)' }}>
              {eins}<br />{zwei}
            </h2>
            <p className="text-ink-soft text-sm leading-relaxed max-w-md mb-8">
              {text}
            </p>
            <div className="flex flex-wrap gap-3">
              <Knopf
                cta={{ label: 'Ich habe Interesse', href: mailHref('Badminton: Ich möchte als Trainer helfen', 'badminton') }}
                className="bg-navy text-chalk label-cap px-8 py-3 rounded-sm hover:bg-navy-mid active:scale-95 transition-all"
              />
            </div>
          </div>
          <div className="img-zoom rounded-lg overflow-hidden" style={{ aspectRatio: '16/9' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="w-full h-full object-cover"
              src={foto ?? ''}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
