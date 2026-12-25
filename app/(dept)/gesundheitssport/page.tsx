import AbteilungsSeite, { abteilungMetadata } from '@/components/shared/AbteilungsSeite'

export const generateMetadata = () => abteilungMetadata('gesundheitssport')

export default function GesundheitssportPage() {
  return <AbteilungsSeite slug="gesundheitssport" />
}
