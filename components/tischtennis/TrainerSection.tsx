import Knopf from '@/components/shared/Knopf'
import { portrait } from '@/lib/kurse'
import { mailHref } from '@/lib/kontakt'
import { bild } from '@/lib/seite'

const PUNKTE = ['Einsteiger willkommen', 'Schläger zum Leihen', 'Einzel und Doppel', 'Kein Ligabetrieb']

export default function TrainerSection() {
  const foto = portrait('Michael Larisch')
  return (
    <section id="trainer" className="bg-surface-container-low py-12 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-12 bg-white p-8 md:p-12 rounded-[2rem] shadow-sm">
          {foto && (
            <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 relative">
              <div className="absolute inset-0 bg-secondary-container/10 rounded-2xl rotate-3" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="Michael Larisch" className="relative z-10 w-full h-full object-cover rounded-2xl shadow-md border-4 border-white" src={bild(foto)} />
            </div>
          )}
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <h2 className="text-3xl font-headline font-black text-primary uppercase">Michael Larisch</h2>
              <span className="bg-primary-container text-primary-fixed px-3 py-1 rounded text-xs font-bold tracking-wider uppercase">Abteilungsleiter</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-6 leading-tight">Dein Ansprechpartner <span className="text-primary/70">für den ersten Freitag.</span></h3>
            <p className="text-on-surface-variant leading-relaxed mb-8 max-w-2xl font-medium">
              Michael kümmert sich um die Abteilung und freitags darum, dass jeder jemanden zum Spielen findet. Meld dich kurz bei Michael, dann bist du beim ersten Mal nicht allein.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {PUNKTE.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-xl" aria-hidden="true">check_circle</span>
                  <span className="font-semibold text-sm text-on-surface">{item}</span>
                </div>
              ))}
            </div>
            <Knopf cta={{ label: 'Michael schreiben', href: mailHref('Tischtennis: Frage', 'tischtennis') }} className="bg-primary text-white px-8 py-3 rounded-xl font-headline font-bold" />
          </div>
        </div>
      </div>
    </section>
  )
}
