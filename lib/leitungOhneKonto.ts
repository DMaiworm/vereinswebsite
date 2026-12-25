/**
 * Übergang (S-1392): Kursleitungen, die im KlubHaus noch nicht angelegt sind oder deren Einwilligung dort fehlt.
 * Sobald das KlubHaus zu einem Kurs jemanden liefert, gilt nur das. Eintrag dann löschen, am Ende die Datei.
 */
export const LEITUNG_OHNE_KONTO: Record<string, { name: string; text: string; themen: string[]; rolle?: string }[]> = {
  'badminton-jugend': [
    { name: 'Heike Schönharting', text: 'Ehemalige Nationalspielerin, dreifache Deutsche Meisterin im Einzel, A-Trainerlizenz.', themen: [] },
    { name: 'Karsten Kever', text: 'Dienstags wird gespielt: Karsten bringt ins Match, was am Samstag geübt wurde.', themen: [] },
  ],
  'tischtennis-senioren': [{ name: 'Michael Larisch', text: 'Michael kümmert sich freitags darum, dass jeder jemanden zum Spielen findet. Meld dich kurz bei Michael, dann bist du beim ersten Mal nicht allein.', themen: [] }],
  'lauftreff': [{ name: 'Thorge Loh', text: 'Thorge leitet die Abteilung, trainiert Kinder und Jugendliche und läuft beim Lauftreff vorneweg. Er besitzt die C-Trainerlizenz Leistungssport.', themen: [] }],
  'early-bird-intervalle': [{ name: 'Inken Bandow', text: '', themen: [] }],
  // Fußball: Stand laut Vereinswebsite vom 14.09.2026.
  'fussball-senioren': [{ name: 'Hans Jung', rolle: 'Sportlicher Leiter', text: 'Hans verantwortet den Seniorenfußball der SG. Du willst mitspielen, kommst neu nach Hünstetten oder suchst einen Verein, in dem du auch zum Einsatz kommst? Er ist dein erster Ansprechpartner.', themen: [] }],
  '1-mannschaft': [
    { name: 'Lars Scheerer', rolle: 'Trainer 1. Mannschaft', text: 'mit Co-Trainer Pascal Johann', themen: [] },
    { name: 'Jan Bonse und Darius Eichhorn', rolle: 'Betreuer 1. Mannschaft', text: 'Rund ums Team', themen: [] },
  ],
  '2-mannschaft': [
    { name: 'Marcel Rusitschka', rolle: 'Trainer 2. Mannschaft', text: 'mit Co-Trainer Paul Flohr', themen: [] },
    { name: 'Marcel Faust', rolle: 'Mannschaftsverantwortlicher', text: 'für beide Mannschaften', themen: [] },
  ],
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
