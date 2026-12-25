import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('qi-gong')

export default function QiGongPage() {
  return <KursSeite slug="qi-gong" abteilung="gesundheitssport" />
}
