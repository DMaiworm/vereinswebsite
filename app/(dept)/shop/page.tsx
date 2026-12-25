import { fetchClubConfig, fetchSponsors } from '@/lib/api'
import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import Knopf from '@/components/shared/Knopf'
import { mailHref } from '@/lib/kontakt'
import { bild, seitenMetadata } from '@/lib/seite'
import { VEREIN } from '@/lib/verein'

export const metadata = seitenMetadata({
  titel: 'Fanshop', text: 'Trikots, Jacken und Schals in Blau und Gelb: Unser Shop beim Ausrüster Sport Göttert.', bild: 'fussball-angriff', pfad: '/shop/',
})

export default async function ShopPage() {
  const [config, sponsors] = await Promise.all([fetchClubConfig(), fetchSponsors()])
  const logoUrl = config.logoWebUrl ?? config.logoUrl

  return (
    <>
      <BaseNav logoUrl={logoUrl} departmentLabel="Fan-Shop" ctaLabel={null} />
      <main className="pt-20">
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-[#052856]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={bild('fussball-angriff')} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,40,86,0.95)] via-[rgba(5,40,86,0.6)] to-transparent" />
          <div className="relative max-w-screen-xl mx-auto px-6 md:px-10 py-20 w-full">
            <h1 className="font-headline font-black text-white uppercase leading-[0.95] tracking-tighter" style={{ fontSize: 'clamp(2.25rem, 7vw, 5rem)' }}>
              Blau. Gelb.<br /><span className="text-[#fde000]">Hünstetten.</span>
            </h1>
            <p className="text-white text-xl leading-relaxed max-w-xl mt-6">
              Unsere Vereinskleidung gibt es beim Ausrüster Sport Göttert. Der Shop wird gerade neu bestückt. Brauchst du vorher etwas, schreib uns.
            </p>
            <div className="flex flex-wrap gap-4 mt-10">
              <Knopf cta={{ label: 'Zum Shop bei Sport Göttert', href: VEREIN.shop }} className="bg-[#fde000] text-[#052856] px-8 py-4 rounded-xl font-headline font-bold" />
              <Knopf cta={{ label: 'Nach Kleidung fragen', href: mailHref('Vereinskleidung') }} className="border-2 border-white/50 text-white px-8 py-4 rounded-xl font-headline font-bold hover:bg-white/10" />
            </div>
          </div>
        </section>
      </main>
      <SponsorBand sponsors={sponsors} variant="grey" />
      <SiteFooter logoUrl={logoUrl} departmentLabel="Fanshop" />
    </>
  )
}
