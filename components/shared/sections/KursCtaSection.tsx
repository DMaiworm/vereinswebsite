import Knopf, { type Cta } from '@/components/shared/Knopf'
type KursCtaSectionProps = {
  title: string
  description: string
  primaryCta: Cta
  secondaryCta: Cta
  footnote?: string
}

export default function KursCtaSection({ title, description, primaryCta, secondaryCta, footnote }: KursCtaSectionProps) {
  return (
    <section id="kontakt" className="py-12 bg-primary-container text-white relative overflow-hidden">
      <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
        <h2 className="text-headline-lg mb-6">{title}</h2>
        <p className="text-on-primary-container text-body-lg mb-8">{description}</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Knopf cta={primaryCta} className="bg-secondary-container text-on-secondary-fixed font-label-lg px-10 py-5 rounded-lg hover:shadow-xl transition-all" />
          <Knopf cta={secondaryCta} className="border border-white/30 text-white font-label-lg px-10 py-5 rounded-lg hover:bg-white/10 transition-all" />
        </div>
        {footnote && <p className="mt-6 text-on-primary-container/70 text-label-sm">{footnote}</p>}
      </div>
    </section>
  )
}
