import Knopf from '@/components/shared/Knopf'
import { mailHref } from '@/lib/kontakt'

export default function SponsorenEbenen() {
  return (
    <section id="pakete" className="py-12 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-8">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-primary uppercase tracking-tighter font-headline">Wen möchten Sie fördern?</h2>
          </div>
          <p className="max-w-md text-on-surface-variant font-medium">
            Den ganzen Verein, eine Sportart oder genau die eine Mannschaft, in der Ihre Tochter spielt.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {/* Card: Verein */}
          <div className="group bg-surface-container-lowest p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-b-8 border-transparent hover:border-secondary-container flex flex-col">
            <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-6 transition-transform">
              <span className="material-symbols-outlined text-secondary-container text-3xl">corporate_fare</span>
            </div>
            <h3 className="text-3xl font-black text-primary uppercase font-headline mb-4">VEREIN</h3>
            <p className="text-on-surface-variant mb-8 flex-grow">Sie unterstützen alle Abteilungen auf einmal. Über Projekte und Anschaffungen entscheiden wir gemeinsam.</p>
            <ul className="space-y-4 mb-10 text-sm font-bold text-primary">
              <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> Logo auf dieser Website</li>
              <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> Fester Ansprechpartner im Vorstand</li>
              <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> Werbung im Sportpark</li>
            </ul>
            <Knopf cta={{ label: "Anfragen", href: mailHref("Partnerschaft mit der SG Hünstetten") }} className="w-full py-4 rounded-xl border-2 border-primary text-primary font-black uppercase hover:bg-secondary-container hover:border-secondary-container hover:text-primary transition-all" />
          </div>
          {/* Card: Abteilung */}
          <div className="group bg-primary p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-b-8 border-transparent hover:border-secondary-container flex flex-col">
            <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-6 transition-transform">
              <span className="material-symbols-outlined text-secondary-container text-3xl">sports_soccer</span>
            </div>
            <h3 className="text-3xl font-black text-white uppercase font-headline mb-4">ABTEILUNG</h3>
            <p className="text-white/90 mb-8 flex-grow">Ihr Beitrag kommt dort an, wo Ihr Herz schlägt: beim Badminton, in der Leichtathletik oder beim Kinderturnen.</p>
            <ul className="space-y-4 mb-10 text-sm font-bold text-white/90">
              <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary-container text-lg">check_circle</span> Logo auf der Seite der Abteilung</li>
              <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary-container text-lg">check_circle</span> Dabei bei Turnieren und Wettkämpfen</li>
              <li className="flex items-center gap-3"><span className="material-symbols-outlined text-secondary-container text-lg">check_circle</span> Material und Ausstattung</li>
            </ul>
            <Knopf cta={{ label: "Anfragen", href: mailHref("Partnerschaft mit der SG Hünstetten") }} className="w-full py-4 rounded-xl border-2 border-white text-white font-black uppercase hover:bg-secondary-container hover:border-secondary-container hover:text-primary transition-all" />
          </div>
          {/* Card: Mannschaft */}
          <div className="group bg-surface-container-lowest p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-b-8 border-transparent hover:border-secondary-container flex flex-col">
            <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-8 rotate-3 group-hover:rotate-6 transition-transform">
              <span className="material-symbols-outlined text-secondary-container text-3xl">groups</span>
            </div>
            <h3 className="text-3xl font-black text-primary uppercase font-headline mb-4">MANNSCHAFT</h3>
            <p className="text-on-surface-variant mb-8 flex-grow">Neue Trikots, neue Bälle, eine Mannschaftsfahrt. Kleine Beträge machen hier den größten Unterschied.</p>
            <ul className="space-y-4 mb-10 text-sm font-bold text-primary">
              <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> Ihr Logo auf dem Trikot</li>
              <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> Foto mit der Mannschaft</li>
              <li className="flex items-center gap-3"><span className="material-symbols-outlined text-primary text-lg">check_circle</span> Einladung zum Spiel</li>
            </ul>
            <Knopf cta={{ label: "Anfragen", href: mailHref("Partnerschaft mit der SG Hünstetten") }} className="w-full py-4 rounded-xl border-2 border-primary text-primary font-black uppercase hover:bg-secondary-container hover:border-secondary-container hover:text-primary transition-all" />
          </div>
        </div>
      </div>
    </section>
  )
}
