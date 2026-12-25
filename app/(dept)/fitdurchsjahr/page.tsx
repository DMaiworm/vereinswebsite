import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('fitdurchsjahr')

export default function FitdurchsjahrPage() {
  return <KursSeite slug="fitdurchsjahr" abteilung="fitness" />
}
