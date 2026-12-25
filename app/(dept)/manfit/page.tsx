import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('manfit')

export default function ManfitPage() {
  return <KursSeite slug="manfit" abteilung="fitness" />
}
