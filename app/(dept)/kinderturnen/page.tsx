import AbteilungsSeite, { abteilungMetadata, type AbteilungsInhalt } from '@/components/shared/AbteilungsSeite'

const INHALT: AbteilungsInhalt = {
  slug: 'kinderturnen',
  hero: {
    bild: 'kinder-rennen',
    badge: 'Kinderturnen',
    titel: 'Hier darf man in der Halle rennen.',
    text: 'Von den ersten Krabbelversuchen bis zum Ende der Grundschule: klettern, toben, spielen und abends gut schlafen.',
  },
  zahlen: [
    { value: '4', label: 'Angebote', accent: 'primary' },
    { value: '5', label: 'Gruppen', accent: 'secondary' },
    { value: '6 Mon.', label: 'Jüngstes Alter', accent: 'primary' },
    { value: '10 J.', label: 'Ältestes Alter', accent: 'secondary' },
  ],
  was: {
    titel: 'Erst krabbeln, dann klettern, dann nicht mehr zu bremsen',
    absaetze: [
      'Kinder lernen mit dem ganzen Körper. Bei uns bekommen sie dafür Platz, Zeit und jede Menge Geräte. Die Kleinsten kommen mit Mama, Papa oder den Großeltern, ab dem Kindergartenalter geht es ohne.',
    ],
    kacheln: [
      { icon: 'child_care', titel: 'Passend zum Alter', text: 'Vier Angebote, die mitwachsen: von 6 Monaten bis 10 Jahren.' },
      { icon: 'sentiment_very_satisfied', titel: 'Ohne Druck', text: 'Keine Noten, keine Tabellen. Mitmachen zählt, Zuschauen ist erlaubt.' },
    ],
    bild: 'kinder-huetchen',
  },
  gruppen: { titel: 'Welche Gruppe passt zu deinem Kind?', text: 'Geh nach dem Alter. Liegt dein Kind dazwischen, frag uns einfach.' },
  plan: { text: 'Alle Gruppen turnen in der Mehrzweckhalle Görsroth. In den Schulferien fragst du am besten kurz nach.' },
  unsicher: { titel: 'Zu jung für die eine, zu groß für die andere Gruppe?', text: 'Schreib uns, wie alt dein Kind ist und was es gern macht. Wir finden den richtigen Platz.' },
  warum: {
    titel: 'Wer balancieren kann,', betont: 'traut sich mehr zu.',
    text: 'Beim Klettern, Rollen und Fangen üben Kinder Gleichgewicht, Kraft und Geschick. Sie lernen, aufeinander zu warten und wieder aufzustehen. Und sie merken: Das kann ich ja schon!',
    punkte: ['Geschick und Gleichgewicht', 'Rücksicht und Teamgeist', 'Selbstvertrauen, das mitwächst'],
    bild: 'kinder-lauf', marke: 'Noch mal!',
  },
  schluss: { titel: 'Dein Kind klettert schon auf den Tisch?', text: 'Dann wird es Zeit. Meldet euch für eine Schnupperstunde.' },
}

export const metadata = abteilungMetadata(INHALT)

export default function KinderturnenPage() {
  return <AbteilungsSeite inhalt={INHALT} />
}
