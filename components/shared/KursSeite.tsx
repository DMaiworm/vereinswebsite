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
import { kurs } from '@/lib/kurse'
import { kursansicht } from '@/lib/kursansicht'
import { ABTEILUNGSNAME, seitenMetadata } from '@/lib/seite'
import { probetrainingHref } from '@/lib/kontakt'

export async function kursMetadata(slug: string): Promise<Metadata> {
  const k = await kursansicht(slug)
  return seitenMetadata({ titel: k.name, text: `${k.satz} ${k.teaser}`.trim(), bild: k.bilder.hero?.src ?? '', pfad: `/${slug}/` })
}

export default async function KursSeite({ slug }: { slug: string }) {
  const { abteilung } = kurs(slug)
  const [config, sponsors, k] = await Promise.all([fetchClubConfig(), fetchSponsors(), kursansicht(slug)])
  const logoUrl = config.logoWebUrl ?? config.logoUrl ?? null
  const ausprobieren = { label: k.knoepfe.primaer, href: probetrainingHref(k.name) }

  return (
    <div className="bg-background font-body-md text-on-background">
      <BaseNav logoUrl={logoUrl} clubName="Hünstetten" departmentLabel={k.kurz} ctaLabel="Jetzt Anmelden" ctaHref="#kontakt" />
      <main className="pt-20">
        <KursHero
          imageSrc={k.bilder.hero?.src ?? ''}
          imageAlt={k.bilder.hero?.alt ?? ''}
          badge={[k.name, k.badge].filter(Boolean).join(' · ')}
          title={k.satz}
          subtitle={k.teaser}
          primaryCta={ausprobieren}
          secondaryCta={{ label: k.knoepfe.sekundaer, href: '#termine' }}
        />
        <div id="termine">
          {k.termine.map((g, i) => (
            <KursInfoGrid key={i} kurszeit={g.zeiten} ort={g.ort} mitzubringen={k.mitbringen} mitzubringenIcon={k.mitbringenIcon} groupLabel={g.label} />
          ))}
        </div>
        {k.fuerWen && k.bilder.mitte && (
          <ContentSplit title={k.fuerWen.titel} paragraphs={k.fuerWen.absaetze} checkItems={k.fuerWen.punkte} imageSrc={k.bilder.mitte.src} imageAlt={k.bilder.mitte.alt} />
        )}
        {k.schwerpunkte.liste.length > 1 && (
          <BentoSchwerpunkte title={k.schwerpunkte.titel} featured={[k.schwerpunkte.liste[0], k.schwerpunkte.liste[1]]} small={k.schwerpunkte.liste.slice(2)} />
        )}
        {k.ablauf && k.bilder.ablauf && (
          <KonzeptSection
            title="So läuft die Stunde"
            imageSrc={k.bilder.ablauf.src}
            imageAlt={k.bilder.ablauf.alt}
            overlayQuote={k.ablauf.spruch ?? ''}
            paragraphs={k.ablauf.absaetze}
            blockquote={k.ablauf.tipp ?? ''}
          />
        )}
        {k.leitung.map(l => <TrainerCard key={l.name} role={l.rolle} name={l.name} bio={l.text} skills={l.themen} imageSrc={l.foto} />)}
        <KursCtaSection
          title={k.schluss?.titel ?? k.name}
          description={k.schluss?.text ?? ''}
          primaryCta={ausprobieren}
          secondaryCta={{ label: `Mehr aus ${ABTEILUNGSNAME[abteilung]}`, href: `/${abteilung}` }}
          footnote="Ganz unverbindlich. Eine E-Mail genügt."
        />
      </main>
      <SponsorBand sponsors={sponsors} variant="grey" />
      <SiteFooter logoUrl={logoUrl} departmentLabel={k.kurz} variant="light" />
    </div>
  )
}
