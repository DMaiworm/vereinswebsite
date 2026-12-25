import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import { fetchClubConfig, fetchSponsors, fetchVorstand } from '@/lib/api'
import { asset } from '@/lib/assetPath'
import { bild, seitenMetadata } from '@/lib/seite'
import { DOKUMENTE, VEREIN } from '@/lib/verein'

export const metadata = seitenMetadata({
  titel: 'Impressum und Datenschutz', text: 'Anbieter, Vertretung, Vereinsregister und Datenschutz der SG Hünstetten.', bild: 'sportheim', pfad: '/impressum/',
})

/** Entwurf: Der Verein muss den Text vor dem Start der Website prüfen (KlubHaus S-1384). */
const DATENSCHUTZ = [
 { titel: 'Verantwortlich', text: `${VEREIN.name}, ${VEREIN.strasse}, ${VEREIN.ort}, ${VEREIN.email}. Datenschutzbeauftragter ist Sven Theelen, ${VEREIN.emailDatenschutz}.` },
 { titel: 'Besuch der Website', text: 'Dein Browser überträgt technisch nötige Daten an den Webserver, darunter IP-Adresse, Zeitpunkt und aufgerufene Seite. Sie dienen dazu, die Seite auszuliefern und Angriffe abzuwehren (Art. 6 Abs. 1 Buchst. f DSGVO). Diese Website setzt keine Cookies und wertet dein Verhalten nicht aus.' },
 { titel: 'Bilder und Vereinsdaten', text: 'Einige Bilder, Logos und die Fundgrube werden aus unserem Vereinssystem geladen. Es läuft bei Supabase auf Servern in Irland. Dabei wird deine IP-Adresse dorthin übertragen (Art. 6 Abs. 1 Buchst. f DSGVO).' },
 { titel: 'Wenn du uns schreibst', text: 'Wir nutzen deine Angaben, um dir zu antworten (Art. 6 Abs. 1 Buchst. b oder f DSGVO). Danach löschen wir sie, soweit wir sie nicht aufbewahren müssen.' },
 { titel: 'Links zu anderen', text: 'Der Mitgliedsantrag läuft beim DFBnet, der Fanshop bei Sport Göttert. Erst wenn du den Link anklickst, gelten dort die Hinweise des Anbieters.' },
 { titel: 'Deine Rechte', text: 'Du kannst Auskunft, Berichtigung, Löschung, Einschränkung und Übertragung deiner Daten verlangen und der Verarbeitung widersprechen. Beschweren kannst du dich beim Hessischen Beauftragten für Datenschutz und Informationsfreiheit (datenschutz.hessen.de).' },
]

const IMPRESSUM_NAV = [
 { label: 'Impressum', href: '#kontakt', active: true },
 { label: 'Datenschutz', href: '#datenschutz' },
 { label: 'Satzung', href: '#satzung' },
 { label: 'Vorstand', href: '../vorstand' },
]

export default async function ImpressumPage() {
  const [config, sponsors, { vorstand }] = await Promise.all([fetchClubConfig(), fetchSponsors(), fetchVorstand()])
  const vertretung = vorstand.filter(v => v.vertretungsberechtigt)
  if (!vertretung.length) throw new Error('Impressum: Im KlubHaus ist kein Amt als vertretungsberechtigt eingetragen')
  const logoUrl = config.logoWebUrl ?? config.logoUrl

 return (
 <div className="bg-surface font-body text-on-surface">
 <BaseNav
 logoUrl={logoUrl}
 clubName="Hünstetten"
 departmentLabel="Impressum"
 navItems={IMPRESSUM_NAV}
 ctaLabel="Mitglied werden"
 ctaHref="../mitgliedschaft"
 />

 <main className="pt-20">

 {/* Hero Section */}
 <section className="relative h-[400px] flex items-center justify-center overflow-hidden bg-primary">
 <div className="absolute inset-0 opacity-20 scale-110">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 className="w-full h-full object-cover"
 alt=""
 src={bild('sportheim')}
 />
 </div>
 <div className="absolute inset-0 bg-gradient-to-br from-[rgba(5,40,86,0.90)] to-[rgba(34,62,109,0.40)]"></div>
 <div className="relative z-10 text-center px-4">
 <div className="inline-block bg-yellow-400 text-primary font-headline font-black px-4 py-1 mb-4 text-sm tracking-widest uppercase">SG Hünstetten</div>
 <h1 className="text-5xl md:text-7xl font-headline font-black text-white tracking-tighter uppercase leading-none">
 Impressum <br /><span className="text-yellow-400">und Datenschutz</span>
 </h1>
 </div>
 </section>

 {/* Bento Layout Content */}
 <section id="kontakt" className="max-w-7xl mx-auto px-6 py-12">
 <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

 {/* Impressum */}
 <div className="md:col-span-7 bg-surface-container-lowest rounded-3xl p-10 shadow-lg border-l-8 border-primary relative overflow-hidden">
 <span className="material-symbols-outlined text-primary/5 absolute -right-4 -bottom-4 text-9xl font-black">gavel</span>
 <h2 className="text-3xl font-headline font-black text-primary mb-8 uppercase tracking-tight">Impressum</h2>
 <div className="space-y-6 text-on-surface-variant leading-relaxed">
 <div>
 <p className="font-bold text-primary uppercase text-xs tracking-widest mb-1">Vereinsname</p>
 <p className="text-xl font-semibold text-on-surface">{VEREIN.name}</p>
 </div>
 <div className="grid grid-cols-2 gap-8">
 <div>
 <p className="font-bold text-primary uppercase text-xs tracking-widest mb-1">Anschrift</p>
 <p>{VEREIN.strasse}<br />{VEREIN.ort}</p>
 </div>
 <div>
 <p className="font-bold text-primary uppercase text-xs tracking-widest mb-1">Register</p>
 <p>{VEREIN.gericht}<br />{VEREIN.register}</p>
 </div>
 </div>
 <div>
 <p className="font-bold text-primary uppercase text-xs tracking-widest mb-1">Kontakt</p>
 <div className="flex flex-col gap-2">
 <a className="flex items-center gap-2 text-primary underline" href={`mailto:${VEREIN.email}`}>
 <span className="material-symbols-outlined text-sm" aria-hidden="true">mail</span> {VEREIN.email}
 </a>
 </div>
 </div>
 </div>
 </div>

 {/* Vertretung */}
 <div id="vorstand" className="md:col-span-5 bg-primary-container text-white rounded-3xl p-10 shadow-2xl">
 <h2 className="text-3xl font-headline font-black text-yellow-400 mb-6 uppercase tracking-tight">Vertretung</h2>
 <p className="mb-6 text-white leading-relaxed">Vorstand im Sinne des § 26 BGB, jeweils zwei gemeinsam:</p>
 <ul className="space-y-3 mb-8">
 {vertretung.map(({ id, name, bezeichnung }) => <li key={id}><strong>{name}</strong>, {bezeichnung}</li>)}
 </ul>
 <p className="text-white leading-relaxed">Verantwortlich für den Inhalt: Daniel Maiworm, Anschrift wie oben.</p>
 </div>

 {/* Datenschutz */}
 <div id="datenschutz" className="md:col-span-12 bg-surface-container-lowest rounded-3xl p-8 md:p-10 shadow-lg scroll-mt-24">
 <h2 className="text-3xl font-headline font-black text-primary mb-2 uppercase tracking-tight">Datenschutz</h2>
 <p className="text-on-surface-variant mb-8">Welche Daten beim Besuch dieser Website anfallen und welche Rechte du hast.</p>
 <div className="grid md:grid-cols-2 gap-x-12 gap-y-8 leading-relaxed text-on-surface">
 {DATENSCHUTZ.map(({ titel, text }) => (
 <section key={titel}>
 <h3 className="font-headline font-bold text-primary text-lg mb-2">{titel}</h3>
 <p>{text}</p>
 </section>
 ))}
 </div>
 </div>

 {/* Kinderschutz */}
 <div className="md:col-span-12 bg-surface-container-low rounded-3xl p-10 border-r-8 border-primary shadow-lg relative">
 <div className="flex flex-col md:flex-row gap-10 items-center">
 <div className="w-full md:w-2/3">
 <h2 className="text-3xl font-headline font-black text-primary mb-6 uppercase tracking-tight">Wenn dir etwas Sorgen macht</h2>
 <p className="text-on-surface-variant leading-relaxed mb-6">
 Kinder und Jugendliche sollen bei uns sicher Sport treiben. Fühlt sich etwas falsch an, beim Training, auf einer Fahrt oder im Umgang miteinander, dann schreib uns an {VEREIN.email}. Außerhalb des Vereins helfen dir anonym und kostenlos diese Stellen:
 </p>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-outline-variant">
 <span className="material-symbols-outlined text-primary">call</span>
 <span className="text-sm font-bold text-primary">Nummer gegen Kummer: 116 111</span>
 </div>
 <div className="flex items-center gap-3 bg-white p-4 rounded-xl border border-outline-variant">
 <span className="material-symbols-outlined text-primary">call</span>
 <span className="text-sm font-bold text-primary">Hilfe-Telefon: 0800 22 55 530</span>
 </div>
 </div>
 </div>
 <div className="w-full md:w-1/3 bg-primary rounded-2xl p-8 text-center text-white ">
 <span className="material-symbols-outlined text-yellow-400 text-6xl mb-4">favorite</span>
 <p className="font-headline font-black uppercase text-lg leading-tight">Lieber einmal<br />zu viel melden.</p>
 </div>
 </div>
 </div>

 {/* Dokumente */}
 <div id="satzung" className="md:col-span-12 bg-surface-container-high rounded-3xl p-8 border-t-8 border-yellow-400 shadow-lg scroll-mt-24">
 <h2 className="text-2xl font-headline font-black text-primary mb-6 uppercase tracking-tight">Zum Nachlesen</h2>
 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
 {Object.values(DOKUMENTE).map(({ titel, stand, pfad }) => (
 <a key={pfad} className="flex items-center justify-between bg-white p-4 rounded-2xl border border-outline-variant hover:border-primary transition-all" href={asset(pfad)} target="_blank" rel="noopener">
 <div className="flex items-center gap-4">
 <span className="material-symbols-outlined text-primary text-3xl" aria-hidden="true">picture_as_pdf</span>
 <div>
 <p className="font-bold text-primary">{titel}</p>
 <p className="text-xs text-on-surface-variant">{stand}</p>
 </div>
 </div>
 <span className="material-symbols-outlined text-primary" aria-hidden="true">download</span>
 </a>
 ))}
 </div>
 </div>

 </div>
 </section>

 </main>

 <SponsorBand sponsors={sponsors} variant="grey" />
 <SiteFooter logoUrl={logoUrl} departmentLabel="Impressum" variant="dark" />
 </div>
 )
}
