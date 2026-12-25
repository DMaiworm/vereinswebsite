import AthleticsNav from '@/components/athletics/AthleticsNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import AktuellesSection from '@/components/home/AktuellesSection'
import GalerieGrid from '@/components/shared/sections/GalerieGrid'
import Knopf from '@/components/shared/Knopf'
import { abteilungMetadata } from '@/components/shared/AbteilungsSeite'
import TeamIntro from '@/components/shared/team/TeamIntro'
import { fetchAbteilung, fetchClubConfig, fetchPublicNews, fetchSponsors } from '@/lib/api'
import type { AbteilungProfile, Mannschaft, Trainer } from '@/lib/api'
import { probetrainingHref } from '@/lib/kontakt'
import { mitPortrait, trainerVon } from '@/lib/personen'
import { zeitenVon } from '@/lib/termine'
import { ueberschriftTeile } from '@/lib/ueberschrift'

const ABTEILUNG = 'leichtathletik'
const LAUFTREFF = 'lauftreff'
const EARLY_BIRD = 'early-bird-intervalle'

export const generateMetadata = () => abteilungMetadata(ABTEILUNG, 'Leichtathletik und Lauftreff')

export default async function AthleticsPage() {
  const [config, abteilung, sponsors, news] = await Promise.all([
    fetchClubConfig(), fetchAbteilung(ABTEILUNG), fetchSponsors(), fetchPublicNews({ scope: 'abteilung', department: ABTEILUNG }),
  ])
  const lauftreff = abteilung.mannschaften.find(m => m.slug === LAUFTREFF)
  const earlyBirds = abteilung.mannschaften.find(m => m.slug === EARLY_BIRD)
  const laufgruppen = [lauftreff, earlyBirds].filter(m => m !== undefined)
  const jugend = abteilung.mannschaften.filter(m => !laufgruppen.includes(m))
  const probetraining = { label: abteilung.heroCta.primaer ?? 'Probetraining', href: probetrainingHref('Leichtathletik', 'leichtathletik') }

  return (
    <>
      <AthleticsNav logoUrl={config.logoWebUrl ?? config.logoUrl} clubName={config.name} />
      <main>
        <Hero abteilung={abteilung} alter={altersspanne(jugend)} laufgruppen={laufgruppen} />
        <KilaSection abteilung={abteilung} gruppen={jugend} />
        <div id="news">
          <AktuellesSection news={news.data} />
        </div>
        <TrainerSection trainers={abteilung.leitung ? [mitPortrait(abteilung.leitung)] : trainerVon(LAUFTREFF, lauftreff?.trainer).slice(0, 1)} />
        <GalerieGrid
          sectionNum="Galerie"
          title={<>Immer <span className="text-outline-navy">unterwegs</span></>}
          background="bg-mist"
          galerie={lauftreff?.galerie}
          einladung={{ text: 'Lust, mitzulaufen?', cta: probetraining }}
          height={460}
        />
        <LauftreffsSection titel={abteilung.schluss.titel ?? 'Laufgruppen'} gruppen={laufgruppen} />
        <SponsorBand sponsors={sponsors} />
      </main>
      <SiteFooter logoUrl={config.logoWebUrl ?? config.logoUrl} departmentLabel="Leichtathletik" />
    </>
  )
}

/** „6 bis 16 Jahre“ aus den Altersangaben der Gruppen. */
function altersspanne(gruppen: Mannschaft[]) {
  const zahlen = gruppen.flatMap(g => g.zielgruppeText?.match(/\d+/g) ?? []).map(Number)
  return zahlen.length > 0 ? `${Math.min(...zahlen)} bis ${Math.max(...zahlen)} Jahre` : 'Auf Anfrage'
}

const LAUF_ICON: Record<string, string> = { [LAUFTREFF]: 'directions_run', [EARLY_BIRD]: 'wb_sunny' }

/* ─── Hero ─────────────────────────────────────────────────────────────────── */

function Hero({ abteilung, alter, laufgruppen }: { abteilung: AbteilungProfile; alter: string; laufgruppen: Mannschaft[] }) {
  const [titel, betont] = ueberschriftTeile(abteilung.tagline ?? abteilung.name, 3)
  return (
    <header className="relative h-screen min-h-[600px] flex flex-col justify-end overflow-hidden bg-navy noise">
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

      <div className="absolute inset-0 z-0 flex items-center justify-end pointer-events-none pr-4 md:pr-12 overflow-hidden">
        <span
          className="text-outline-chalk font-display font-black uppercase leading-none select-none"
          style={{ fontSize: 'clamp(70px, 16vw, 240px)', letterSpacing: '-0.04em', opacity: 0.25, whiteSpace: 'nowrap' }}
        >
          ATHLETIK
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

        <div className="anim-up-3 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 md:divide-x divide-white/15 mt-2">
          <a href="#kila" className="py-5 pr-4 px-4 hover:bg-white/5 transition-colors">
            <p className="label-cap text-gold mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined fill-icon text-sm">child_care</span>Kinder und Jugend
            </p>
            <p className="text-chalk font-display font-semibold text-sm tracking-display">{alter}</p>
          </a>
          {laufgruppen.map(g => (
            <a key={g.id} href="#lauftreff" className="py-5 px-4 hover:bg-white/5 transition-colors hidden md:block">
              <p className="label-cap text-gold mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined fill-icon text-sm">{LAUF_ICON[g.slug ?? ''] ?? 'directions_run'}</span>{g.badge ?? g.name}
              </p>
              <p className="text-chalk font-display font-semibold text-sm tracking-display">{zeitenVon(g).join(' · ')}</p>
            </a>
          ))}
          <div className="py-5 pl-4 flex items-center">
            <Knopf
              cta={{ label: abteilung.heroCta.primaer ?? 'Probetraining', href: probetrainingHref('Leichtathletik', 'leichtathletik') }}
              className="bg-gold text-navy font-display font-bold label-cap px-6 py-3 rounded-sm hover:bg-gold-dim active:scale-95 transition-all w-full md:w-auto"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

/* ─── KiLa Kids ─────────────────────────────────────────────────────────────── */

function KilaSection({ abteilung, gruppen }: { abteilung: AbteilungProfile; gruppen: Mannschaft[] }) {
  const [titel, betont] = ueberschriftTeile(abteilung.kurse.titel ?? 'Kinder und Jugend', 1)
  return (
    <section className="py-12 bg-chalk" id="kila">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">

        <div className="mb-6">
          <p className="sec-num mb-3">Kinder und Jugend</p>
          <div className="flex items-end gap-8 flex-wrap">
            <h2 className="display-giant text-navy" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
              {titel} <span className="text-gold" style={{ WebkitTextStroke: '1px #052856' }}>{betont}</span>
            </h2>
            <p className="text-ink-soft text-sm max-w-sm leading-relaxed mb-2 font-body">
              {abteilung.kurse.text}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="img-zoom relative rounded-lg overflow-hidden min-h-[360px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              src={abteilung.textFotoUrl ?? ''}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent flex flex-col justify-end p-8">
              <p className="text-chalk text-sm max-w-sm leading-relaxed">
                {abteilung.kurse.planText}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {gruppen.map((g, i) => {
              const hell = i === gruppen.length - 1
              return (
                <div key={g.id} className={`rounded-lg p-5 md:p-7 ${hell ? 'bg-mist-mid border border-dashed border-navy/20' : 'bg-navy text-chalk'}`}>
                  <p className={`font-display font-black mb-1 ${hell ? 'text-navy' : 'text-gold'}`} style={{ fontSize: '2.5rem', letterSpacing: '-0.04em', lineHeight: 1 }}>{g.badge ?? g.shortName}</p>
                  <p className={`label-cap mb-3 ${hell ? 'text-navy' : 'text-chalk/80'}`}>{g.zielgruppeText}</p>
                  <p className={`text-sm leading-relaxed mb-3 ${hell ? 'text-ink-soft' : 'text-chalk/90'}`}>{g.kurztext}</p>
                  <p className={`text-sm font-bold ${hell ? 'text-navy' : 'text-gold'}`}>{zeitenVon(g).join(' · ')}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Trainer ───────────────────────────────────────────────────────────────── */

function TrainerSection({ trainers }: { trainers: Trainer[] }) {
  return (
    <section className="py-12 bg-chalk">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">
        <div className="mb-6">
          <p className="sec-num mb-3">Trainer</p>
          <h2 className="display-giant text-navy" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
            Wer hier das <span className="text-outline-navy">Tempo</span> macht
          </h2>
        </div>
        <TeamIntro trainers={trainers} theme="light" rolePrimary="Abteilungsleiter" />
      </div>
    </section>
  )
}

/* ─── Lauftreff & Early Birds ───────────────────────────────────────────────── */

function LauftreffsSection({ titel, gruppen }: { titel: string; gruppen: Mannschaft[] }) {
  const [eins, betont] = ueberschriftTeile(titel)
  return (
    <section className="py-12 bg-navy noise relative overflow-hidden" id="lauftreff">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 relative z-10">

        <div className="mb-6">
          <p className="sec-num text-chalk/80 mb-3">Laufgruppen</p>
          <h2 className="display-giant text-chalk" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
            {eins} <span className="text-gold">{betont}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {gruppen.map(g => <Laufgruppe key={g.id} gruppe={g} leitung={trainerVon(g.slug ?? '', g.trainer)[0]} />)}
        </div>
      </div>
    </section>
  )
}

function Laufgruppe({ gruppe, leitung }: { gruppe: Mannschaft; leitung: Trainer | undefined }) {
  const [eins, zwei] = ueberschriftTeile(gruppe.beschreibungTitel ?? gruppe.name, 1)
  return (
    <div className="group relative rounded-lg overflow-hidden flex flex-col justify-end" style={{ minHeight: 480 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={gruppe.photoAlt ?? ''}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
        src={gruppe.photoUrl ?? ''}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
      <div className="relative z-10 p-8 md:p-10">
        <span className="label-cap text-gold border border-gold/40 px-3 py-1.5 rounded-sm inline-block mb-5">
          {zeitenVon(gruppe).join(' · ')}
        </span>
        <h3 className="display-giant text-chalk mb-4" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>
          {eins}<br />{zwei}
        </h3>
        <p className="text-chalk/90 text-sm max-w-sm leading-relaxed mb-5">{gruppe.kurztext}</p>
        {leitung && (
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-full overflow-hidden bg-navy-mid ring-1 ring-gold/20 shrink-0">
              {leitung.fotoUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img alt={`${leitung.vorname} ${leitung.nachname}`} className="w-full h-full object-cover object-top" src={leitung.fotoUrl} />
              )}
            </div>
            <div>
              <p className="label-cap text-gold/70">Leitung</p>
              <p className="font-display font-semibold text-chalk text-sm tracking-display">
                {leitung.vorname} {leitung.nachname}
              </p>
            </div>
          </div>
        )}
        <Knopf
          cta={{ label: gruppe.heroCta.primaer ?? 'Ich laufe mit', href: probetrainingHref(gruppe.badge ?? gruppe.name, 'lauftreff') }}
          className="self-start bg-chalk text-navy label-cap px-7 py-3 rounded-sm hover:bg-gold active:scale-95 transition-all"
        />
      </div>
    </div>
  )
}
