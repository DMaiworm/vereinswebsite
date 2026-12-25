import { internalHref } from '@/lib/assetPath'

export type Cta = { label: string; href: string }

/** Knopf, der immer irgendwohin führt. Seiteninterne Pfade bekommen den Basispfad. */
export default function Knopf({ cta, className }: { cta: Cta; className: string }) {
  const extern = /^https?:/.test(cta.href)
  return (
    <a
      href={cta.href.startsWith('/') ? internalHref(cta.href) : cta.href}
      className={`inline-block text-center ${className}`}
      {...(extern ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {cta.label}
    </a>
  )
}
