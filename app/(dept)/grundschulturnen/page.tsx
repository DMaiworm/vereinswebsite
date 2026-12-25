import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const metadata = kursMetadata('grundschulturnen')

export default function GrundschulturnenPage() {
  return <KursSeite slug="grundschulturnen" />
}
