import BaseNav from '@/components/shared/layout/BaseNav'
import SiteFooter from '@/components/shared/layout/SiteFooter'
import SponsorBand from '@/components/shared/layout/SponsorBand'
import { fetchClubConfig, fetchSponsors } from '@/lib/api'
import Knopf from '@/components/shared/Knopf'
import { mailHref } from '@/lib/kontakt'
import { portrait } from '@/lib/kurse'
import { bild, seitenMetadata } from '@/lib/seite'
import { ABTEILUNGSLEITUNG, VORSTAND } from '@/lib/verein'

export const metadata = seitenMetadata({
  titel: 'Vorstand', text: 'Die Menschen, die den Laden am Laufen halten: Vorstand und Abteilungsleitungen der SG Hünstetten.', bild: 'sportheim', pfad: '/vorstand/',
})

const VORSTAND_NAV = [
 { label: 'Vorstand', href: '#vorstand', active: true },
 { label: 'Impressum', href: '../impressum' },
 { label: 'Mitglied werden', href: '../mitgliedschaft' },
]

function getInitials(name: string): string {
  const parts = name.trim().split(' ')
  return parts.length >= 2
    ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
    : name.slice(0, 2).toUpperCase()
}

export default async function VorstandPage() {
 const [config, sponsors] = await Promise.all([fetchClubConfig(), fetchSponsors()])
 const logoUrl = config.logoWebUrl ?? config.logoUrl
 const karte = (p: { name: string; amt: string }) => ({ ...p, foto: portrait(p.name) })
 const vorstand = VORSTAND.map(karte)
 const abteilungsleiter = ABTEILUNGSLEITUNG.map(karte)

 return (
 <div className="bg-surface text-on-surface font-body">
 <BaseNav
   logoUrl={logoUrl}
   clubName="Hünstetten"
   departmentLabel="Vorstand"
   navItems={VORSTAND_NAV}
   ctaLabel="Mitglied werden"
   ctaHref="#join"
 />

 <main className="pt-20">

   {/* Hero Section */}
   <section className="relative min-h-[560px] md:h-[680px] py-20 flex items-center overflow-hidden">
     <div className="absolute inset-0 z-0">
       {/* eslint-disable-next-line @next/next/no-img-element */}
       <img
         className="w-full h-full object-cover brightness-75"
         alt=""
         src={bild('sportpark-nacht')}
       />
       <div className="absolute inset-0 vanguard-gradient opacity-40 mix-blend-multiply"></div>
     </div>
     <div className="relative z-10 px-8 md:px-16 lg:px-24 max-w-5xl">
       <span className="inline-block bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full font-label text-xs font-bold uppercase tracking-widest mb-6 ">
         Vorstand und Abteilungen
       </span>
       <h1 className="font-headline font-black text-5xl md:text-7xl text-white leading-[0.9] tracking-tight mb-6">
         Sie halten <br /> <span className="text-secondary-container">den Laden am Laufen.</span>
       </h1>
       <p className="font-body text-lg md:text-xl text-white/90 max-w-2xl leading-relaxed">
         Hallenzeiten, Beiträge, Bälle, Bauanträge: Irgendjemand muss sich kümmern. Bei uns tun das diese Leute, ehrenamtlich und nach Feierabend.
       </p>
     </div>
   </section>

   {/* Der Vorstand */}
   {vorstand.length > 0 && (
     <section id="vorstand" className="py-12 px-8 md:px-16 lg:px-24 bg-surface scroll-mt-20">
       <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
         <div>
           <h2 className="font-headline font-black text-4xl md:text-5xl text-primary tracking-tight uppercase">
             Der Vorstand
           </h2>
           <div className="h-2 w-32 bg-secondary-container mt-4"></div>
         </div>
         <p className="font-body text-on-surface-variant max-w-md">
           Fünf Personen, ein Postfach: Unter vorstand@sg-huenstetten.de erreichst du alle zusammen.
         </p>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
         {vorstand.map((person) => (
           <div key={person.name} className="group">
             <div className="relative rounded-3xl overflow-hidden shadow-lg mb-4 aspect-[4/5] bg-surface-container flex items-center justify-center">
               {person.foto ? (
                 /* eslint-disable-next-line @next/next/no-img-element */
                 <img
                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                   alt={person.name}
                   src={bild(person.foto)}
                 />
               ) : (
                 <span className="font-headline font-black text-5xl text-primary/70">
                   {getInitials(person.name)}
                 </span>
               )}
             </div>
             <h3 className="font-headline font-bold text-xl text-primary">{person.name}</h3>
             <p className="font-label text-xs font-bold uppercase text-on-surface-variant">{person.amt}</p>
           </div>
         ))}
       </div>
     </section>
   )}

   {/* Unsere Abteilungsleiter */}
   {abteilungsleiter.length > 0 && (
     <section className="py-12 px-8 md:px-16 lg:px-24 bg-surface-container-low">
       <div className="text-center mb-16">
         <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-primary mb-4 block">Deine Ansprechpartner</span>
         <h2 className="font-headline font-black text-4xl md:text-5xl text-primary tracking-tight uppercase break-words">Die Abteilungen</h2>
       </div>
       <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
         {abteilungsleiter.map((person) => (
           <div key={person.name} className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-outline-variant/10 group">
             <div className="w-24 h-24 bg-primary-container rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform overflow-hidden">
               {person.foto ? (
                 /* eslint-disable-next-line @next/next/no-img-element */
                 <img
                   src={bild(person.foto)}
                   alt={person.name}
                   className="w-full h-full object-cover"
                 />
               ) : (
                 <span className="font-headline font-bold text-xl text-secondary-container">
                   {getInitials(person.name)}
                 </span>
               )}
             </div>
             <h3 className="font-headline font-bold text-lg text-primary mb-1">{person.name}</h3>
             <p className="font-label text-xs font-bold text-on-surface-variant">
               {person.amt}
             </p>
           </div>
         ))}
       </div>
     </section>
   )}

   {/* Werde Teil des Teams CTA */}
   <section id="join" className="py-12 px-8 md:px-16 lg:px-24">
     <div className="max-w-6xl mx-auto rounded-[3rem] overflow-hidden bg-surface-container-lowest shadow-2xl flex flex-col md:flex-row border border-outline-variant/10">
       <div className="md:w-1/2 relative h-64 md:h-auto">
         {/* eslint-disable-next-line @next/next/no-img-element */}
         <img
           className="w-full h-full object-cover"
           alt=""
           src={bild('kila-team')}
         />
         <div className="absolute inset-0 bg-primary/20"></div>
       </div>
       <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
         <h2 className="font-headline font-black text-4xl md:text-5xl text-primary tracking-tight uppercase mb-6 leading-none">
           Eine Stunde Zeit?
         </h2>
         <p className="font-body text-lg text-on-surface-variant mb-10">
           Kuchen verkaufen, eine Gruppe leiten, die Website pflegen: Es gibt für jeden etwas zu tun, auch wenn du nur ab und zu kannst.
         </p>
         <div className="flex flex-col sm:flex-row gap-4">
           <Knopf cta={{ label: 'Ich helfe mit', href: mailHref('Ich möchte mithelfen') }} className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-headline font-black shadow-lg" />
         </div>
       </div>
     </div>
   </section>

 </main>

 <SponsorBand sponsors={sponsors} variant="grey" />
 <SiteFooter logoUrl={logoUrl} departmentLabel="Vorstand" variant="dark" />
 </div>
 )
}
