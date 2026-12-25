import { bild } from '@/lib/seite'

export default function VielfaltKooperation() {
  return (
    <section className="py-12 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-10">
          <span className="text-primary font-black uppercase text-sm">Möglichkeiten</span>
          <h2 className="text-3xl md:text-5xl font-black text-primary uppercase tracking-tighter font-headline mt-2">So kann es aussehen</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[250px]">
          {/* Namensrechte */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-3xl bg-primary">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" alt="" src={bild('kunstrasen')} />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent"></div>
            <div className="relative h-full p-8 flex flex-col justify-end">
              <h4 className="text-3xl font-black text-white uppercase font-headline">Namensrechte</h4>
              <p className="text-white/80 font-medium">Unser Sportpark trägt schon einen: Biogrund. Für Räume und Veranstaltungen suchen wir noch Paten.</p>
            </div>
          </div>
          {/* Bandenwerbung */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-3xl bg-secondary-container">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary/10 text-[180px] font-black" style={{ transform: 'skewX(-12deg)' }}>ad_units</span>
            </div>
            <div className="relative h-full p-8 flex flex-col justify-end">
              <h4 className="text-2xl font-black text-primary uppercase font-headline">Bandenwerbung</h4>
              <p className="text-primary font-bold">Jedes Heimspiel, jede Woche, bei jedem Wetter.</p>
            </div>
          </div>
          {/* Trikotwerbung */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-3xl bg-white shadow-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-110 transition-transform duration-700" alt="" src={bild('fussball-angriff')} />
            <div className="relative h-full p-8 flex flex-col justify-end">
              <h4 className="text-2xl font-black text-primary uppercase font-headline">Trikotwerbung</h4>
              <p className="text-on-surface-variant font-medium">Ihr Logo läuft mit, zu Hause und auswärts.</p>
            </div>
          </div>
          {/* Event- & Spieltag */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-3xl vanguard-gradient shadow-2xl">
            <div className="relative h-full p-8 flex flex-col justify-center items-center text-center">
              <span className="material-symbols-outlined text-secondary-container text-5xl mb-4">celebration</span>
              <h4 className="text-2xl font-black text-white uppercase font-headline">Spieltag und Feste</h4>
              <p className="text-white/90 font-medium">Spielball stiften, Getränke liefern, Preise für die Tombola.</p>
            </div>
          </div>
          {/* Geld- & Sachspenden */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-3xl bg-surface-container-highest">
            <div className="relative h-full p-8 flex flex-col justify-end border-2 border-primary/10 rounded-3xl">
              <h4 className="text-2xl font-black text-primary uppercase font-headline">Spenden</h4>
              <p className="text-on-surface-variant font-medium">Geld oder Material. Beides hilft, und eine Quittung gibt es auch.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
