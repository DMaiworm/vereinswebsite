/**
 * Texte und feste Angaben zu allen Kursen.
 *
 * Zeiten, Orte und Leitung kommen aus dem KlubHaus (public-abteilung), sobald sie dort stehen.
 * Die Angaben unter `gruppen` und `leitung` gelten nur, solange das KlubHaus nichts liefert.
 * Grundlage: bisherige Vereinswebsite (abgerufen 25.12.2026) und Belegungsplan 2027.
 */
export const HALLE = 'Mehrzweckhalle Görsroth, Panoramastraße 2'
export const SPORTPARK_RAUM = 'Gymnastikraum im Vereinsheim, Biogrund Sportpark'

export const ABTEILUNG_ID = {
  fitness: '29464fed-255d-4d5a-90d2-85546f97db9d',
  gesundheitssport: '86f116c6-a406-4453-a63c-aca715a8c78e',
  yoga: '5932bcf0-3489-4908-90c7-f74a0e63ef2d',
} as const

export type KursAbteilung = 'fitness' | 'gesundheitssport' | 'kinderturnen'

type Punkt = { icon: string; title: string; description: string }

export interface KursGruppe {
  /** Mannschafts-ID im KlubHaus; fehlt bei Angeboten, die dort noch nicht angelegt sind. */
  teamId?: string
  label?: string
  alter?: string
  /** null = Zeit ist nicht gesichert und wird auf Anfrage genannt. */
  zeit: { tag: string; von: string; bis: string } | null
  ort: string
}

export interface Leitung {
  name: string
  text: string
  themen: string[]
}

export interface Kurs {
  slug: string
  abteilung: KursAbteilung
  name: string
  /** Kurzer Name für die Navigation. */
  kurz?: string
  badge: string
  /** Der eine Satz, der Lust macht. */
  satz: string
  /** Zwei Sätze für Übersichten. */
  teaser: string
  saison?: string
  gruppen: KursGruppe[]
  mitbringen: string
  fuerWen: { titel: string; absaetze: string[]; punkte: string[] }
  schwerpunkte: { gross: [Punkt, Punkt]; klein: Punkt[] }
  ablauf: { spruch: string; absaetze: string[]; tipp: string }
  leitung: Leitung[]
  schluss: { titel: string; text: string }
  bilder: { hero: string; mitte: string; ablauf: string; karte?: string }
}

export const KURSE: Kurs[] = [
  // ── Fitness ────────────────────────────────────────────────────────────────
  {
    slug: 'ladyfit',
    abteilung: 'fitness',
    name: 'LadyFit',
    badge: 'Für Frauen jeden Alters',
    satz: 'Der Dienstagvormittag gehört dir.',
    teaser: 'Gymnastik für Frauen jeden Alters. Wir kräftigen Rumpf, Rücken und Beckenboden, ohne die Gelenke zu überlasten.',
    gruppen: [{ teamId: 'ee1abc39-b41c-490b-bc78-96ef1a033632', zeit: { tag: 'Dienstag', von: '10:00', bis: '11:00' }, ort: HALLE }],
    mitbringen: 'Bequeme Sportkleidung, eine Matte und etwas zu trinken',
    fuerWen: {
      titel: 'Kräftig, beweglich, gut gelaunt',
      absaetze: [
        'Bei LadyFit trainieren Frauen zusammen, die in Bewegung bleiben wollen. Manche sind seit Jahren dabei, andere fangen gerade wieder an. Beides passt.',
        'Wir mischen Funktionsgymnastik mit Übungen aus Yoga, Wirbelsäulen- und Beckenbodengymnastik. Meist reicht dafür das eigene Körpergewicht, dazu kommen Bälle, Bänder und Stäbe.',
      ],
      punkte: ['Jedes Alter', 'Ohne Vorkenntnisse'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'fitness_center', title: 'Starke Mitte', description: 'Bauch, Rücken und Beckenboden arbeiten zusammen. Das merkst du beim Heben, Tragen und langen Stehen.' },
        { icon: 'accessibility_new', title: 'Bessere Haltung', description: 'Wir lösen, was verspannt ist, und kräftigen, was zu kurz kommt.' },
      ],
      klein: [
        { icon: 'favorite', title: 'Gelenkschonend', description: 'Niedrige Intensität, saubere Ausführung.' },
        { icon: 'spa', title: 'Ruhiger Ausklang', description: 'Am Ende bleibt Zeit zum Entspannen.' },
        { icon: 'home', title: 'Tipps für daheim', description: 'Übungen, die auch zwischen zwei Terminen gehen.' },
      ],
    },
    ablauf: {
      spruch: 'Eine Stunde, in der niemand etwas von dir will.',
      absaetze: [
        'Wir wärmen uns auf, kräftigen den ganzen Körper und dehnen, was es braucht. Fällt dir eine Übung schwer, bekommst du eine leichtere Variante.',
        'Zum Schluss wird es ruhig: Entspannung und Körperwahrnehmung gehören fest dazu.',
      ],
      tipp: 'Zum ersten Mal da? Komm ein paar Minuten früher, dann zeigen wir dir alles in Ruhe.',
    },
    leitung: [{ name: 'Marianne Schmicking', text: 'Marianne leitet LadyFit und achtet darauf, dass jede in ihrem Tempo mitkommt.', themen: ['Funktionsgymnastik', 'Beckenboden', 'Entspannung'] }],
    schluss: { titel: 'Dienstag schon was vor?', text: 'Schau dir eine Stunde an und entscheide danach, ob LadyFit zu dir passt.' },
    bilder: { hero: 'ladyfit', mitte: 'ladyfit-band', ablauf: 'lady-gruppe' },
  },
  {
    slug: 'manfit',
    abteilung: 'fitness',
    name: 'ManFit',
    badge: 'Nur für Männer',
    satz: 'Der Körper rostet nicht vom Alter, sondern vom Sitzen.',
    teaser: 'Unsere reine Männergruppe. Kraft, Beweglichkeit und Kondition mit Hanteln, Bändern und Bällen, und danach ein gutes Gespräch.',
    gruppen: [{ teamId: 'd0a8ad25-5ed8-4b22-8ae0-3463531cd945', zeit: { tag: 'Dienstag', von: '18:30', bis: '19:30' }, ort: HALLE }],
    mitbringen: 'Sportkleidung, Hallenschuhe und etwas zu trinken',
    fuerWen: {
      titel: 'Training unter Männern',
      absaetze: [
        'ManFit ist für Männer, die etwas für Kraft und Kondition tun wollen und auf Spiegelwände gut verzichten können. Hier muss sich niemand etwas beweisen.',
        'Trainiert wird überwiegend mit dem eigenen Körpergewicht, dazu mit Hanteln, Therabändern und großen Gymnastikbällen.',
      ],
      punkte: ['Erwachsene und ältere Männer', 'Einstieg jederzeit'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'fitness_center', title: 'Kraft erhalten', description: 'Übungen für den ganzen Körper, damit Getränkekisten und Gartenarbeit kein Thema werden.' },
        { icon: 'favorite', title: 'Herz und Kreislauf', description: 'Wir bringen den Puls hoch, ohne dass jemand über seine Grenze geht.' },
      ],
      klein: [
        { icon: 'accessibility_new', title: 'Beweglichkeit', description: 'Damit das Schuhebinden leicht bleibt.' },
        { icon: 'balance', title: 'Gleichgewicht', description: 'Koordination, die im Alltag zählt.' },
        { icon: 'groups', title: 'Geselligkeit', description: 'Die Gruppe ist der halbe Grund zu kommen.' },
      ],
    },
    ablauf: {
      spruch: 'Wer hier zweimal war, wird beim dritten Mal vermisst.',
      absaetze: [
        'Nach dem Aufwärmen kommt der Hauptteil: funktionelle Übungen mit wechselnden Geräten. Jeder wählt die Variante, die zu ihm passt.',
        'Danach dehnen wir ausgiebig und fahren den Körper wieder herunter.',
      ],
      tipp: 'Einfach mal reinschnuppern. Hallenschuhe einpacken und mitmachen.',
    },
    leitung: [{ name: 'Michael Larisch', text: 'Michael leitet ManFit und die Tischtennisabteilung. Bei ihm wird ordentlich trainiert und viel gelacht.', themen: ['Funktionsgymnastik', 'Kraft', 'Dehnen'] }],
    schluss: { titel: 'Runter vom Sofa, rein in die Halle.', text: 'Mach eine Stunde mit und lern die Truppe kennen.' },
    bilder: { hero: 'manfit', mitte: 'manfit-gruppe', ablauf: 'stabile-mitte' },
  },
  {
    slug: 'step-aerobic',
    abteilung: 'fitness',
    name: 'Step-Aerobic',
    badge: 'Ausdauer mit Rhythmus',
    satz: 'Rauf, runter, drehen, lachen, weiter.',
    teaser: 'Ausdauertraining auf dem Step, zur Musik. Du lernst drei kurze Choreografien, am Ende tanzt ihr sie am Stück.',
    gruppen: [{ teamId: '45b931ef-7c00-41a7-aa52-46f906fd87b3', zeit: { tag: 'Mittwoch', von: '20:00', bis: '21:00' }, ort: HALLE }],
    mitbringen: 'Sportkleidung, Hallenschuhe und etwas zu trinken',
    fuerWen: {
      titel: 'Kondition, die sich nach Musik anfühlt',
      absaetze: [
        'Das Auf- und Absteigen auf dem Step kräftigt Beine und Po und bringt den Kreislauf in Schwung. Weil nichts gesprungen werden muss, bleibt es freundlich zu den Gelenken.',
        'Die Gruppe hat ein mittleres Niveau. Wenn du neu bist, sag vorher Bescheid: Dann baut Bettina die Stunde so auf, dass du gut hineinkommst.',
      ],
      punkte: ['Mittleres Niveau', 'Neue willkommen'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'favorite', title: 'Ausdauer', description: 'Eine Stunde in Bewegung. Der Puls steigt, die Zeit vergeht trotzdem schnell.' },
        { icon: 'music_note', title: 'Choreografie', description: 'Drei Abfolgen lernst du einzeln, zum Schluss werden sie zusammengesetzt.' },
      ],
      klein: [
        { icon: 'directions_run', title: 'Beine und Po', description: 'Jeder Schritt nach oben zählt.' },
        { icon: 'psychology', title: 'Koordination', description: 'Der Kopf trainiert mit.' },
        { icon: 'bolt', title: 'Rumpf', description: 'Schnelle Wechsel stabilisieren den Rücken.' },
      ],
    },
    ablauf: {
      spruch: 'Beim ersten Mal stolpert jeder. Beim dritten Mal grinst jeder.',
      absaetze: [
        'Wir beginnen mit einfachen Schritten und bauen Stück für Stück darauf auf. Die Höhe des Steps stellst du so ein, wie es dir passt.',
        'Nach und nach entstehen drei kleine Choreografien. Am Ende laufen alle drei ohne Pause durch.',
      ],
      tipp: 'Kündige dich vor dem ersten Besuch kurz an, dann ist die Stunde auf dich vorbereitet.',
    },
    leitung: [{ name: 'Bettina Wredenhagen', text: 'Bettina leitet Step-Aerobic und eine unserer Walking-Gruppen.', themen: ['Step-Aerobic', 'Choreografie', 'Walking'] }],
    schluss: { titel: 'Ein Schritt genügt.', text: 'Der Step steht bereit. Sag kurz Bescheid, wann du zum ersten Mal kommst.' },
    bilder: { hero: 'step', mitte: 'step-gruppe', ablauf: 'step' },
  },
  {
    slug: 'tanzfitness',
    abteilung: 'fitness',
    name: 'Tanzfitness',
    badge: 'Tanzen bis zum Muskelkater',
    satz: 'Musik an, Montag aus.',
    teaser: 'Latin, Pop, Hip-Hop und Remixe aus den 70ern bis 90ern. Du tanzt, und nebenbei trainierst du den ganzen Körper.',
    gruppen: [{ teamId: '5614e606-6365-4362-94fd-11dc849c61da', zeit: { tag: 'Montag', von: '18:30', bis: '20:00' }, ort: HALLE }],
    mitbringen: 'Sportkleidung, Hallenschuhe und etwas zu trinken',
    fuerWen: {
      titel: 'Tanzen, bis die Haare kleben',
      absaetze: [
        'Tanzfitness verbindet Tanzschritte mit einem echten Ausdauertraining. Du bist rund 60 Minuten in Bewegung und forderst dabei alle großen Muskelgruppen.',
        'Tanzerfahrung brauchst du keine. Wer Lust auf Musik hat, ist hier richtig, egal ob mit zwanzig oder mit sechzig.',
      ],
      punkte: ['Alle Altersklassen', 'Ohne Tanzerfahrung'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'music_note', title: 'Musik, die zieht', description: 'Von Latin über Hip-Hop bis zum Klassiker, bei dem alle mitsingen.' },
        { icon: 'fitness_center', title: 'Ganzkörpertraining', description: 'Beine, Rumpf, Arme: Nach einer Stunde weißt du, was du getan hast.' },
      ],
      klein: [
        { icon: 'favorite', title: 'Ausdauer', description: 'Schnelle und ruhige Lieder wechseln sich ab.' },
        { icon: 'accessibility_new', title: 'Körpergefühl', description: 'Die Bewegungen werden mit jeder Woche runder.' },
        { icon: 'self_improvement', title: 'Dehnen', description: 'Zum Schluss wird die Musik leiser.' },
      ],
    },
    ablauf: {
      spruch: 'Falsche Schritte gibt es nicht. Nur spontane Soli.',
      absaetze: [
        'Los geht es zügig. Dazwischen kommen ruhigere Lieder, damit der Puls nicht dauerhaft oben bleibt.',
        'Am Ende dehnen wir uns zu langsamer Musik. Danach ist der Montag gelaufen, und zwar gut.',
      ],
      tipp: 'Stell dich beim ersten Mal ruhig in die Mitte. Von dort siehst du vorne wie hinten, was gerade getanzt wird.',
    },
    leitung: [{ name: 'Celina Schneider', text: 'Celina leitet Tanzfitness, wählt die Musik aus und nimmt auch die mit, die zum ersten Mal da sind.', themen: ['Tanz', 'Ausdauer', 'Musik'] }],
    schluss: { titel: 'Nächsten Montag tanzt du mit.', text: 'Probier eine Stunde aus. Mehr als Hallenschuhe und gute Laune brauchst du nicht.' },
    bilder: { hero: 'tanzfitness', mitte: 'tanz-gruppe', ablauf: 'tanzfitness' },
  },
  {
    slug: 'workout',
    abteilung: 'fitness',
    name: 'Workout',
    badge: 'Kraft und Ausdauer',
    satz: 'Keine Geräte. Keine Ausreden.',
    teaser: 'Kraft und Ausdauer zu motivierender Musik, nur mit dem eigenen Körpergewicht. Vorkenntnisse brauchst du nicht.',
    gruppen: [{ teamId: '830e1e54-608f-40ca-b205-d7d5ffeaeced', zeit: { tag: 'Dienstag', von: '19:00', bis: '20:00' }, ort: HALLE }],
    mitbringen: 'Sportkleidung, ein Handtuch und etwas zu trinken',
    fuerWen: {
      titel: 'Auspowern mit Leuten, die auch schwitzen',
      absaetze: [
        'Im Workout trainierst du Kraft und Ausdauer mit deinem eigenen Körper als Gewicht. Alles, was du wissen musst, erklärt dir Irina in der Stunde.',
        'Wie alt oder wie fit du bist, spielt keine Rolle. Du bestimmst, wie tief die Kniebeuge geht.',
      ],
      punkte: ['Jedes Fitnesslevel', 'Ohne Vorkenntnisse'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'fitness_center', title: 'Kraft', description: 'Kniebeugen, Stützen, Planks: einfache Übungen, die viel bewirken, wenn man sie sauber macht.' },
        { icon: 'favorite', title: 'Ausdauer', description: 'Kurze Pausen, ordentlich Tempo. Die Musik zieht dich durch.' },
      ],
      klein: [
        { icon: 'groups', title: 'Gruppe', description: 'Zusammen hält man die Plank länger.' },
        { icon: 'music_note', title: 'Musik', description: 'Laut genug, um das Schnaufen zu übertönen.' },
        { icon: 'tune', title: 'Dein Maß', description: 'Leichter oder schwerer geht immer.' },
      ],
    },
    ablauf: {
      spruch: 'Stolz kommt nach der letzten Wiederholung.',
      absaetze: [
        'Aufwärmen, Kraft, Ausdauer, Dehnen: Die Stunde ist klar aufgebaut, die Übungen wechseln.',
        'Irina macht vor, korrigiert und zeigt Varianten. So kann in derselben Stunde jede und jeder auf dem passenden Level trainieren.',
      ],
      tipp: 'Sag vorher kurz, wann du kommst. Dann weiß Irina Bescheid und nimmt sich Zeit für dich.',
    },
    leitung: [{ name: 'Irina Djurganina', text: 'Irina leitet das Workout. Wichtiger als Rekorde ist ihr, dass du mit einem guten Gefühl nach Hause gehst.', themen: ['Körpergewichtstraining', 'Ausdauer', 'Technik'] }],
    schluss: { titel: 'Dein Körper ist das Gerät.', text: 'Du hast also alles dabei. Fehlt nur noch der Dienstag.' },
    bilder: { hero: 'workout', mitte: 'workout-spass', ablauf: 'workout' },
  },
  {
    slug: 'fitdurchsjahr',
    abteilung: 'fitness',
    name: 'Fit das ganze Jahr',
    kurz: 'Fit das ganze Jahr',
    badge: 'April bis Oktober',
    satz: 'Kein Training ist wie das letzte.',
    teaser: 'Zirkel, Intervalle, Kraft, Koordination und Ballspiele. Abwechslungsreiches Ganzkörpertraining für alle, die sich fordern wollen.',
    saison: 'April bis Oktober',
    gruppen: [{ teamId: '3b09a4df-e952-4629-81f1-19e43d538e4a', zeit: { tag: 'Montag', von: '19:00', bis: '20:00' }, ort: `Großer Saal, ${HALLE}` }],
    mitbringen: 'Sportkleidung, Hallenschuhe und etwas zu trinken',
    fuerWen: {
      titel: 'Für alle, die mehr wollen als warm werden',
      absaetze: [
        'Hier trainieren Frauen und Männer zusammen, die ihre Fitness Schritt für Schritt verbessern möchten. Du lernst deine Grenzen kennen und verschiebst sie mit der Gruppe.',
        'Neben dem eigenen Körpergewicht kommen Kurzhanteln, Springseile, Stepper und Gymnastikbälle zum Einsatz.',
      ],
      punkte: ['Frauen und Männer', 'Für Motivierte'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'timer', title: 'Zirkel und Intervalle', description: 'Kurze, intensive Belastung im Wechsel mit Erholung. Das bringt Kraft und Kondition zugleich.' },
        { icon: 'balance', title: 'Stabil und koordiniert', description: 'Gleichgewicht und Körperspannung gehören in jede Stunde.' },
      ],
      klein: [
        { icon: 'bolt', title: 'Schnellkraft', description: 'Dynamische Übungen mit Tempo.' },
        { icon: 'accessibility_new', title: 'Beweglichkeit', description: 'Funktionsgymnastik und Dehnen.' },
        { icon: 'sports_volleyball', title: 'Spiel', description: 'Mit Ball und ohne. Ehrgeiz erlaubt.' },
      ],
    },
    ablauf: {
      spruch: 'Die Gruppe holt aus dir heraus, was du allein liegen lässt.',
      absaetze: [
        'Werner wechselt Methoden und Geräte ständig ab. Mal steht ein Zirkel in der Halle, mal wird in Intervallen gearbeitet, mal gespielt.',
        'Von November bis März läuft zur selben Zeit am selben Ort „Fit in die Skisaison“. Wer mag, trainiert also zwölf Monate durch.',
      ],
      tipp: 'Du kannst jederzeit einsteigen. Such dir für den Anfang die leichtere Variante aus, steigern kannst du dich immer noch.',
    },
    leitung: [{ name: 'Werner Harasta', text: 'Werner leitet das Training von April bis Oktober und im Winter die Skigymnastik.', themen: ['Zirkeltraining', 'Intervalle', 'Koordination'] }],
    schluss: { titel: 'Montag, 19 Uhr. Große Halle.', text: 'Komm vorbei und trainier eine Stunde mit.' },
    bilder: { hero: 'fit-gruppe', mitte: 'fit-uebung', ablauf: 'skigym' },
  },
  {
    slug: 'skigym',
    abteilung: 'fitness',
    name: 'Fit in die Skisaison',
    kurz: 'Fit in die Skisaison',
    badge: 'November bis März',
    satz: 'Der Berg fragt nicht, ob du trainiert hast. Deine Oberschenkel schon.',
    teaser: 'Kraft, Balance und Kondition für die Piste. Funktioniert auch für alle, die noch nie auf Skiern standen.',
    saison: 'November bis März',
    gruppen: [{ teamId: '3e2ecdeb-13ab-4782-844b-b30313d405ed', zeit: { tag: 'Montag', von: '19:00', bis: '20:00' }, ort: `Großer Saal, ${HALLE}` }],
    mitbringen: 'Sportkleidung, Hallenschuhe und etwas zu trinken',
    fuerWen: {
      titel: 'Vorbereitet auf die erste Abfahrt',
      absaetze: [
        'Mehr Kraft, weniger Muskelkater, geringeres Verletzungsrisiko: Darum geht es in den Wintermonaten. Skifahren fordert den ganzen Körper, also trainieren wir ihn auch ganz.',
        'Ski brauchst du dafür nicht. Viele kommen einfach, um im Winter fit zu bleiben.',
      ],
      punkte: ['Frauen und Männer', 'Mit und ohne Ski'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'downhill_skiing', title: 'Beine wie Federn', description: 'Kraft und Schnellkraft, damit auch die letzte Abfahrt des Tages noch Spaß macht.' },
        { icon: 'balance', title: 'Fester Stand', description: 'Auf Balancematten lernt der Körper, schnell auszugleichen.' },
      ],
      klein: [
        { icon: 'fitness_center', title: 'Rumpf', description: 'Eine stabile Mitte hält dich in der Spur.' },
        { icon: 'favorite', title: 'Kondition', description: 'Zirkel und Intervalle für lange Skitage.' },
        { icon: 'sports_volleyball', title: 'Spiel', description: 'Zum Aufwärmen und zum Schluss.' },
      ],
    },
    ablauf: {
      spruch: 'Der innere Schweinehund fährt keinen Lift.',
      absaetze: [
        'Meist beginnen wir mit einem Spiel. Danach folgen Funktionsgymnastik, Zirkel oder Intervalle, mit Steppern, Medizinbällen und Balancematten.',
        'Ein Ballspiel und gründliches Dehnen schließen die Stunde ab.',
      ],
      tipp: 'Du kannst auch mitten im Winter einsteigen. Jede Stunde vor dem Skiurlaub hilft.',
    },
    leitung: [{ name: 'Werner Harasta', text: 'Werner macht euch im Winter fit für die Piste und leitet von April bis Oktober „Fit das ganze Jahr“.', themen: ['Skigymnastik', 'Zirkeltraining', 'Balance'] }],
    schluss: { titel: 'Erst die Halle, dann der Hang.', text: 'Montagabend trainieren, im Urlaub besser fahren.' },
    bilder: { hero: 'fit-uebung', mitte: 'skigym', ablauf: 'fit-gruppe' },
  },

  // ── Gesundheitssport ───────────────────────────────────────────────────────
  {
    slug: 'rueckenfit',
    abteilung: 'gesundheitssport',
    name: 'Rücken-Fit',
    badge: 'Haltung und Bewegung',
    satz: 'Rücken? Ich doch nicht!',
    teaser: 'Rückengymnastik mit Musik, Bändern und Bällen. Für alle, die viel sitzen und das nicht länger spüren wollen.',
    gruppen: [{ teamId: 'dd0609ba-1e72-406c-b723-0814b9efdf0c', zeit: { tag: 'Mittwoch', von: '18:45', bis: '19:45' }, ort: SPORTPARK_RAUM }],
    mitbringen: 'Sportkleidung, eine Matte und etwas zu trinken',
    fuerWen: {
      titel: 'Dein Rücken trägt dich. Trag ihn mal zum Sport.',
      absaetze: [
        'Rücken-Fit ist zum Vorbeugen da. Wir kräftigen die tiefe Muskulatur rund um die Wirbelsäule und machen beweglich, was im Alltag einrostet.',
        'Die Stunden sind so aufgebaut, dass alle mitmachen können, vom Büromenschen bis zur Gärtnerin.',
      ],
      punkte: ['Alle Fitnesslevel', 'Einstieg jederzeit'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'shield', title: 'Tiefe Muskulatur', description: 'Balancepads und kleine Bälle fordern die Muskeln, die deine Wirbelsäule halten.' },
        { icon: 'accessibility_new', title: 'Haltung', description: 'Du lernst, wie sich aufrecht anfühlt, und nimmst es mit an den Schreibtisch.' },
      ],
      klein: [
        { icon: 'open_in_full', title: 'Dehnen', description: 'Mit Therabändern, sanft und gründlich.' },
        { icon: 'music_note', title: 'Musik', description: 'Mal mit voller Kraft, mal ganz leise.' },
        { icon: 'self_improvement', title: 'Abschalten', description: 'Der Kopf darf auch Pause machen.' },
      ],
    },
    ablauf: {
      spruch: 'Mal voller Power, mal ganz weit weg.',
      absaetze: [
        'Nadja arbeitet am liebsten mit dem eigenen Körpergewicht und nimmt Kleingeräte dazu, wo sie helfen. Die Musik passt sie jeder Stunde an.',
        'Auf den kräftigen Teil folgt ein ruhiger. Danach gehst du aufrechter aus der Halle, als du hineingekommen bist.',
      ],
      tipp: 'Hattest du schon einmal Rückenprobleme? Sag es vor der Stunde, dann passt Nadja die Übungen an.',
    },
    leitung: [{ name: 'Nadja Stalla', text: 'Nadja ist Übungsleiterin mit B-Lizenz im Präventionssport, Schwerpunkt Haltung und Bewegung.', themen: ['B-Lizenz Prävention', 'Haltung und Bewegung'] }],
    schluss: { titel: 'Gönn deinem Rücken den Mittwoch.', text: 'Du kannst jederzeit einsteigen oder erst einmal reinschnuppern.' },
    bilder: { hero: 'ruecken-ausfall', mitte: 'ruecken-baender', ablauf: 'ruecken-gruppe' },
  },
  {
    slug: 'pilates',
    abteilung: 'gesundheitssport',
    name: 'Pilates & BodyART',
    kurz: 'Pilates',
    badge: 'Kraft aus der Mitte',
    satz: 'Sieht leicht aus. Bis zur dritten Wiederholung.',
    teaser: 'Ruhige, genaue Bewegungen für Bauch, Rücken und Beckenboden. Sanft zu den Gelenken, fordernd für die Muskeln.',
    gruppen: [{ teamId: '8112e8ce-f741-47ea-9c59-feeabd21b82e', zeit: { tag: 'Donnerstag', von: '18:30', bis: '19:30' }, ort: HALLE }],
    mitbringen: 'Eine eigene Matte, bequeme Kleidung und etwas zu trinken',
    fuerWen: {
      titel: 'Kleine Bewegung, große Wirkung',
      absaetze: [
        'Pilates trainiert vor allem die Muskeln, die man nicht sieht: die tiefen Schichten in Bauch, Rücken und Beckenboden. Sie geben dem Körper Halt.',
        'Kräftigung und Dehnung wechseln sich ab. Ruckartige Bewegungen gibt es nicht, dafür viel Konzentration.',
      ],
      punkte: ['Alle Fitnesslevel', 'Schonend für die Gelenke'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'fitness_center', title: 'Starke Mitte', description: 'Alles beginnt in der Körpermitte. Von dort aus werden Arme und Beine bewegt.' },
        { icon: 'waves', title: 'Fließende Bewegung', description: 'Eine Übung geht in die nächste über, im Rhythmus deines Atems.' },
      ],
      klein: [
        { icon: 'air', title: 'Atmung', description: 'Sie gibt das Tempo vor.' },
        { icon: 'center_focus_strong', title: 'Genauigkeit', description: 'Lieber fünfmal richtig als zwanzigmal irgendwie.' },
        { icon: 'accessibility_new', title: 'Haltung', description: 'Aufrecht, ohne daran zu denken.' },
      ],
    },
    ablauf: {
      spruch: 'Am nächsten Tag lernst du Muskeln kennen, von denen du nichts wusstest.',
      absaetze: [
        'Atmung, Zentrierung, Kontrolle, Konzentration, Ausrichtung und Bewegungsfluss: Auf diesen Prinzipien hat Joseph Pilates seine Methode aufgebaut, und so arbeiten wir.',
        'Bianca erklärt jede Übung, zeigt Varianten und achtet auf die Ausführung.',
      ],
      tipp: 'Zum ersten Mal dabei? Nimm dir einen Platz, von dem aus du gut siehst. Am Anfang schaut jeder ab.',
    },
    leitung: [{ name: 'Bianca Wittlich', text: 'Bianca leitet unseren Pilates-Kurs am Donnerstagabend.', themen: ['Pilates', 'Tiefenmuskulatur', 'Atmung'] }],
    schluss: { titel: 'Matte ausrollen, Handy weglegen.', text: 'Eine Stunde am Donnerstag nur für dich. Probier sie aus.' },
    bilder: { hero: 'pilates-kraft', mitte: 'pilates-dehnen', ablauf: 'pilates-gruppe' },
  },
  {
    slug: 'yoga',
    abteilung: 'gesundheitssport',
    name: 'Yoga',
    badge: 'Morgens oder abends',
    satz: 'Einmal die Woche ankommen.',
    teaser: 'Kraft, Beweglichkeit und Atem mit Bettina. Zweimal am Mittwoch: vormittags im Vereinsheim, abends in der Halle.',
    gruppen: [
      { teamId: '45b6e67e-14a8-48ea-92d4-83a230e2a3bd', label: 'Yoga am Morgen', zeit: { tag: 'Mittwoch', von: '10:00', bis: '11:00' }, ort: SPORTPARK_RAUM },
      { teamId: 'f2d7903f-d4b1-4737-acd2-123a9f6f0457', label: 'Yoga am Abend', zeit: { tag: 'Mittwoch', von: '19:00', bis: '20:00' }, ort: HALLE },
    ],
    mitbringen: 'Eine Matte, bequeme Kleidung und etwas zu trinken',
    fuerWen: {
      titel: 'Du musst deine Zehen nicht berühren können',
      absaetze: [
        'Yoga bei uns ist für alle da, ob du gerade anfängst oder schon lange übst. Bettina zeigt dir, wie du Haltungen sauber und ohne Druck aufbaust.',
        'Für Vereinsmitglieder ist Yoga seit Mai 2026 im Beitrag enthalten. Eine Zehnerkarte brauchst du nicht mehr.',
      ],
      punkte: ['Ohne Vorkenntnisse', 'Für Mitglieder kostenlos'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'self_improvement', title: 'Haltung', description: 'Du lernst, Übungen so auszuführen, dass sie deinem Körper guttun.' },
        { icon: 'air', title: 'Atem', description: 'Einfache Atemtechniken, die auch im Stau funktionieren.' },
      ],
      klein: [
        { icon: 'fitness_center', title: 'Kraft', description: 'Ruhig heißt nicht einfach.' },
        { icon: 'open_in_full', title: 'Beweglichkeit', description: 'Woche für Woche ein Stück weiter.' },
        { icon: 'spa', title: 'Ruhe', description: 'Der Alltag wartet so lange draußen.' },
      ],
    },
    ablauf: {
      spruch: 'Es geht nicht darum, wie es aussieht. Es geht darum, wie es sich anfühlt.',
      absaetze: [
        'Wir kommen an, atmen und bewegen uns nach und nach in kräftigere Haltungen. Zu vielen Übungen gibt es eine leichtere und eine schwerere Variante.',
        'Zum Schluss liegst du auf der Matte und musst nichts mehr tun.',
      ],
      tipp: 'Vormittags oder abends? Probier beide Termine aus und bleib bei dem, der besser in deine Woche passt.',
    },
    leitung: [{ name: 'Bettina Bill', text: 'Bettina ist zertifizierte Yogalehrerin und leitet beide Kurse am Mittwoch.', themen: ['Zertifizierte Yogalehrerin', 'Atem', 'Haltung'] }],
    schluss: { titel: 'Roll die Matte aus.', text: 'Such dir den Mittwochmorgen oder den Mittwochabend aus und komm dazu.' },
    bilder: { hero: 'steg', mitte: 'yoga', ablauf: 'pilates-dehnen', karte: 'yoga' },
  },
  {
    slug: 'qi-gong',
    abteilung: 'gesundheitssport',
    name: 'Qi-Gong',
    badge: 'Auch in den Ferien',
    satz: 'Langsam ist das neue Schnell.',
    teaser: 'Ruhige, fließende Bewegungen aus der chinesischen Tradition. Leicht zu lernen, in jedem Alter möglich.',
    gruppen: [{ teamId: '85f8aa90-e9a2-49d2-a96a-46f3b350bef3', zeit: { tag: 'Dienstag', von: '17:15', bis: '18:15' }, ort: HALLE }],
    mitbringen: 'Bequeme Kleidung und Schuhe mit flacher Sohle',
    fuerWen: {
      titel: 'Bewegung, die zur Ruhe bringt',
      absaetze: [
        'Qi-Gong verbindet langsame Bewegungen mit Atem und Aufmerksamkeit. Die Übungen gibt es in China seit vielen Jahrhunderten. Besonders fit musst du dafür nicht sein.',
        'Weil die Übungen nicht aufeinander aufbauen, kannst du jederzeit einsteigen und auch einmal aussetzen.',
      ],
      punkte: ['Keine Vorkenntnisse', 'Flexibel besuchbar'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'waves', title: 'Fließende Abläufe', description: 'Eine Bewegung geht in die andere über. Eile gibt es nicht.' },
        { icon: 'accessibility_new', title: 'Locker werden', description: 'Wir mobilisieren Wirbelsäule, Schultern, Arme und Hüften.' },
      ],
      klein: [
        { icon: 'air', title: 'Atem', description: 'Ruhig, tief, im Takt der Bewegung.' },
        { icon: 'psychology', title: 'Konzentration', description: 'Die Gedanken ordnen sich von selbst.' },
        { icon: 'balance', title: 'Gleichgewicht', description: 'Sicher stehen, sicher gehen.' },
      ],
    },
    ablauf: {
      spruch: 'Die leiseste Stunde der Woche.',
      absaetze: [
        'Nach leichtem Aufwärmen folgen die eigentlichen Übungen: im Kreis, gleichzeitig und in aller Stille. Auch Elemente aus dem Tai Chi sind dabei.',
        'Eine Abschlussübung rundet die Stunde ab. Damit der Kreis zustande kommt, braucht es mindestens vier Teilnehmende.',
      ],
      tipp: 'Du kannst ohne Vorbereitung mitmachen. Schau einfach auf Matthias und geh mit.',
    },
    leitung: [{ name: 'Matthias Bähr', text: 'Matthias leitet Qi-Gong und führt dich ohne Hektik durch die Übungen, auch wenn du neu dazukommst.', themen: ['Qi-Gong', 'Tai Chi', 'Atemübungen'] }],
    schluss: { titel: 'Eine Stunde ohne Tempo.', text: 'Dienstagnachmittag, einfach dazustellen und mitmachen.' },
    bilder: { hero: 'qigong-seite', mitte: 'qigong', ablauf: 'qigong-seite' },
  },
  {
    slug: 'achtsamkeit',
    abteilung: 'gesundheitssport',
    name: 'Achtsamkeit & Entspannung',
    kurz: 'Achtsamkeit',
    badge: 'Pause für den Kopf',
    satz: 'Heute musst du nichts mehr schaffen.',
    teaser: 'Atemübungen, Meditation und sanfte Bewegung. Du lernst, wie man mitten im Alltag einen Gang herunterschaltet.',
    gruppen: [{ teamId: 'cd977d89-068b-4ba6-8f7e-0dcebff52d13', zeit: { tag: 'Donnerstag', von: '19:30', bis: '20:30' }, ort: SPORTPARK_RAUM }],
    mitbringen: 'Bequeme Kleidung, eine Decke, ein kleines Kissen und ein Handtuch',
    fuerWen: {
      titel: 'Für alle, die schlecht abschalten',
      absaetze: [
        'Achtsamkeit heißt, den Moment wahrzunehmen, ohne ihn gleich zu bewerten. Das klingt einfach und braucht etwas Übung. Die bekommst du hier.',
        'Der Kurs richtet sich an Frauen und Männer. Erfahrung mit Meditation musst du nicht mitbringen.',
      ],
      punkte: ['Frauen und Männer', 'Einstieg jederzeit'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'air', title: 'Atmen', description: 'Übungen, die Zwerchfell und Atemmuskulatur lockern und den Puls senken.' },
        { icon: 'self_improvement', title: 'Meditieren', description: 'Angeleitet, in Ruhe und in Bewegung. Niemand muss an nichts denken.' },
      ],
      klein: [
        { icon: 'spa', title: 'Sanfte Bewegung', description: 'Einfache Übungen aus dem Yoga.' },
        { icon: 'visibility', title: 'Wahrnehmen', description: 'Hören, spüren, sehen, was gerade da ist.' },
        { icon: 'work', title: 'Für den Alltag', description: 'Kurze Übungen, die ins Büro passen.' },
      ],
    },
    ablauf: {
      spruch: 'Grübeln kannst du morgen wieder.',
      absaetze: [
        'Atem, Bewegung und Stille wechseln sich ab. Alles wird angeleitet, du musst nichts auswendig können.',
        'Du nimmst Übungen mit, die zwei Minuten dauern und überall gehen. So wird aus der Stunde etwas, das auch am Montagmorgen hilft.',
      ],
      tipp: 'Zieh dir etwas Warmes an. Beim ruhigen Liegen wird es schneller kühl, als man denkt.',
    },
    leitung: [],
    schluss: { titel: 'Donnerstagabend: nichts tun, aber richtig.', text: 'Schnuppern ist jederzeit möglich. Sag uns kurz, wann du kommst.' },
    bilder: { hero: 'steg', mitte: 'pilates-dehnen', ablauf: 'steg' },
  },

  // ── Kinderturnen ───────────────────────────────────────────────────────────
  {
    slug: 'fruehuebtsich-1',
    abteilung: 'kinderturnen',
    name: 'Früh übt sich I',
    badge: '6 Monate bis 1,5 Jahre',
    satz: 'Die Welt ist groß. Die Halle auch.',
    teaser: 'Krabbeln, schaukeln, staunen. Die erste Sportstunde im Leben, zusammen mit Mama, Papa oder Oma und Opa.',
    gruppen: [{ alter: '6 Monate bis 1,5 Jahre', zeit: { tag: 'Mittwoch', von: '15:15', bis: '16:00' }, ort: HALLE }],
    mitbringen: 'Bequeme Kleidung, rutschfeste Socken und etwas zu trinken',
    fuerWen: {
      titel: 'Vom Krabbeln zum ersten Schritt',
      absaetze: [
        'Zwischen Baby und Kleinkind passiert jeden Tag etwas Neues. In unserer Eltern-Kind-Gruppe bekommt dein Kind Platz und Material, um alles auszuprobieren.',
        'Du bist die ganze Zeit dabei. Und du triffst andere Eltern, die gerade dasselbe erleben.',
      ],
      punkte: ['Mit Begleitung', 'Im Tempo deines Kindes'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'child_care', title: 'Entdecken', description: 'Matten, Bälle und kleine Hindernisse laden zum Krabbeln, Ziehen und Aufrichten ein.' },
        { icon: 'favorite', title: 'Zeit zu zweit', description: 'Eine Dreiviertelstunde nur für euch beide, ohne Wäscheberg im Blick.' },
      ],
      klein: [
        { icon: 'music_note', title: 'Lieder', description: 'Fingerspiele und Schaukelreime.' },
        { icon: 'toys', title: 'Material', description: 'Passend zum Alter der Gruppe.' },
        { icon: 'groups', title: 'Austausch', description: 'Schläft eures schon durch?' },
      ],
    },
    ablauf: {
      spruch: 'Hinfallen gehört zum Programm. Aufstehen auch.',
      absaetze: [
        'Wir singen, schaukeln und spielen zusammen. Dazwischen bleibt viel Zeit, in der die Kinder selbst entscheiden, wohin sie wollen.',
        'Kein Kind muss etwas können. Wer lieber zuschaut, schaut zu.',
      ],
      tipp: 'Müde, hungrig, schlecht gelaunt? Kommt trotzdem. Alle hier kennen das.',
    },
    leitung: [{ name: 'Carina Faust', text: 'Carina leitet beide Eltern-Kind-Gruppen und kennt die ersten Schritte von ziemlich vielen Hünstettener Kindern.', themen: ['Eltern-Kind-Turnen', 'Bewegungsförderung'] }],
    schluss: { titel: 'Kommt krabbeln.', text: 'Meldet euch vor dem ersten Besuch kurz an, damit wir wissen, dass ihr kommt.' },
    bilder: { hero: 'kinder-ball', mitte: 'kinder-tunnel', ablauf: 'kinder-baelle' },
  },
  {
    slug: 'fruehuebtsich-2',
    abteilung: 'kinderturnen',
    name: 'Früh übt sich II',
    badge: '1,5 bis 3 Jahre',
    satz: 'Klettern, rutschen, noch mal!',
    teaser: 'Turnstationen zum Klettern, Balancieren und Hüpfen. Mama, Papa, Oma oder Opa turnen mit.',
    gruppen: [{ alter: '1,5 bis 3 Jahre', zeit: { tag: 'Montag', von: '15:15', bis: '16:15' }, ort: HALLE }],
    mitbringen: 'Bequeme Kleidung, Hallenschuhe oder rutschfeste Socken und etwas zu trinken',
    fuerWen: {
      titel: 'Endlich genug Platz zum Rennen',
      absaetze: [
        'Mit anderthalb wird das Wohnzimmer zu klein. In der Halle stehen Kästen, Bänke, Matten und Bälle bereit, und dein Kind sucht sich aus, was es damit macht.',
        'Geschwister dürfen mitkommen. Wenn es geht, planen wir sie bei den Stationen gleich mit ein.',
      ],
      punkte: ['Mit Begleitung', 'Geschwister willkommen'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'sports_gymnastics', title: 'Turnstationen', description: 'Klettern, balancieren, rutschen, springen: jede Woche ein wenig anders aufgebaut.' },
        { icon: 'emoji_people', title: 'Selbst machen', description: 'Dein Kind bestimmt, wie hoch und wie schnell. Du stehst daneben und staunst.' },
      ],
      klein: [
        { icon: 'music_note', title: 'Singkreis', description: 'Am Anfang und am Ende.' },
        { icon: 'groups', title: 'Miteinander', description: 'Warten, teilen, zusammen lachen.' },
        { icon: 'balance', title: 'Mut', description: 'Er wächst mit jeder Station.' },
      ],
    },
    ablauf: {
      spruch: 'Mut fängt auf einer Turnbank an.',
      absaetze: [
        'Wir starten im Singkreis. Dann sind die Stationen frei, und jedes Kind geht seinen eigenen Weg.',
        'Beim Auf- und Abbau packen alle mit an, die Kleinen am eifrigsten. Mit einem Lied hören wir auf.',
      ],
      tipp: 'Meldet euch vor dem ersten Mal, dann stimmen wir den Termin für die Schnupperstunde ab.',
    },
    leitung: [{ name: 'Carina Faust', text: 'Carina leitet beide Eltern-Kind-Gruppen und baut die Stationen so auf, dass jedes Kind etwas findet, das es schon kann, und etwas, das es noch lernen will.', themen: ['Eltern-Kind-Turnen', 'Turnstationen'] }],
    schluss: { titel: 'Montag wird geturnt.', text: 'Meldet euch für eine Schnupperstunde an, wir freuen uns auf euch.' },
    bilder: { hero: 'kinder-lauf', mitte: 'kinder-matte', ablauf: 'kinder-tunnel' },
  },
  {
    slug: 'kids-in-bewegung',
    abteilung: 'kinderturnen',
    name: 'Kids in Bewegung',
    badge: 'Kindergarten bis 1. Klasse',
    satz: 'Heute ist der Boden Lava.',
    teaser: 'Bewegungslandschaften, Fangspiele und Abenteuergeschichten. Zwei Gruppen, jetzt ohne Mama und Papa.',
    gruppen: [
      { label: 'Die Jüngeren', alter: 'ab 3,5 Jahren', zeit: null, ort: HALLE },
      { label: 'Die Größeren', alter: 'Vorschule bis 1. Klasse', zeit: null, ort: HALLE },
    ],
    mitbringen: 'Sportkleidung, Hallenschuhe und eine Trinkflasche (kein Glas)',
    fuerWen: {
      titel: 'Turnen, klettern, lachen',
      absaetze: [
        'Hier wird aus Kästen ein Gebirge und aus Matten ein Meer. Die Kinder klettern, balancieren und rennen und trainieren dabei Geschick und Gleichgewicht, ohne es zu merken.',
        'Damit jedes Kind genug Aufmerksamkeit bekommt, sind die Plätze begrenzt. Meldet euch bitte vorher an.',
      ],
      punkte: ['Zwei Altersgruppen', 'Begrenzte Plätze'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'landscape', title: 'Bewegungslandschaften', description: 'Aufgebaut aus allem, was der Geräteraum hergibt. Jede Woche ein neues Abenteuer.' },
        { icon: 'auto_stories', title: 'Bewegungsgeschichten', description: 'Wer durch den Dschungel will, muss über den Fluss. Und der Fluss hat Krokodile.' },
      ],
      klein: [
        { icon: 'directions_run', title: 'Spiele', description: 'Fangen, verstecken, wettlaufen.' },
        { icon: 'groups', title: 'Teamgeist', description: 'Helfen und sich helfen lassen.' },
        { icon: 'bedtime', title: 'Traumreise', description: 'Zum Runterkommen am Schluss.' },
      ],
    },
    ablauf: {
      spruch: 'Rote Backen, zerzauste Haare, gute Stunde.',
      absaetze: [
        'Erst wird gerannt, dann geht es an die Stationen. Das Trainerteam hilft, wo Hilfe gebraucht wird, und lässt machen, wo es geht.',
        'Ein Spiel oder eine kleine Traumreise beendet die Stunde. Über Eltern, die beim Auf- und Abbau helfen, freut sich das Team sehr.',
      ],
      tipp: 'Bitte nichts zu essen mitgeben, eine Trinkflasche genügt.',
    },
    leitung: [
      { name: 'Friederike Frömel und Anne Bicanic', text: 'Friederike und Anne betreuen gemeinsam eine der beiden Gruppen.', themen: ['Kinderturnen', 'Bewegungsspiele'] },
      { name: 'Stefanie Specht und Kerstin Hildebrand', text: 'Stefanie und Kerstin betreuen die andere Gruppe und bauen gern hohe Berge.', themen: ['Kinderturnen', 'Bewegungslandschaften'] },
    ],
    schluss: { titel: 'Noch ein Platz im Dschungel?', text: 'Frag nach. Wir sagen dir, welche Gruppe passt, wann sie sich trifft und ob gerade etwas frei ist.' },
    bilder: { hero: 'kinder-balken', mitte: 'kinder-fangen', ablauf: 'kinder-schraege' },
  },
  {
    slug: 'grundschulturnen',
    abteilung: 'kinderturnen',
    name: 'Sport, Spiel & Spaß',
    kurz: 'Grundschulkinder',
    badge: '6 bis 10 Jahre',
    satz: 'Fünf Tage stillgesessen. Jetzt wird gerannt.',
    teaser: 'Hockey, Staffeln, Fangen, Turnen. Der Freitagabend für Grundschulkinder, die noch Energie übrig haben.',
    gruppen: [{ alter: '6 bis 10 Jahre', zeit: { tag: 'Freitag', von: '17:30', bis: '18:30' }, ort: HALLE }],
    mitbringen: 'Sportkleidung, Hallenschuhe und eine Trinkflasche',
    fuerWen: {
      titel: 'Austoben erwünscht',
      absaetze: [
        'Nach einer Woche am Schultisch brauchen Kinder Bewegung. Hier dürfen sie rennen, spielen und ausprobieren, was sie können.',
        'Nebenbei werden sie schneller, geschickter und ausdauernder. Noten gibt es keine.',
      ],
      punkte: ['Mädchen und Jungen', 'Ganz ohne Zwang'],
    },
    schwerpunkte: {
      gross: [
        { icon: 'sprint', title: 'Schnell und kräftig', description: 'Staffeln, Sprints und kleine Kraftübungen, verpackt als Spiel.' },
        { icon: 'sports_hockey', title: 'Spielen', description: 'Hockey, Ballspiele und alles, was Mannschaften braucht.' },
      ],
      klein: [
        { icon: 'groups', title: 'Freunde', description: 'Auch aus den anderen Ortsteilen.' },
        { icon: 'emoji_events', title: 'Fair bleiben', description: 'Gewinnen und verlieren üben.' },
        { icon: 'favorite', title: 'Ausdauer', description: 'Danach schläft es sich gut.' },
      ],
    },
    ablauf: {
      spruch: 'Wer verliert, gewinnt nächste Woche.',
      absaetze: [
        'Nach dem Aufwärmen kommen Übungen für Tempo, Kraft und Geschick. Danach wird gespielt.',
        'Neue Kinder werden sofort in eine Mannschaft gewählt. Niemand sitzt am Rand.',
      ],
      tipp: 'Dein Kind ist unsicher? Kommt beim ersten Mal ein paar Minuten früher und lernt Hanna und Inken kennen.',
    },
    leitung: [
      { name: 'Hanna Stein', text: 'Hanna leitet die Gruppe zusammen mit Inken.', themen: ['Kindersport', 'Spiele'] },
      { name: 'Inken Bandow', text: 'Inken leitet die Gruppe zusammen mit Hanna.', themen: ['Kindersport', 'Bewegung'] },
    ],
    schluss: { titel: 'Freitag, 17:30 Uhr. Halle auf.', text: 'Komm zum Ausprobieren vorbei. Sag kurz Bescheid, dann halten Hanna und Inken nach dir Ausschau.' },
    bilder: { hero: 'kinder-hockey', mitte: 'kinder-spiel', ablauf: 'kinder-huetchen' },
  },
]

export function kurs(slug: string): Kurs {
  const k = KURSE.find(x => x.slug === slug)
  if (!k) throw new Error(`Kurs ${slug} fehlt in lib/kurse.ts`)
  return k
}

export const kurseVon = (abteilung: KursAbteilung) => KURSE.filter(k => k.abteilung === abteilung)

/** Bilder der Personen, die auf der bisherigen Vereinswebsite gezeigt werden. */
const PORTRAITS = new Set([
  'armin-faust', 'bettina-wredenhagen', 'bianca-wittlich', 'daniel-maiworm', 'hanna-stein', 'hans-jung',
  'heike-schoenharting', 'inken-bandow', 'karsten-kever', 'marianne-schmicking', 'matthias-baehr',
  'michael-larisch', 'nadja-stalla', 'norman-eby', 'rainer-frankenbach', 'soeren-jung', 'stefanie-specht',
  'sven-theelen', 'thorge-loh', 'tobias-bruhn', 'werner-harasta',
])

export function portrait(name: string): string | null {
  const slug = name.toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .trim().replace(/\s+/g, '-')
  return PORTRAITS.has(slug) ? `/bilder/personen/${slug}.webp` : null
}
