import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('kids-in-bewegung')

export default function KidsInBewegungPage() {
  return <KursSeite slug="kids-in-bewegung" abteilung="kinderturnen" />
}
