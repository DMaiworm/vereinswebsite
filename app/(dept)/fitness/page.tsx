import AbteilungsSeite, { abteilungMetadata } from '@/components/shared/AbteilungsSeite'

export const generateMetadata = () => abteilungMetadata('fitness')

export default function FitnessPage() {
  return <AbteilungsSeite slug="fitness" />
}
