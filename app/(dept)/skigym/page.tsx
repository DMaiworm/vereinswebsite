import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('skigym')

export default function SkigymPage() {
  return <KursSeite slug="skigym" abteilung="fitness" />
}
