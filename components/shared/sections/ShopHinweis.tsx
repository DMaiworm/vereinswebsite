import Knopf from '@/components/shared/Knopf'

/** Bis der Vereinsshop beim Ausrüster wieder öffnet, zeigt die Sektion keine Artikel. */
export default function ShopHinweis() {
  return (
    <section className="py-12" style={{ backgroundColor: '#f6f3f2' }}>
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="font-headline tracking-tighter uppercase" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
            <span className="font-black text-gold" style={{ fontWeight: 900, WebkitTextStroke: '1.5px #052856' }}>SG</span><span className="font-bold text-primary ml-[3px]">HÜNSTETTEN</span>
            {' '}<span className="font-light text-primary">FANSHOP</span>
          </h2>
          <p className="text-on-surface-variant mt-2 text-lg max-w-2xl">Jacke, Trikot, Schal: Unser Shop beim Ausrüster Sport Göttert wird gerade neu bestückt.</p>
        </div>
        <Knopf
          cta={{ label: 'Zum Shop', href: '/shop' }}
          className="shrink-0 px-8 py-4 bg-primary text-white rounded-xl font-headline font-bold hover:bg-primary-container transition-all uppercase tracking-widest shadow-md"
        />
      </div>
    </section>
  )
}
