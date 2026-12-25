import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import { fetchClubConfig, fetchPublicNews, fetchSponsors } from '@/lib/api'
import { renderMarkdown } from '@/lib/markdown'
import { seitenMetadata } from '@/lib/seite'

export const metadata = seitenMetadata({
  titel: 'Aktuelles', text: 'Neues aus der SG Hünstetten.', bild: 'sportheim', pfad: '/aktuelles/',
})

export default async function AktuellesPage() {
  const [config, sponsors, news] = await Promise.all([fetchClubConfig(), fetchSponsors(), fetchPublicNews({ limit: 50 })])
  const logoUrl = config.logoWebUrl ?? config.logoUrl

  return (
    <>
      <BaseNav logoUrl={logoUrl} departmentLabel="Aktuelles" ctaLabel="Mitglied werden" ctaHref="/mitgliedschaft" />
      <main className="pt-32 pb-12 bg-surface">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-display font-extrabold uppercase text-[#052856] mb-10" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>Aktuelles</h1>
          {news.data.length === 0 && <p className="text-on-surface-variant">Gerade gibt es keine Beiträge.</p>}
          <div className="space-y-6">
            {news.data.map(n => (
              <article key={n.id} id={`beitrag-${n.id}`} className="bg-white rounded-lg shadow-sm overflow-hidden scroll-mt-28 target:ring-2 target:ring-[#fde000]">
                {n.imageUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={n.imageUrl} alt={n.imageAlt ?? ''} className="w-full max-h-96 object-cover" />
                )}
                <div className="p-8">
                  <p className="text-sm font-bold text-on-surface-variant mb-2">
                    {new Date(n.publishedAt).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' })}
                  </p>
                  <h2 className="font-display font-bold text-2xl text-[#052856] mb-4">{n.title}</h2>
                  <div className="prose-verein text-on-surface leading-relaxed space-y-4" dangerouslySetInnerHTML={{ __html: renderMarkdown(n.body) }} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <SponsorBand sponsors={sponsors} variant="grey" />
      <SiteFooter logoUrl={logoUrl} variant="light" />
    </>
  )
}
