import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('fruehuebtsich-1')

export default function Fruehuebtsich1Page() {
  return <KursSeite slug="fruehuebtsich-1" abteilung="kinderturnen" />
}
