import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('workout')

export default function WorkoutPage() {
  return <KursSeite slug="workout" abteilung="fitness" />
}
