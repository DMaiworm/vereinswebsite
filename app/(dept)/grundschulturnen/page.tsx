import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('grundschulturnen')

export default function GrundschulturnenPage() {
  return <KursSeite slug="grundschulturnen" abteilung="kinderturnen" />
}
