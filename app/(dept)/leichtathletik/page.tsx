import AthleticsNav from '@/components/athletics/AthleticsNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import AktuellesSection from '@/components/home/AktuellesSection'
import GalerieGrid from '@/components/shared/sections/GalerieGrid'
import Knopf from '@/components/shared/Knopf'
import TeamIntro from '@/components/shared/team/TeamIntro'
import { fetchAbteilung, fetchClubConfig, fetchPublicNews, fetchSponsors } from '@/lib/api'
import type { Mannschaft, Trainer } from '@/lib/api'
import { probetrainingHref } from '@/lib/kontakt'
import { person } from '@/lib/personen'
import { bild, seitenMetadata } from '@/lib/seite'
import { slotsVon, zeitText } from '@/lib/termine'

const ABTEILUNG = '4b87e6f8-fbde-4472-9b55-d3481ded15ad'
const LAUFTREFF = '90d1c3b3-b185-4626-bb78-efd439734c3c'
const EARLY_BIRD = 'b8b1d841-6798-49fd-b062-074441c20c74'

const THORGE = person('Thorge Loh', 'Thorge leitet die Abteilung, trainiert Kinder und Jugendliche und läuft beim Lauftreff vorneweg. Er besitzt die C-Trainerlizenz Leistungssport.')

/** Zeiten der Sommersaison; gelten, solange im KlubHaus keine Trainingszeiten stehen. */
const GRUPPEN = [
  { teamId: '47127fbb-67de-4811-9fd0-c4cb0b996e7b', label: 'U8', titel: '6 bis 8 Jahre', text: 'Rennen, hüpfen, werfen. Alles ist Spiel, und keiner merkt, dass es Training war.', zeit: 'Donnerstags, 17:00 bis 18:00 Uhr' },
  { teamId: '6c21fb28-12ca-405e-99dc-8bfe15e52606', label: 'U10', titel: '8 bis 10 Jahre', text: 'Staffel, Weitsprung, Ballwurf. Als „Wirbelwinde“ geht es zu den ersten Wettkämpfen.', zeit: 'Dienstags, 16:30 bis 17:30 Uhr' },
  { teamId: '39bbfd94-9e8f-456d-b99c-dc66d9d9349b', label: 'U12', titel: '10 bis 12 Jahre', text: 'Jetzt kommt Technik dazu: Startblock, Absprung, Anlauf.', zeit: 'Dienstags, 17:45 bis 18:45 Uhr' },
  { teamId: '79461267-b8a0-4ed4-b4ab-2ce6193c82b6', label: 'U16', titel: '13 bis 16 Jahre', text: 'Sprint, Sprung, Wurf und Mittelstrecke. Du findest heraus, was dir liegt.', zeit: 'Donnerstags, 18:15 bis 19:15 Uhr' },
]

export const metadata = seitenMetadata({
  titel: 'Leichtathletik und Lauftreff', text: 'Auf die Plätze, fertig, Hünstetten. Kinderleichtathletik, Jugendtraining, Lauftreff und Early Birds.',
  bild: 'lauf-sonne', pfad: '/leichtathletik/',
})

export default async function AthleticsPage() {
  const [config, abteilung, sponsors, news] = await Promise.all([
    fetchClubConfig(), fetchAbteilung(ABTEILUNG), fetchSponsors(), fetchPublicNews({ scope: 'abteilung', departmentId: ABTEILUNG }),
  ])
  const zeit = (id: string, ersatz: string) => {
    const slots = slotsVon(abteilung.mannschaften.find((m: Mannschaft) => m.id === id))
    return slots.length ? slots.map(t => zeitText(t.wochentag, t.startTime, t.endTime)).join(' · ') : ersatz
  }
  const zeitLauftreff = zeit(LAUFTREFF, 'Donnerstags, 19:30 bis 20:30 Uhr')
  const zeitEarly = zeit(EARLY_BIRD, 'Mittwochs, 6:00 bis 7:00 Uhr')
  const gruppen = GRUPPEN.map(g => ({ ...g, zeit: zeit(g.teamId, g.zeit) }))

  return (
    <>
      <AthleticsNav logoUrl={config.logoWebUrl ?? config.logoUrl} clubName={config.name} />
      <main>
        <Hero lauftreff={zeitLauftreff} earlyBirds={zeitEarly} />
        <KilaSection gruppen={gruppen} />
        <div id="news">
          <AktuellesSection news={news.data} />
        </div>
        <TrainerSection trainers={[THORGE]} />
        <GalerieGrid
          sectionNum="Galerie"
          title={<>Immer <span className="text-outline-navy">unterwegs</span></>}
          background="bg-mist"
          staticMain={{ src: bild('lauf-wald'), caption: 'Mit dem Lauftreff rund um Görsroth' }}
          staticSecondary={{ src: bild('kinder-huetchen') }}
          einladung={{ text: 'Lust, mitzulaufen?', cta: { label: 'Probetraining', href: probetrainingHref('Leichtathletik', 'leichtathletik') } }}
          height={460}
        />
        <LauftreffsSection leitung={THORGE} lauftreff={zeitLauftreff} earlyBirds={zeitEarly} />
        <SponsorBand sponsors={sponsors} />
      </main>
      <SiteFooter logoUrl={config.logoWebUrl ?? config.logoUrl} departmentLabel="Leichtathletik" />
    </>
  )
}

/* ─── Hero ─────────────────────────────────────────────────────────────────── */

function Hero({ lauftreff, earlyBirds }: { lauftreff: string; earlyBirds: string }) {
  return (
    <header className="relative h-screen min-h-[600px] flex flex-col justify-end overflow-hidden bg-navy noise">
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          className="w-full h-full object-cover object-center"
          src={bild('lauf-sonne')}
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
            Biogrund Sportpark, Görsroth
          </span>
        </div>

        <h1 className="anim-up-2 display-giant text-chalk mb-8" style={{ fontSize: 'clamp(2.25rem, 6vw, 5rem)' }}>
          Auf die Plätze,<br />
          <span className="text-gold">fertig, Hünstetten.</span>
        </h1>

        <div className="anim-up-3 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 md:divide-x divide-white/15 mt-2">
          <a href="#kila" className="py-5 pr-4 px-4 hover:bg-white/5 transition-colors">
            <p className="label-cap text-gold mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined fill-icon text-sm">child_care</span>Kinder und Jugend
            </p>
            <p className="text-chalk font-display font-semibold text-sm tracking-display">6 bis 16 Jahre</p>
          </a>
          <a href="#lauftreff" className="py-5 px-4 hover:bg-white/5 transition-colors hidden md:block">
            <p className="label-cap text-gold mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined fill-icon text-sm">directions_run</span>Lauftreff
            </p>
            <p className="text-chalk font-display font-semibold text-sm tracking-display">{lauftreff}</p>
          </a>
          <a href="#lauftreff" className="py-5 px-4 hover:bg-white/5 transition-colors hidden md:block">
            <p className="label-cap text-gold mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined fill-icon text-sm">wb_sunny</span>Early Birds
            </p>
            <p className="text-chalk font-display font-semibold text-sm tracking-display">{earlyBirds}</p>
          </a>
          <div className="py-5 pl-4 flex items-center">
            <Knopf
              cta={{ label: 'Probetraining', href: probetrainingHref('Leichtathletik', 'leichtathletik') }}
              className="bg-gold text-navy font-display font-bold label-cap px-6 py-3 rounded-sm hover:bg-gold-dim active:scale-95 transition-all w-full md:w-auto"
            />
          </div>
        </div>
      </div>
    </header>
  )
}

/* ─── KiLa Kids ─────────────────────────────────────────────────────────────── */

function KilaSection({ gruppen }: { gruppen: typeof GRUPPEN }) {
  return (
    <section className="py-12 bg-chalk" id="kila">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10">

        <div className="mb-6">
          <p className="sec-num mb-3">Kinder und Jugend</p>
          <div className="flex items-end gap-8 flex-wrap">
            <h2 className="display-giant text-navy" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
              Hier wohnt der <span className="text-gold" style={{ WebkitTextStroke: '1px #052856' }}>Wirbelwind</span>
            </h2>
            <p className="text-ink-soft text-sm max-w-sm leading-relaxed mb-2 font-body">
              Laufen, springen, werfen: Mehr braucht ein Kind nicht, um Leichtathlet zu sein. Der Rest kommt mit der Zeit.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="img-zoom relative rounded-lg overflow-hidden min-h-[360px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              src={bild('kinder-rennen')}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent flex flex-col justify-end p-8">
              <p className="text-chalk text-sm max-w-sm leading-relaxed">
                Die Zeiten gelten für die Sommersaison von April bis Oktober. Im Winter frag uns bitte kurz nach Tag und Ort.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {gruppen.map((g, i) => {
              const hell = i === gruppen.length - 1
              return (
                <div key={g.label} className={`rounded-lg p-5 md:p-7 ${hell ? 'bg-mist-mid border border-dashed border-navy/20' : 'bg-navy text-chalk'}`}>
                  <p className={`font-display font-black mb-1 ${hell ? 'text-navy' : 'text-gold'}`} style={{ fontSize: '2.5rem', letterSpacing: '-0.04em', lineHeight: 1 }}>{g.label}</p>
                  <p className={`label-cap mb-3 ${hell ? 'text-navy' : 'text-chalk/80'}`}>{g.titel}</p>
                  <p className={`text-sm leading-relaxed mb-3 ${hell ? 'text-ink-soft' : 'text-chalk/90'}`}>{g.text}</p>
                  <p className={`text-sm font-bold ${hell ? 'text-navy' : 'text-gold'}`}>{g.zeit}</p>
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

function LauftreffsSection({ leitung, lauftreff, earlyBirds }: { leitung: Trainer; lauftreff: string; earlyBirds: string }) {
  return (
    <section className="py-12 bg-navy noise relative overflow-hidden" id="lauftreff">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 relative z-10">

        <div className="mb-6">
          <p className="sec-num text-chalk/80 mb-3">Laufgruppen</p>
          <h2 className="display-giant text-chalk" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
            Laufen kannst du. <span className="text-gold">Lauf mit uns.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="group relative rounded-lg overflow-hidden flex flex-col justify-end" style={{ minHeight: 480 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
              src={bild('lauf-shirt')}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="relative z-10 p-8 md:p-10">
              <span className="label-cap text-gold border border-gold/40 px-3 py-1.5 rounded-sm inline-block mb-5">
                {lauftreff}
              </span>
              <h3 className="display-giant text-chalk mb-4" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>
                Lauftreff<br />Hünstetten
              </h3>
              <p className="text-chalk/90 text-sm max-w-sm leading-relaxed mb-5">
                Mal locker, mal Intervalle, immer in Gesellschaft. Treffpunkt ist die Unterführung an der B417 beim Sportpark. Wer mag, startet mit uns bei Laufveranstaltungen.
              </p>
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
                cta={{ label: 'Ich laufe mit', href: probetrainingHref('Lauftreff', 'lauftreff') }}
                className="self-start bg-chalk text-navy label-cap px-7 py-3 rounded-sm hover:bg-gold active:scale-95 transition-all"
              />
            </div>
          </div>

          <div className="group relative rounded-lg overflow-hidden flex flex-col justify-end" style={{ minHeight: 480 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
              src={bild('lauftreff-start')}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="relative z-10 p-8 md:p-10">
              <span className="label-cap text-gold border border-gold/40 px-3 py-1.5 rounded-sm inline-block mb-5">
                {earlyBirds}
              </span>
              <h3 className="display-giant text-chalk mb-4" style={{ fontSize: 'clamp(28px, 4vw, 52px)' }}>
                Early<br />Birds
              </h3>
              <p className="text-chalk/90 text-sm max-w-sm leading-relaxed mb-5">
                Um sieben hast du geduscht, bevor andere den Wecker ausdrücken. Wir laufen locker, auch Einsteiger kommen mit.
              </p>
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
                cta={{ label: 'Ich laufe mit', href: probetrainingHref('Early Birds', 'lauftreff') }}
                className="self-start bg-chalk text-navy label-cap px-7 py-3 rounded-sm hover:bg-gold active:scale-95 transition-all"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
