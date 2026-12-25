import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('tanzfitness')

export default function TanzfitnessPage() {
  return <KursSeite slug="tanzfitness" abteilung="fitness" />
}
