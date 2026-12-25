import Knopf from '@/components/shared/Knopf'
import { mailHref } from '@/lib/kontakt'
import { portrait } from '@/lib/portraits'
import { bild } from '@/lib/seite'

const HANS_JUNG = portrait('Hans Jung')

/** Stand laut Vereinswebsite vom 14.09.2026. Sobald die Trainer im KlubHaus stehen, kommen sie von dort. */
const TEAM = [
  { role: 'Trainer 1. Mannschaft', name: 'Lars Scheerer', desc: 'mit Co-Trainer Pascal Johann' },
  { role: 'Trainer 2. Mannschaft', name: 'Marcel Rusitschka', desc: 'mit Co-Trainer Paul Flohr' },
  { role: 'Mannschaftsverantwortlicher', name: 'Marcel Faust', desc: 'für beide Mannschaften' },
  { role: 'Betreuer 1. Mannschaft', name: 'Jan Bonse und Darius Eichhorn', desc: 'Rund ums Team' },
]

export default function StaffSection() {
  return (
    <section id="kontakt" className="py-12 bg-surface">
      <div className="max-w-screen-2xl mx-auto px-8">
        <h2 className="text-3xl font-headline font-black tracking-tighter text-primary uppercase mb-6 border-b-2 border-primary pb-4 inline-block">Das Team neben dem Platz</h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Sportliche Leitung */}
          <div className="lg:col-span-7 bg-surface-container-low rounded-3xl p-8 shadow-sm border border-outline-variant/20 flex flex-col md:flex-row gap-8 items-center md:items-start group hover:shadow-xl transition-all duration-500">
            <div className="w-full md:w-64 h-80 shrink-0 relative overflow-hidden rounded-2xl shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt="Hans Jung"
                src={HANS_JUNG ? bild(HANS_JUNG) : ''}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(5,40,86,0.4)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex-1 flex flex-col justify-center">
              <div className="inline-block bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 w-fit">Sportlicher Leiter</div>
              <h3 className="text-4xl font-headline font-black text-primary mb-4 uppercase tracking-tighter">Hans Jung</h3>
              <p className="text-base text-on-surface-variant leading-relaxed mb-6 font-medium">
                Hans verantwortet den Seniorenfußball der SG. Du willst mitspielen, kommst neu nach Hünstetten oder suchst einen Verein, in dem du auch zum Einsatz kommst? Er ist dein erster Ansprechpartner.
              </p>
              <div className="flex gap-4">
                <Knopf
                  cta={{ label: 'Probetraining anfragen', href: mailHref('Fußball: Probetraining') }}
                  className="font-headline font-bold text-white bg-primary px-6 py-2.5 rounded-full shadow-md hover:bg-primary-container transition-all text-sm"
                />
              </div>
            </div>
          </div>

          {/* Additional Staff 2×2 */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TEAM.map(({ role, name, desc }) => (
              <div key={name} className="bg-surface-container rounded-2xl p-5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all group">
                <div className="w-20 h-20 mb-4 rounded-xl shadow-md border-2 border-white bg-surface-container-low flex items-center justify-center" aria-hidden="true">
                  <span className="material-symbols-outlined text-primary text-4xl">person</span>
                </div>
                <span className="text-on-surface-variant font-bold text-xs mb-1">{role}</span>
                <h3 className="text-sm font-headline font-extrabold text-primary leading-tight">{name}</h3>
                <p className="text-xs text-on-surface-variant mt-2 font-medium">{desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
