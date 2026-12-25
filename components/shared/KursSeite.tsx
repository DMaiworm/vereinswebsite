import type { Metadata } from 'next'
import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import KursHero from '@/components/shared/sections/KursHero'
import KursInfoGrid from '@/components/shared/sections/KursInfoGrid'
import ContentSplit from '@/components/shared/sections/ContentSplit'
import BentoSchwerpunkte from '@/components/shared/sections/BentoSchwerpunkte'
import KonzeptSection from '@/components/shared/sections/KonzeptSection'
import TrainerCard from '@/components/shared/sections/TrainerCard'
import KursCtaSection from '@/components/shared/sections/KursCtaSection'
import { fetchClubConfig, fetchSponsors } from '@/lib/api'
import { kurs, portrait } from '@/lib/kurse'
import { leitungDer, mannschaftenFuer, termineDer } from '@/lib/kursdaten'
import { ABTEILUNGSNAME, bild, seitenMetadata } from '@/lib/seite'
import { probetrainingHref } from '@/lib/kontakt'

export function kursMetadata(slug: string): Metadata {
  const k = kurs(slug)
  return seitenMetadata({ titel: k.name, text: `${k.satz} ${k.teaser}`, bild: k.bilder.hero, pfad: `/${k.slug}/` })
}

export default async function KursSeite({ slug }: { slug: string }) {
  const k = kurs(slug)
  const [config, sponsors, mannschaften] = await Promise.all([fetchClubConfig(), fetchSponsors(), mannschaftenFuer(k)])
  const logoUrl = config.logoWebUrl ?? config.logoUrl ?? null
  const kurz = k.kurz ?? k.name
  const ausprobieren = { label: 'Ich will es ausprobieren', href: probetrainingHref(k.name) }

  return (
    <div className="bg-background font-body-md text-on-background">
      <BaseNav logoUrl={logoUrl} clubName="Hünstetten" departmentLabel={kurz} ctaLabel="Jetzt Anmelden" ctaHref="#kontakt" />
      <main className="pt-20">
        <KursHero
          imageSrc={bild(k.bilder.hero)}
          imageAlt=""
          badge={`${k.name} · ${k.badge}`}
          title={k.satz}
          subtitle={k.teaser}
          primaryCta={ausprobieren}
          secondaryCta={{ label: 'Zeit und Ort', href: '#termine' }}
        />
        <div id="termine">
          {k.gruppen.map((g, i) => {
            const t = termineDer(g, mannschaften)
            return (
              <KursInfoGrid
                key={i}
                kurszeit={[...t.zeiten.map(z => z.text), ...(k.saison ? [k.saison] : [])]}
                ort={t.ort}
                mitzubringen={k.mitbringen}
                groupLabel={g.label ? [g.label, g.alter].filter(Boolean).join(', ') : undefined}
              />
            )
          })}
        </div>
        <ContentSplit
          title={k.fuerWen.titel}
          paragraphs={k.fuerWen.absaetze}
          checkItems={k.fuerWen.punkte}
          imageSrc={bild(k.bilder.mitte)}
          imageAlt=""
        />
        <BentoSchwerpunkte title="Das erwartet dich" featured={k.schwerpunkte.gross} small={k.schwerpunkte.klein} />
        <KonzeptSection
          title="So läuft die Stunde"
          imageSrc={bild(k.bilder.ablauf)}
          imageAlt=""
          overlayQuote={k.ablauf.spruch}
          paragraphs={k.ablauf.absaetze}
          blockquote={k.ablauf.tipp}
        />
        {leitungDer(k, mannschaften).map(l => {
          const foto = portrait(l.name)
          return <TrainerCard key={l.name} role="Kursleitung" name={l.name} bio={l.text} skills={l.themen} imageSrc={foto ? bild(foto) : null} />
        })}
        <KursCtaSection
          title={k.schluss.titel}
          description={k.schluss.text}
          primaryCta={ausprobieren}
          secondaryCta={{ label: `Mehr aus ${ABTEILUNGSNAME[k.abteilung]}`, href: `/${k.abteilung}` }}
          footnote="Ganz unverbindlich. Eine E-Mail genügt."
        />
      </main>
      <SponsorBand sponsors={sponsors} variant="grey" />
      <SiteFooter logoUrl={logoUrl} departmentLabel={kurz} variant="light" />
    </div>
  )
}
