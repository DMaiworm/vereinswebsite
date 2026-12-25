import AbteilungsSeite, { abteilungMetadata } from '@/components/shared/AbteilungsSeite'

export const generateMetadata = () => abteilungMetadata('kinderturnen')

export default function KinderturnenPage() {
  return <AbteilungsSeite slug="kinderturnen" />
}
