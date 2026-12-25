import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import { fetchClubConfig, fetchSponsors } from '@/lib/api'
import Knopf from '@/components/shared/Knopf'
import { asset } from '@/lib/assetPath'
import { portrait } from '@/lib/portraits'
import { bild, seitenMetadata } from '@/lib/seite'
import { BEITRAEGE, DOKUMENTE, VEREIN } from '@/lib/verein'

export const metadata = seitenMetadata({
  titel: 'Mitglied werden', text: 'Ein Beitrag, viele Sportarten. Erwachsene 10 € im Monat, Kinder und Jugendliche 7 €, Familien 16 €.',
  bild: 'workout-spass', pfad: '/mitgliedschaft/',
})

const MITGLIEDSCHAFT_NAV = [
 { label: 'Vorteile', href: '#vorteile' },
 { label: 'Beiträge', href: '#beitraege' },
 { label: 'Anmeldung', href: '#anmeldung' },
 { label: 'Downloads', href: '#downloads' },
]

const SCHRITTE = [
 { zahl: '1', titel: 'Ausprobieren', text: 'Such dir etwas aus und komm zur Schnupperstunde. Dafür musst du kein Mitglied sein.' },
 { zahl: '2', titel: 'Antrag ausfüllen', text: 'Gefällt es dir, füllst du den Antrag online aus. Bei Kindern machen das die Eltern.' },
 { zahl: '3', titel: 'Dabei sein', text: 'Den Rest erledigt unsere Mitgliederverwaltung. Du gehst einfach weiter zum Training.' },
]

export default async function MitgliedschaftPage() {
  const [config, sponsors] = await Promise.all([fetchClubConfig(), fetchSponsors()])
  const logoUrl = config.logoWebUrl ?? config.logoUrl

 return (
 <div className="bg-surface font-body text-on-surface">
 <BaseNav
 logoUrl={logoUrl}
 clubName="Hünstetten"
 departmentLabel="Mitgliedschaft"
 navItems={MITGLIEDSCHAFT_NAV}
 ctaLabel="Mitglied werden"
 ctaHref="#anmeldung"
 />

 <main className="pt-20">

 {/* Hero */}
 <section className="relative min-h-[600px] md:h-[720px] py-20 flex items-center overflow-hidden">
 <div className="absolute inset-0 z-0">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 className="w-full h-full object-cover"
 alt=""
 src={bild('workout-spass')}
 />
 <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,40,86,1)] via-[rgba(5,40,86,0.60)] to-transparent"></div>
 </div>
 <div className="container mx-auto px-8 relative z-10">
 <div className="max-w-4xl">
 <span className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full font-label font-bold text-xs tracking-[0.2em] uppercase mb-6 ">
 Seit {VEREIN.gruendungsjahr}
 </span>
 <h1 className="text-4xl sm:text-5xl md:text-7xl font-headline font-black text-white uppercase leading-[0.9] tracking-tight mb-8">
 Ein Beitrag. <br /><span className="text-secondary-container">Viele Sportarten.</span>
 </h1>
 <p className="text-xl text-white/90 max-w-2xl mb-10 leading-relaxed font-medium">
 Montags Badminton, mittwochs Yoga, freitags Tischtennis: Als Mitglied musst du dich nicht entscheiden.
 </p>
 <div className="flex flex-wrap gap-4">
 <Knopf cta={{ label: 'Antrag online ausfüllen', href: VEREIN.antragOnline }} className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-headline font-bold text-lg shadow-2xl" />
 <Knopf cta={{ label: 'Was es kostet', href: '#beitraege' }} className="bg-white/10 backdrop-blur-md border border-white/40 text-white px-8 py-4 rounded-xl font-headline font-bold text-lg hover:bg-white/20 transition-all" />
 </div>
 </div>
 </div>
 </section>

 {/* Benefits */}
 <section id="vorteile" className="py-12 bg-surface">
 <div className="container mx-auto px-8">
 <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
 <div className="max-w-2xl">
 <span className="text-primary font-label font-bold text-xs tracking-[0.3em] uppercase">Deine Vorteile</span>
 <h2 className="text-4xl md:text-5xl font-headline font-black text-primary uppercase mt-4">Warum bei uns?</h2>
 </div>
 <div className="h-1 w-32 bg-secondary-container mb-2"></div>
 </div>
 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
 <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-lg border-b-8 border-primary hover:-translate-y-2 transition-transform">
 <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-6 ">
 <span className="material-symbols-outlined text-secondary-container text-3xl">groups</span>
 </div>
 <h3 className="text-2xl font-headline font-black text-primary uppercase mb-4">Nah dran</h3>
 <p className="text-on-surface-variant leading-relaxed">Sport im eigenen Ort. Kurze Wege, und nach dem Training kennst du die Leute, die du beim Bäcker triffst.</p>
 </div>
 <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-lg border-b-8 border-secondary-container hover:-translate-y-2 transition-transform">
 <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-6 ">
 <span className="material-symbols-outlined text-secondary-container text-3xl">sports_and_outdoors</span>
 </div>
 <h3 className="text-2xl font-headline font-black text-primary uppercase mb-4">Gute Anlagen</h3>
 <p className="text-on-surface-variant leading-relaxed">Der Biogrund Sportpark mit Kunstrasen, Laufbahn und Gymnastikraum, dazu die Mehrzweckhalle in Görsroth.</p>
 </div>
 <div className="bg-surface-container-lowest p-8 rounded-3xl shadow-lg border-b-8 border-primary hover:-translate-y-2 transition-transform">
 <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-6 ">
 <span className="material-symbols-outlined text-secondary-container text-3xl">diversity_1</span>
 </div>
 <h3 className="text-2xl font-headline font-black text-primary uppercase mb-4">Für jedes Alter</h3>
 <p className="text-on-surface-variant leading-relaxed">Die Jüngsten krabbeln, die Ältesten machen Qi-Gong. Dazwischen liegt alles, was Spaß macht.</p>
 </div>
 </div>
 </div>
 </section>

 {/* Membership Types & Fees */}
 <section id="beitraege" className="py-12 vanguard-gradient text-white overflow-hidden relative">
 <div className="absolute right-0 top-0 opacity-10 font-headline font-black text-[20rem] translate-x-1/2 -translate-y-1/2 select-none">SG</div>
 <div className="container mx-auto px-8 relative z-10">
 <div className="text-center mb-20">
 <h2 className="text-4xl md:text-5xl font-headline font-black uppercase tracking-tight text-secondary-container">
 So viel kostet es
 </h2>
 <p className="text-white/70 mt-4 max-w-xl mx-auto">Der Beitrag gilt für den ganzen Verein, nicht für einen einzelnen Kurs.</p>
 </div>
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
 {BEITRAEGE.map((b) => {
 const familie = b.name === 'Familie'
 return (
 <div key={b.name} className={`rounded-3xl p-8 flex flex-col items-center text-center ${familie ? 'bg-white/10 border-2 border-secondary-container shadow-2xl' : 'bg-white/5 border border-white/10'}`}>
 <h3 className="text-lg font-label font-bold uppercase mb-6">{b.name}</h3>
 <div className="text-5xl font-headline font-black text-secondary-container mb-2">{b.euro} €</div>
 <p className="text-white/90 font-bold mb-4">im Monat</p>
 <p className="text-white/80 text-sm">{b.euro * 12} € im Jahr</p>
 {b.hinweis && <p className="text-white/80 text-sm mt-4">{b.hinweis}</p>}
 </div>
 )
 })}
 </div>
 </div>
 </section>

 {/* Application & Downloads Bento */}
 <section id="anmeldung" className="py-12 bg-surface-container-low">
 <div className="container mx-auto px-8">
 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
 {/* CTA Block */}
 <div className="lg:col-span-2 bg-primary rounded-3xl p-12 text-white flex flex-col justify-between overflow-hidden relative">
 <div className="relative z-10">
 <h2 className="text-4xl font-headline font-black uppercase leading-none mb-6">
 Ein Formular, <span className="text-secondary-container">dann bist du drin.</span>
 </h2>
 <p className="text-xl text-white/80 max-w-md mb-8">
 Der Antrag läuft über das DFBnet, das Portal des Deutschen Fußball-Bundes. Das gilt auch, wenn du bei uns Yoga machst.
 </p>
 <Knopf cta={{ label: 'Zum Mitgliedsantrag', href: VEREIN.antragOnline }} className="bg-secondary-container text-on-secondary-container px-10 py-5 rounded-xl font-headline font-black text-xl shadow-xl" />
 </div>
 <div className="absolute right-0 bottom-0 w-1/2 opacity-20 transform translate-x-10 translate-y-10">
 <span className="material-symbols-outlined text-[20rem]">edit_note</span>
 </div>
 </div>
 {/* Downloads */}
 <div id="downloads" className="bg-surface-container-lowest rounded-3xl p-8 shadow-lg">
 <h3 className="text-2xl font-headline font-black text-primary uppercase mb-8">Zum Nachlesen</h3>
 <div className="space-y-4">
 {Object.values(DOKUMENTE).map(({ titel, stand, pfad }) => (
 <a
 key={pfad}
 className="flex items-center justify-between p-4 bg-surface hover:bg-surface-container-high rounded-xl transition-colors"
 href={asset(pfad)}
 target="_blank"
 rel="noopener"
 >
 <div className="flex flex-col">
 <span className="font-bold text-primary">{titel} (PDF)</span>
 <span className="text-xs text-on-surface-variant font-medium">{stand}</span>
 </div>
 <span className="material-symbols-outlined text-primary group-hover:translate-y-1 transition-transform">download</span>
 </a>
 ))}
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Milestones */}
 <section className="py-12 bg-surface overflow-hidden">
 <div className="container mx-auto px-8">
 <div className="text-center mb-16">
 <span className="text-primary font-label font-bold text-xs tracking-[0.3em] uppercase">Mitglied werden</span>
 <h2 className="text-4xl font-headline font-black text-primary uppercase mt-4">In drei Schritten</h2>
 </div>
 <ol className="flex flex-col md:flex-row gap-8 items-stretch justify-center">
 {SCHRITTE.map((s, i) => {
 const mitte = i === 1
 return (
 <li key={s.zahl} className={`p-8 rounded-3xl text-center w-full md:w-80 shadow-lg ${mitte ? 'bg-primary text-white md:-rotate-1' : 'bg-surface-container-high'}`}>
 <div className={`font-headline font-black text-6xl mb-2 ${mitte ? 'text-secondary-container' : 'text-primary'}`}>{s.zahl}</div>
 <div className="mt-4 h-1 w-12 bg-secondary-container mx-auto"></div>
 <h3 className="mt-4 font-headline font-bold text-xl">{s.titel}</h3>
 <p className={`mt-3 leading-relaxed ${mitte ? 'text-white' : 'text-on-surface-variant'}`}>{s.text}</p>
 </li>
 )
 })}
 </ol>
 </div>
 </section>

 {/* Contact & Admin */}
 <section className="py-12 bg-white border-t-8 border-secondary-container">
 <div className="container mx-auto px-8">
 <div className="flex flex-col lg:flex-row gap-16 items-center">
 <div className="lg:w-1/2">
 <h2 className="text-4xl font-headline font-black text-primary uppercase mb-8">Noch Fragen?</h2>
 <div className="space-y-8">
 <div className="flex gap-6 items-start">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img src={bild(portrait('Stefanie Specht')!)} alt="Steffi Specht" className="w-24 h-24 rounded-xl object-cover shrink-0" />
 <div>
 <h4 className="font-headline font-black text-primary uppercase text-lg">Steffi Specht</h4>
 <p className="text-on-surface-variant">kümmert sich um Anträge, Änderungen und Kündigungen</p>
 <a
 className="break-all text-primary font-bold hover:underline decoration-secondary-container decoration-4"
 href={`mailto:${VEREIN.emailMitglieder}`}
 >
 {VEREIN.emailMitglieder}
 </a>
 </div>
 </div>
 <div className="flex gap-6 items-start">
 <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-xl shrink-0">
 <span className="material-symbols-outlined text-secondary-container">location_on</span>
 </div>
 <div>
 <h4 className="font-headline font-black text-primary uppercase text-lg">Vereinsanschrift</h4>
 <p className="text-on-surface-variant">{VEREIN.name}</p>
 <p className="text-on-surface-variant">{VEREIN.strasse}, {VEREIN.ort}</p>
 </div>
 </div>
 </div>
 </div>
 <div className="lg:w-1/2 w-full h-[400px] rounded-3xl overflow-hidden shadow-2xl relative">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 className="w-full h-full object-cover"
 alt="Das Vereinsheim im Biogrund Sportpark"
 src={bild('sportheim')}
 />
 <div className="absolute inset-0 bg-primary/20 hover:bg-transparent transition-colors"></div>
 </div>
 </div>
 </div>
 </section>

 </main>

 <SponsorBand sponsors={sponsors} variant="grey" />
 <SiteFooter logoUrl={logoUrl} departmentLabel="Mitgliedschaft" variant="dark" />
 </div>
 )
}
