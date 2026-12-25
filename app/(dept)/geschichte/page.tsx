import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import { fetchClubConfig, fetchSponsors, fetchGeschichte } from '@/lib/api'
import type { GeschichteAera } from '@/lib/api'
import Knopf from '@/components/shared/Knopf'
import { mailHref } from '@/lib/kontakt'
import { bild, seitenMetadata } from '@/lib/seite'
import { VEREIN } from '@/lib/verein'

export const metadata = seitenMetadata({
  titel: 'Geschichte', text: 'Angefangen hat es 1947 mit einem Ball. Heute sind wir ein Verein für den ganzen Ort.', bild: 'sportheim', pfad: '/geschichte/',
})

/** Im KlubHaus eingetragen, aber nicht haltbar: Der Verein ist von 1947, 2024 war kein 80. Jubiläum. */
const UNBELEGT = new Set(['80 Jahre Momentum', 'Digitale Transformation'])

/** Quelle: Baufortschritt und Beiträge auf www.sg-huenstetten.de, jfv-huenstetten.de. */
const ms = (jahr: number, titel: string, beschreibung: string, foto?: string) =>
 ({ id: `website-${jahr}-${titel}`, jahr, titel, beschreibung, fotoUrl: foto ? bild(foto) : null })
const SPORTPARK: GeschichteAera = {
 id: 'website-sportpark', titel: 'Der neue Sportpark', zeitraum: '2020 bis heute',
 meilensteine: [
 ms(2020, 'Erster Spatenstich', 'Am 30. Oktober beginnt in Görsroth das größte Bauvorhaben der Vereinsgeschichte. Elf Tage später rollen die Bagger.'),
 ms(2022, 'Das Vereinsheim entsteht', 'Neben Kunstrasen und Laufbahn wächst das neue Vereinsheim in die Höhe. Die Mitglieder packen mit an: Eigenleistungen im Wert von rund 200.000 Euro hat der Verein zugesagt.', 'sportheim'),
 ms(2023, 'Wärme aus der Erde', 'Das Jahr des Innenausbaus. Dazu kommen Photovoltaik auf dem Dach und eine Erdwärmeheizung.'),
 ms(2024, 'Einzug', 'Im April stehen die Möbel. Der Gymnastikraum wird zur Heimat für Yoga, Pilates und Rücken-Fit.', 'yoga'),
 ms(2025, 'Meister auf eigenem Platz', 'Die C-Jugend holt den ersten Titel im Biogrund Sportpark. Zum 1. Juli schließt sich die SG dem Jugendförderverein Hünstetten an.', 'kunstrasen'),
 ],
}

const GESCHICHTE_NAV = [
 { label: 'Gründung', href: '#gruendung' },
 { label: 'Chronik', href: '#chronik', active: true },
 { label: 'Gemeinschaft', href: '#gemeinschaft' },
 { label: 'Mitglied werden', href: '../mitgliedschaft' },
]

type MilestoneProps = {
 year: string
 title: string
 desc: string
 imageUrl?: string
 dotClass: string
 align: 'left' | 'right'
}

function MilestoneItem({ year, title, desc, imageUrl, dotClass, align }: MilestoneProps) {
 const card = (
 <div className={`bg-white p-6 rounded-2xl shadow-md inline-block ${align === 'left' ? 'border-r-4 border-primary' : 'border-l-4 border-secondary-container'}`}>
 <span className="text-3xl font-headline font-black text-primary block mb-1">{year}</span>
 <h4 className="font-headline font-bold text-lg uppercase mb-2">{title}</h4>
 <p className="text-sm text-on-surface-variant max-w-sm">{desc}</p>
 </div>
 )

 const img = imageUrl ? (
 // eslint-disable-next-line @next/next/no-img-element
 <img alt="" className="w-32 h-24 object-cover rounded-xl shadow-lg border-2 border-white" src={imageUrl} />
 ) : null

 const dot = <div className={`z-10 w-4 h-4 ${dotClass} rounded-full absolute left-4 md:left-1/2 md:-ml-2 mt-4 md:mt-0`}></div>

 if (align === 'left') {
 return (
 <div className="relative flex flex-col md:flex-row items-center">
 <div className="md:w-1/2 md:pr-12 md:text-right">{card}</div>
 {dot}
 <div className="md:w-1/2 md:pl-12 mt-4 md:mt-0">{img}</div>
 </div>
 )
 }
 return (
 <div className="relative flex flex-col md:flex-row items-center">
 <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1 mt-4 md:mt-0">
 {img && <div className="ml-auto w-fit">{img}</div>}
 </div>
 {dot}
 <div className="md:w-1/2 md:pl-12 order-1 md:order-2">{card}</div>
 </div>
 )
}

// Styling alterniert zwischen geraden (0,2) und ungeraden (1,3) Ären-Indizes
const ERA_STYLES = [
 { headerBg: 'bg-secondary-container', headerText: 'text-primary',   dotClass: 'bg-primary' },
 { headerBg: 'bg-primary',             headerText: 'text-white',     dotClass: 'bg-secondary-container' },
]

export default async function GeschichtePage() {
 const [config, sponsors, geschichte] = await Promise.all([fetchClubConfig(), fetchSponsors(), fetchGeschichte()])
 const logoUrl = config.logoWebUrl ?? config.logoUrl
 const aeren = [...geschichte.aeren.map(a => ({ ...a, meilensteine: a.meilensteine.filter(m => !UNBELEGT.has(m.titel)) })), SPORTPARK]

 return (
 <div className="bg-background text-on-background font-body selection:bg-secondary-container selection:text-on-secondary-container">
 <BaseNav
 logoUrl={logoUrl}
 clubName="Hünstetten"
 departmentLabel="Chronik"
 navItems={GESCHICHTE_NAV}
 ctaLabel="Mitglied werden"
 ctaHref="../mitgliedschaft"
 />

 <main className="pt-20">

 {/* Hero */}
 <section className="relative h-[600px] flex items-center overflow-hidden">
 <div className="absolute inset-0 z-0">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 alt=""
 className="w-full h-full object-cover opacity-60"
 src={bild('sportheim')}
 />
 <div className="absolute inset-0 bg-gradient-to-r from-[rgba(5,40,86,1)] via-[rgba(5,40,86,0.80)] to-transparent"></div>
 </div>
 <div className="relative z-10 container mx-auto px-6">
 <div className="max-w-4xl">
 <span className="inline-block bg-secondary-container text-on-secondary-container font-headline font-black uppercase tracking-widest px-4 py-1 mb-6 ">
 Seit {VEREIN.gruendungsjahr}
 </span>
 <h1 className="text-5xl md:text-7xl font-headline font-black text-white uppercase tracking-tighter leading-[0.9] mb-4">
 Angefangen hat es <br />
 <span className="text-secondary-container">mit einem Ball.</span>
 </h1>
 <p className="text-xl md:text-2xl font-body text-white/80 max-w-2xl font-medium">
 1947 wollten ein paar Görsrother Fußball spielen. Was daraus geworden ist, liest du hier.
 </p>
 </div>
 </div>
 </section>

 {/* Timeline */}
 <section id="chronik" className="py-12 bg-surface relative timeline-line">
 <div className="container mx-auto px-6 relative">

 {aeren.length === 0 ? (
 <div className="text-center py-24">
 <p className="text-2xl font-headline font-black text-on-surface-variant uppercase tracking-tight">
 Die Chronik ist gerade in Arbeit.
 </p>
 <p className="mt-3 text-on-surface-variant">Schau bald wieder vorbei.</p>
 </div>
 ) : (
 aeren.map((aera, aeraIdx) => {
 const style = ERA_STYLES[aeraIdx % 2]
 const isFirstAera = aeraIdx === 0
 return (
 <div key={aera.id} id={isFirstAera ? 'gruendung' : undefined} className={`mb-32 ${aeraIdx > 0 ? 'pt-24' : ''}`}>
 <div className="flex justify-center mb-16">
 <h2 className={`text-3xl md:text-4xl font-headline font-black ${style.headerText} uppercase tracking-tight ${style.headerBg} px-8 py-3`}>
 {aera.titel.toUpperCase()}{aera.zeitraum ? ` (${aera.zeitraum})` : ''}
 </h2>
 </div>
 <div className="space-y-16">
 {aera.meilensteine.map((ms, msIdx) => (
 <MilestoneItem
 key={ms.id}
 year={String(ms.jahr)}
 title={ms.titel}
 desc={ms.beschreibung ?? ''}
 imageUrl={ms.fotoUrl ?? undefined}
 dotClass={style.dotClass}
 align={msIdx % 2 === 0 ? 'left' : 'right'}
 />
 ))}
 </div>

 {/* Aufruf in der Mitte der Chronik */}
 {aeraIdx === 2 && (
 <div className="mt-24 px-4">
 <div className="bg-primary p-8 md:p-12 rounded-[3rem] md:flex items-center justify-between gap-12">
 <div>
 <h3 className="text-3xl font-headline font-black text-secondary-container mb-4">Wer hat noch Fotos auf dem Dachboden?</h3>
 <p className="text-white font-body text-lg max-w-2xl">
 Alte Mannschaftsbilder, Eintrittskarten, Zeitungsausschnitte: Uns fehlen Bilder aus den ersten Jahrzehnten. Schick uns einen Scan, und deine Erinnerung wird Teil dieser Seite.
 </p>
 </div>
 <Knopf cta={{ label: 'Foto schicken', href: mailHref('Fotos für die Vereinschronik') }} className="mt-6 md:mt-0 shrink-0 bg-secondary-container text-primary px-8 py-3 rounded-xl font-bold" />
 </div>
 </div>
 )}
 </div>
 )
 })
 )}

 </div>
 </section>

 {/* Social Responsibility */}
 <section id="gemeinschaft" className="py-12 vanguard-gradient text-white overflow-hidden">
 <div className="container mx-auto px-6">
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
 <div>
 <span className="font-headline font-bold uppercase tracking-widest text-secondary-container mb-4 block">
 Verein und Schule
 </span>
 <h2 className="text-4xl md:text-5xl font-headline font-black uppercase tracking-tighter mb-8 leading-none">
 130 Kinder, <br />fünf Disziplinen
 </h2>
 <p className="text-xl text-white/80 mb-10 leading-relaxed font-body">
 Jedes Jahr laufen, werfen und springen die Kinder der Panorama-Schule beim Görsrother Fünfkampf. Schule und Verein richten ihn seit 2014 gemeinsam aus. 2025 waren rund 130 Kinder am Start.
 </p>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
 <div className="flex items-start gap-4">
 <span className="material-symbols-outlined text-secondary-container text-4xl">sports_soccer</span>
 <div>
 <h4 className="font-headline font-bold uppercase text-sm tracking-widest mb-1">Fußball-AG</h4>
 <p className="text-white/90 text-sm">2025 vom Hessischen Fußball-Verband als Vorbild ausgezeichnet.</p>
 </div>
 </div>
 <div className="flex items-start gap-4">
 <span className="material-symbols-outlined text-secondary-container text-4xl">directions_run</span>
 <div>
 <h4 className="font-headline font-bold uppercase text-sm tracking-widest mb-1">Heimwettkampf</h4>
 <p className="text-white/90 text-sm">110 Kinder aus neun Vereinen beim Leichtathletiktag im September 2025.</p>
 </div>
 </div>
 </div>
 </div>
 <div className="relative">
 <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl rotate-[-2deg]">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 className="w-full h-full object-cover"
 alt=""
 src={bild('kinder-rennen')}
 />
 </div>
 <div className="absolute -bottom-8 -left-8 bg-secondary-container text-on-secondary-container p-6 rounded-2xl shadow-xl max-w-xs rotate-[4deg]">
 <p className="font-headline font-bold uppercase text-lg leading-tight">
 Sport am Ort.
 </p>
 </div>
 </div>
 </div>
 </div>
 </section>

 {/* Future Outlook */}
 <section className="py-12 bg-white relative">
 <div className="container mx-auto px-6">
 <div className="bg-surface-container-low rounded-[3rem] p-8 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center gap-12 border-b-8 border-primary">
 <div className="md:w-3/5 relative z-10">
 <h2 className="text-4xl md:text-5xl font-headline font-black text-primary uppercase tracking-tighter mb-6">
 Und das nächste Kapitel?
 </h2>
 <p className="text-xl text-on-surface-variant font-body mb-8 leading-relaxed">
 Schreiben die Leute, die heute anfangen. Vielleicht mit Badminton, vielleicht mit Kinderturnen, vielleicht als Trainer. Such dir aus, wo du einsteigst.
 </p>
 <Knopf cta={{ label: 'Unsere Angebote', href: '/#kursangebot' }} className="bg-primary text-white font-headline font-bold px-10 py-4 rounded-xl hover:bg-primary-container transition-all" />
 </div>
 <div className="md:w-2/5">
 <div className="grid grid-cols-2 gap-4">
 <div className="aspect-square rounded-2xl bg-secondary-container flex items-center justify-center p-6 text-center">
 <span className="font-headline font-black text-primary text-xl leading-none">Sport für alle</span>
 </div>
 <div className="aspect-square rounded-2xl bg-primary flex items-center justify-center p-6 text-center">
 <span className="font-headline font-black text-secondary-container text-xl leading-none">Mitten in Hünstetten</span>
 </div>
 </div>
 </div>
 </div>
 </div>
 </section>

 </main>

 <SponsorBand sponsors={sponsors} variant="grey" />
 <SiteFooter logoUrl={logoUrl} departmentLabel="Chronik" variant="dark" />
 </div>
 )
}
