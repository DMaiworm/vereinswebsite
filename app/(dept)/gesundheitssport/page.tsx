import AbteilungsSeite, { abteilungMetadata, type AbteilungsInhalt } from '@/components/shared/AbteilungsSeite'

const INHALT: AbteilungsInhalt = {
  slug: 'gesundheitssport',
  hero: {
    bild: 'ruecken-hoch',
    badge: 'Gesundheitssport',
    titel: 'Dein Körper hat Post für dich.',
    text: 'Es zwickt im Nacken, der Kopf ist voll, der Rücken meldet sich? Fünf Kurse, die gut tun, ohne dich zu überfordern.',
  },
  zahlen: [
    { value: '5', label: 'Kurse', accent: 'primary' },
    { value: '6', label: 'Termine pro Woche', accent: 'secondary' },
    { value: 'Di–Do', label: 'Kurstage', accent: 'primary' },
    { value: '0', label: 'Vorkenntnisse nötig', accent: 'secondary' },
  ],
  was: {
    titel: 'Sport, nach dem es dir besser geht als vorher',
    absaetze: [
      'Im Gesundheitssport geht es nicht um Bestzeiten. Wir kräftigen, was dich trägt, lösen, was verspannt ist, und üben, zur Ruhe zu kommen.',
    ],
    kacheln: [
      { icon: 'accessibility_new', titel: 'Für den Körper', text: 'Rücken-Fit und Pilates stärken Rumpf und Haltung, schonend für die Gelenke.' },
      { icon: 'self_improvement', titel: 'Für den Kopf', text: 'Yoga, Qi-Gong und Achtsamkeit bringen Bewegung und Ruhe zusammen.' },
    ],
    bild: 'pilates-dehnen',
  },
  gruppen: { titel: 'Fünf Wege, sich etwas Gutes zu tun', text: 'Kräftig, fließend oder ganz still. Du musst für keinen davon fit sein, nur neugierig.' },
  plan: { text: 'Schau beim Ort genau hin: Wir sind in der Mehrzweckhalle Görsroth und im Vereinsheim am Biogrund Sportpark.' },
  unsicher: { titel: 'Rücken-Fit oder Pilates? Yoga oder Qi-Gong?', text: 'Erzähl uns kurz, was du suchst. Wir empfehlen dir den Kurs, der am besten passt.' },
  warum: {
    titel: 'Vorbeugen ist leichter', betont: 'als aushalten.',
    text: 'Viel Sitzen, wenig Schlaf, einseitige Arbeit: Der Körper merkt sich das. Eine feste Stunde pro Woche hält beweglich und gibt dir Übungen an die Hand, die auch zu Hause funktionieren. Bei akuten Beschwerden frag bitte zuerst deine Ärztin oder deinen Arzt.',
    punkte: ['Ruhige, genau angeleitete Übungen', 'Varianten für jedes Fitnesslevel', 'Einstieg jederzeit möglich'],
    bild: 'ruecken-gruppe', marke: 'Tief durchatmen.',
  },
  schluss: { titel: 'Fang klein an. Aber fang an.', text: 'Eine Stunde reicht, um zu merken, ob es dir guttut.' },
}

export const metadata = abteilungMetadata(INHALT)

export default function GesundheitssportPage() {
  return <AbteilungsSeite inhalt={INHALT} />
}
