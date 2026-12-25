import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const metadata = kursMetadata('yoga')

export default function YogaPage() {
  return <KursSeite slug="yoga" />
}
