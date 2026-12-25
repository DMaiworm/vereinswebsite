/**
 * Chronik des Vereins. Quelle bis 2024 ist die Festschrift zum 77. Jubiläum (Juni 2024, Michael Larisch,
 * nach Erinnerungen von Karl-Heinz Faust); aus ihr stammen auch die Fotos unter `/bilder/chronik`.
 * Der Sportpark ab 2020 folgt zusätzlich den datierten Baumeldungen der bisherigen Website.
 */
export const FESTSCHRIFT =
  'https://www.landessportbund-hessen.de/fileadmin/media/Schule_Bildung_Personalentwicklung/Sport_und_Geschichte/2024/Festschriften/SG_Huenstetten_Mehrsparten_77_Jahre.pdf'

export type Meilenstein = { jahr: string; titel: string; text: string; foto?: string; masse?: [number, number]; fotoText?: string }
export type Aera = { titel: string; zeitraum: string; meilensteine: Meilenstein[] }

export const CHRONIK: Aera[] = [
  {
    titel: 'Ein Feld am Waldrand', zeitraum: '1947 bis 1966',
    meilensteine: [
      {
        jahr: '1947', titel: 'Zwanzig Leute und ein Ball', foto: 'chronik/gruender', masse: [436, 685], fotoText: 'H. Mahill, F. Schlehofer und F. Schmid',
        text: 'Heribert Mahill, Franz Schlehofer, Fritz Schmid und rund 17 andere gründen die Spielgemeinschaft Görsroth. Ins Vereinsregister trägt sie ein US-Besatzungsoffizier ein.',
      },
      {
        jahr: '1947', titel: 'Eine neue Heimat', foto: 'chronik/mannschaft-1947', masse: [604, 478], fotoText: 'Die Mannschaft der ersten Jahre',
        text: 'Viele der Gründer sind junge Heimatvertriebene aus dem Sudetenland. Auf dem Platz am Waldrand gehören sie dazu.',
      },
      { jahr: '1951', titel: 'Der Ball ruht', text: 'Es kommt keine Mannschaft mehr zusammen. Gut sechs Jahre lang wird in Görsroth nicht gespielt.' },
      {
        jahr: '1958', titel: 'Einer bürgt für die Trikots', foto: 'chronik/mannschaft-1958', masse: [661, 463], fotoText: 'Mannschaftsbild nach dem Neustart',
        text: 'Heinz Frankenbach bringt den Verein zurück auf den Platz, am 20. Juli geht es wieder los. Für die Trikots haftet er beim Sportausstatter mit seinem eigenen Einkommen.',
      },
    ],
  },
  {
    titel: 'Mehr als Fußball', zeitraum: '1967 bis 1988',
    meilensteine: [
      {
        jahr: '1967', titel: 'Flutlicht aus alten Strommasten', foto: 'chronik/platzbau-1967', masse: [609, 409], fotoText: 'Bau des Platzes im Diehlenhof',
        text: 'Im Diehlenhof entsteht der neue Sportplatz, mit enorm viel Eigenleistung. Für das Flutlicht besorgen die Mitglieder ausgemusterte Strommasten. 1968 ist der Platz fertig.',
      },
      { jahr: '1975', titel: 'Kurz vor dem Aus', text: 'Die Auflösung ist schon beantragt. Dann wählt eine außerordentliche Versammlung Gerhard Erban zum Vorsitzenden, und es geht weiter. Im selben Jahr gründet Gisela Kaminski die Gymnastikabteilung mit etwa 20 Frauen.' },
      { jahr: '1976', titel: 'Die erste Platte', text: 'Gerhard Kaminski gründet die Tischtennisabteilung für alle, die mit Fußball nichts anfangen können. Die erste Platte stiftet Alfred Christmann.' },
      { jahr: '1980', titel: 'Tanzen, Turnen, Fasching', text: 'Otto und Brigitte Mathar gründen die Tanzsportabteilung. Es folgen Aerobic, Stepptanz, Kinderturnen und eine Badmintongruppe. Die Faschingsabende ziehen Gäste von weit her an.' },
    ],
  },
  {
    titel: 'Aus Görsroth wird Hünstetten', zeitraum: '1989 bis 2002',
    meilensteine: [
      {
        jahr: '1989', titel: 'Ein neuer Name', foto: 'chronik/fahne', masse: [399, 504], fotoText: 'Die Fahne der Sportgemeinschaft Görsroth',
        text: 'Aus der SG Görsroth wird die SG Hünstetten, ein Verein für alle Ortsteile. Vielen fällt der Abschied von der alten Fahne schwer.',
      },
      {
        jahr: '1991', titel: 'Vorhang auf', foto: 'chronik/theater', masse: [675, 556], fotoText: 'Das Ensemble von „Kein Dinner für Sünder“',
        text: 'Die Theaterfreunde Görsroth gründen sich unter dem Dach des Vereins. Mehr als 16 Jahre lang bringen sie jedes Jahr ein Stück auf die Bühne.',
      },
      { jahr: '1994', titel: 'Landesliga', text: 'Meister der Bezirksoberliga und Aufstieg in die Landesliga: So hoch hat der Verein bis dahin nie gespielt.' },
      { jahr: '1997', titel: 'Zurück auf Anfang', text: 'Der Hauptsponsor hört auf, die Mannschaft geht zurück in die Bezirksliga. Seitdem gilt: Fußball nur mit dem, was der Verein selbst stemmen kann. Im Diehlenhof entsteht zur selben Zeit ein Kunstrasenplatz.' },
    ],
  },
  {
    titel: 'Neue Ideen, alte Tugenden', zeitraum: '2003 bis 2019',
    meilensteine: [
      {
        jahr: '2003', titel: 'Baseball im Diehlenhof', foto: 'chronik/baseball', masse: [648, 486], fotoText: 'Training der Baseball-Jugend',
        text: 'Bill Dickmann gründet die Baseballabteilung. Sie wird so gut, dass sie 2010 als Hünstetten Storm auf eigenen Beinen steht und es später bis in die erste Bundesliga schafft.',
      },
      {
        jahr: '2003', titel: 'Bewegung für alle', foto: 'chronik/diehlenhof', masse: [1114, 572], fotoText: 'Der Sportplatz im Diehlenhof um 2003',
        text: 'Tischtennis lebt wieder auf, die Männer bekommen ihre eigene Turngruppe, dazu kommt Volleyball. Bei Zumba stehen zeitweise über 90 Leute in der Halle.',
      },
      {
        jahr: '2013', titel: 'Meister der A-Liga', foto: 'chronik/aufstieg-2013', masse: [631, 224], fotoText: 'Die Meistermannschaft von 2013',
        text: 'Trainer Werner Harasta führt die Mannschaft zurück in die Kreisoberliga, ohne große Namen und ohne großen Geldgeber.',
      },
      {
        jahr: '2019', titel: 'Es geht wieder aufwärts', foto: 'chronik/aufstieg-2019', masse: [708, 472], fotoText: 'Aufstieg in die Kreisliga B',
        text: 'Nach einigen Rückschlägen steigt das Team von Sören Jung in die Kreisliga B auf, fast nur mit Spielern aus der Umgebung. Auch Badminton ist wieder da.',
      },
    ],
  },
  {
    titel: 'Der neue Sportpark', zeitraum: '2020 bis heute',
    meilensteine: [
      { jahr: '2020', titel: 'Erster Spatenstich', text: 'Am 30. Oktober beginnt an der B 417 das größte Bauvorhaben der Vereinsgeschichte. Die Pandemie und der Krieg in der Ukraine verzögern die Arbeiten immer wieder.' },
      {
        jahr: '2022', titel: 'Das Vereinsheim wächst', foto: 'sportheim', masse: [1500, 843], fotoText: 'Das Vereinsheim im Biogrund Sportpark',
        text: 'Neben Kunstrasen und Laufbahn entsteht das neue Vereinsheim. Eigenleistungen im Wert von rund 200.000 Euro hat der Verein zugesagt.',
      },
      { jahr: '2023', titel: 'Aus einem Lauftreff wird eine Abteilung', text: 'Im März startet ein Lauftreff, wenig später gibt es die Abteilung Leichtathletik. Zu „Hünstetten läuft“ kommen viele zum ersten Mal in den neuen Park.' },
      {
        jahr: '2024', titel: '77 Jahre und ein neues Zuhause', foto: 'chronik/sportpark', masse: [640, 480], fotoText: 'Der Biogrund Sportpark von oben',
        text: 'Das 75. Jubiläum fiel wegen der Pandemie aus. Dafür feiert der Verein zwei Jahre später doppelt: Geburtstag und die Eröffnung des Biogrund Sportparks.',
      },
      { jahr: '2025', titel: 'Meister auf eigenem Platz', text: 'Die C-Jugend holt den ersten Titel im neuen Sportpark. Zum 1. Juli schließt sich die SG dem Jugendförderverein Hünstetten an.' },
    ],
  },
]
