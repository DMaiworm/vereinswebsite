import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const metadata = kursMetadata('pilates')

export default function PilatesPage() {
  return <KursSeite slug="pilates" />
}
