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
import { leitungDer, mannschaftenFuer, termineDer } from '@/lib/kursdaten'
import { internalHref } from '@/lib/assetPath'
import { fetchClubConfig, fetchSponsors } from '@/lib/api'
import { kurseVon, type KursAbteilung } from '@/lib/kurse'
import { probetrainingHref } from '@/lib/kontakt'
import { ABTEILUNGSNAME, bild, seitenMetadata } from '@/lib/seite'

type Kachel = { icon: string; titel: string; text: string }

export interface AbteilungsInhalt {
  slug: KursAbteilung
  hero: { bild: string; badge: string; titel: string; text: string }
  zahlen: StatsBarItem[]
  was: { titel: string; absaetze: string[]; kacheln: [Kachel, Kachel]; bild: string }
  gruppen: { titel: string; text: string }
  plan: { text: string }
  unsicher: { titel: string; text: string }
  warum: { titel: string; betont: string; text: string; punkte: string[]; bild: string; marke: string }
  schluss: { titel: string; text: string }
}

export const abteilungMetadata = (a: AbteilungsInhalt): Metadata =>
  seitenMetadata({ titel: ABTEILUNGSNAME[a.slug], text: `${a.hero.titel} ${a.hero.text}`, bild: a.hero.bild, pfad: `/${a.slug}/` })

export default async function AbteilungsSeite({ inhalt: a }: { inhalt: AbteilungsInhalt }) {
  const kurse = kurseVon(a.slug)
  const [config, sponsors, mannschaften] = await Promise.all([
    fetchClubConfig(), fetchSponsors(), Promise.all(kurse.map(mannschaftenFuer)),
  ])
  const logoUrl = config.logoWebUrl ?? config.logoUrl ?? null
  const name = ABTEILUNGSNAME[a.slug]
  const mitDaten = kurse.map((kurs, i) => ({
    kurs,
    leitung: leitungDer(kurs, mannschaften[i]).map(l => l.name),
    termine: kurs.gruppen.map(g => ({ gruppe: g, ...termineDer(g, mannschaften[i]) })),
  }))
  const zeilen: KursplanZeile[] = mitDaten
    .flatMap(({ kurs, leitung, termine }) => termine.flatMap(t => t.zeiten.map(z => ({
      schluessel: `${kurs.slug}-${t.gruppe.label ?? ''}-${z.sortierung}`,
      tag: z.tag, zeit: z.zeit, sortierung: z.sortierung,
      name: t.gruppe.label && kurs.gruppen.length > 1
        ? (t.gruppe.label.includes(kurs.name) ? t.gruppe.label : `${kurs.name}: ${t.gruppe.label}`)
        : kurs.name,
      zusatz: kurs.saison ?? null,
      fuerWen: t.gruppe.alter ?? kurs.fuerWen.punkte[0],
      leitung: leitung.join(', '),
      ort: t.ort,
      href: `/${kurs.slug}`,
    }))))
    .sort((x, y) => x.sortierung.localeCompare(y.sortierung))

  return (
    <>
      <BaseNav
        logoUrl={logoUrl}
        departmentLabel={name}
        navItems={kurse.map(k => ({ label: k.kurz ?? k.name, href: `/${k.slug}` }))}
        groupCoursesIfOverflow
        ctaLabel={a.slug === 'kinderturnen' ? 'Probetraining' : 'Jetzt Buchen'}
        ctaHref="#cta"
      />

      <main className="pt-20">
        <AbteilungHero
          imageSrc={bild(a.hero.bild)}
          imageAlt=""
          badge={a.hero.badge}
          title={a.hero.titel}
          subtitle={a.hero.text}
          primaryCta={{ label: 'Kurse ansehen', href: '#kurse' }}
          secondaryCta={{ label: 'Zum Kursplan', href: '#kursplan' }}
        />

        <StatsBar items={a.zahlen} />

        <section className="py-12 bg-surface max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-headline text-4xl font-black text-primary leading-tight break-words">{a.was.titel}</h2>
              {a.was.absaetze.map(t => <p key={t} className="text-on-surface-variant text-lg leading-relaxed">{t}</p>)}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {a.was.kacheln.map(k => (
                  <div key={k.titel} className="p-6 bg-surface-container-low border border-outline-variant/10 rounded-2xl shadow-sm">
                    <span className="material-symbols-outlined text-primary mb-4 text-3xl">{k.icon}</span>
                    <h3 className="font-headline font-bold text-primary mb-2">{k.titel}</h3>
                    <p className="text-sm text-on-surface-variant">{k.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[480px] rounded-[2.5rem] overflow-hidden shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" src={bild(a.was.bild)} />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-[2.5rem]"></div>
            </div>
          </div>
        </section>

        <section id="kurse" className="bg-surface-container-low py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-8">
              <h2 className="font-headline text-4xl font-black text-primary mb-4">{a.gruppen.titel}</h2>
              <p className="text-on-surface-variant text-lg max-w-2xl mx-auto">{a.gruppen.text}</p>
            </div>
            <div className="space-y-10">
              {mitDaten.map(({ kurs, termine }, i) => (
                <TeamRow
                  key={kurs.slug}
                  imageUrl={bild(kurs.bilder.karte ?? kurs.bilder.hero)}
                  imageAlt=""
                  tag={kurs.badge}
                  title={kurs.name}
                  description={kurs.teaser}
                  meta={[...termine.flatMap(t => t.zeiten.map(z => z.text)), ...(kurs.saison ? [kurs.saison] : [])]
                    .filter((t, n, alle) => alle.indexOf(t) === n).join(' · ')}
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
              <p className="text-on-surface-variant max-w-xl">{a.plan.text}</p>
            </div>
            <Kursplan zeilen={zeilen} />
            <KursInfoBox
              title={a.unsicher.titel}
              description={a.unsicher.text}
              cta={{ label: 'Frag uns', href: probetrainingHref(name) }}
            />
          </div>
        </section>

        <section className="py-12 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" className="rounded-[3rem] shadow-2xl relative z-10 w-full" src={bild(a.warum.bild)} />
              <div className="absolute -bottom-6 -right-6 bg-secondary-container p-8 rounded-3xl shadow-xl z-20 hidden md:block">
                <div className="text-primary font-headline font-black text-2xl tracking-tighter italic">{a.warum.marke}</div>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="font-headline text-4xl font-black text-primary mb-6 leading-tight">
                {a.warum.titel} <br /><span className="bg-secondary-container px-2 -mx-2 box-decoration-clone">{a.warum.betont}</span>
              </h2>
              <p className="text-on-surface-variant mb-6 leading-relaxed">{a.warum.text}</p>
              <ul className="space-y-4 mb-8">
                {a.warum.punkte.map(p => (
                  <li key={p} className="flex items-center gap-3 text-on-surface-variant font-medium">
                    <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <AbteilungCta
          title={a.schluss.titel}
          subtitle={a.schluss.text}
          primaryCta={{ label: 'Ich will es ausprobieren', href: probetrainingHref(name) }}
          secondaryCta={{ label: 'Kurse ansehen', href: '#kurse' }}
        />
      </main>

      <SponsorBand sponsors={sponsors} variant="grey" />
      <SiteFooter logoUrl={logoUrl} departmentLabel={name} variant="light" />
    </>
  )
}
