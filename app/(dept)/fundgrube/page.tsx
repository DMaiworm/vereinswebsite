import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import { fetchClubConfig, fetchSponsors } from '@/lib/api'
import FundgrubeClient from './FundgrubeClient'
import { seitenMetadata } from '@/lib/seite'

export const metadata = seitenMetadata({
  titel: 'Fundgrube', text: 'Trikot, Trinkflasche, einzelner Schuh: Das wurde bei der SG Hünstetten gefunden.', bild: 'sportheim', pfad: '/fundgrube/',
})

const FUNDGRUBE_NAV = [
  { label: 'Fundgrube', href: '#fundstuecke', active: true },
  { label: 'Verlust melden', href: '#verlust' },
]

export default async function FundgrubePage() {
  const [config, sponsors] = await Promise.all([fetchClubConfig(), fetchSponsors()])
  const logoUrl = config.logoWebUrl ?? config.logoUrl

  return (
    <div className="bg-background font-body-md text-on-background">
      <BaseNav
        logoUrl={logoUrl}
        clubName="Hünstetten"
        departmentLabel="Fundgrube"
        navItems={FUNDGRUBE_NAV}
        ctaLabel={null}
      />
      <main className="pt-20">
        <FundgrubeClient />
      </main>
      <SponsorBand sponsors={sponsors} variant="grey" />
      <SiteFooter logoUrl={logoUrl} departmentLabel="Fundgrube" variant="light" />
    </div>
  )
}
