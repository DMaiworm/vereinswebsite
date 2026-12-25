import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('yoga')

export default function YogaPage() {
  return <KursSeite slug="yoga" abteilung="gesundheitssport" />
}
