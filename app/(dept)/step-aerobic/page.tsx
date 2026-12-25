import KursSeite, { kursMetadata } from '@/components/shared/KursSeite'

export const generateMetadata = () => kursMetadata('step-aerobic')

export default function StepAerobicPage() {
  return <KursSeite slug="step-aerobic" abteilung="fitness" />
}
