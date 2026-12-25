import Knopf from '@/components/shared/Knopf'
import { mailHref } from '@/lib/kontakt'
import type { Mannschaft } from '@/lib/api'
import { zeitenVon } from '@/lib/termine'

export default function AlteHerrenBanner({ mannschaft }: { mannschaft: Mannschaft }) {
  return (
    <section id="alte-herren" className="relative py-12 overflow-hidden scroll-mt-20">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="w-full h-full object-cover" alt={mannschaft.photoAlt ?? ''} src={mannschaft.photoUrl ?? ''} />
        {/* bg-primary/70 → rgba fix per CLAUDE.md */}
        <div className="absolute inset-0 bg-[rgba(5,40,86,0.7)] backdrop-blur-[2px]"></div>
      </div>
      <div className="relative z-10 max-w-screen-2xl mx-auto px-8 text-center">
        <span className="inline-block text-secondary-container font-headline font-bold text-lg mb-4 tracking-[0.2em] uppercase">
          {zeitenVon(mannschaft).join(' · ')}
        </span>
        <h2 className="text-4xl md:text-6xl font-headline font-black text-white mb-6 uppercase tracking-tighter">{mannschaft.beschreibungTitel ?? mannschaft.name}</h2>
        <p className="text-white text-xl md:text-2xl max-w-2xl mx-auto mb-4 font-medium leading-relaxed drop-shadow-lg">
          {mannschaft.motto}
        </p>
        <p className="text-white text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          {mannschaft.kurztext}
        </p>
        <Knopf
          cta={{ label: mannschaft.heroCta.primaer ?? 'Mitkicken', href: mailHref('Alte Herren: Ich möchte mitkicken') }}
          className="bg-secondary-container text-on-secondary-container px-12 py-5 rounded-full font-headline font-black text-lg uppercase tracking-widest hover:scale-105 active:scale-95 shadow-2xl transition-all duration-300"
        />
      </div>
    </section>
  )
}
