import BadmintonNav from '@/components/badminton/BadmintonNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import AktuellesSection from '@/components/home/AktuellesSection'
import GalerieGrid from '@/components/shared/sections/GalerieGrid'
import Knopf from '@/components/shared/Knopf'
import TeamIntro1 from '@/components/shared/team/TeamIntro1'
import TeamIntro2 from '@/components/shared/team/TeamIntro2'
import { fetchAbteilung, fetchClubConfig, fetchPublicNews, fetchSponsors } from '@/lib/api'
import type { Trainer } from '@/lib/api'
import { mailHref, probetrainingHref } from '@/lib/kontakt'
import { mitPortrait, person } from '@/lib/personen'
import { bild, seitenMetadata } from '@/lib/seite'
import { slotsVon, zeitText } from '@/lib/termine'

const ABTEILUNG = 'eb85b252-65c1-4824-a25b-1b285edaac03'
const ERWACHSENE = 'd5ba7e63-9741-4e0b-91d6-e42e892d8064'
const JUGEND = '242270a8-7893-4d29-9554-50c56477a0c0'

/** Gelten, solange im KlubHaus keine Trainingszeiten stehen. */
const ZEIT_ERWACHSENE = ['Montags, 20:00 bis 21:30 Uhr']
const ZEIT_JUGEND = ['Dienstags, 17:00 bis 18:20 Uhr', 'Samstags, 11:15 bis 13:15 Uhr']

const NORMAN = person('Norman Eby', 'Norman hat in der Bundesliga gespielt und besitzt die C-Trainerlizenz. Montags spielt er mit, und wer fragt, bekommt Tipps zu Schlag, Laufweg und Taktik.')
const HEIKE = person('Heike Schönharting', 'Ehemalige Nationalspielerin, dreifache Deutsche Meisterin im Einzel, A-Trainerlizenz.')
const KARSTEN = person('Karsten Kever', 'Dienstags wird gespielt: Karsten bringt ins Match, was am Samstag geübt wurde.')

export const metadata = seitenMetadata({
  titel: 'Badminton', text: 'Schneller als dein Reflex. Hobbyrunde am Montagabend und Jugendtraining ab der 5. Klasse in Görsroth.',
  bild: 'badminton-spiel', pfad: '/badminton/',
})

export default async function BadmintonPage() {
  const [config, abteilung, sponsors, news] = await Promise.all([
    fetchClubConfig(), fetchAbteilung(ABTEILUNG), fetchSponsors(), fetchPublicNews({ scope: 'abteilung', departmentId: ABTEILUNG }),
  ])
  const erwachsene = abteilung.mannschaften.find(m => m.id === ERWACHSENE)
  const jugend = abteilung.mannschaften.find(m => m.id === JUGEND)
  const zeiten = (m: typeof erwachsene, ersatz: string[]) => {
    const slots = slotsVon(m)
    return slots.length ? slots.map(t => zeitText(t.wochentag, t.startTime, t.endTime)) : ersatz
  }
  const zeitErwachsene = zeiten(erwachsene, ZEIT_ERWACHSENE)
  const zeitJugend = zeiten(jugend, ZEIT_JUGEND)
  const trainerJugend = jugend?.trainer.length ? jugend.trainer.map(mitPortrait) : [HEIKE, KARSTEN]

  return (
    <>
      <BadmintonNav logoUrl={config.logoWebUrl ?? config.logoUrl} clubName={config.name} />
      <main>
        <Hero zeitErwachsene={zeitErwachsene} zeitJugend={zeitJugend} />
        <AktuellesSection news={news.data} />
        <div id="erwachsene" className="scroll-mt-20">
          <ErwachseneSection leitung={NORMAN} zeiten={zeitErwachsene} />
        </div>
        <GalerieGrid
          sectionNum="Galerie"
          title={<>Aus der <span className="text-outline-navy">Halle</span></>}
          background="bg-chalk"
          staticMain={{ src: bild('badminton-spiel') }}
          staticSecondary={{ src: bild('badminton-kanu'), caption: 'Kanutour auf der Lahn, Sommer 2023' }}
          einladung={{ text: 'Schläger in die Hand?', cta: { label: 'Probetraining', href: probetrainingHref('Badminton', 'badminton') } }}
        />
        <div id="jugend" className="scroll-mt-20">
          <JugendSection trainers={trainerJugend} zeiten={zeitJugend} />
        </div>
        <EngagementSection />
        <SponsorBand sponsors={sponsors} />
      </main>
      <SiteFooter logoUrl={config.logoWebUrl ?? config.logoUrl} departmentLabel="Badminton" />
    </>
  )
}

/* ─── Hero ─────────────────────────────────────────────────────────────────── */

function Hero({ zeitErwachsene, zeitJugend }: { zeitErwachsene: string[]; zeitJugend: string[] }) {
  return (
    <header className="relative flex flex-col justify-end overflow-hidden bg-navy noise" style={{ height: '65vh', maxHeight: '760px', minHeight: '560px' }}>

      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="w-full h-full object-cover object-center"
          src={bild('badminton-spiel')}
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
            Mehrzweckhalle Görsroth
          </span>
        </div>

        <h1 className="anim-up-2 display-giant text-chalk mb-8" style={{ fontSize: 'clamp(2.25rem, 6vw, 5rem)' }}>
          Schneller<br />
          <span className="text-gold">als dein Reflex.</span>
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
              cta={{ label: 'Probetraining', href: probetrainingHref('Badminton', 'badminton') }}
              className="bg-gold text-navy font-display font-bold label-cap px-6 py-3 rounded-sm hover:bg-gold-dim active:scale-95 transition-all w-full md:w-auto"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

/* ─── Erwachsene ────────────────────────────────────────────────────────────── */

function ErwachseneSection({ leitung, zeiten }: { leitung: Trainer; zeiten: string[] }) {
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
            <p className="sec-num text-chalk/80 mb-3">Erwachsene</p>
            <h2 className="display-giant text-chalk" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
              Montagabend. <span className="text-gold">Halle voll.</span>
            </h2>
            <p className="text-chalk/80 mt-4 max-w-2xl leading-relaxed">Frauen und Männer, gemischte Doppel, Hobbyniveau. Niemand schreibt eine Tabelle, trotzdem will jeder den letzten Ball haben.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TeamIntro1
            trainers={[leitung]}
            theme="dark"
            rolePrimary="Abteilungsleiter"
          />
          <div className="img-zoom relative rounded-lg overflow-hidden" style={{ minHeight: 320 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="absolute inset-0 w-full h-full object-cover" src={bild('badminton-ruecken')} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/90 to-transparent flex flex-col justify-end p-8">
              <p className="label-cap text-gold mb-2">{zeiten.join(' · ')}</p>
              <h4 className="font-display font-black text-chalk text-xl tracking-display mb-5">Turnschuhe an, Schläger mit, losspielen</h4>
              <Knopf
                cta={{ label: 'Ich will mitspielen', href: probetrainingHref('Badminton für Erwachsene', 'badminton') }}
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

function JugendSection({ trainers, zeiten }: { trainers: Trainer[]; zeiten: string[] }) {
  return (
    <section className="py-12 bg-mist">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">

        <div className="mb-6">
          <p className="sec-num mb-3">Jugend ab der 5. Klasse</p>
          <div className="flex items-end gap-8 flex-wrap">
            <h2 className="display-giant text-navy" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
              Lernen von der <span className="text-gold" style={{ WebkitTextStroke: '1px #052856' }}>Meisterin</span>
            </h2>
            <p className="text-ink-soft text-sm max-w-md leading-relaxed mb-2 font-body">
              Samstags zeigt Heike Schönharting, wie es geht: Sie war dreimal Deutsche Meisterin im Einzel. Dienstags wird das Gelernte mit Karsten Kever ausgespielt.
            </p>
          </div>
        </div>

        <TeamIntro2
          trainers={trainers}
          theme="light"
          rolePrimary="Jugendtraining"
          className="mb-6"
        />

        <div className="img-zoom relative rounded-lg overflow-hidden" style={{ height: 440 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="w-full h-full object-cover" src={bild('badminton-jugend-netz')} />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 to-transparent flex flex-col justify-end p-10">
            <h4 className="font-display font-black text-chalk text-3xl tracking-display mb-3">Zwei Felder, viele Bälle</h4>
            <p className="text-chalk/90 max-w-xl mb-5 leading-relaxed">{zeiten.join(' und ')}. Die Gruppe ist gut gefüllt. Schreib uns vorher kurz, dann sagen wir dir, ob gerade ein Platz frei ist, oder setzen dich auf die Warteliste.</p>
            <div className="flex items-center gap-4 flex-wrap">
              <Knopf
                cta={{ label: 'Nach einem Platz fragen', href: probetrainingHref('Badminton für Jugendliche', 'badminton') }}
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

function EngagementSection() {
  return (
    <section className="py-12 bg-chalk">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="label-cap text-ink-soft">Mitmachen</span>
            </div>
            <h2 className="font-display font-black uppercase text-navy mb-6" style={{ fontSize: 'clamp(22px, 3vw, 42px)' }}>
              Zeig anderen,<br />wie es geht
            </h2>
            <p className="text-ink-soft text-sm leading-relaxed max-w-md mb-8">
              Mehr Trainer, mehr Plätze: So einfach ist die Rechnung in der Jugend. Du spielst selbst und kannst gut mit Kindern? Eine Lizenz brauchst du zum Start nicht, die Ausbildung unterstützen wir.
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
              src={bild('badminton-gruppe')}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
