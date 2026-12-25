import { internalHref } from '@/lib/assetPath'
import { VEREIN } from '@/lib/verein'

interface SiteFooterProps {
  logoUrl?: string | null
  departmentLabel?: string
  variant?: 'dark' | 'light'
}

export default function SiteFooter({ logoUrl, departmentLabel, variant = 'dark' }: SiteFooterProps) {
  const dark = variant === 'dark'

  const bg         = dark ? 'bg-navy'              : 'bg-surface-container-low font-body'
  const divider    = dark ? 'border-white/5'        : 'border-[#e4e2e1]'
  const heading    = dark ? 'text-gold'             : 'text-navy'
  const logo1      = dark ? 'text-gold'             : 'text-navy'
  const logo2      = dark ? 'text-chalk'            : 'text-navy'
  const body       = dark ? 'text-chalk/60'         : 'text-on-surface-variant'
  const link       = dark ? 'text-chalk/60 hover:text-chalk' : 'text-on-surface hover:text-navy'
  const meta       = dark ? 'text-chalk/40'         : 'text-on-surface-variant'

  return (
    <footer className={`${bg} pt-5 pb-6 overflow-hidden relative`}>
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-6">

          {/* Branding */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              {logoUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logoUrl} alt="SG Hünstetten Logo" className="h-20 w-auto object-contain" />
              )}
              <span className="font-display text-[29px] leading-none">
                <span className={`font-black ${logo1} uppercase`}>SG</span>
                <span className={`font-semibold ${logo2} uppercase ml-0.5`}>HÜNSTETTEN</span>
              </span>
            </div>
            <p className={`${body} max-w-sm leading-relaxed text-sm`}>
              Dein Verein für Ballsport, Fitness und Gesundheit im Idsteiner Land. Seit {VEREIN.gruendungsjahr}.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className={`font-display font-black uppercase tracking-widest text-xs ${heading} mb-3`}>Abteilungen</h4>
              <ul className={`space-y-4 ${body} text-sm font-semibold`}>
                {[
                    'badminton', 'fitness', 'fussball',
                    'gesundheitssport', 'kinderturnen', 'leichtathletik', 'tischtennis',
                  ].map((slug) => (
                  <li key={slug}><a className={`${link} transition-colors`} href={internalHref(`/${slug}`)}>
                    {{ badminton: 'Badminton', fitness: 'Fitness', fussball: 'Fußball',
                       gesundheitssport: 'Gesundheitssport', kinderturnen: 'Kinderturnen',
                       leichtathletik: 'Leichtathletik', tischtennis: 'Tischtennis' }[slug]}
                  </a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className={`font-display font-black uppercase tracking-widest text-xs ${heading} mb-3`}>Verein</h4>
              <ul className={`space-y-4 ${body} text-sm font-semibold`}>
                {[
                  'shop', 'fundgrube', 'impressum', 'geschichte',
                  'mitgliedschaft', 'vorstand', 'sponsoren',
                ].map((slug) => (
                  <li key={slug}><a className={`${link} transition-colors`} href={internalHref(`/${slug}`)}>
                    {{ shop: 'Shop', fundgrube: 'Fundgrube', impressum: 'Impressum', geschichte: 'Geschichte',
                       mitgliedschaft: 'Mitgliedschaft', vorstand: 'Vorstand', sponsoren: 'Sponsoren' }[slug]}
                  </a></li>
                ))}
              </ul>
            </div>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className={`font-display font-black uppercase tracking-widest text-xs ${heading} mb-3`}>Kontakt</h4>
            <address className={`${body} text-sm not-italic leading-relaxed`}>
              {VEREIN.name}<br />{VEREIN.strasse}<br />{VEREIN.ort}
            </address>
            <a className={`${link} transition-colors text-sm font-semibold inline-block mt-4 break-all`} href={`mailto:${VEREIN.email}`}>{VEREIN.email}</a>
          </div>

        </div>

        <div className={`pt-8 border-t ${divider} flex flex-col md:flex-row justify-between items-center gap-6`}>
          <p className={`${meta} text-[10px] font-bold uppercase tracking-[0.2em]`}>
            © {new Date().getFullYear()} SG Hünstetten{departmentLabel ? ` – ${departmentLabel}` : ''}
          </p>
          <div className={`flex gap-6 text-xs font-semibold ${body}`}>
            <a className={`${link} transition-colors`} href={internalHref('/impressum')}>Impressum</a>
            <a className={`${link} transition-colors`} href={internalHref('/impressum#datenschutz')}>Datenschutz</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
