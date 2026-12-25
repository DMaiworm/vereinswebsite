import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const metadata = kursMetadata('workout')

export default function WorkoutPage() {
  return <KursSeite slug="workout" />
}
