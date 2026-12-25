import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('ladyfit')

export default function LadyfitPage() {
  return <KursSeite slug="ladyfit" abteilung="fitness" />
}
