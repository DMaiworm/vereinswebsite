import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('pilates')

export default function PilatesPage() {
  return <KursSeite slug="pilates" abteilung="gesundheitssport" />
}
