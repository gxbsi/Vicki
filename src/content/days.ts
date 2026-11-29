/**
 * Quizfrage vor dem Auspacken: rund um Advent und Weihnachten.
 * Frage, Antworten und Fakt dürfen nichts über das Geschenk des Tages
 * (oder ein späteres) verraten.
 */
export type Quiz = {
  question: string
  options: [string, string, string, string]
  answer: string
  /** Kurzer Satz, der nach der richtigen Antwort erscheint. */
  fact: string
}

export type Voucher = {
  title: string
  lines: string[]
  fine?: string
}

export type Extras = {
  title: string
  items: { name: string; text: string }[]
}

export type Theme =
  | "kraul"
  | "krimi"
  | "curls"
  | "kaffee"
  | "strick"
  | "wizard"
  | "hibiskus"
  | "frisch"
  | "kueche"
  | "recht"
  | "gold"
  | "zitrone"
  | "twix"
  | "spa"
  | "purple"
  | "black"
  | "glas"
  | "holz"
  | "cocktail"
  | "finale"

export type Motif =
  | "krauli"
  | "lupe"
  | "flasche"
  | "schaeumer"
  | "socken"
  | "zauberhut"
  | "tee"
  | "dusche"
  | "schuerze"
  | "paragraf"
  | "ticket"
  | "zitrone"
  | "riegel"
  | "bagel"
  | "tube"
  | "maske"
  | "dose"
  | "karte"
  | "glaeser"
  | "untersetzer"
  | "shaker"
  | "topf"
  | "tasche"

export type Day = {
  day: number
  /** Steht im QR-Code auf dem Päckchen und verrät nichts über den Inhalt. */
  token: string
  /** Beschriftung am Weg, nie das Geschenk */
  occasion?: string
  theme: Theme
  motif: Motif
  giftName: string
  giftNote?: string
  /** Absätze mit Leerzeile trennen. */
  letter: string
  quiz: Quiz
  voucher?: Voucher
  extras?: Extras
}

export const YEAR = 2026

/*
 * Tage tauschen (z. B. wenn die Prüfung doch am 9. oder 11. ist):
 * nur die Zahl bei `day` der betroffenen Einträge ändern. Der `token` bleibt
 * beim Eintrag, weil er am Päckchen klebt. Der Weg sortiert sich selbst neu.
 */
const entries: Day[] = [
  {
    day: 1,
    token: "zimtstern",
    theme: "kraul",
    motif: "krauli",
    giftName: "Kopfkrauli",
    giftNote: "fürs Kopf- und Rückenkraulen",
    letter:
      "Du liebst Kopfkraulen, und ich bin nicht immer da. Ab heute gibt’s Kopf- und Rückenkraulen auch ohne mich. Ich hab’s mir ehrlich gesagt cooler vorgestellt, als es ist. Aber eigentlich ist es echt okay.",
    quiz: {
      question:
        "Seit wann gibt es gedruckte Adventkalender?",
      options: [
        "Seit dem Mittelalter",
        "Seit etwa 1800",
        "Seit etwa 1900",
        "Seit 1950",
      ],
      answer: "Seit etwa 1900",
      fact:
        "Der erste gedruckte kam Anfang des 20. Jahrhunderts aus München. Türchen hatte er noch keine.",
    },
  },
  {
    day: 2,
    token: "tannenduft",
    theme: "krimi",
    motif: "lupe",
    giftName: "Krimi-Dinner",
    giftNote: "für dich und deine Girls",
    letter:
      "Ein Krimi-Dinner für dich und deine Girls. Welches, suchst du dir aus. Ich tipp ja drauf, dass am Ende du die Täterin bist.",
    quiz: {
      question:
        "Wie viele Ecken hat eine Schneeflocke?",
      options: [
        "Vier",
        "Fünf",
        "Sechs",
        "Acht",
      ],
      answer: "Sechs",
      fact:
        "Immer sechs. Und angeblich gleicht keine der anderen.",
    },
    voucher: {
      title: "Krimi-Dinner",
      lines: ["nach deiner Wahl", "für dich und deine Girls"],
    },
  },
  {
    day: 3,
    token: "schneekugel",
    theme: "curls",
    motif: "flasche",
    giftName: "Bali Curls",
    giftNote: "Hydration für deine Locken",
    letter:
      "Die Hydration von Bali Curls. Damit deine Locken wieder in ihre alte Form kommen.",
    quiz: {
      question:
        "Aus welchem Land kommt „Stille Nacht“?",
      options: [
        "Deutschland",
        "Österreich",
        "Schweiz",
        "England",
      ],
      answer: "Österreich",
      fact:
        "Aus Österreich. 1818 wurde es zum ersten Mal gesungen, in Oberndorf bei Salzburg.",
    },
  },
  {
    day: 4,
    token: "kerzenschein",
    occasion: "Barbaratag",
    theme: "kaffee",
    motif: "schaeumer",
    giftName: "Milchaufschäumer",
    letter:
      "Dein alter war immer so schwach, wenn ich bei dir die Milch gemacht hab, und du hast dich zu Recht beschwert. Den hier hab ich getestet. Ganz sicher bin ich mir nicht, aber ich hoffe, er ist besser. Den ersten Cappuccino testest du bitte an mir.",
    quiz: {
      question:
        "Was schneidet man am Barbaratag und stellt es ins Wasser?",
      options: [
        "Tannenzweige",
        "Misteln",
        "Rosen",
        "Kirschzweige",
      ],
      answer: "Kirschzweige",
      fact:
        "Kirschzweige. Wenn sie bis Weihnachten blühen, bringt das Glück.",
    },
  },
  {
    day: 5,
    token: "lebkuchen",
    occasion: "Krampus",
    theme: "strick",
    motif: "socken",
    giftName: "Kuschelsocken",
    letter:
      "Dir ist immer kalt. An den Füßen ab heute nicht mehr: richtige Kuschelsocken. Passen sollten sie auch.",
    quiz: {
      question:
        "Was hat der Krampus traditionell in der Hand?",
      options: [
        "Eine Rute",
        "Eine Laterne",
        "Einen Besen",
        "Einen Stern",
      ],
      answer: "Eine Rute",
      fact:
        "Eine Rute. Und am Rücken eine Butte für die ganz Schlimmen.",
    },
  },
  {
    day: 6,
    token: "nussknacker",
    occasion: "Nikolaus",
    theme: "wizard",
    motif: "zauberhut",
    giftName: "Wizard",
    giftNote: "die 30-Jahre-Edition",
    letter:
      "Wir spielen sowieso ständig Wizard. Ab heute mit der Jubiläumsedition, und die hat ein paar neue Gemeinheiten. Ich sag schon einmal null Stiche an.",
    quiz: {
      question:
        "Wo war der heilige Nikolaus Bischof?",
      options: [
        "In Finnland",
        "In Italien",
        "In der heutigen Türkei",
        "In Russland",
      ],
      answer: "In der heutigen Türkei",
      fact:
        "In Myra, an der Südküste der heutigen Türkei. Mit dem Nordpol hatte er nichts zu tun.",
    },
    extras: {
      title: "Neu in der Schachtel",
      items: [
        {
          name: "Vampir",
          text: "kopiert die Karte, die für den Trumpf aufgedeckt wurde, samt Effekt.",
        },
        {
          name: "Hexe",
          text: "tauscht eine Karte aus dem Stich gegen eine aus deiner Hand.",
        },
        {
          name: "Sieben alte Bekannte",
          text: "Drache, Fee, Werwolf, Jongleur, Bombe, Wolke und Gestaltenwandler.",
        },
        {
          name: "Punktechips",
          text: "141 Stück, damit jeder den Spielstand sieht.",
        },
      ],
    },
  },
  {
    day: 7,
    token: "raureif",
    theme: "hibiskus",
    motif: "tee",
    giftName: "Hibiskustee",
    letter:
      "Hibiskustee. Leider nicht der vom dm. Aber ich sag, der wird schon schmecken.",
    quiz: {
      question:
        "Wie heißt das Rentier mit der roten Nase?",
      options: [
        "Blitzen",
        "Rudolph",
        "Comet",
        "Dasher",
      ],
      answer: "Rudolph",
      fact:
        "Rudolph. Erfunden wurde er 1939 für das Malbuch eines Kaufhauses.",
    },
  },
  {
    day: 8,
    token: "glockenklang",
    occasion: "Feiertag",
    theme: "frisch",
    motif: "dusche",
    giftName: "Duschgel",
    giftNote: "dein eigenes",
    letter:
      "Du nimmst immer mein Duschgel. Jetzt hast du ein eigenes. Meins ist damit hoffentlich wieder sicher.",
    quiz: {
      question:
        "Welcher Feiertag ist am 8. Dezember?",
      options: [
        "Mariä Himmelfahrt",
        "Allerheiligen",
        "Stefanitag",
        "Mariä Empfängnis",
      ],
      answer: "Mariä Empfängnis",
      fact:
        "Mariä Empfängnis. In Österreich ist frei, die Geschäfte dürfen trotzdem aufsperren.",
    },
  },
  {
    day: 9,
    token: "bratapfel",
    theme: "kueche",
    motif: "schuerze",
    giftName: "Kochschürze",
    letter:
      "Eine Kochschürze. Damit steht dem nichts mehr im Weg, dass du ein bisschen öfter für mich kochst. Ich mein ja nur. Ich komm dann einfach pünktlich zum Essen.",
    quiz: {
      question:
        "Woher stammt der Weihnachtsstern, die Pflanze, ursprünglich?",
      options: [
        "Aus Norwegen",
        "Aus Mexiko",
        "Aus Japan",
        "Aus Südafrika",
      ],
      answer: "Aus Mexiko",
      fact:
        "Aus Mexiko. Dort wächst er als Strauch und wird mehrere Meter hoch.",
    },
  },
  {
    day: 10,
    token: "sternschnuppe",
    occasion: "Prüfung",
    theme: "recht",
    motif: "paragraf",
    giftName: "Starter-Kit",
    giftNote: "Verfassungsrecht",
    letter:
      "Dein Verfassungsrecht-Starter-Kit. Für die Prüfung: ein Red Bull und Mikado. Für danach: eine Gesichtsmaske und Augenpads, damit du dich entspannen kannst. Du hast so fleißig gelernt. Ich drück dir alle Daumen.",
    quiz: {
      question:
        "Wofür steht C+M+B, das die Sternsinger an die Tür schreiben?",
      options: [
        "Für die Namen der drei Könige",
        "Für ein Datum",
        "Christus segne dieses Haus",
        "Für den Stern von Betlehem",
      ],
      answer: "Christus segne dieses Haus",
      fact:
        "Für „Christus mansionem benedicat“. Die Anfangsbuchstaben der drei Könige passen aber auch.",
    },
  },
  {
    day: 11,
    token: "mondschein",
    theme: "gold",
    motif: "ticket",
    giftName: "Golden Card",
    letter:
      "Nach der Prüfung wird gefeiert. Sei heute um 18 Uhr fertig, ich hol dich ab. Wohin es geht, sag ich nicht.",
    quiz: {
      question:
        "In welchem Land steht das Weihnachtsmanndorf mit eigenem Postamt?",
      options: [
        "Norwegen",
        "Island",
        "Schweden",
        "Finnland",
      ],
      answer: "Finnland",
      fact:
        "In Rovaniemi am Polarkreis. Dort kommen jedes Jahr hunderttausende Briefe an.",
    },
    voucher: {
      title: "Dein Abend",
      lines: ["Heute, 18 Uhr", "Ich hol dich ab"],
      fine: "Ziel bleibt geheim.",
    },
  },
  {
    day: 12,
    token: "eiszapfen",
    theme: "zitrone",
    motif: "zitrone",
    giftName: "Zitronenpressen",
    giftNote: "gleich zwei",
    letter:
      "Du gibst immer Zitronensaft in deinen Stanley und presst alles mit der Hand. Das hat jetzt ein Ende. Es sind zwei Pressen drin: Von der ersten war ich bei der Qualität so enttäuscht, dass ich gleich eine neue gekauft hab. Ich hoffe, die passt.",
    quiz: {
      question:
        "Was bedeutet das Wort „Advent“?",
      options: [
        "Ankunft",
        "Erwartung",
        "Licht",
        "Stille",
      ],
      answer: "Ankunft",
      fact:
        "Ankunft, vom lateinischen „adventus“.",
    },
  },
  {
    day: 13,
    token: "vanillekipferl",
    occasion: "3. Advent",
    theme: "twix",
    motif: "riegel",
    giftName: "Twix",
    letter: "Heute gibt’s was Süßes: Twix. Mehr steckt nicht dahinter.",
    quiz: {
      question:
        "Wie heißt der dritte Adventsonntag?",
      options: [
        "Laetare",
        "Rorate",
        "Gaudete",
        "Kantate",
      ],
      answer: "Gaudete",
      fact:
        "Gaudete, also „freut euch“. Darum ist die dritte Kerze am Kranz oft rosa.",
    },
  },
  {
    day: 14,
    token: "kaminfeuer",
    theme: "kaffee",
    motif: "bagel",
    giftName: "Tribeka",
    giftNote: "Lachsbagel und Cappuccino",
    letter:
      "Ein Gutschein fürs Tribeka: ein Lachsbagel und ein Cappuccino. Einlösen kannst du ihn, wann du magst. Ich komm gern mit.",
    quiz: {
      question:
        "Welches Tier steht der Tradition nach neben dem Esel an der Krippe?",
      options: [
        "Ein Schaf",
        "Ein Ochs",
        "Ein Kamel",
        "Ein Pferd",
      ],
      answer: "Ein Ochs",
      fact:
        "Der Ochs. In der Bibel kommen übrigens beide gar nicht vor.",
    },
    voucher: {
      title: "Tribeka",
      lines: ["1 Lachsbagel", "1 Cappuccino"],
    },
  },
  {
    day: 15,
    token: "winterwald",
    theme: "curls",
    motif: "tube",
    giftName: "Conditioner",
    giftNote: "von Bali Curls",
    letter:
      "Teil zwei für deine Locken: der Conditioner von Bali Curls. Gehört zur Hydration vom Dritten.",
    quiz: {
      question:
        "Wie viele Rentiere ziehen den Schlitten, wenn man Rudolph mitzählt?",
      options: [
        "Sechs",
        "Acht",
        "Neun",
        "Zwölf",
      ],
      answer: "Neun",
      fact:
        "Neun. Acht stammen aus einem Gedicht von 1823, Rudolph kam erst später dazu.",
    },
  },
  {
    day: 16,
    token: "schlittenfahrt",
    theme: "spa",
    motif: "maske",
    giftName: "Gesichtsmaske",
    giftNote: "und Augenpads",
    letter:
      "Eine Gesichtsmaske und Augenpads. Damit du dich nicht mehr aufregen kannst, dass deine Haut wegen mir so schlecht ist. Ab heute bin ich offiziell unschuldig.",
    quiz: {
      question:
        "Unter welchem Zweig küsst man sich zu Weihnachten?",
      options: [
        "Tannenzweig",
        "Efeu",
        "Stechpalme",
        "Mistelzweig",
      ],
      answer: "Mistelzweig",
      fact:
        "Unter dem Mistelzweig. Die Mistel wächst hoch oben in den Bäumen und zapft sie an.",
    },
  },
  {
    day: 17,
    token: "polarlicht",
    theme: "purple",
    motif: "dose",
    giftName: "Red Bull",
    giftNote: "Purple Edition",
    letter:
      "Red Bull, die Purple Edition. Großen Grund gibt’s keinen: Sie schmeckt einfach, und sie ist deine liebste.",
    quiz: {
      question:
        "Wann ist die längste Nacht des Jahres?",
      options: [
        "Am 21. Dezember",
        "Am 24. Dezember",
        "Am 31. Dezember",
        "Am 6. Jänner",
      ],
      answer: "Am 21. Dezember",
      fact:
        "Am 21. Dezember, zur Wintersonnenwende. Ab dann werden die Tage wieder länger.",
    },
  },
  {
    day: 18,
    token: "mitternacht",
    theme: "black",
    motif: "karte",
    giftName: "Black Stories",
    giftNote: "Fitzek Edition",
    letter:
      "Fitzek ist dein Lieblingsautor. Das Buch hast du von mir nicht bekommen, weil du es erraten hast. Dafür gibt’s die Black Stories in der Fitzek Edition. Ich hoffe, du hast Spaß damit. Und ich hoffe, das hier hast du nicht auch schon erraten.",
    quiz: {
      question:
        "Wer bringt in Österreich die Geschenke?",
      options: [
        "Der Weihnachtsmann",
        "Der Nikolaus",
        "Das Christkind",
        "Väterchen Frost",
      ],
      answer: "Das Christkind",
      fact:
        "Das Christkind. Den Weihnachtsmann überlassen wir den anderen.",
    },
  },
  {
    day: 19,
    token: "eisblume",
    theme: "glas",
    motif: "glaeser",
    giftName: "Zwei Gläser",
    letter:
      "Zwei Gläser. Ganz normale Gläser, man kann draus trinken. Halt schönere.",
    quiz: {
      question:
        "Welcher Baum ist bei uns der beliebteste Christbaum?",
      options: [
        "Die Fichte",
        "Die Nordmanntanne",
        "Die Kiefer",
        "Die Lärche",
      ],
      answer: "Die Nordmanntanne",
      fact:
        "Die Nordmanntanne. Sie nadelt kaum und stammt ursprünglich aus dem Kaukasus.",
    },
  },
  {
    day: 20,
    token: "tannenzapfen",
    occasion: "4. Advent",
    theme: "holz",
    motif: "untersetzer",
    giftName: "Untersetzer",
    letter:
      "Untersetzer. Ab heute stell ich mein Glas immer drauf. Damit kannst du dich nie mehr über einen Wasserrand aufregen, und ich hoffe, die Diskussion ist für immer erledigt.",
    quiz: {
      question:
        "In welcher Stadt steht jedes Jahr ein Christbaum, den Norwegen schenkt?",
      options: [
        "Paris",
        "Berlin",
        "Rom",
        "London",
      ],
      answer: "London",
      fact:
        "In London, am Trafalgar Square. Oslo schickt ihn seit 1947 als Dank für die Hilfe im Krieg.",
    },
  },
  {
    day: 21,
    token: "wintersonne",
    occasion: "Sonnenwende",
    theme: "cocktail",
    motif: "shaker",
    giftName: "Cocktail-Shaker-Set",
    letter:
      "Du wolltest einen Cocktailabend mit deinen Girls machen, aber dir hat das Set gefehlt. Jetzt hast du eins. Der nächste Abend kann kommen.",
    quiz: {
      question:
        "Wie lange braucht ein Christbaum, bis er zwei Meter hoch ist?",
      options: [
        "2 Jahre",
        "5 Jahre",
        "10 Jahre",
        "25 Jahre",
      ],
      answer: "10 Jahre",
      fact:
        "Rund zehn Jahre. Für ein paar Wochen im Wohnzimmer.",
    },
  },
  {
    day: 22,
    token: "spekulatius",
    theme: "kueche",
    motif: "topf",
    giftName: "Ich koch für dich",
    giftNote: "mit allem Drum und Dran",
    letter:
      "Ein Gutschein: Ich geh einkaufen, ich koch ein Gericht, das du magst, und ich räum danach auch noch zusammen. Einlösen kannst du ihn, wann du willst. Nur bitte nicht vergessen.",
    quiz: {
      question:
        "Wie heißt der 26. Dezember in Österreich?",
      options: [
        "Christtag",
        "Stefanitag",
        "Dreikönigstag",
        "Silvester",
      ],
      answer: "Stefanitag",
      fact:
        "Stefanitag. Der Christtag ist der 25.",
    },
    voucher: {
      title: "Einmal alles",
      lines: ["Einkaufen", "Kochen", "Zusammenräumen"],
      fine: "Einlösbar, wann du willst. Bitte nicht vergessen.",
    },
  },
  {
    day: 23,
    token: "vorfreude",
    theme: "twix",
    motif: "riegel",
    giftName: "Twix",
    giftNote: "die zweite Runde",
    letter: "Noch einmal Twix. Einmal war zu wenig.",
    quiz: {
      question:
        "Aus welchem Jahr ist „Last Christmas“ von Wham!?",
      options: [
        "1974",
        "1984",
        "1994",
        "2004",
      ],
      answer: "1984",
      fact:
        "1984. Nummer eins in den britischen Charts wurde es aber erst 2021.",
    },
  },
  {
    day: 24,
    token: "christkind",
    occasion: "Heiligabend",
    theme: "finale",
    motif: "tasche",
    giftName: "Coach-Tasche",
    letter:
      "Das letzte Türchen: eine Tasche von Coach. Ich hoffe, du hast im Sommer viel Freude damit.\n\nIch hoffe, der Adventkalender hat dir gefallen. Ich bin froh, dass ich dich hab.\n\nAuf meinen Adventkalender nächstes Jahr freu ich mich übrigens jetzt schon.\n\nFrohe Weihnachten. Ich hab dich lieb, und ich freu mich, wenn du wieder da bist.",
    quiz: {
      question:
        "Was war hinter dem allerersten Türchen?",
      options: [
        "Kuschelsocken",
        "Hibiskustee",
        "Kopfkrauli",
        "Duschgel",
      ],
      answer: "Kopfkrauli",
      fact:
        "Der Kopfkrauli. 23 Türchen später kommt jetzt das letzte.",
    },
  },
]

export const days: Day[] = [...entries].sort((a, b) => a.day - b.day)

export function getDayByToken(token: string): Day | undefined {
  return days.find((d) => d.token === token)
}

export function getDayByNumber(day: number): Day | undefined {
  return days.find((d) => d.day === day)
}

export function unlockDateISO(day: number): string {
  return `${YEAR}-12-${String(day).padStart(2, "0")}`
}
