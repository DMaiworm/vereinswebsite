/**
 * Übergang (S-1392): Kursleitungen, die im KlubHaus noch nicht angelegt sind oder deren Einwilligung dort fehlt.
 * Sobald das KlubHaus zu einem Kurs jemanden liefert, gilt nur das. Eintrag dann löschen, am Ende die Datei.
 */
export const LEITUNG_OHNE_KONTO: Record<string, { name: string; text: string; themen: string[] }[]> = {
  'yoga': [{ name: 'Bettina Bill', text: 'Bettina ist zertifizierte Yogalehrerin und leitet beide Kurse am Mittwoch.', themen: ['Zertifizierte Yogalehrerin', 'Atem', 'Haltung'] }],
  'fruehuebtsich-1': [{ name: 'Carina Faust', text: 'Carina leitet beide Eltern-Kind-Gruppen und kennt die ersten Schritte von ziemlich vielen Hünstettener Kindern.', themen: ['Eltern-Kind-Turnen', 'Bewegungsförderung'] }],
  'fruehuebtsich-2': [{ name: 'Carina Faust', text: 'Carina leitet beide Eltern-Kind-Gruppen und baut die Stationen so auf, dass jedes Kind etwas findet, das es schon kann, und etwas, das es noch lernen will.', themen: ['Eltern-Kind-Turnen', 'Turnstationen'] }],
  'kids-in-bewegung': [
    { name: 'Friederike Frömel und Anne Bicanic', text: 'Friederike und Anne betreuen gemeinsam eine der beiden Gruppen.', themen: ['Kinderturnen', 'Bewegungsspiele'] },
    { name: 'Stefanie Specht und Kerstin Hildebrand', text: 'Stefanie und Kerstin betreuen die andere Gruppe und bauen gern hohe Berge.', themen: ['Kinderturnen', 'Bewegungslandschaften'] },
  ],
  'grundschulturnen': [
    { name: 'Hanna Stein', text: 'Hanna leitet die Gruppe zusammen mit Inken.', themen: ['Kindersport', 'Spiele'] },
    { name: 'Inken Bandow', text: 'Inken leitet die Gruppe zusammen mit Hanna.', themen: ['Kindersport', 'Bewegung'] },
  ],
}
