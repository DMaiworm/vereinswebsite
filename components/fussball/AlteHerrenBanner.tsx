import Knopf from '@/components/shared/Knopf'
import { mailHref } from '@/lib/kontakt'
import { bild } from '@/lib/seite'

export default function AlteHerrenBanner() {
  return (
    <section id="alte-herren" className="relative py-12 overflow-hidden scroll-mt-20">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="w-full h-full object-cover" alt="" src={bild('fussball-spiel')} />
        {/* bg-primary/70 → rgba fix per CLAUDE.md */}
        <div className="absolute inset-0 bg-[rgba(5,40,86,0.7)] backdrop-blur-[2px]"></div>
      </div>
      <div className="relative z-10 max-w-screen-2xl mx-auto px-8 text-center">
        <span className="inline-block text-secondary-container font-headline font-bold text-lg mb-4 tracking-[0.2em] uppercase">
          Mittwochs, 19:30 bis 21:00 Uhr
        </span>
        <h2 className="text-4xl md:text-6xl font-headline font-black text-white mb-6 uppercase tracking-tighter">Alte Herren</h2>
        <p className="text-white text-xl md:text-2xl max-w-2xl mx-auto mb-4 font-medium leading-relaxed drop-shadow-lg">
          Früher waren wir schneller. Schöner spielen wir heute.
        </p>
        <p className="text-white text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Fußball ohne Tabellendruck, dafür mit dritter Halbzeit. Sören Jung und Tobias Bruhn freuen sich über jeden, der die Schuhe noch nicht an den Nagel gehängt hat.
        </p>
        <Knopf
          cta={{ label: 'Mitkicken', href: mailHref('Alte Herren: Ich möchte mitkicken') }}
          className="bg-secondary-container text-on-secondary-container px-12 py-5 rounded-full font-headline font-black text-lg uppercase tracking-widest hover:scale-105 active:scale-95 shadow-2xl transition-all duration-300"
        />
      </div>
    </section>
  )
}
