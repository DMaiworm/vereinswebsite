import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('fruehuebtsich-2')

export default function Fruehuebtsich2Page() {
  return <KursSeite slug="fruehuebtsich-2" abteilung="kinderturnen" />
}
