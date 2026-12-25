import AbteilungsSeite, { abteilungMetadata, type AbteilungsInhalt } from '@/components/shared/AbteilungsSeite'

const INHALT: AbteilungsInhalt = {
  slug: 'fitness',
  hero: {
    bild: 'fit-gruppe',
    badge: 'Fitness',
    titel: 'Allein schwitzen kann jeder.',
    text: 'Sieben Kurse von Tanzfitness bis Zirkeltraining. Du bringst die Hallenschuhe mit, wir den Rest der Truppe.',
  },
  zahlen: [
    { value: '7', label: 'Kurse', accent: 'primary' },
    { value: '6', label: 'Kursleitungen', accent: 'secondary' },
    { value: 'Mo–Mi', label: 'Trainingstage', accent: 'primary' },
    { value: '12', label: 'Monate im Jahr', accent: 'secondary' },
  ],
  was: {
    titel: 'Studio kannst du kündigen. Freunde nicht.',
    absaetze: [
      'Bei uns trainierst du in einer festen Gruppe, mit einer Kursleitung, die deinen Namen kennt. Wenn du fehlst, fragt jemand nach. Das hilft an den Tagen, an denen das Sofa lauter ruft.',
    ],
    kacheln: [
      { icon: 'diversity_3', titel: 'Für jedes Alter', text: 'Vom ersten eigenen Hallenschuh bis weit nach der Rente.' },
      { icon: 'tune', titel: 'In deinem Tempo', text: 'Zu den meisten Übungen gibt es eine leichtere und eine schwerere Variante.' },
    ],
    bild: 'workout-spass',
  },
  gruppen: { titel: 'Such dir deine Stunde aus', text: 'Tanzen, Kraft, Ausdauer oder von allem etwas: Jeder Kurs hat seinen eigenen Charakter.' },
  plan: { text: 'Alle Fitnesskurse finden in der Mehrzweckhalle Görsroth statt.' },
  unsicher: { titel: 'Zwei Kurse klingen gut?', text: 'Probier beide aus. Oder schreib uns, was du suchst, und wir sagen dir, wo du gut aufgehoben bist.' },
  warum: {
    titel: 'Eine Stunde Sport,', betont: 'eine Woche Wirkung.',
    text: 'Regelmäßiges Training kräftigt Herz und Muskeln, hält beweglich und macht den Kopf frei. Am besten klappt es mit einem festen Termin und Leuten, auf die man sich freut.',
    punkte: ['Feste Gruppe, feste Zeit', 'Kursleitung, die korrigiert und motiviert', 'Einstieg das ganze Jahr über'],
    bild: 'lady-gruppe', marke: 'Bis Dienstag!',
  },
  schluss: { titel: 'Hallenschuhe hast du noch im Schrank.', text: 'Such dir eine Stunde aus und mach einfach mit. Danach entscheidest du, ob es passt.' },
}

export const metadata = abteilungMetadata(INHALT)

export default function FitnessPage() {
  return <AbteilungsSeite inhalt={INHALT} />
}
