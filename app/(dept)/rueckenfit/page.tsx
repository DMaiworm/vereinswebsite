import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('rueckenfit')

export default function RueckenfitPage() {
  return <KursSeite slug="rueckenfit" abteilung="gesundheitssport" />
}
