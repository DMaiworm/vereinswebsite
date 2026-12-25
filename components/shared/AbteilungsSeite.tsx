import type { Metadata } from 'next'
import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import AbteilungHero from '@/components/shared/sections/AbteilungHero'
import AbteilungCta from '@/components/shared/sections/AbteilungCta'
import KursInfoBox from '@/components/shared/sections/KursInfoBox'
import Kursplan, { type KursplanZeile } from '@/components/shared/sections/Kursplan'
import StatsBar, { type StatsBarItem } from '@/components/shared/sections/StatsBar'
import TeamRow from '@/components/shared/sections/TeamRow'
import { internalHref } from '@/lib/assetPath'
import { fetchAbteilung, fetchClubConfig, fetchSponsors, type Mannschaft } from '@/lib/api'
import { leitungVon } from '@/lib/kursansicht'
import { probetrainingHref } from '@/lib/kontakt'
import { ABTEILUNGSNAME, seitenMetadata, type KursAbteilung } from '@/lib/seite'
import { ortOder, sortierungVon, slotsVon, zeitText } from '@/lib/termine'

const absaetze = (text: string | null | undefined) => (text ?? '').split(/\n\s*\n/).map(t => t.trim()).filter(Boolean)

/** Gelb hinterlegt wird der Teil nach dem ersten Komma, ohne Komma die letzten beiden Wörter. */
function ueberschriftTeile(titel: string): [string, string] {
  const komma = titel.indexOf(', ')
  const schnitt = komma > 0 ? komma + 1 : titel.split(' ').slice(0, -2).join(' ').length
  return [titel.slice(0, schnitt), titel.slice(schnitt).trim()]
}

export async function abteilungMetadata(slug: KursAbteilung): Promise<Metadata> {
  const a = await fetchAbteilung(slug)
  return seitenMetadata({ titel: a.name, text: [a.tagline, a.kurztext].filter(Boolean).join(' '), bild: a.heroImageUrl ?? '', pfad: `/${slug}/` })
}

function planzeilen(kurs: Mannschaft): KursplanZeile[] {
  const basis = { zusatz: kurs.zeitraum, fuerWen: kurs.zielgruppeText ?? kurs.punkte[0] ?? '', leitung: leitungVon(kurs).map(l => l.name).join(', '), href: `/${kurs.slug}` }
  const slots = slotsVon(kurs)
  if (slots.length === 0) return [{ ...basis, schluessel: `${kurs.slug}`, tag: 'Auf Anfrage', zeit: '', sortierung: '9', name: kurs.name, ort: ortOder(kurs.kursort, '') }]
  return slots.map(s => ({
    ...basis,
    schluessel: `${kurs.slug}-${s.gruppe ?? ''}-${sortierungVon(s)}`,
    tag: s.wochentag,
    zeit: `${s.startTime.slice(0, 5)} bis ${s.endTime.slice(0, 5)} Uhr`,
    sortierung: sortierungVon(s),
    name: !s.gruppe ? kurs.name : s.gruppe.includes(kurs.name) ? s.gruppe : `${kurs.name}: ${s.gruppe}`,
    ort: ortOder(s.ort, kurs.kursort ?? ''),
  }))
}

const terminZeile = (kurs: Mannschaft) => {
  const zeiten = slotsVon(kurs).map(s => zeitText(s.wochentag, s.startTime, s.endTime))
  return [...(zeiten.length > 0 ? zeiten : ['Termin auf Anfrage']), ...(kurs.zeitraum ? [kurs.zeitraum] : [])].join(' · ')
}

export default async function AbteilungsSeite({ slug }: { slug: KursAbteilung }) {
  const [config, sponsors, a] = await Promise.all([fetchClubConfig(), fetchSponsors(), fetchAbteilung(slug)])
  const logoUrl = config.logoWebUrl ?? config.logoUrl ?? null
  const name = ABTEILUNGSNAME[slug]
  const kurse = a.mannschaften.filter(m => m.slug)
  const zeilen = kurse.flatMap(planzeilen).sort((x, y) => x.sortierung.localeCompare(y.sortierung))
  const zahlen: StatsBarItem[] = a.stats.map((z, i) => ({ value: z.wert, label: z.label, accent: i % 2 === 0 ? 'primary' : 'secondary' }))
  const warum = a.praevention
  const [warumTitel, warumBetont] = ueberschriftTeile(warum?.titel ?? '')

  return (
    <>
      <BaseNav
        logoUrl={logoUrl}
        departmentLabel={name}
        navItems={kurse.map(k => ({ label: k.shortName ?? k.name, href: `/${k.slug}` }))}
        groupCoursesIfOverflow
        ctaLabel={slug === 'kinderturnen' ? 'Probetraining' : 'Jetzt Buchen'}
        ctaHref="#cta"
      />

      <main className="pt-20">
        <AbteilungHero
          imageSrc={a.heroImageUrl ?? ''}
          imageAlt={a.heroImageAlt ?? ''}
          badge={a.badge ?? name}
          title={a.tagline ?? name}
          subtitle={a.kurztext ?? ''}
          primaryCta={{ label: a.heroCta.primaer ?? 'Kurse ansehen', href: '#kurse' }}
          secondaryCta={{ label: a.heroCta.sekundaer ?? 'Zum Kursplan', href: '#kursplan' }}
        />

        <StatsBar items={zahlen} />

        <section className="py-12 bg-surface max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-headline text-4xl font-black text-primary leading-tight break-words">{a.beschreibungTitel ?? name}</h2>
              {absaetze(a.langbeschreibung).map(t => <p key={t} className="text-on-surface-variant text-lg leading-relaxed">{t}</p>)}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {a.usps.map(k => (
                  <div key={k.titel} className="p-6 bg-surface-container-low border border-outline-variant/10 rounded-2xl shadow-sm">
                    <span className="material-symbols-outlined text-primary mb-4 text-3xl">{k.icon ?? 'favorite'}</span>
                    <h3 className="font-headline font-bold text-primary mb-2">{k.titel}</h3>
                    <p className="text-sm text-on-surface-variant">{k.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[480px] rounded-[2.5rem] overflow-hidden shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" src={a.textFotoUrl ?? a.heroImageUrl ?? ''} />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[2.5rem]"></div>
            </div>
          </div>
        </section>

        <section id="kurse" className="bg-surface-container-low py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-8">
              <h2 className="font-headline text-4xl font-black text-primary mb-4">{a.kurse.titel ?? 'Unsere Kurse'}</h2>
              <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">{a.kurse.text}</p>
            </div>
            <div className="space-y-10">
              {kurse.map((kurs, i) => (
                <TeamRow
                  key={kurs.slug}
                  imageUrl={kurs.photoUrl ?? ''}
                  imageAlt={kurs.photoAlt ?? ''}
                  tag={kurs.badge ?? ''}
                  title={kurs.name}
                  description={kurs.kurztext ?? ''}
                  meta={terminZeile(kurs)}
                  href={internalHref(`/${kurs.slug}`)}
                  imageLeft={i % 2 === 0}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="kursplan" className="py-12 bg-surface">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12">
              <h2 className="font-headline text-4xl font-black text-primary mb-4">Die Woche auf einen Blick</h2>
              <p className="text-on-surface-variant max-w-xl">{a.kurse.planText}</p>
            </div>
            <Kursplan zeilen={zeilen} />
            <KursInfoBox
              title={a.kurse.hinweisTitel ?? 'Noch unsicher?'}
              description={a.kurse.hinweisText ?? ''}
              cta={{ label: a.kurse.hinweisKnopf ?? 'Frag uns', href: probetrainingHref(name) }}
            />
          </div>
        </section>

        {warum && <section className="py-12 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="rounded-[3rem] shadow-2xl relative z-10 w-full" src={warum.fotoUrl ?? ''} />
              <div className="absolute -bottom-6 -right-6 bg-secondary-container p-8 rounded-3xl shadow-xl z-20 hidden md:block">
                <div className="text-primary font-headline font-black text-2xl tracking-tighter italic">{warum.zitat}</div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="font-headline text-4xl font-black text-primary mb-6 leading-tight">
                {warumTitel} <br /><span className="bg-secondary-container px-2 -mx-2 box-decoration-clone">{warumBetont}</span>
              </h2>
              <p className="text-on-surface-variant mb-6 leading-relaxed">{warum.text}</p>
              <ul className="space-y-4 mb-8">
                {warum.vorteile.map(p => (
                  <li key={p} className="flex items-center gap-3 text-on-surface-variant font-medium">
                    <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>}

        <AbteilungCta
          title={a.schluss.titel ?? name}
          subtitle={a.schluss.text ?? ''}
          primaryCta={{ label: a.schluss.knopfPrimaer ?? 'Ich will es ausprobieren', href: probetrainingHref(name) }}
          secondaryCta={{ label: a.schluss.knopfSekundaer ?? 'Kurse ansehen', href: '#kurse' }}
        />
      </main>

      <SponsorBand sponsors={sponsors} variant="grey" />
      <SiteFooter logoUrl={logoUrl} departmentLabel={name} variant="light" />
    </>
  )
}
