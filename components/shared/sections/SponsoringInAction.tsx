import { bild } from '@/lib/seite'

export default function SponsoringInAction() {
  return (
    <section className="py-12 bg-surface overflow-hidden">
      <div className="container mx-auto px-8 mb-6">
        <h2 className="text-primary font-headline font-black text-3xl md:text-5xl tracking-tight">Dafür machen Sie es</h2>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-8 px-8 no-scrollbar">
        <div className="flex-none w-80 h-96 rounded-3xl overflow-hidden relative kinetic-slant">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="w-full h-full object-cover" alt="" src={bild('fussball-lauf')} />
        </div>
        <div className="flex-none w-[450px] h-96 rounded-3xl overflow-hidden relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="w-full h-full object-cover" alt="" src={bild('fussball-spiel')} />
        </div>
        <div className="flex-none w-80 h-96 rounded-3xl overflow-hidden relative kinetic-slant">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="w-full h-full object-cover" alt="" src={bild('kinder-rennen')} />
        </div>
        <div className="flex-none w-[400px] h-96 rounded-3xl overflow-hidden relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="w-full h-full object-cover" alt="" src={bild('sportheim')} />
        </div>
      </div>
    </section>
  )
}
