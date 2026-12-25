import { fetchClubConfig, fetchSponsors } from '@/lib/api'
import Knopf from '@/components/shared/Knopf'
import { mailHref } from '@/lib/kontakt'
import { bild, seitenMetadata } from '@/lib/seite'
import { VEREIN } from '@/lib/verein'

export const metadata = seitenMetadata({
  titel: 'Partner und Sponsoren', text: 'Firmen aus der Region machen unseren Sport möglich. So werden Sie Partner der SG Hünstetten.', bild: 'sportpark-nacht', pfad: '/sponsoren/',
})
import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import UnserePartner from '@/components/shared/sections/UnserePartner'
import SponsorenEbenen from '@/components/shared/sections/SponsorenEbenen'
import VielfaltKooperation from '@/components/shared/sections/VielfaltKooperation'
import SponsoringInAction from '@/components/shared/sections/SponsoringInAction'

const SPONSOREN_NAV = [
 { label: 'Partner', href: '#partner', active: true },
 { label: 'Möglichkeiten', href: '#pakete' },
 { label: 'Kontakt', href: '#kontakt' },
]

export default async function SponsorenPage() {
  const [config, sponsors] = await Promise.all([fetchClubConfig(), fetchSponsors()])
  const logoUrl = config.logoWebUrl ?? config.logoUrl
 return (
 <div className="bg-background font-body text-on-surface">

 <BaseNav logoUrl={logoUrl} clubName="Hünstetten" departmentLabel="Sponsoring" navItems={SPONSOREN_NAV} ctaLabel="Partner werden" ctaHref="#kontakt" />

 <main className="pt-16">

 {/* Hero Section */}
 <section className="relative min-h-[600px] md:h-[720px] py-20 flex items-center overflow-hidden vanguard-gradient">
 <div className="absolute inset-0 opacity-40">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img alt="" className="w-full h-full object-cover" src={bild('sportpark-nacht')} />
 </div>
 <div className="container mx-auto px-8 relative z-10">
 <div className="max-w-4xl">
 <span className="inline-block bg-secondary-container text-on-secondary-container font-headline font-black uppercase px-4 py-1 tracking-widest mb-6 ">
 Partner und Sponsoren
 </span>
 <h1 className="text-white font-headline font-black uppercase text-4xl sm:text-6xl md:text-8xl leading-[0.9] tracking-tighter mb-8 break-words">
 Ihr Name. <span className="text-secondary-container">Unser Flutlicht.</span>
 </h1>
 <p className="text-white/90 text-xl md:text-2xl font-body max-w-2xl leading-relaxed">
 Trikots, Bälle, Strom für den Abend: Vieles davon bezahlen Firmen aus der Nachbarschaft. Dafür kennt sie hier jeder.
 </p>
 <div className="mt-12 flex flex-wrap gap-6">
 <Knopf cta={{ label: 'Partner werden', href: mailHref('Partnerschaft mit der SG Hünstetten') }} className="bg-secondary-container text-on-secondary-container font-headline font-black px-10 py-4 rounded-xl text-lg shadow-2xl" />
 <Knopf cta={{ label: 'Wer schon dabei ist', href: '#partner' }} className="border-2 border-white/40 text-white font-headline font-bold px-10 py-4 rounded-xl text-lg hover:bg-white/10 transition-colors" />
 </div>
 </div>
 </div>
 <div className="absolute bottom-0 right-0 w-1/3 h-full bg-secondary-container/5 skew-x-[-15deg] translate-x-1/2"></div>
 </section>

 {/* Statistics Section */}
 <section className="py-12 bg-surface relative overflow-hidden">
 <div className="container mx-auto px-8">
 <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
 <div className="p-4 bg-surface-container-lowest rounded-3xl shadow-lg border-b-4 border-secondary-container transform hover:-translate-y-2 transition-transform">
 <div className="text-primary font-headline font-black text-3xl md:text-5xl mb-2">{sponsors.length}</div>
 <div className="text-on-surface-variant font-label font-bold uppercase tracking-widest text-xs">Partner</div>
 </div>
 <div className="p-4 bg-surface-container-lowest rounded-3xl shadow-lg border-b-4 border-secondary-container transform hover:-translate-y-2 transition-transform">
 <div className="text-primary font-headline font-black text-3xl md:text-5xl mb-2">{config.stats.mitglieder ?? '840+'}</div>
 <div className="text-on-surface-variant font-label font-bold uppercase tracking-widest text-xs">Mitglieder</div>
 </div>
 <div className="p-4 bg-surface-container-lowest rounded-3xl shadow-lg border-b-4 border-secondary-container transform hover:-translate-y-2 transition-transform">
 <div className="text-primary font-headline font-black text-3xl md:text-5xl mb-2">7</div>
 <div className="text-on-surface-variant font-label font-bold uppercase tracking-widest text-xs">Abteilungen</div>
 </div>
 <div className="p-4 bg-surface-container-lowest rounded-3xl shadow-lg border-b-4 border-secondary-container transform hover:-translate-y-2 transition-transform">
 <div className="text-primary font-headline font-black text-3xl md:text-5xl mb-2">{VEREIN.gruendungsjahr}</div>
 <div className="text-on-surface-variant font-label font-bold uppercase tracking-widest text-xs">Gründungsjahr</div>
 </div>
 </div>
 </div>
 </section>

 {/* Integrated CTA Section */}
 <section id="kontakt" className="py-12 bg-surface-container-highest relative overflow-hidden">
 <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
 <div>
 <h2 className="font-headline text-4xl md:text-5xl font-black text-primary leading-tight mb-6">
 Reden wir <span className="bg-secondary-container px-2">miteinander.</span>
 </h2>
 <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
 Es gibt kein fertiges Paket von der Stange. Sagen Sie uns, was Ihnen wichtig ist, dann finden wir etwas, das zu Ihrem Betrieb und zu unserem Sport passt.
 </p>
 <div className="flex flex-col sm:flex-row gap-4">
 <Knopf cta={{ label: 'E-Mail an den Vorstand', href: mailHref('Partnerschaft mit der SG Hünstetten') }} className="bg-primary text-on-primary px-8 py-4 rounded-lg font-bold hover:bg-primary-container transition-all shadow-xl" />
 <Knopf cta={{ label: 'Möglichkeiten ansehen', href: '#pakete' }} className="bg-white text-primary border border-primary/20 px-8 py-4 rounded-lg font-bold hover:bg-surface-container-low transition-all" />
 </div>
 </div>
 <div className="relative">
 <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative z-10">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img alt="" className="w-full h-full object-cover" src={bild('fussball-spiel')} />
 </div>
 <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-secondary-container rounded-2xl -z-0 opacity-50"></div>
 <div className="absolute -top-8 -right-8 w-32 h-32 border-4 border-primary rounded-full -z-0"></div>
 </div>
 </div>
 </section>

 <SponsorenEbenen />

 <VielfaltKooperation />

 <UnserePartner sponsors={sponsors} />

 <SponsoringInAction />

 </main>

 <SiteFooter logoUrl={logoUrl} departmentLabel="Sponsoring" />

 </div>
 )
}
