import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('achtsamkeit')

export default function AchtsamkeitPage() {
  return <KursSeite slug="achtsamkeit" abteilung="gesundheitssport" />
}
