/**
 * Level A2.1 — 12 sessions.
 * Schema: see docs/CONTENT.md. Validate with `npm run validate`.
 */
export default [
  {
    "id": "a21-1",
    "level": "a21",
    "number": 1,
    "title": "Mein Alltag",
    "theme": "Tagesablauf & Routine",
    "grammarTopic": "Perfekt mit haben und sein",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Alltag",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann erzählen, was ich gestern oder am Wochenende gemacht habe.",
      "Ich kann das Perfekt mit haben und sein richtig bilden.",
      "Ich kann eine kurze private E-Mail über meinen Tag schreiben."
    ],
    "vocabulary": [
      {
        "word": "der Wecker",
        "forms": "die Wecker",
        "english": "alarm clock",
        "example": "Mein Wecker hat heute nicht geklingelt."
      },
      {
        "word": "aufstehen",
        "forms": "steht auf – ist aufgestanden",
        "english": "to get up",
        "example": "Ich bin um sechs Uhr aufgestanden."
      },
      {
        "word": "verschlafen",
        "forms": "verschläft – hat verschlafen",
        "english": "to oversleep",
        "example": "Heute habe ich leider verschlafen."
      },
      {
        "word": "sich beeilen",
        "forms": "beeilt sich – hat sich beeilt",
        "english": "to hurry",
        "example": "Wir haben uns sehr beeilt."
      },
      {
        "word": "das Frühstück",
        "forms": "die Frühstücke",
        "english": "breakfast",
        "example": "Das Frühstück war heute sehr kurz."
      },
      {
        "word": "die Pause",
        "forms": "die Pausen",
        "english": "break",
        "example": "In der Pause habe ich Kaffee getrunken."
      },
      {
        "word": "der Feierabend",
        "forms": "die Feierabende",
        "english": "end of the working day",
        "example": "Nach dem Feierabend bin ich joggen gegangen."
      },
      {
        "word": "einkaufen",
        "forms": "kauft ein – hat eingekauft",
        "english": "to shop",
        "example": "Gestern habe ich im Supermarkt eingekauft."
      },
      {
        "word": "der Termin",
        "forms": "die Termine",
        "english": "appointment",
        "example": "Ich hatte um zehn einen Termin beim Arzt."
      },
      {
        "word": "die Erledigung",
        "forms": "die Erledigungen",
        "english": "errand",
        "example": "Am Samstag mache ich meine Erledigungen."
      },
      {
        "word": "pünktlich",
        "forms": "",
        "english": "on time",
        "example": "Der Zug ist pünktlich angekommen."
      },
      {
        "word": "erschöpft",
        "forms": "",
        "english": "exhausted",
        "example": "Am Abend war ich total erschöpft."
      }
    ],
    "grammar": {
      "explanation": "<p>The <b>Perfekt</b> is the normal spoken past tense. It has two parts: a helper verb (<b>haben</b> or <b>sein</b>) in position 2 and the <b>Partizip II</b> at the very end.</p><ul><li><b>sein</b> for movement from A to B (gehen, fahren, fliegen, kommen), a change of state (aufstehen, einschlafen, aufwachen) and the verbs bleiben, sein, passieren.</li><li><b>haben</b> for everything else – including reflexive verbs.</li></ul><p>Building the Partizip: regular verbs <b>ge-…-t</b> (gemacht), irregular verbs <b>ge-…-en</b> (geschlafen), separable verbs put <b>ge</b> in the middle (auf<b>ge</b>standen, ein<b>ge</b>kauft). No <b>ge-</b> for verbs ending in -ieren (telefoniert) or with be-, ver-, er-, ent- (verschlafen, bezahlt).</p>",
      "table": {
        "headers": [
          "Infinitiv",
          "Hilfsverb",
          "Partizip II"
        ],
        "rows": [
          [
            "machen",
            "haben",
            "gemacht"
          ],
          [
            "arbeiten",
            "haben",
            "gearbeitet"
          ],
          [
            "schlafen",
            "haben",
            "geschlafen"
          ],
          [
            "fahren",
            "sein",
            "gefahren"
          ],
          [
            "aufstehen",
            "sein",
            "aufgestanden"
          ],
          [
            "einkaufen",
            "haben",
            "eingekauft"
          ],
          [
            "verschlafen",
            "haben",
            "verschlafen"
          ],
          [
            "telefonieren",
            "haben",
            "telefoniert"
          ],
          [
            "bleiben",
            "sein",
            "geblieben"
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich bin heute früh aufgestanden.",
          "english": "I got up early today."
        },
        {
          "german": "Wir haben im Café gefrühstückt.",
          "english": "We had breakfast in the café."
        },
        {
          "german": "Lena ist mit dem Fahrrad zur Arbeit gefahren.",
          "english": "Lena cycled to work."
        },
        {
          "german": "Hast du gestern lange gearbeitet?",
          "english": "Did you work long yesterday?"
        },
        {
          "german": "Am Sonntag sind wir zu Hause geblieben.",
          "english": "On Sunday we stayed at home."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich ___ um sieben Uhr aufgestanden.",
          "answers": [
            "bin"
          ],
          "hint": "aufstehen = change of state"
        },
        {
          "sentence": "Wir ___ gestern Pizza gegessen.",
          "answers": [
            "haben"
          ],
          "hint": ""
        },
        {
          "sentence": "Er ist mit dem Bus nach Hause ___. (fahren)",
          "answers": [
            "gefahren"
          ],
          "hint": ""
        },
        {
          "sentence": "Hast du schon ___? (einkaufen)",
          "answers": [
            "eingekauft"
          ],
          "hint": "separable: ge in the middle"
        },
        {
          "sentence": "Sie hat ihre Mutter ___. (anrufen)",
          "answers": [
            "angerufen"
          ],
          "hint": ""
        },
        {
          "sentence": "Wann ___ der Unfall passiert?",
          "answers": [
            "ist"
          ],
          "hint": "passieren takes sein"
        }
      ]
    },
    "listening": {
      "title": "Ein chaotischer Montag",
      "text": "Am Montag hat mein Wecker nicht geklingelt. Ich habe verschlafen und bin erst um acht Uhr aufgewacht. Ich habe schnell geduscht, aber ich habe nicht gefrühstückt. Dann bin ich zur U-Bahn gelaufen. Leider ist die U-Bahn zehn Minuten zu spät gekommen. Im Büro hat meine Chefin schon gewartet. Wir hatten um neun Uhr ein wichtiges Meeting. Mittags habe ich mit meiner Kollegin Sara in der Kantine gegessen. Nach dem Feierabend bin ich noch einkaufen gegangen. Am Abend war ich total erschöpft und bin schon um zehn Uhr ins Bett gegangen.",
      "questions": [
        {
          "prompt": "Warum ist die Person zu spät aufgewacht?",
          "options": [
            "Der Wecker hat nicht geklingelt.",
            "Sie war krank.",
            "Sie hat am Abend gefeiert."
          ],
          "answer": 0
        },
        {
          "prompt": "Was hat die Person nicht gemacht?",
          "options": [
            "geduscht",
            "gefrühstückt",
            "eingekauft"
          ],
          "answer": 1
        },
        {
          "prompt": "Was war das Problem mit der U-Bahn?",
          "options": [
            "Sie ist ausgefallen.",
            "Sie war zu voll.",
            "Sie ist zu spät gekommen."
          ],
          "answer": 2
        },
        {
          "prompt": "Mit wem hat die Person zu Mittag gegessen?",
          "options": [
            "mit der Chefin",
            "mit ihrer Kollegin",
            "allein"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Ein Tag wie jeder andere?",
      "examPart": "Goethe A2 · Lesen Teil 3 (E-Mail)",
      "textType": "E-Mail",
      "text": "Liebe Sara, was für ein Montag! Mein Wecker hat nicht geklingelt und ich habe verschlafen. Ich bin erst um halb acht aufgestanden. Ich habe nicht gefrühstückt, sondern bin sofort zum Bus gelaufen. Natürlich ist er direkt vor meiner Nase abgefahren. Dann habe ich ein Taxi genommen – das war teuer! Im Büro hat mein Chef zum Glück nichts gesagt, denn er ist selbst zu spät gekommen. In der Mittagspause habe ich endlich etwas gegessen. Nach dem Feierabend bin ich noch einkaufen gegangen und habe für meine Mitbewohnerin gekocht. Jetzt bin ich sehr müde. Und wie war dein Wochenende? Bist du wirklich nach Hamburg gefahren? Schreib mir bald! Viele Grüße, Lena",
      "questions": [
        {
          "prompt": "Warum ist Lena zu spät aufgestanden?",
          "options": [
            "Der Wecker hat nicht geklingelt.",
            "Sie war krank.",
            "Sie hatte frei."
          ],
          "answer": 0
        },
        {
          "prompt": "Wie ist Lena ins Büro gekommen?",
          "options": [
            "mit dem Bus",
            "mit dem Taxi",
            "zu Fuß"
          ],
          "answer": 1
        },
        {
          "prompt": "Was hat der Chef gemacht?",
          "options": [
            "Er hat mit Lena geschimpft.",
            "Er ist auch zu spät gekommen.",
            "Er hat Lena nach Hause geschickt."
          ],
          "answer": 1
        },
        {
          "prompt": "Was hat Lena nach der Arbeit gemacht?",
          "options": [
            "Sie ist nach Hamburg gefahren.",
            "Sie hat eingekauft und gekocht.",
            "Sie hat sofort geschlafen."
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib eine kurze E-Mail an eine Freundin: Wie war dein letzter Montag?",
      "points": [
        "Wann bist du aufgestanden?",
        "Was hast du am Vormittag und am Nachmittag gemacht?",
        "Was hast du am Abend gemacht?",
        "Wie hast du dich gefühlt?"
      ],
      "wordRange": {
        "min": 60,
        "max": 90
      },
      "checklist": [
        {
          "label": "Anrede (Liebe … / Hallo …)",
          "pattern": "^\\s*(liebe|lieber|hallo|hi)\\b"
        },
        {
          "label": "Perfekt mit haben",
          "pattern": "\\b(habe|hast|hat|haben)\\b[^.]*\\b(ge\\w+t|ge\\w+en|\\w+iert)\\b"
        },
        {
          "label": "Perfekt mit sein",
          "pattern": "\\b(bin|bist|ist|sind)\\b[^.]*\\b(gegangen|gefahren|aufgestanden|gekommen|geblieben|gelaufen)\\b"
        },
        {
          "label": "Zeitwörter: zuerst, dann, danach",
          "pattern": "\\b(zuerst|dann|danach|später)\\b"
        },
        {
          "label": "Gruß am Ende",
          "pattern": "(viele grüße|liebe grüße|bis bald)"
        }
      ],
      "phrases": [
        "Liebe Sara,",
        "Zuerst bin ich …",
        "Danach habe ich …",
        "Am Abend war ich …",
        "Und wie war dein Montag?",
        "Liebe Grüße"
      ],
      "modelText": "Liebe Sara,\n\nmein Montag war sehr stressig! Ich bin um halb sieben aufgestanden und habe schnell gefrühstückt. Dann bin ich mit dem Fahrrad zur Arbeit gefahren. Am Vormittag hatte ich zwei Meetings, und mittags habe ich nur ein Brötchen gegessen. Am Nachmittag habe ich lange am Computer gearbeitet. Nach dem Feierabend bin ich noch einkaufen gegangen. Am Abend war ich total müde und bin früh ins Bett gegangen.\n\nUnd wie war dein Montag?\n\nLiebe Grüße\nAhmed"
    },
    "dialogue": {
      "title": "Montagmorgen im Büro",
      "situation": "Two colleagues talk about their weekend at the coffee machine.",
      "lines": [
        {
          "speaker": "Mia",
          "german": "Guten Morgen, Tom! Wie war dein {Wochenende}?",
          "english": "Good morning, Tom! How was your weekend?"
        },
        {
          "speaker": "Tom",
          "german": "Super! Ich bin am Samstag in die Berge {gefahren}.",
          "english": "Great! I went to the mountains on Saturday."
        },
        {
          "speaker": "Mia",
          "german": "Toll! Bist du {gewandert}?",
          "english": "Great! Did you go hiking?"
        },
        {
          "speaker": "Tom",
          "german": "Ja, wir sind fünf Stunden gewandert. Und du? Was {hast} du gemacht?",
          "english": "Yes, we hiked for five hours. And you? What did you do?"
        },
        {
          "speaker": "Mia",
          "german": "Ich bin zu Hause {geblieben} und habe viel gelesen.",
          "english": "I stayed at home and read a lot."
        },
        {
          "speaker": "Tom",
          "german": "Klingt entspannt. Hast du am Sonntag {ausgeschlafen}?",
          "english": "Sounds relaxing. Did you sleep in on Sunday?"
        },
        {
          "speaker": "Mia",
          "german": "Ja, bis zehn Uhr! Danach habe ich mit meiner Schwester {gefrühstückt}.",
          "english": "Yes, until ten! Then I had breakfast with my sister."
        },
        {
          "speaker": "Tom",
          "german": "Schön. Oh, es ist schon neun – das Meeting {fängt} an!",
          "english": "Nice. Oh, it is already nine – the meeting is starting!"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 2 (über sich erzählen)",
      "task": "Erzähl, was du gestern gemacht hast – vom Aufstehen bis zum Abend.",
      "points": [
        "Wann bist du aufgestanden?",
        "Was hast du am Vormittag gemacht?",
        "Was hast du gegessen?",
        "Was hast du am Abend gemacht?"
      ],
      "phrases": [
        "Zuerst bin ich …",
        "Danach habe ich …",
        "Am Nachmittag …",
        "Am Abend bin ich …"
      ],
      "modelAnswer": "Gestern bin ich um sechs Uhr aufgestanden. Zuerst habe ich geduscht und Kaffee getrunken. Dann bin ich mit dem Fahrrad zur Arbeit gefahren. Am Vormittag habe ich viele E-Mails geschrieben. In der Mittagspause habe ich mit Kollegen in der Kantine gegessen. Nach dem Feierabend bin ich einkaufen gegangen. Am Abend habe ich gekocht und ein bisschen ferngesehen. Um elf Uhr bin ich ins Bett gegangen."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich ___ gestern nach Berlin geflogen.",
          "options": [
            "habe",
            "bin",
            "war"
          ],
          "answer": 1
        },
        {
          "prompt": "Wir haben den ganzen Tag ___.",
          "options": [
            "gearbeitet",
            "arbeitet",
            "geargebeitet"
          ],
          "answer": 0
        },
        {
          "prompt": "Partizip II von „einkaufen“:",
          "options": [
            "geeinkauft",
            "eingekauft",
            "eingekaufen"
          ],
          "answer": 1
        },
        {
          "prompt": "Partizip II von „telefonieren“:",
          "options": [
            "getelefoniert",
            "telefoniert",
            "telefonierte"
          ],
          "answer": 1
        },
        {
          "prompt": "Welcher Satz ist richtig?",
          "options": [
            "Ich habe aufgestanden um sieben.",
            "Ich bin um sieben aufgestanden.",
            "Ich bin aufgestanden um sieben Uhr gestern."
          ],
          "answer": 1
        }
      ],
      "mixed": [
        {
          "prompt": "„Feierabend“ bedeutet …",
          "options": [
            "the end of the working day",
            "a holiday party",
            "a free evening course"
          ],
          "answer": 0
        },
        {
          "prompt": "Wer zu spät aufwacht, hat …",
          "options": [
            "verschlafen",
            "verschlossen",
            "verlassen"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wann ist die Person ins Bett gegangen?",
          "options": [
            "um acht Uhr",
            "um zehn Uhr",
            "um Mitternacht"
          ],
          "answer": 1
        },
        {
          "prompt": "Ergänze: „Wir haben uns sehr ___.“",
          "options": [
            "beeilt",
            "gebeeilt",
            "beeilen"
          ],
          "answer": 0
        },
        {
          "prompt": "Welches Verb bildet das Perfekt mit „sein“?",
          "options": [
            "essen",
            "bleiben",
            "lesen"
          ],
          "answer": 1
        }
      ]
    }
  },
  {
    "id": "a21-2",
    "level": "a21",
    "number": 2,
    "title": "Als ich klein war",
    "theme": "Kindheit & Erinnerungen",
    "grammarTopic": "Präteritum: sein, haben, Modalverben",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Familie und Kindheit",
    "examFocus": "Goethe A2 · Sprechen Teil 2 (über sich erzählen)",
    "checkpoint": false,
    "objectives": [
      "Ich kann über meine Kindheit und frühere Gewohnheiten erzählen.",
      "Ich kann war, hatte und Modalverben im Präteritum verwenden.",
      "Ich kann zu alten Fotos Fragen stellen und beantworten."
    ],
    "vocabulary": [
      {
        "word": "die Kindheit",
        "forms": "die Kindheiten",
        "english": "childhood",
        "example": "Meine Kindheit war sehr glücklich."
      },
      {
        "word": "die Erinnerung",
        "forms": "die Erinnerungen",
        "english": "memory",
        "example": "Ich habe schöne Erinnerungen an meine Oma."
      },
      {
        "word": "der Spielplatz",
        "forms": "die Spielplätze",
        "english": "playground",
        "example": "Wir waren jeden Tag auf dem Spielplatz."
      },
      {
        "word": "das Spielzeug",
        "forms": "die Spielzeuge",
        "english": "toy",
        "example": "Mein Lieblingsspielzeug war ein rotes Auto."
      },
      {
        "word": "die Grundschule",
        "forms": "die Grundschulen",
        "english": "primary school",
        "example": "In der Grundschule hatte ich eine nette Lehrerin."
      },
      {
        "word": "der Nachbar",
        "forms": "die Nachbarn",
        "english": "neighbour",
        "example": "Unser Nachbar hatte einen großen Hund."
      },
      {
        "word": "streng",
        "forms": "",
        "english": "strict",
        "example": "Mein Vater war ziemlich streng."
      },
      {
        "word": "frech",
        "forms": "",
        "english": "cheeky",
        "example": "Als Kind war ich manchmal frech."
      },
      {
        "word": "schüchtern",
        "forms": "",
        "english": "shy",
        "example": "Meine Schwester war sehr schüchtern."
      },
      {
        "word": "sich erinnern an",
        "forms": "erinnert sich – hat sich erinnert",
        "english": "to remember",
        "example": "Ich erinnere mich gern an den Sommer am Meer."
      },
      {
        "word": "damals",
        "forms": "",
        "english": "back then",
        "example": "Damals gab es noch keine Handys."
      },
      {
        "word": "der Ausflug",
        "forms": "die Ausflüge",
        "english": "trip, outing",
        "example": "Am Wochenende machten wir oft einen Ausflug."
      }
    ],
    "grammar": {
      "explanation": "<p>In writing and for a few very common verbs in speech, Germans use the <b>Präteritum</b>. Even in conversation you say <b>ich war</b> and <b>ich hatte</b> instead of ich bin gewesen / ich habe gehabt – and the same for the modal verbs: <b>ich konnte, ich musste, ich wollte, ich durfte, ich sollte</b>.</p><ul><li>Modal verbs lose their umlaut and take <b>-te</b>: können → konnte, müssen → musste, dürfen → durfte.</li><li><b>ich</b> and <b>er/sie/es</b> have the same form: ich war / er war, ich konnte / sie konnte.</li><li>The infinitive still goes to the end: Ich <b>musste</b> früh ins Bett <b>gehen</b>.</li></ul>",
      "table": {
        "headers": [
          "",
          "sein",
          "haben",
          "können",
          "müssen",
          "dürfen",
          "wollen"
        ],
        "rows": [
          [
            "ich",
            "war",
            "hatte",
            "konnte",
            "musste",
            "durfte",
            "wollte"
          ],
          [
            "du",
            "warst",
            "hattest",
            "konntest",
            "musstest",
            "durftest",
            "wolltest"
          ],
          [
            "er/sie/es",
            "war",
            "hatte",
            "konnte",
            "musste",
            "durfte",
            "wollte"
          ],
          [
            "wir",
            "waren",
            "hatten",
            "konnten",
            "mussten",
            "durften",
            "wollten"
          ],
          [
            "ihr",
            "wart",
            "hattet",
            "konntet",
            "musstet",
            "durftet",
            "wolltet"
          ],
          [
            "sie/Sie",
            "waren",
            "hatten",
            "konnten",
            "mussten",
            "durften",
            "wollten"
          ]
        ]
      },
      "examples": [
        {
          "german": "Als Kind war ich sehr neugierig.",
          "english": "As a child I was very curious."
        },
        {
          "german": "Wir hatten einen kleinen Garten.",
          "english": "We had a small garden."
        },
        {
          "german": "Ich konnte mit fünf Jahren schon lesen.",
          "english": "I could already read at five."
        },
        {
          "german": "Mein Bruder durfte nie lange fernsehen.",
          "english": "My brother was never allowed to watch TV for long."
        },
        {
          "german": "Wir mussten jeden Tag zu Fuß zur Schule gehen.",
          "english": "We had to walk to school every day."
        }
      ],
      "exercises": [
        {
          "sentence": "Als Kind ___ ich oft krank. (sein)",
          "answers": [
            "war"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir ___ einen Hund. (haben)",
          "answers": [
            "hatten"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich ___ nicht schwimmen. (können)",
          "answers": [
            "konnte"
          ],
          "hint": ""
        },
        {
          "sentence": "___ du als Kind lange aufbleiben? (dürfen)",
          "answers": [
            "durftest",
            "Durftest"
          ],
          "hint": ""
        },
        {
          "sentence": "Meine Eltern ___ viel arbeiten. (müssen)",
          "answers": [
            "mussten"
          ],
          "hint": ""
        },
        {
          "sentence": "Ihr ___ immer Astronauten werden. (wollen)",
          "answers": [
            "wolltet"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Oma erzählt",
      "text": "Als ich ein Kind war, lebten wir auf einem Bauernhof in Bayern. Wir hatten Kühe, Hühner und zwei Pferde. Ich hatte drei Geschwister, und wir mussten jeden Morgen helfen. Mein Bruder musste die Kühe füttern, und ich musste die Eier holen. Wir hatten keinen Fernseher, aber wir waren fast immer draußen. Im Winter konnten wir mit dem Schlitten fahren. Die Schule war fünf Kilometer entfernt, und wir mussten zu Fuß gehen. Am Sonntag durften wir manchmal ein Eis essen. Das war etwas ganz Besonderes. Ich erinnere mich sehr gern an diese Zeit.",
      "questions": [
        {
          "prompt": "Wo hat die Oma als Kind gelebt?",
          "options": [
            "in München",
            "auf einem Bauernhof",
            "am Meer"
          ],
          "answer": 1
        },
        {
          "prompt": "Was musste die Oma jeden Morgen machen?",
          "options": [
            "die Kühe füttern",
            "die Eier holen",
            "das Frühstück kochen"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie kamen die Kinder zur Schule?",
          "options": [
            "mit dem Bus",
            "mit dem Fahrrad",
            "zu Fuß"
          ],
          "answer": 2
        },
        {
          "prompt": "Was durften die Kinder am Sonntag manchmal?",
          "options": [
            "fernsehen",
            "ein Eis essen",
            "lange schlafen"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Meine Kindheit auf dem Dorf",
      "examPart": "Goethe A2 · Lesen Teil 1 (Zeitungstext)",
      "textType": "Leserbrief",
      "text": "In unserer Serie „Damals“ erzählen Leser von ihrer Kindheit. Heute: Martin Weber, 68 Jahre. „Ich bin in einem kleinen Dorf in Bayern aufgewachsen. Wir hatten keinen Fernseher und nur ein Telefon für das ganze Haus. Spielzeug hatte ich nicht viel, aber ich war trotzdem glücklich. Nach der Schule war ich immer draußen. Ich durfte im Wald spielen, aber ich musste um sechs Uhr zu Hause sein. Mein Vater war sehr streng. Am Wochenende musste ich auf dem Bauernhof helfen – das wollte ich nie! Meine Grundschule hatte nur zwei Klassenzimmer. Unsere Lehrerin war sehr nett, aber wir waren oft frech. Heute wohne ich in München, aber ich denke gern an diese Zeit zurück.“",
      "questions": [
        {
          "prompt": "Was hatte Martins Familie nicht?",
          "options": [
            "ein Telefon",
            "einen Fernseher",
            "ein Haus"
          ],
          "answer": 1
        },
        {
          "prompt": "Bis wann musste Martin zu Hause sein?",
          "options": [
            "bis fünf Uhr",
            "bis sechs Uhr",
            "bis acht Uhr"
          ],
          "answer": 1
        },
        {
          "prompt": "Was musste Martin am Wochenende machen?",
          "options": [
            "auf dem Bauernhof helfen",
            "für die Schule lernen",
            "im Wald arbeiten"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie war die Grundschule?",
          "options": [
            "sehr groß",
            "klein, mit zwei Klassenzimmern",
            "in München"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib einen kurzen Text über deine Kindheit.",
      "points": [
        "Wo hast du gewohnt?",
        "Wie warst du als Kind?",
        "Was durftest du / was musstest du machen?",
        "Was war dein Lieblingsspielzeug oder Lieblingsspiel?"
      ],
      "wordRange": {
        "min": 70,
        "max": 100
      },
      "checklist": [
        {
          "label": "war / waren",
          "pattern": "\\b(war|waren)\\b"
        },
        {
          "label": "hatte / hatten",
          "pattern": "\\b(hatte|hatten)\\b"
        },
        {
          "label": "ein Modalverb im Präteritum",
          "pattern": "\\b(konnte|musste|durfte|wollte|sollte)n?\\b"
        },
        {
          "label": "„Als ich … war“",
          "pattern": "\\bals ich\\b"
        },
        {
          "label": "damals oder früher",
          "pattern": "\\b(damals|früher)\\b"
        }
      ],
      "phrases": [
        "Als ich klein war, …",
        "Damals …",
        "Ich durfte nie …",
        "Ich musste immer …",
        "Mein Lieblingsspielzeug war …",
        "Ich erinnere mich gern an …"
      ],
      "modelText": "Als ich klein war, wohnte ich mit meiner Familie in Jeddah. Wir hatten eine große Wohnung in der Nähe vom Meer. Als Kind war ich sehr neugierig und ein bisschen frech. Ich durfte am Wochenende lange aufbleiben, aber in der Woche musste ich früh ins Bett gehen. Mein Lieblingsspielzeug war ein ferngesteuertes Flugzeug. Damals wollte ich schon Pilot werden! Am Freitag machten wir oft einen Ausflug an den Strand. Ich erinnere mich sehr gern an diese Zeit."
    },
    "dialogue": {
      "title": "Alte Fotos",
      "situation": "Two friends look at old childhood photos together.",
      "lines": [
        {
          "speaker": "Jana",
          "german": "Schau mal, das bin ich mit sechs. Da {war} ich in der ersten Klasse.",
          "english": "Look, that is me at six. I was in first grade then."
        },
        {
          "speaker": "Murat",
          "german": "Wie süß! Du {hattest} ja ganz kurze Haare!",
          "english": "How cute! You had really short hair!"
        },
        {
          "speaker": "Jana",
          "german": "Ja, meine Mutter wollte das so. Ich {durfte} nicht mitbestimmen.",
          "english": "Yes, my mother wanted it that way. I was not allowed to decide."
        },
        {
          "speaker": "Murat",
          "german": "Was {wolltest} du damals werden?",
          "english": "What did you want to be back then?"
        },
        {
          "speaker": "Jana",
          "german": "Tierärztin! Wir hatten zwei Katzen. Und du?",
          "english": "A vet! We had two cats. And you?"
        },
        {
          "speaker": "Murat",
          "german": "Ich wollte Fußballprofi werden. Aber ich {konnte} nicht gut spielen.",
          "english": "I wanted to be a pro footballer. But I could not play well."
        },
        {
          "speaker": "Jana",
          "german": "Haha! Musstest du viel im Haushalt {helfen}?",
          "english": "Haha! Did you have to help a lot at home?"
        },
        {
          "speaker": "Murat",
          "german": "Ja, ich {musste} jeden Tag den Müll rausbringen.",
          "english": "Yes, I had to take out the rubbish every day."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 2 (über sich erzählen)",
      "task": "Erzähl von deiner Kindheit: Wo hast du gewohnt und was durftest oder musstest du machen?",
      "points": [
        "Wo hast du als Kind gewohnt?",
        "Was durftest du (nicht) machen?",
        "Was musstest du zu Hause machen?",
        "Was war dein Lieblingsspielzeug?"
      ],
      "phrases": [
        "Als Kind wohnte ich in …",
        "Ich durfte (nicht) …",
        "Ich musste immer …",
        "Mein Lieblingsspielzeug war …"
      ],
      "modelAnswer": "Als Kind wohnte ich in Izmir. Wir hatten eine große Wohnung und viele Nachbarn mit Kindern. Ich durfte jeden Abend mit meinen Freunden Fußball spielen, aber ich musste vorher meine Hausaufgaben machen. Am Wochenende musste ich meiner Mutter helfen. Ich wollte immer Pilot werden. Mein Lieblingsspielzeug war ein kleines Flugzeug aus Metall. Meine Eltern waren nicht sehr streng, aber ich durfte nicht allein in die Stadt fahren."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Gestern ___ ich keine Zeit.",
          "options": [
            "hatte",
            "habte",
            "hat"
          ],
          "answer": 0
        },
        {
          "prompt": "Als Kind ___ wir oft im Park.",
          "options": [
            "waren",
            "warten",
            "wart"
          ],
          "answer": 0
        },
        {
          "prompt": "Er ___ nicht kommen, weil er krank war.",
          "options": [
            "könnte",
            "konnte",
            "kann"
          ],
          "answer": 1
        },
        {
          "prompt": "Präteritum von „dürfen“ (ich):",
          "options": [
            "durfte",
            "dürfte",
            "darfte"
          ],
          "answer": 0
        },
        {
          "prompt": "„Ihr ___ zu Hause bleiben.“ (müssen)",
          "options": [
            "musstet",
            "müsstet",
            "musstest"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„schüchtern“ ist das Gegenteil von …",
          "options": [
            "offen",
            "traurig",
            "streng"
          ],
          "answer": 0
        },
        {
          "prompt": "„damals“ bedeutet …",
          "options": [
            "nowadays",
            "back then",
            "sometimes"
          ],
          "answer": 1
        },
        {
          "prompt": "Im Hörtext: Welche Tiere hatte die Familie NICHT?",
          "options": [
            "Kühe",
            "Pferde",
            "Schafe"
          ],
          "answer": 2
        },
        {
          "prompt": "Ergänze: „Ich ___ mich gern an meine Kindheit.“",
          "options": [
            "erinnere",
            "erinnert",
            "erinnern"
          ],
          "answer": 0
        },
        {
          "prompt": "„Der Spielplatz“ – Plural:",
          "options": [
            "die Spielplatzen",
            "die Spielplätze",
            "die Spielplatze"
          ],
          "answer": 1
        }
      ]
    }
  },
  {
    "id": "a21-3",
    "level": "a21",
    "number": 3,
    "title": "Umzug in die neue Wohnung",
    "theme": "Wohnen & Möbel",
    "grammarTopic": "Wechselpräpositionen: Wo? und Wohin?",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Wohnen",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann sagen, wo etwas steht, liegt oder hängt und wohin ich etwas stelle.",
      "Ich kann Wechselpräpositionen mit Akkusativ (Wohin?) und Dativ (Wo?) unterscheiden.",
      "Ich kann mein Zimmer oder meine Wohnung beschreiben."
    ],
    "vocabulary": [
      {
        "word": "der Umzug",
        "forms": "die Umzüge",
        "english": "move (house)",
        "example": "Der Umzug war sehr anstrengend."
      },
      {
        "word": "der Karton",
        "forms": "die Kartons",
        "english": "cardboard box",
        "example": "Die Kartons stehen noch im Flur."
      },
      {
        "word": "das Regal",
        "forms": "die Regale",
        "english": "shelf",
        "example": "Ich stelle die Bücher ins Regal."
      },
      {
        "word": "der Schrank",
        "forms": "die Schränke",
        "english": "cupboard, wardrobe",
        "example": "Der Schrank steht im Schlafzimmer."
      },
      {
        "word": "die Lampe",
        "forms": "die Lampen",
        "english": "lamp",
        "example": "Wir hängen die Lampe über den Tisch."
      },
      {
        "word": "der Teppich",
        "forms": "die Teppiche",
        "english": "rug, carpet",
        "example": "Der Teppich liegt vor dem Sofa."
      },
      {
        "word": "das Bild",
        "forms": "die Bilder",
        "english": "picture",
        "example": "Das Bild hängt an der Wand."
      },
      {
        "word": "stellen",
        "forms": "stellt – hat gestellt",
        "english": "to put (upright)",
        "example": "Stell den Stuhl an den Tisch!"
      },
      {
        "word": "stehen",
        "forms": "steht – hat gestanden",
        "english": "to stand",
        "example": "Der Stuhl steht am Tisch."
      },
      {
        "word": "legen",
        "forms": "legt – hat gelegt",
        "english": "to lay (flat)",
        "example": "Ich lege das Handy auf den Schreibtisch."
      },
      {
        "word": "liegen",
        "forms": "liegt – hat gelegen",
        "english": "to lie (flat)",
        "example": "Das Handy liegt auf dem Schreibtisch."
      },
      {
        "word": "hängen",
        "forms": "hängt – hat gehängt / gehangen",
        "english": "to hang",
        "example": "Ich hänge das Bild an die Wand."
      }
    ],
    "grammar": {
      "explanation": "<p>Nine prepositions can take <b>Akkusativ</b> or <b>Dativ</b>: <b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b>.</p><ul><li><b>Wohin?</b> → movement to a place → <b>Akkusativ</b>. Verbs: stellen, legen, setzen, hängen (+ Akk), gehen, fahren …</li><li><b>Wo?</b> → position, no change of place → <b>Dativ</b>. Verbs: stehen, liegen, sitzen, hängen (gehangen), sein, wohnen …</li></ul><p>Contractions: in + dem = <b>im</b>, an + dem = <b>am</b>, in + das = <b>ins</b>, an + das = <b>ans</b>.</p>",
      "table": {
        "headers": [
          "",
          "Wohin? (Akkusativ)",
          "Wo? (Dativ)"
        ],
        "rows": [
          [
            "der Tisch",
            "auf den Tisch",
            "auf dem Tisch"
          ],
          [
            "die Wand",
            "an die Wand",
            "an der Wand"
          ],
          [
            "das Regal",
            "ins Regal",
            "im Regal"
          ],
          [
            "die Kartons (Pl.)",
            "neben die Kartons",
            "neben den Kartons"
          ],
          [
            "Verben",
            "stellen · legen · hängen · setzen",
            "stehen · liegen · hängen · sitzen"
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich stelle die Vase auf den Tisch.",
          "english": "I put the vase on the table."
        },
        {
          "german": "Die Vase steht auf dem Tisch.",
          "english": "The vase is standing on the table."
        },
        {
          "german": "Wir hängen den Spiegel neben die Tür.",
          "english": "We hang the mirror next to the door."
        },
        {
          "german": "Der Spiegel hängt neben der Tür.",
          "english": "The mirror hangs next to the door."
        },
        {
          "german": "Die Katze schläft unter dem Bett.",
          "english": "The cat sleeps under the bed."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich lege das Buch auf ___ Tisch.",
          "answers": [
            "den"
          ],
          "hint": "Wohin? → Akkusativ"
        },
        {
          "sentence": "Das Buch liegt auf ___ Tisch.",
          "answers": [
            "dem"
          ],
          "hint": "Wo? → Dativ"
        },
        {
          "sentence": "Häng die Uhr an ___ Wand!",
          "answers": [
            "die"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Uhr hängt an ___ Wand.",
          "answers": [
            "der"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir stellen das Sofa ___ Wohnzimmer. (in + das)",
          "answers": [
            "ins"
          ],
          "hint": ""
        },
        {
          "sentence": "Der Teppich liegt ___ dem Sofa und dem Sessel.",
          "answers": [
            "zwischen"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Wohin mit den Möbeln?",
      "text": "Heute ist der große Umzugstag. Die Möbelpacker sind schon da und fragen: Wohin sollen wir die Sachen stellen? Das Sofa kommt ins Wohnzimmer, direkt unter das Fenster. Den Fernseher stellen wir gegenüber vom Sofa auf die Kommode. Das Bett kommt ins Schlafzimmer an die Wand. Der große Schrank passt leider nicht ins Schlafzimmer, deshalb stellen wir ihn in den Flur. Die Bücher lege ich später ins Regal. Am Abend sitzen wir müde auf dem Sofa. Überall stehen noch Kartons, aber wir sind glücklich in unserer neuen Wohnung.",
      "questions": [
        {
          "prompt": "Wo steht das Sofa?",
          "options": [
            "unter dem Fenster",
            "neben der Tür",
            "im Schlafzimmer"
          ],
          "answer": 0
        },
        {
          "prompt": "Wohin kommt der Fernseher?",
          "options": [
            "auf den Boden",
            "auf die Kommode",
            "an die Wand"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum steht der Schrank im Flur?",
          "options": [
            "Er ist zu alt.",
            "Er passt nicht ins Schlafzimmer.",
            "Er ist zu schwer."
          ],
          "answer": 1
        },
        {
          "prompt": "Wie fühlen sich die Leute am Abend?",
          "options": [
            "müde, aber glücklich",
            "traurig",
            "gestresst und wütend"
          ],
          "answer": 0
        }
      ]
    },
    "reading": {
      "title": "Schwarzes Brett im Wohnheim",
      "examPart": "Goethe A2 · Lesen Teil 2 (Informationstafel)",
      "textType": "Aushang",
      "text": "Liebe Bewohnerinnen und Bewohner, am Samstag ziehen in Haus B drei neue Studenten ein. Bitte stellt eure Fahrräder nicht in den Flur, sondern in den Keller. Der Umzugswagen steht von 9 bis 13 Uhr vor dem Eingang. Die alten Möbel aus Zimmer 12 stehen jetzt im Gemeinschaftsraum: ein Regal, zwei Stühle und eine Lampe. Wer etwas braucht, kann es bis Freitag mitnehmen. Danach bringen wir alles zum Sperrmüll. Der Schlüssel für den Keller hängt in der Küche neben dem Kühlschrank. Bitte legt ihn nach der Benutzung wieder an seinen Platz. Kartons könnt ihr nicht in die Papiertonne werfen – bringt sie bitte zum Wertstoffhof. Danke! Eure Hausverwaltung",
      "questions": [
        {
          "prompt": "Die Fahrräder sollen im Flur stehen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Die alten Möbel stehen im Gemeinschaftsraum.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Der Kellerschlüssel liegt im Kühlschrank.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Kartons soll man zum Wertstoffhof bringen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Beschreib dein Zimmer oder dein Wohnzimmer für einen Freund, der dich besuchen will.",
      "points": [
        "Wie groß ist das Zimmer?",
        "Welche Möbel gibt es?",
        "Wo stehen, liegen, hängen die Sachen?",
        "Was möchtest du noch ändern?"
      ],
      "wordRange": {
        "min": 60,
        "max": 90
      },
      "checklist": [
        {
          "label": "steht / stehen",
          "pattern": "\\bsteh(t|en)\\b"
        },
        {
          "label": "liegt / liegen",
          "pattern": "\\blieg(t|en)\\b"
        },
        {
          "label": "hängt / hängen",
          "pattern": "\\bhäng(t|en)\\b"
        },
        {
          "label": "Präposition + Dativ (dem/der/im/am)",
          "pattern": "\\b(im|am|dem|der)\\b"
        },
        {
          "label": "Ich möchte … stellen/hängen",
          "pattern": "\\bmöchte\\b"
        }
      ],
      "phrases": [
        "Mein Zimmer ist …",
        "Links steht …",
        "An der Wand hängt …",
        "Auf dem Boden liegt …",
        "Neben dem Bett …",
        "Ich möchte noch … stellen."
      ],
      "modelText": "Mein Zimmer ist nicht sehr groß, aber hell und gemütlich. Links neben der Tür steht mein Bett. Über dem Bett hängt ein Bild vom Meer. Vor dem Fenster steht mein Schreibtisch, und auf dem Schreibtisch steht mein Laptop. Rechts an der Wand ist ein großes Regal mit vielen Büchern. Auf dem Boden liegt ein grauer Teppich. Ich möchte noch eine Pflanze neben das Fenster stellen und eine Lampe über den Schreibtisch hängen."
    },
    "dialogue": {
      "title": "Wo ist mein Schlüssel?",
      "situation": "Flatmates are unpacking after the move and looking for things.",
      "lines": [
        {
          "speaker": "Lisa",
          "german": "Hast du meinen Schlüssel gesehen? Ich habe ihn auf {den} Tisch gelegt.",
          "english": "Have you seen my key? I put it on the table."
        },
        {
          "speaker": "Ben",
          "german": "Auf dem Tisch {liegt} er nicht. Vielleicht in der Küche?",
          "english": "It is not on the table. Maybe in the kitchen?"
        },
        {
          "speaker": "Lisa",
          "german": "Nein, da habe ich schon gesucht. Wohin hast du die Kartons {gestellt}?",
          "english": "No, I already looked there. Where did you put the boxes?"
        },
        {
          "speaker": "Ben",
          "german": "Die Kartons stehen {im} Flur, neben dem Schrank.",
          "english": "The boxes are in the hallway, next to the wardrobe."
        },
        {
          "speaker": "Lisa",
          "german": "Und meine Jacke? Ich hatte den Schlüssel in der {Jacke}.",
          "english": "And my jacket? I had the key in the jacket."
        },
        {
          "speaker": "Ben",
          "german": "Die Jacke {hängt} an der Garderobe.",
          "english": "The jacket is hanging on the coat rack."
        },
        {
          "speaker": "Lisa",
          "german": "Ah, da ist er! In der {Tasche}. Danke!",
          "english": "Ah, there it is! In the pocket. Thanks!"
        },
        {
          "speaker": "Ben",
          "german": "Super. Jetzt hängen wir zusammen die Bilder an {die} Wand.",
          "english": "Great. Now let us hang the pictures on the wall together."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 2 (über sich erzählen)",
      "task": "Beschreib dein Zimmer: Wo steht, liegt oder hängt was? Und was möchtest du ändern?",
      "points": [
        "Welche Möbel hast du?",
        "Wo stehen sie?",
        "Was hängt an der Wand?",
        "Wohin möchtest du etwas Neues stellen?"
      ],
      "phrases": [
        "In meinem Zimmer gibt es …",
        "Der Schreibtisch steht am/vor dem …",
        "An der Wand hängt …",
        "Ich möchte … in die Ecke stellen."
      ],
      "modelAnswer": "Mein Zimmer ist nicht sehr groß, aber hell. Das Bett steht an der Wand, direkt unter dem Fenster. Der Schreibtisch steht neben dem Bett, und auf dem Schreibtisch liegt mein Laptop. Über dem Schreibtisch hängt ein Bild vom Meer. Der Schrank steht neben der Tür. Auf dem Boden liegt ein grauer Teppich. Ich möchte noch ein Regal kaufen. Das stelle ich dann in die Ecke neben den Schrank."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich stelle die Flasche in ___ Kühlschrank.",
          "options": [
            "den",
            "dem",
            "der"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Flasche steht im ___.",
          "options": [
            "Kühlschrank",
            "Kühlschranks",
            "Kühlschränken"
          ],
          "answer": 0
        },
        {
          "prompt": "Das Bild ___ an der Wand.",
          "options": [
            "hängt",
            "hängen",
            "gehängt"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Katze springt auf ___ Sofa.",
          "options": [
            "dem",
            "das",
            "den"
          ],
          "answer": 1
        },
        {
          "prompt": "Wo? → …",
          "options": [
            "Akkusativ",
            "Dativ",
            "Genitiv"
          ],
          "answer": 1
        }
      ],
      "mixed": [
        {
          "prompt": "Was macht man mit einem Karton beim Umzug?",
          "options": [
            "Man packt Sachen hinein.",
            "Man schläft darin.",
            "Man kocht damit."
          ],
          "answer": 0
        },
        {
          "prompt": "„legen“ oder „liegen“? Das Handy ___ auf dem Bett.",
          "options": [
            "legt",
            "liegt",
            "gelegt"
          ],
          "answer": 1
        },
        {
          "prompt": "Im Hörtext: Wohin kommt das Bett?",
          "options": [
            "in den Flur",
            "ins Schlafzimmer an die Wand",
            "unter das Fenster"
          ],
          "answer": 1
        },
        {
          "prompt": "„der Schrank“ – Plural:",
          "options": [
            "die Schranken",
            "die Schränke",
            "die Schranke"
          ],
          "answer": 1
        },
        {
          "prompt": "Ergänze: „Wir hängen die Lampe ___ den Tisch.“ (above)",
          "options": [
            "über",
            "unter",
            "vor"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a21-4",
    "level": "a21",
    "number": 4,
    "title": "Beim Arzt",
    "theme": "Gesundheit & Körper",
    "grammarTopic": "Modalverben: sollen, dürfen, müssen + Ratschläge",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Gesundheit",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann beim Arzt Beschwerden beschreiben und Fragen verstehen.",
      "Ich kann Ratschläge, Pflichten und Verbote mit sollen, müssen und dürfen wiedergeben.",
      "Ich kann mich schriftlich krankmelden."
    ],
    "vocabulary": [
      {
        "word": "die Erkältung",
        "forms": "die Erkältungen",
        "english": "cold",
        "example": "Ich habe seit drei Tagen eine Erkältung."
      },
      {
        "word": "das Fieber",
        "forms": "",
        "english": "fever",
        "example": "Das Kind hat hohes Fieber."
      },
      {
        "word": "der Husten",
        "forms": "",
        "english": "cough",
        "example": "Gegen Husten hilft heißer Tee."
      },
      {
        "word": "die Kopfschmerzen",
        "forms": "Pl.",
        "english": "headache",
        "example": "Ich habe starke Kopfschmerzen."
      },
      {
        "word": "die Praxis",
        "forms": "die Praxen",
        "english": "doctor's office",
        "example": "Die Praxis öffnet um acht Uhr."
      },
      {
        "word": "die Krankmeldung",
        "forms": "die Krankmeldungen",
        "english": "sick note",
        "example": "Ich brauche eine Krankmeldung für meinen Chef."
      },
      {
        "word": "das Rezept",
        "forms": "die Rezepte",
        "english": "prescription",
        "example": "Der Arzt schreibt mir ein Rezept."
      },
      {
        "word": "die Tablette",
        "forms": "die Tabletten",
        "english": "pill",
        "example": "Nehmen Sie dreimal täglich eine Tablette."
      },
      {
        "word": "weh tun",
        "forms": "tut weh – hat wehgetan",
        "english": "to hurt",
        "example": "Mein Hals tut weh."
      },
      {
        "word": "sich ausruhen",
        "forms": "ruht sich aus – hat sich ausgeruht",
        "english": "to rest",
        "example": "Sie sollen sich ausruhen."
      },
      {
        "word": "die Versichertenkarte",
        "forms": "die Versichertenkarten",
        "english": "health insurance card",
        "example": "Haben Sie Ihre Versichertenkarte dabei?"
      },
      {
        "word": "gute Besserung",
        "forms": "",
        "english": "get well soon",
        "example": "Gute Besserung und bis bald!"
      }
    ],
    "grammar": {
      "explanation": "<p>Modal verbs stand in position 2; the main verb goes to the end as an infinitive.</p><ul><li><b>müssen</b> = necessity: Ich muss zum Arzt gehen.</li><li><b>sollen</b> = someone else's advice or order: Der Arzt sagt, ich <b>soll</b> viel trinken.</li><li><b>dürfen</b> = permission; <b>nicht dürfen</b> = prohibition: Sie <b>dürfen</b> keinen Sport machen.</li><li><b>nicht müssen</b> = not necessary (≠ not allowed!): Sie <b>müssen</b> nicht im Bett bleiben.</li></ul><p>Careful: ich/er/sie have no ending: ich soll, er soll, ich darf, sie darf, ich muss, es muss.</p>",
      "table": {
        "headers": [
          "",
          "müssen",
          "sollen",
          "dürfen"
        ],
        "rows": [
          [
            "ich",
            "muss",
            "soll",
            "darf"
          ],
          [
            "du",
            "musst",
            "sollst",
            "darfst"
          ],
          [
            "er/sie/es",
            "muss",
            "soll",
            "darf"
          ],
          [
            "wir",
            "müssen",
            "sollen",
            "dürfen"
          ],
          [
            "ihr",
            "müsst",
            "sollt",
            "dürft"
          ],
          [
            "sie/Sie",
            "müssen",
            "sollen",
            "dürfen"
          ]
        ]
      },
      "examples": [
        {
          "german": "Sie sollen drei Tage im Bett bleiben.",
          "english": "You should stay in bed for three days."
        },
        {
          "german": "Du darfst heute keinen Kaffee trinken.",
          "english": "You are not allowed to drink coffee today."
        },
        {
          "german": "Ich muss morgen wieder zur Arbeit.",
          "english": "I have to go back to work tomorrow."
        },
        {
          "german": "Sie müssen nicht nüchtern kommen.",
          "english": "You do not have to come with an empty stomach."
        },
        {
          "german": "Der Arzt sagt, ich soll mehr schlafen.",
          "english": "The doctor says I should sleep more."
        }
      ],
      "exercises": [
        {
          "sentence": "Der Arzt sagt, du ___ viel Wasser trinken. (sollen)",
          "answers": [
            "sollst"
          ],
          "hint": ""
        },
        {
          "sentence": "Mit Fieber ___ man keinen Sport machen. (dürfen + nicht)",
          "answers": [
            "darf"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich ___ heute zur Apotheke gehen. (müssen)",
          "answers": [
            "muss"
          ],
          "hint": ""
        },
        {
          "sentence": "___ ich hier rauchen? (dürfen)",
          "answers": [
            "Darf",
            "darf"
          ],
          "hint": ""
        },
        {
          "sentence": "Sie ___ die Tabletten nach dem Essen nehmen. (sollen)",
          "answers": [
            "sollen"
          ],
          "hint": ""
        },
        {
          "sentence": "Ihr ___ nicht warten, der Arzt ist frei. (müssen)",
          "answers": [
            "müsst"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Termin in der Praxis",
      "text": "Frau Klein ruft in der Arztpraxis an. Sie hat seit zwei Tagen Fieber und starke Halsschmerzen. Die Sprechstundenhilfe sagt, sie kann heute um elf Uhr kommen. Sie soll ihre Versichertenkarte mitbringen. Der Arzt untersucht Frau Klein und sagt, sie hat eine Mandelentzündung. Sie muss fünf Tage lang Antibiotika nehmen. Sie darf nicht arbeiten und soll viel schlafen und trinken. Der Arzt schreibt ihr eine Krankmeldung für eine Woche. Nach der Praxis geht Frau Klein direkt zur Apotheke und holt ihre Medikamente.",
      "questions": [
        {
          "prompt": "Welche Beschwerden hat Frau Klein?",
          "options": [
            "Rückenschmerzen",
            "Fieber und Halsschmerzen",
            "Bauchschmerzen"
          ],
          "answer": 1
        },
        {
          "prompt": "Was soll sie in die Praxis mitbringen?",
          "options": [
            "ihre Versichertenkarte",
            "ein Rezept",
            "ihren Pass"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie lange muss sie Antibiotika nehmen?",
          "options": [
            "drei Tage",
            "fünf Tage",
            "eine Woche"
          ],
          "answer": 1
        },
        {
          "prompt": "Wohin geht sie nach dem Arztbesuch?",
          "options": [
            "nach Hause",
            "zur Arbeit",
            "zur Apotheke"
          ],
          "answer": 2
        }
      ]
    },
    "reading": {
      "title": "Krank – was nun?",
      "examPart": "Goethe A2 · Lesen Teil 1 (Zeitungstext)",
      "textType": "Ratgeber",
      "text": "Jedes Jahr bekommen viele Menschen im Herbst eine Erkältung. Was soll man tun? Wer Fieber hat, darf nicht zur Arbeit gehen. Ab dem vierten Krankheitstag braucht man eine Krankmeldung vom Arzt. Manche Firmen wollen sie schon am ersten Tag sehen. Gegen Husten helfen Tee mit Honig und viel Schlaf. Antibiotika soll man nur nehmen, wenn der Arzt sie verschreibt – bei einer normalen Erkältung helfen sie nicht. Viele Medikamente bekommt man ohne Rezept in der Apotheke. Fragen Sie aber den Apotheker, wie viele Tabletten Sie nehmen dürfen. Ein wichtiger Tipp: Waschen Sie oft die Hände. So können Sie Ihre Familie und Ihre Kollegen schützen.",
      "questions": [
        {
          "prompt": "Ab wann braucht man normalerweise eine Krankmeldung?",
          "options": [
            "ab dem ersten Tag",
            "ab dem vierten Tag",
            "nach einer Woche"
          ],
          "answer": 1
        },
        {
          "prompt": "Was hilft laut Text gegen Husten?",
          "options": [
            "Antibiotika",
            "Tee mit Honig und Schlaf",
            "Sport"
          ],
          "answer": 1
        },
        {
          "prompt": "Wann soll man Antibiotika nehmen?",
          "options": [
            "bei jeder Erkältung",
            "nur wenn der Arzt sie verschreibt",
            "nie"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum soll man oft die Hände waschen?",
          "options": [
            "um andere zu schützen",
            "weil es im Herbst kalt ist",
            "weil der Apotheker es verlangt"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Du bist krank. Schreib eine E-Mail an deinen Deutschkurs-Lehrer.",
      "points": [
        "Entschuldige dich: Du kannst nicht kommen.",
        "Was hast du?",
        "Was hat der Arzt gesagt?",
        "Frag nach den Hausaufgaben."
      ],
      "wordRange": {
        "min": 50,
        "max": 80
      },
      "checklist": [
        {
          "label": "Anrede (Liebe Frau … / Lieber Herr …)",
          "pattern": "^\\s*(liebe|lieber|sehr geehrte)"
        },
        {
          "label": "Entschuldigung",
          "pattern": "\\b(leider|entschuldig)"
        },
        {
          "label": "Krankheit nennen",
          "pattern": "\\b(fieber|erkältung|husten|schmerzen|grippe)"
        },
        {
          "label": "sollen / dürfen / müssen",
          "pattern": "\\b(soll|darf|muss)\\b"
        },
        {
          "label": "Frage nach Hausaufgaben",
          "pattern": "hausaufgabe"
        }
      ],
      "phrases": [
        "Lieber Herr Wagner,",
        "leider kann ich diese Woche nicht kommen.",
        "Ich habe …",
        "Der Arzt sagt, ich soll …",
        "Ich darf nicht …",
        "Können Sie mir die Hausaufgaben schicken?",
        "Viele Grüße"
      ],
      "modelText": "Lieber Herr Wagner,\n\nleider kann ich diese Woche nicht zum Deutschkurs kommen. Ich habe eine starke Erkältung mit Fieber und Husten. Ich war heute beim Arzt. Er sagt, ich soll drei Tage im Bett bleiben und viel Tee trinken. Ich darf das Haus nicht verlassen.\n\nKönnen Sie mir bitte die Hausaufgaben per E-Mail schicken? Dann kann ich zu Hause lernen.\n\nVielen Dank und viele Grüße\nAhmed"
    },
    "dialogue": {
      "title": "In der Sprechstunde",
      "situation": "A patient talks to the doctor about his symptoms.",
      "lines": [
        {
          "speaker": "Ärztin",
          "german": "Guten Tag, Herr Said. Was {fehlt} Ihnen denn?",
          "english": "Good afternoon, Mr Said. What is the matter?"
        },
        {
          "speaker": "Herr Said",
          "german": "Mir tut der Rücken {weh}, schon seit einer Woche.",
          "english": "My back has been hurting for a week."
        },
        {
          "speaker": "Ärztin",
          "german": "Haben Sie schwer gehoben oder viel am Schreibtisch {gesessen}?",
          "english": "Did you lift something heavy or sit at your desk a lot?"
        },
        {
          "speaker": "Herr Said",
          "german": "Ich sitze jeden Tag zehn Stunden am Computer.",
          "english": "I sit at the computer for ten hours every day."
        },
        {
          "speaker": "Ärztin",
          "german": "Das ist zu viel. Sie {sollen} jede Stunde eine Pause machen.",
          "english": "That is too much. You should take a break every hour."
        },
        {
          "speaker": "Herr Said",
          "german": "{Darf} ich weiter ins Fitnessstudio gehen?",
          "english": "Can I keep going to the gym?"
        },
        {
          "speaker": "Ärztin",
          "german": "Leichte Übungen ja, aber Sie {dürfen} nichts Schweres heben.",
          "english": "Light exercises yes, but you must not lift anything heavy."
        },
        {
          "speaker": "Herr Said",
          "german": "Vielen Dank, Frau Doktor.",
          "english": "Thank you very much, doctor."
        },
        {
          "speaker": "Ärztin",
          "german": "Gern. Gute {Besserung}!",
          "english": "You are welcome. Get well soon!"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 3 (etwas gemeinsam planen)",
      "task": "Dein Freund ist erkältet und muss morgen eine Prüfung schreiben. Gib ihm Ratschläge.",
      "points": [
        "Was soll er heute machen?",
        "Was darf er nicht machen?",
        "Muss er zum Arzt?",
        "Was kannst du für ihn tun?"
      ],
      "phrases": [
        "Du sollst / solltest …",
        "Du darfst nicht …",
        "Du musst unbedingt …",
        "Ich kann dir … bringen."
      ],
      "modelAnswer": "Oh, das tut mir leid! Du sollst heute viel Tee trinken und früh ins Bett gehen. Du darfst nicht so lange am Computer lernen, das ist zu anstrengend. Wenn du Fieber hast, musst du zum Arzt gehen. Vielleicht brauchst du eine Krankmeldung für die Uni. Dann kannst du die Prüfung später schreiben. Ich kann dir heute Abend Suppe und Tabletten aus der Apotheke bringen. Gute Besserung!"
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Hier ist Rauchen verboten. Sie ___ hier nicht rauchen.",
          "options": [
            "müssen",
            "dürfen",
            "sollen"
          ],
          "answer": 1
        },
        {
          "prompt": "„Sie müssen nicht kommen“ bedeutet:",
          "options": [
            "Sie dürfen nicht kommen.",
            "Es ist nicht nötig zu kommen.",
            "Sie sollen kommen."
          ],
          "answer": 1
        },
        {
          "prompt": "Der Arzt sagt, ich ___ mehr Sport machen.",
          "options": [
            "soll",
            "sollst",
            "sollen"
          ],
          "answer": 0
        },
        {
          "prompt": "___ du morgen arbeiten? – Ja, leider.",
          "options": [
            "Musst",
            "Muss",
            "Müsst"
          ],
          "answer": 0
        },
        {
          "prompt": "Wo steht der Infinitiv im Satz mit Modalverb?",
          "options": [
            "auf Position 2",
            "am Ende",
            "am Anfang"
          ],
          "answer": 1
        }
      ],
      "mixed": [
        {
          "prompt": "Was bekommt man vom Arzt für die Apotheke?",
          "options": [
            "ein Rezept",
            "eine Rechnung",
            "einen Termin"
          ],
          "answer": 0
        },
        {
          "prompt": "„Mein Kopf tut weh“ = Ich habe …",
          "options": [
            "Kopfschmerzen",
            "Halsschmerzen",
            "Husten"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was darf Frau Klein nicht?",
          "options": [
            "schlafen",
            "arbeiten",
            "trinken"
          ],
          "answer": 1
        },
        {
          "prompt": "„Gute Besserung!“ sagt man …",
          "options": [
            "zum Geburtstag",
            "zu einer kranken Person",
            "nach dem Essen"
          ],
          "answer": 1
        },
        {
          "prompt": "Was braucht man in Deutschland für den Arbeitgeber, wenn man krank ist?",
          "options": [
            "eine Krankmeldung",
            "ein Rezept",
            "eine Versicherung"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a21-5",
    "level": "a21",
    "number": 5,
    "title": "Mein Job",
    "theme": "Arbeit & Beruf",
    "grammarTopic": "Nebensätze mit weil und dass",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Goethe A2 · Sprechen Teil 1 (Fragen zur Person)",
    "checkpoint": false,
    "objectives": [
      "Ich kann über meinen Beruf und meine Aufgaben sprechen.",
      "Ich kann Gründe mit weil und Meinungen mit dass ausdrücken.",
      "Ich kann im Smalltalk nach dem Beruf fragen und darauf reagieren."
    ],
    "vocabulary": [
      {
        "word": "der Beruf",
        "forms": "die Berufe",
        "english": "profession",
        "example": "Ingenieur ist ein spannender Beruf."
      },
      {
        "word": "die Stelle",
        "forms": "die Stellen",
        "english": "job, position",
        "example": "Ich suche eine Stelle in München."
      },
      {
        "word": "der Arbeitgeber",
        "forms": "die Arbeitgeber",
        "english": "employer",
        "example": "Mein Arbeitgeber zahlt gut."
      },
      {
        "word": "der Kollege",
        "forms": "die Kollegen",
        "english": "colleague (m)",
        "example": "Meine Kollegen sind sehr hilfsbereit."
      },
      {
        "word": "die Aufgabe",
        "forms": "die Aufgaben",
        "english": "task",
        "example": "Zu meinen Aufgaben gehören Berechnungen."
      },
      {
        "word": "das Gehalt",
        "forms": "die Gehälter",
        "english": "salary",
        "example": "Das Gehalt ist mir wichtig."
      },
      {
        "word": "die Erfahrung",
        "forms": "die Erfahrungen",
        "english": "experience",
        "example": "Ich habe Erfahrung mit CAD-Programmen."
      },
      {
        "word": "die Überstunde",
        "forms": "die Überstunden",
        "english": "overtime hour",
        "example": "Diese Woche habe ich viele Überstunden gemacht."
      },
      {
        "word": "verdienen",
        "forms": "verdient – hat verdient",
        "english": "to earn",
        "example": "Wie viel verdient man als Pilot?"
      },
      {
        "word": "zufrieden",
        "forms": "",
        "english": "satisfied",
        "example": "Ich bin mit meiner Arbeit zufrieden."
      },
      {
        "word": "anstrengend",
        "forms": "",
        "english": "exhausting",
        "example": "Schichtarbeit ist sehr anstrengend."
      },
      {
        "word": "flexibel",
        "forms": "",
        "english": "flexible",
        "example": "Meine Arbeitszeiten sind flexibel."
      }
    ],
    "grammar": {
      "explanation": "<p><b>weil</b> gives a reason, <b>dass</b> introduces what someone thinks, says, knows or finds. Both start a <b>Nebensatz</b> (subordinate clause): the <b>conjugated verb goes to the very end</b>, and there is always a comma.</p><ul><li>Ich arbeite gern hier, <b>weil</b> das Team nett <b>ist</b>.</li><li>Ich finde, <b>dass</b> mein Job interessant <b>ist</b>.</li><li>Separable verbs join together at the end: …, weil ich früh <b>aufstehe</b>.</li><li>With Perfekt or a modal verb, the helper is last: …, weil ich Überstunden gemacht <b>habe</b> / weil ich arbeiten <b>muss</b>.</li></ul><p>If the Nebensatz comes first, the main clause starts with the verb: <b>Weil</b> ich müde bin, <b>gehe</b> ich nach Hause.</p>",
      "table": {
        "headers": [
          "Hauptsatz",
          "Konnektor",
          "Nebensatz … Verb"
        ],
        "rows": [
          [
            "Ich bin müde,",
            "weil",
            "ich viel gearbeitet habe."
          ],
          [
            "Ich glaube,",
            "dass",
            "er heute frei hat."
          ],
          [
            "Sie bleibt zu Hause,",
            "weil",
            "sie krank ist."
          ],
          [
            "Es ist wichtig,",
            "dass",
            "man pünktlich kommt."
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
          "english": "I learn German because I want to work in Germany."
        },
        {
          "german": "Ich finde, dass Teamarbeit wichtig ist.",
          "english": "I think that teamwork is important."
        },
        {
          "german": "Er ist zufrieden, weil er flexible Arbeitszeiten hat.",
          "english": "He is satisfied because he has flexible hours."
        },
        {
          "german": "Weißt du, dass Tom gekündigt hat?",
          "english": "Do you know that Tom has quit?"
        },
        {
          "german": "Weil ich Überstunden gemacht habe, habe ich morgen frei.",
          "english": "Because I did overtime, I have tomorrow off."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich komme zu spät, weil der Bus Verspätung ___. (haben)",
          "answers": [
            "hat"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich glaube, ___ das Meeting um zehn beginnt.",
          "answers": [
            "dass"
          ],
          "hint": ""
        },
        {
          "sentence": "Sie ist glücklich, weil sie eine neue Stelle gefunden ___.",
          "answers": [
            "hat"
          ],
          "hint": ""
        },
        {
          "sentence": "Er sagt, dass er morgen nicht kommen ___. (können)",
          "answers": [
            "kann"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich bin müde, weil ich um fünf Uhr ___. (aufstehen)",
          "answers": [
            "aufstehe",
            "aufgestanden bin"
          ],
          "hint": ""
        },
        {
          "sentence": "Weil es regnet, ___ ich mit dem Bus. (fahren)",
          "answers": [
            "fahre"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Drei Menschen, drei Berufe",
      "text": "Ich heiße Anna und bin Krankenpflegerin. Ich mag meinen Beruf, weil ich Menschen helfen kann. Aber die Schichtarbeit ist anstrengend, weil ich oft nachts arbeiten muss. Mein Mann Paul ist Softwareentwickler. Er sagt, dass er sehr gern im Homeoffice arbeitet. Er verdient gut, aber er findet, dass er zu viele Meetings hat. Unsere Nachbarin Frau Öztürk hat eine kleine Bäckerei. Sie steht jeden Tag um vier Uhr auf, weil das Brot frisch sein muss. Sie sagt, dass sie trotzdem glücklich ist, weil ihre Kunden so nett sind.",
      "questions": [
        {
          "prompt": "Warum mag Anna ihren Beruf?",
          "options": [
            "weil sie gut verdient",
            "weil sie Menschen helfen kann",
            "weil sie nachts arbeitet"
          ],
          "answer": 1
        },
        {
          "prompt": "Was findet Paul nicht so gut?",
          "options": [
            "das Homeoffice",
            "sein Gehalt",
            "die vielen Meetings"
          ],
          "answer": 2
        },
        {
          "prompt": "Warum steht Frau Öztürk um vier Uhr auf?",
          "options": [
            "weil das Brot frisch sein muss",
            "weil sie nicht schlafen kann",
            "weil sie weit fährt"
          ],
          "answer": 0
        },
        {
          "prompt": "Wer arbeitet oft nachts?",
          "options": [
            "Paul",
            "Anna",
            "Frau Öztürk"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Warum ich meinen Job liebe",
      "examPart": "Goethe A2 · Lesen Teil 1 (Zeitungstext)",
      "textType": "Porträt",
      "text": "Aylin Demir, 29, arbeitet seit drei Jahren als Krankenpflegerin in Köln. „Ich habe diesen Beruf gewählt, weil ich gern mit Menschen arbeite“, sagt sie. Ihre Arbeit ist nicht leicht. Sie macht oft Nachtschichten und hat viele Überstunden. „Ich finde, dass das Gehalt zu niedrig ist“, erzählt sie. „Aber ich bleibe, weil meine Kollegen toll sind.“ Ihre wichtigste Aufgabe ist es, den Patienten zu helfen. Besonders schön findet Aylin, dass sie jeden Tag etwas Neues lernt. Im nächsten Jahr möchte sie eine Weiterbildung machen. Sie hofft, dass sie dann Stationsleiterin wird. Ihr Tipp für junge Leute: „Macht ein Praktikum, bevor ihr euch entscheidet!“",
      "questions": [
        {
          "prompt": "Warum ist Aylin Krankenpflegerin geworden?",
          "options": [
            "weil das Gehalt gut ist",
            "weil sie gern mit Menschen arbeitet",
            "weil ihre Mutter das wollte"
          ],
          "answer": 1
        },
        {
          "prompt": "Was findet Aylin nicht gut?",
          "options": [
            "ihre Kollegen",
            "das Gehalt",
            "die Patienten"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum bleibt sie in ihrem Job?",
          "options": [
            "wegen der Kollegen",
            "wegen der Nachtschichten",
            "weil sie keine andere Stelle findet"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist ihr Tipp für junge Leute?",
          "options": [
            "viel Geld sparen",
            "ein Praktikum machen",
            "eine Weiterbildung machen"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib in einem Forum über deinen Traumberuf oder deinen jetzigen Job.",
      "points": [
        "Was ist dein Beruf / Traumberuf?",
        "Was sind deine Aufgaben?",
        "Was gefällt dir – und warum? (weil)",
        "Was ist deine Meinung über Arbeit in Deutschland? (dass)"
      ],
      "wordRange": {
        "min": 70,
        "max": 100
      },
      "checklist": [
        {
          "label": "weil + Verb am Ende",
          "pattern": "\\bweil\\b"
        },
        {
          "label": "dass + Verb am Ende",
          "pattern": "\\bdass\\b"
        },
        {
          "label": "Komma vor weil/dass",
          "pattern": ",\\s*(weil|dass)\\b"
        },
        {
          "label": "Beruf / Stelle",
          "pattern": "\\b(beruf|stelle|job|arbeit)"
        },
        {
          "label": "Meinung: Ich finde / Ich glaube",
          "pattern": "\\bich (finde|glaube|denke)\\b"
        }
      ],
      "phrases": [
        "Ich arbeite als …",
        "Zu meinen Aufgaben gehört …",
        "Mir gefällt, dass …",
        "Ich mag meinen Job, weil …",
        "Ich finde, dass …",
        "Ein Nachteil ist, dass …"
      ],
      "modelText": "Mein Traumberuf ist Strukturingenieur in der Luftfahrt. Ich möchte Flugzeugteile berechnen und testen. Zu meinen Aufgaben gehören dann FEM-Simulationen und Berichte. Mir gefällt der Beruf, weil er technisch sehr spannend ist. Ich mag es auch, dass man im Team arbeitet. Ich finde, dass Arbeit in Deutschland gut organisiert ist. Ein Nachteil ist, dass man oft lange auf Antworten von Firmen warten muss. Aber ich glaube, dass ich bald eine passende Stelle finde."
    },
    "dialogue": {
      "title": "Smalltalk auf der Party",
      "situation": "Two people meet at a party and talk about their jobs.",
      "lines": [
        {
          "speaker": "Sophie",
          "german": "Und was machst du {beruflich}?",
          "english": "And what do you do for a living?"
        },
        {
          "speaker": "Karim",
          "german": "Ich bin Elektriker. Ich arbeite bei einer kleinen {Firma}.",
          "english": "I am an electrician. I work at a small company."
        },
        {
          "speaker": "Sophie",
          "german": "Gefällt dir die Arbeit?",
          "english": "Do you like the work?"
        },
        {
          "speaker": "Karim",
          "german": "Ja, sehr, {weil} jeder Tag anders ist.",
          "english": "Yes, a lot, because every day is different."
        },
        {
          "speaker": "Sophie",
          "german": "Ich finde, {dass} das ein wichtiger Beruf ist.",
          "english": "I think that is an important job."
        },
        {
          "speaker": "Karim",
          "german": "Danke! Und du? Was {machst} du?",
          "english": "Thanks! And you? What do you do?"
        },
        {
          "speaker": "Sophie",
          "german": "Ich bin Lehrerin, aber ich möchte wechseln, weil ich zu wenig {verdiene}.",
          "english": "I am a teacher, but I want to change because I earn too little."
        },
        {
          "speaker": "Karim",
          "german": "Oh, das verstehe ich. Viel {Erfolg}!",
          "english": "Oh, I understand. Good luck!"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 1 (Fragen zur Person)",
      "task": "Stell dich und deinen Beruf vor. Sag auch, was dir gefällt und was nicht – mit weil und dass.",
      "points": [
        "Was bist du von Beruf?",
        "Was sind deine Aufgaben?",
        "Was gefällt dir – und warum?",
        "Was findest du nicht so gut?"
      ],
      "phrases": [
        "Ich arbeite als …",
        "Meine Aufgaben sind …",
        "Mir gefällt, dass …",
        "… weil ich …"
      ],
      "modelAnswer": "Ich bin Ingenieurin. Ich habe in Stuttgart studiert, weil die Universität dort in diesem Bereich sehr gut ist. Meine Aufgaben sind Berechnungen und Simulationen von Bauteilen. Mir gefällt, dass die Arbeit sehr technisch und genau ist. Ich mag meinen Beruf auch, weil man im Team arbeitet. Ich finde aber, dass man manchmal zu viele Überstunden macht. Ich hoffe, dass ich bald eine feste Stelle in Deutschland finde."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich bleibe zu Hause, weil ich krank ___.",
          "options": [
            "bin",
            "ist",
            "sein"
          ],
          "answer": 0
        },
        {
          "prompt": "Er sagt, dass er keine Zeit ___.",
          "options": [
            "hat",
            "haben",
            "hatte haben"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Satz ist richtig?",
          "options": [
            "Ich lerne, weil ich habe eine Prüfung.",
            "Ich lerne, weil ich eine Prüfung habe.",
            "Ich lerne weil ich eine Prüfung habe."
          ],
          "answer": 1
        },
        {
          "prompt": "Weil ich Hunger habe, ___ ich einen Döner.",
          "options": [
            "kaufe",
            "ich kaufe",
            "kaufen"
          ],
          "answer": 0
        },
        {
          "prompt": "„Ich glaube, ___ sie Recht hat.“",
          "options": [
            "dass",
            "weil",
            "das"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„das Gehalt“ ist …",
          "options": [
            "das Geld für die Arbeit",
            "die Arbeitszeit",
            "der Arbeitsvertrag"
          ],
          "answer": 0
        },
        {
          "prompt": "„Überstunden“ sind …",
          "options": [
            "Pausen",
            "Arbeitsstunden extra",
            "freie Tage"
          ],
          "answer": 1
        },
        {
          "prompt": "Im Hörtext: Welchen Beruf hat Paul?",
          "options": [
            "Bäcker",
            "Softwareentwickler",
            "Krankenpfleger"
          ],
          "answer": 1
        },
        {
          "prompt": "Gegenteil von „anstrengend“:",
          "options": [
            "entspannend",
            "spannend",
            "flexibel"
          ],
          "answer": 0
        },
        {
          "prompt": "Ergänze: „Ich habe drei Jahre ___ als Ingenieur.“",
          "options": [
            "Erfahrung",
            "Erfahrungen gemacht",
            "erfahren"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a21-6",
    "level": "a21",
    "number": 6,
    "title": "Freizeit & Hobbys",
    "theme": "Sport, Vereine, Interessen",
    "grammarTopic": "Reflexive Verben",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Freizeit",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann über Hobbys, Sport und Vereine sprechen.",
      "Ich kann reflexive Verben mit dem richtigen Pronomen benutzen.",
      "Ich kann mich schriftlich bei einem Verein anmelden und Fragen stellen."
    ],
    "vocabulary": [
      {
        "word": "die Freizeit",
        "forms": "",
        "english": "free time",
        "example": "In meiner Freizeit lese ich gern."
      },
      {
        "word": "der Verein",
        "forms": "die Vereine",
        "english": "club, association",
        "example": "Ich bin Mitglied in einem Fußballverein."
      },
      {
        "word": "das Mitglied",
        "forms": "die Mitglieder",
        "english": "member",
        "example": "Der Verein hat 200 Mitglieder."
      },
      {
        "word": "sich interessieren für",
        "forms": "interessiert sich – hat sich interessiert",
        "english": "to be interested in",
        "example": "Ich interessiere mich für Fotografie."
      },
      {
        "word": "sich treffen",
        "forms": "trifft sich – hat sich getroffen",
        "english": "to meet",
        "example": "Wir treffen uns jeden Freitag."
      },
      {
        "word": "sich freuen auf",
        "forms": "freut sich – hat sich gefreut",
        "english": "to look forward to",
        "example": "Ich freue mich auf das Wochenende."
      },
      {
        "word": "sich entspannen",
        "forms": "entspannt sich – hat sich entspannt",
        "english": "to relax",
        "example": "Beim Yoga entspanne ich mich."
      },
      {
        "word": "sich anmelden",
        "forms": "meldet sich an – hat sich angemeldet",
        "english": "to sign up",
        "example": "Ich habe mich für einen Tanzkurs angemeldet."
      },
      {
        "word": "sich langweilen",
        "forms": "langweilt sich – hat sich gelangweilt",
        "english": "to be bored",
        "example": "Am Sonntag langweile ich mich oft."
      },
      {
        "word": "wandern",
        "forms": "wandert – ist gewandert",
        "english": "to hike",
        "example": "In den Alpen kann man toll wandern."
      },
      {
        "word": "das Training",
        "forms": "die Trainings",
        "english": "training session",
        "example": "Das Training ist zweimal pro Woche."
      },
      {
        "word": "regelmäßig",
        "forms": "",
        "english": "regularly",
        "example": "Ich gehe regelmäßig schwimmen."
      }
    ],
    "grammar": {
      "explanation": "<p>Reflexive verbs use a pronoun that refers back to the subject: <b>Ich</b> freue <b>mich</b>. In Akkusativ, only <b>ich (mich)</b>, <b>du (dich)</b>, <b>wir (uns)</b>, <b>ihr (euch)</b> look special – all third person forms use <b>sich</b>.</p><ul><li>Position: the pronoun usually comes right after the conjugated verb: Ich <b>interessiere mich</b> für Kunst.</li><li>In questions/inversion it follows the subject: Wann <b>trefft ihr euch</b>?</li><li>Perfekt always with <b>haben</b>: Ich <b>habe mich</b> angemeldet.</li><li>Many reflexive verbs need a fixed preposition: sich freuen <b>auf</b>/<b>über</b>, sich interessieren <b>für</b>, sich ärgern <b>über</b>.</li></ul>",
      "table": {
        "headers": [
          "Person",
          "Reflexivpronomen",
          "Beispiel"
        ],
        "rows": [
          [
            "ich",
            "mich",
            "Ich entspanne mich."
          ],
          [
            "du",
            "dich",
            "Du langweilst dich."
          ],
          [
            "er/sie/es",
            "sich",
            "Sie meldet sich an."
          ],
          [
            "wir",
            "uns",
            "Wir treffen uns."
          ],
          [
            "ihr",
            "euch",
            "Ihr freut euch."
          ],
          [
            "sie/Sie",
            "sich",
            "Sie interessieren sich für Musik."
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich freue mich auf den Urlaub.",
          "english": "I am looking forward to the holiday."
        },
        {
          "german": "Wir treffen uns um acht vor dem Kino.",
          "english": "We are meeting at eight in front of the cinema."
        },
        {
          "german": "Interessierst du dich für Sport?",
          "english": "Are you interested in sport?"
        },
        {
          "german": "Er hat sich im Fitnessstudio angemeldet.",
          "english": "He signed up at the gym."
        },
        {
          "german": "Beim Lesen entspanne ich mich am besten.",
          "english": "I relax best when reading."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich interessiere ___ für Geschichte.",
          "answers": [
            "mich"
          ],
          "hint": ""
        },
        {
          "sentence": "Wann trefft ihr ___?",
          "answers": [
            "euch"
          ],
          "hint": ""
        },
        {
          "sentence": "Meine Schwester freut ___ auf die Party.",
          "answers": [
            "sich"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir haben ___ für den Kurs angemeldet.",
          "answers": [
            "uns"
          ],
          "hint": ""
        },
        {
          "sentence": "Langweilst du ___?",
          "answers": [
            "dich"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich habe mich sehr über das Geschenk ___. (freuen)",
          "answers": [
            "gefreut"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Was machst du am Wochenende?",
      "text": "Lukas ist dreißig Jahre alt und arbeitet die ganze Woche im Büro. In seiner Freizeit möchte er sich bewegen. Deshalb hat er sich in einem Kletterverein angemeldet. Die Mitglieder treffen sich jeden Mittwoch in der Kletterhalle. Am Wochenende fahren sie oft zusammen in die Berge. Lukas interessiert sich auch für Fotografie, und er macht beim Wandern viele Fotos. Seine Freundin Elif mag keinen Sport. Sie entspannt sich lieber mit einem Buch oder geht ins Museum. Nächsten Samstag gehen sie zusammen ins Konzert. Beide freuen sich schon sehr darauf.",
      "questions": [
        {
          "prompt": "Warum hat Lukas sich im Kletterverein angemeldet?",
          "options": [
            "Er möchte sich bewegen.",
            "Er sucht eine Freundin.",
            "Sein Chef will das."
          ],
          "answer": 0
        },
        {
          "prompt": "Wann treffen sich die Mitglieder in der Halle?",
          "options": [
            "am Montag",
            "am Mittwoch",
            "am Samstag"
          ],
          "answer": 1
        },
        {
          "prompt": "Wofür interessiert sich Lukas außerdem?",
          "options": [
            "für Musik",
            "für Fotografie",
            "für Kunst"
          ],
          "answer": 1
        },
        {
          "prompt": "Was machen Lukas und Elif nächsten Samstag?",
          "options": [
            "Sie klettern.",
            "Sie gehen ins Museum.",
            "Sie gehen ins Konzert."
          ],
          "answer": 2
        }
      ]
    },
    "reading": {
      "title": "Neue Mitglieder gesucht!",
      "examPart": "Goethe A2 · Lesen Teil 4 (Anzeigen)",
      "textType": "Vereinsanzeige",
      "text": "Interessierst du dich für Sport, aber nicht für Wettkämpfe? Dann melde dich beim Lauftreff Isar an! Wir treffen uns jeden Dienstag und Donnerstag um 18:30 Uhr an der Reichenbachbrücke. Wir laufen langsam und unterhalten uns dabei – niemand muss sich beeilen. Nach dem Training entspannen wir uns oft im Biergarten. Die Mitgliedschaft kostet 5 Euro im Monat. Anfänger sind herzlich willkommen: Im März beginnt ein Kurs für Leute, die sich noch nie für Laufen interessiert haben. Du brauchst nur gute Schuhe. Wir freuen uns auf dich! Anmeldung per E-Mail an info@lauftreff-isar.de oder einfach am Dienstag vorbeikommen.",
      "questions": [
        {
          "prompt": "Der Lauftreff ist für Leute, die Wettkämpfe laufen wollen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Die Gruppe trifft sich zweimal pro Woche.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Mitgliedschaft ist kostenlos.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Man kann sich auch ohne E-Mail anmelden.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Du willst in einem Verein Mitglied werden. Schreib eine kurze E-Mail an den Verein.",
      "points": [
        "Stell dich kurz vor.",
        "Wofür interessierst du dich?",
        "Frag: Wann trifft man sich? Was kostet es?",
        "Sag, worauf du dich freust."
      ],
      "wordRange": {
        "min": 60,
        "max": 90
      },
      "checklist": [
        {
          "label": "Anrede",
          "pattern": "^\\s*(sehr geehrte|liebe|lieber|hallo)"
        },
        {
          "label": "sich interessieren für",
          "pattern": "interessiere mich"
        },
        {
          "label": "Frage nach Zeit (wann)",
          "pattern": "\\bwann\\b"
        },
        {
          "label": "Frage nach Kosten",
          "pattern": "\\b(kostet|kosten|beitrag|preis)"
        },
        {
          "label": "sich freuen auf",
          "pattern": "freue mich"
        }
      ],
      "phrases": [
        "Sehr geehrte Damen und Herren,",
        "ich heiße … und wohne seit … in …",
        "Ich interessiere mich für …",
        "Wann trifft sich die Gruppe?",
        "Wie viel kostet die Mitgliedschaft?",
        "Ich freue mich auf Ihre Antwort.",
        "Mit freundlichen Grüßen"
      ],
      "modelText": "Sehr geehrte Damen und Herren,\n\nich heiße Ahmed und wohne seit drei Jahren in München. Ich interessiere mich sehr für Klettern und möchte gern Mitglied in Ihrem Verein werden. Ich habe schon ein bisschen Erfahrung in der Kletterhalle.\n\nWann trifft sich die Anfängergruppe? Und wie viel kostet die Mitgliedschaft pro Jahr?\n\nIch freue mich auf Ihre Antwort und auf das erste Training!\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "Pläne fürs Wochenende",
      "situation": "Two friends make plans for the weekend.",
      "lines": [
        {
          "speaker": "Nina",
          "german": "Hast du am Samstag Zeit? Wir {treffen} uns zum Volleyball im Park.",
          "english": "Are you free on Saturday? We are meeting for volleyball in the park."
        },
        {
          "speaker": "Ali",
          "german": "Gern! Ich interessiere {mich} schon lange für Volleyball.",
          "english": "Gladly! I have been interested in volleyball for a long time."
        },
        {
          "speaker": "Nina",
          "german": "Super. Wir treffen {uns} um zwei am Eingang.",
          "english": "Great. We meet at two at the entrance."
        },
        {
          "speaker": "Ali",
          "german": "Muss ich mich {anmelden}?",
          "english": "Do I have to sign up?"
        },
        {
          "speaker": "Nina",
          "german": "Nein, du kannst einfach kommen. Am Abend {grillen} wir noch.",
          "english": "No, you can just come. In the evening we are also having a barbecue."
        },
        {
          "speaker": "Ali",
          "german": "Toll, ich {freue} mich darauf! Soll ich etwas mitbringen?",
          "english": "Great, I am looking forward to it! Should I bring something?"
        },
        {
          "speaker": "Nina",
          "german": "Vielleicht einen Salat. Und zieh dich {bequem} an!",
          "english": "Maybe a salad. And dress comfortably!"
        },
        {
          "speaker": "Ali",
          "german": "Mach ich. Bis {Samstag}!",
          "english": "Will do. See you Saturday!"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 1 (Fragen zur Person)",
      "task": "Erzähl von deiner Freizeit: Wofür interessierst du dich und wie entspannst du dich?",
      "points": [
        "Wofür interessierst du dich?",
        "Wann und wo triffst du dich mit Freunden?",
        "Wie entspannst du dich?",
        "Worauf freust du dich am Wochenende?"
      ],
      "phrases": [
        "Ich interessiere mich für …",
        "Ich treffe mich oft mit …",
        "Ich entspanne mich, wenn …",
        "Ich freue mich auf …"
      ],
      "modelAnswer": "In meiner Freizeit interessiere ich mich vor allem für Flugzeuge und Technik. Ich treffe mich am Wochenende oft mit Freunden im Englischen Garten. Wir spielen Fußball oder unterhalten uns einfach. Am besten entspanne ich mich beim Kochen oder bei einem langen Spaziergang. Seit einem Monat bin ich auch Mitglied in einem Sportverein. Ich habe mich für einen Schwimmkurs angemeldet. Am Wochenende freue ich mich auf einen Ausflug in die Berge."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Wir freuen ___ auf die Ferien.",
          "options": [
            "uns",
            "euch",
            "sich"
          ],
          "answer": 0
        },
        {
          "prompt": "Er interessiert ___ für Autos.",
          "options": [
            "ihn",
            "sich",
            "mich"
          ],
          "answer": 1
        },
        {
          "prompt": "Perfekt: „Ich ___ mich angemeldet.“",
          "options": [
            "bin",
            "habe",
            "hat"
          ],
          "answer": 1
        },
        {
          "prompt": "Freust du ___ auf das Konzert?",
          "options": [
            "dich",
            "dir",
            "sich"
          ],
          "answer": 0
        },
        {
          "prompt": "Welche Präposition? „sich interessieren ___“",
          "options": [
            "auf",
            "für",
            "über"
          ],
          "answer": 1
        }
      ],
      "mixed": [
        {
          "prompt": "Ein „Verein“ ist …",
          "options": [
            "eine Gruppe mit gemeinsamen Hobbys",
            "ein Restaurant",
            "ein Kurs an der Uni"
          ],
          "answer": 0
        },
        {
          "prompt": "„regelmäßig“ bedeutet …",
          "options": [
            "selten",
            "oft und zu festen Zeiten",
            "nie"
          ],
          "answer": 1
        },
        {
          "prompt": "Im Hörtext: Was macht Elif lieber?",
          "options": [
            "klettern",
            "lesen oder ins Museum gehen",
            "Volleyball spielen"
          ],
          "answer": 1
        },
        {
          "prompt": "„sich langweilen“ – Gegenteil:",
          "options": [
            "Spaß haben",
            "sich ärgern",
            "sich anmelden"
          ],
          "answer": 0
        },
        {
          "prompt": "Perfekt von „wandern“:",
          "options": [
            "hat gewandert",
            "ist gewandert",
            "ist gewandern"
          ],
          "answer": 1
        }
      ]
    }
  },
  {
    "id": "a21-7",
    "level": "a21",
    "number": 7,
    "title": "Einkaufen & Kleidung",
    "theme": "Im Kaufhaus",
    "grammarTopic": "Adjektive nach dem bestimmten Artikel",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Einkaufen",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann im Geschäft nach Kleidung, Größe und Farbe fragen.",
      "Ich kann Adjektive nach dem bestimmten Artikel deklinieren.",
      "Ich kann eine einfache Reklamation schreiben."
    ],
    "vocabulary": [
      {
        "word": "die Größe",
        "forms": "die Größen",
        "english": "size",
        "example": "Haben Sie die Jacke in Größe M?"
      },
      {
        "word": "die Umkleidekabine",
        "forms": "die Umkleidekabinen",
        "english": "changing room",
        "example": "Die Umkleidekabinen sind hinten links."
      },
      {
        "word": "anprobieren",
        "forms": "probiert an – hat anprobiert",
        "english": "to try on",
        "example": "Darf ich den Pullover anprobieren?"
      },
      {
        "word": "passen",
        "forms": "passt – hat gepasst",
        "english": "to fit",
        "example": "Die Hose passt mir nicht."
      },
      {
        "word": "stehen (+ Dat.)",
        "forms": "steht – hat gestanden",
        "english": "to suit",
        "example": "Die blaue Farbe steht dir gut."
      },
      {
        "word": "der Ärmel",
        "forms": "die Ärmel",
        "english": "sleeve",
        "example": "Die Ärmel sind zu lang."
      },
      {
        "word": "der Stoff",
        "forms": "die Stoffe",
        "english": "fabric",
        "example": "Der Stoff ist sehr weich."
      },
      {
        "word": "die Kasse",
        "forms": "die Kassen",
        "english": "checkout",
        "example": "Bitte zahlen Sie an der Kasse."
      },
      {
        "word": "der Kassenbon",
        "forms": "die Kassenbons",
        "english": "receipt",
        "example": "Bitte heben Sie den Kassenbon auf."
      },
      {
        "word": "umtauschen",
        "forms": "tauscht um – hat umgetauscht",
        "english": "to exchange",
        "example": "Kann ich die Schuhe umtauschen?"
      },
      {
        "word": "eng",
        "forms": "",
        "english": "tight",
        "example": "Das Hemd ist mir zu eng."
      },
      {
        "word": "das Sonderangebot",
        "forms": "die Sonderangebote",
        "english": "special offer",
        "example": "Die Mäntel sind heute im Sonderangebot."
      }
    ],
    "grammar": {
      "explanation": "<p>After <b>der, die, das</b> (and dieser, jeder, welcher) the article already shows the case, so the adjective takes only a weak ending: <b>-e</b> or <b>-en</b>.</p><ul><li><b>-e</b> in the five “easy” spots: Nominativ singular (der, die, das) and Akkusativ singular feminine and neuter (die, das).</li><li><b>-en</b> everywhere else: Akkusativ masculine (den blau<b>en</b> Mantel), all Dativ, all plural.</li></ul><p>Tip: if the article changed from its basic form (der→den, das→dem …), the adjective ends in <b>-en</b>.</p>",
      "table": {
        "headers": [
          "",
          "maskulin",
          "feminin",
          "neutral",
          "Plural"
        ],
        "rows": [
          [
            "Nom.",
            "der rote Rock",
            "die rote Jacke",
            "das rote Kleid",
            "die roten Schuhe"
          ],
          [
            "Akk.",
            "den roten Rock",
            "die rote Jacke",
            "das rote Kleid",
            "die roten Schuhe"
          ],
          [
            "Dat.",
            "dem roten Rock",
            "der roten Jacke",
            "dem roten Kleid",
            "den roten Schuhen"
          ]
        ]
      },
      "examples": [
        {
          "german": "Der schwarze Mantel ist zu teuer.",
          "english": "The black coat is too expensive."
        },
        {
          "german": "Ich nehme die blaue Hose.",
          "english": "I will take the blue trousers."
        },
        {
          "german": "Wie findest du den grünen Pullover?",
          "english": "How do you like the green jumper?"
        },
        {
          "german": "Mit dem neuen Kleid gehe ich zur Hochzeit.",
          "english": "I am going to the wedding in the new dress."
        },
        {
          "german": "Die weißen Schuhe passen perfekt.",
          "english": "The white shoes fit perfectly."
        }
      ],
      "exercises": [
        {
          "sentence": "Der rot___ Schal ist schön.",
          "answers": [
            "e"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich kaufe den warm___ Pullover.",
          "answers": [
            "en"
          ],
          "hint": "den → -en"
        },
        {
          "sentence": "Das klein___ Kleid passt mir.",
          "answers": [
            "e"
          ],
          "hint": ""
        },
        {
          "sentence": "Sie trägt die neu___ Jacke.",
          "answers": [
            "e"
          ],
          "hint": ""
        },
        {
          "sentence": "Er spricht mit dem freundlich___ Verkäufer.",
          "answers": [
            "en"
          ],
          "hint": "Dativ → -en"
        },
        {
          "sentence": "Die teur___ Schuhe kaufe ich nicht.",
          "answers": [
            "en"
          ],
          "hint": "plural → -en"
        }
      ]
    },
    "listening": {
      "title": "Im Kaufhaus",
      "text": "Kunde: Entschuldigung, ich suche eine warme Winterjacke. Verkäuferin: Die Winterjacken sind im zweiten Stock. Welche Größe brauchen Sie? Kunde: Größe L, glaube ich. Verkäuferin: Wie finden Sie die dunkelblaue Jacke hier? Sie ist im Sonderangebot und kostet nur neunzig Euro. Kunde: Die Farbe gefällt mir, aber die Ärmel sind ein bisschen zu lang. Haben Sie die Jacke auch in Größe M? Verkäuferin: Ja, hier ist die kleinere Größe. Die Umkleidekabinen sind dort hinten. Kunde: Perfekt, die passt! Kann ich die Jacke umtauschen, wenn sie meiner Frau nicht gefällt? Verkäuferin: Ja, innerhalb von vierzehn Tagen mit Kassenbon.",
      "questions": [
        {
          "prompt": "Was sucht der Kunde?",
          "options": [
            "einen Pullover",
            "eine Winterjacke",
            "Schuhe"
          ],
          "answer": 1
        },
        {
          "prompt": "Was kostet die dunkelblaue Jacke?",
          "options": [
            "neunzig Euro",
            "neunzehn Euro",
            "hundertneunzig Euro"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist das Problem mit Größe L?",
          "options": [
            "Sie ist zu eng.",
            "Die Ärmel sind zu lang.",
            "Die Farbe ist hässlich."
          ],
          "answer": 1
        },
        {
          "prompt": "Wie lange kann man die Jacke umtauschen?",
          "options": [
            "sieben Tage",
            "vierzehn Tage",
            "einen Monat"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Umtausch und Rückgabe",
      "examPart": "Goethe A2 · Lesen Teil 2 (Informationstafel)",
      "textType": "Kundeninformation",
      "text": "Liebe Kundinnen und Kunden, Sie haben ein Kleidungsstück gekauft, aber die Größe passt nicht? Kein Problem! Sie können die Ware innerhalb von 30 Tagen umtauschen. Bitte bringen Sie den Kassenbon mit. Die neue Ware muss ungetragen sein und das Etikett muss noch dran sein. Reduzierte Artikel aus dem Sommerschlussverkauf können wir leider nicht zurücknehmen. Unterwäsche und Badeanzüge sind aus hygienischen Gründen auch vom Umtausch ausgeschlossen. Haben Sie online bestellt? Dann können Sie die Kleidung auch in jeder Filiale zurückgeben. Die Umkleidekabinen finden Sie im ersten und zweiten Stock. Die Kasse für Umtausch ist im Erdgeschoss neben dem Haupteingang.",
      "questions": [
        {
          "prompt": "Wie lange kann man Kleidung umtauschen?",
          "options": [
            "14 Tage",
            "30 Tage",
            "ein Jahr"
          ],
          "answer": 1
        },
        {
          "prompt": "Was braucht man für den Umtausch?",
          "options": [
            "den Kassenbon",
            "einen Ausweis",
            "eine Kundenkarte"
          ],
          "answer": 0
        },
        {
          "prompt": "Was kann man nicht umtauschen?",
          "options": [
            "online bestellte Kleidung",
            "reduzierte Artikel",
            "Jacken"
          ],
          "answer": 1
        },
        {
          "prompt": "Wo ist die Umtauschkasse?",
          "options": [
            "im ersten Stock",
            "im zweiten Stock",
            "im Erdgeschoss"
          ],
          "answer": 2
        }
      ]
    },
    "writing": {
      "task": "Du hast online eine Hose bestellt, aber es gibt ein Problem. Schreib eine E-Mail an den Kundenservice.",
      "points": [
        "Was hast du bestellt? (Farbe, Größe)",
        "Was ist das Problem?",
        "Was möchtest du: umtauschen oder Geld zurück?",
        "Bitte um Antwort."
      ],
      "wordRange": {
        "min": 60,
        "max": 90
      },
      "checklist": [
        {
          "label": "formelle Anrede",
          "pattern": "^\\s*sehr geehrte"
        },
        {
          "label": "Adjektiv mit -e (die/das/der …e)",
          "pattern": "\\b(der|die|das)\\s+\\w+e\\s+[A-ZÄÖÜ]"
        },
        {
          "label": "Adjektiv mit -en (den/dem …en)",
          "pattern": "\\b(den|dem)\\s+\\w+en\\s+[A-ZÄÖÜ]"
        },
        {
          "label": "umtauschen / zurück",
          "pattern": "(umtausch|zurück)"
        },
        {
          "label": "Mit freundlichen Grüßen",
          "pattern": "mit freundlichen grüßen"
        }
      ],
      "phrases": [
        "Sehr geehrte Damen und Herren,",
        "am … habe ich bei Ihnen … bestellt.",
        "Leider ist die … zu eng / zu lang.",
        "Ich möchte die Hose gern umtauschen.",
        "Bitte schicken Sie mir …",
        "Mit freundlichen Grüßen"
      ],
      "modelText": "Sehr geehrte Damen und Herren,\n\nam 3. Mai habe ich bei Ihnen die schwarze Jeans in Größe 32 bestellt. Leider ist die neue Hose viel zu eng. Außerdem hat sie an dem linken Bein einen kleinen Fleck.\n\nIch möchte die Jeans gern gegen die gleiche Hose in Größe 34 umtauschen. Bitte schicken Sie mir ein Rücksendeetikett.\n\nIch freue mich auf Ihre Antwort.\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "In der Umkleidekabine",
      "situation": "Two friends go shopping for a wedding outfit.",
      "lines": [
        {
          "speaker": "Lea",
          "german": "Und? Wie {passt} das grüne Kleid?",
          "english": "So? How does the green dress fit?"
        },
        {
          "speaker": "Amira",
          "german": "Es ist ein bisschen zu {eng}. Gib mir mal das blaue Kleid.",
          "english": "It is a bit too tight. Pass me the blue dress."
        },
        {
          "speaker": "Lea",
          "german": "Das blaue Kleid {steht} dir super!",
          "english": "The blue dress really suits you!"
        },
        {
          "speaker": "Amira",
          "german": "Meinst du? Ich finde die {langen} Ärmel nicht so schön.",
          "english": "Do you think so? I do not like the long sleeves so much."
        },
        {
          "speaker": "Lea",
          "german": "Dann nimm doch den {schwarzen} Rock und die weiße Bluse.",
          "english": "Then take the black skirt and the white blouse."
        },
        {
          "speaker": "Amira",
          "german": "Gute Idee. Wo ist die {Kasse}?",
          "english": "Good idea. Where is the checkout?"
        },
        {
          "speaker": "Lea",
          "german": "Da vorne. Und vergiss den {Kassenbon} nicht!",
          "english": "Over there. And do not forget the receipt!"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 3 (etwas gemeinsam planen)",
      "task": "Du bist mit einer Freundin im Kaufhaus. Sie probiert zwei Jacken an. Sag deine Meinung.",
      "points": [
        "Welche Jacke gefällt dir besser?",
        "Wie passt die Größe?",
        "Welche Farbe steht ihr?",
        "Was sagst du zum Preis?"
      ],
      "phrases": [
        "Die blaue Jacke steht dir besser.",
        "Die schwarze Jacke ist zu …",
        "Probier mal die kleinere Größe!",
        "Der Preis ist …"
      ],
      "modelAnswer": "Also, die blaue Jacke steht dir wirklich gut. Die Farbe passt zu deinen Augen. Die schwarze Jacke finde ich ein bisschen zu lang, und die Ärmel sind zu weit. Probier doch die blaue Jacke noch in Größe M an, vielleicht passt die kleinere Größe besser. Der Preis von der blauen Jacke ist auch günstiger. Ich würde die blaue Jacke nehmen. Komm, wir gehen zur Kasse!"
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich nehme den ___ Mantel.",
          "options": [
            "grau",
            "graue",
            "grauen"
          ],
          "answer": 2
        },
        {
          "prompt": "Das ___ Hemd ist billig.",
          "options": [
            "weiße",
            "weißen",
            "weiß"
          ],
          "answer": 0
        },
        {
          "prompt": "Mit der ___ Tasche gehe ich ins Büro.",
          "options": [
            "neue",
            "neuen",
            "neuer"
          ],
          "answer": 1
        },
        {
          "prompt": "Die ___ Schuhe sind bequem.",
          "options": [
            "braune",
            "braunen",
            "braun"
          ],
          "answer": 1
        },
        {
          "prompt": "Ich kaufe die ___ Jacke.",
          "options": [
            "rote",
            "roten",
            "roter"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Wo probiert man Kleidung an?",
          "options": [
            "an der Kasse",
            "in der Umkleidekabine",
            "im Lager"
          ],
          "answer": 1
        },
        {
          "prompt": "„Die Farbe steht dir“ bedeutet …",
          "options": [
            "Sie passt gut zu dir.",
            "Sie ist zu teuer.",
            "Sie ist im Regal."
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: In welchem Stock sind die Winterjacken?",
          "options": [
            "im ersten",
            "im zweiten",
            "im dritten"
          ],
          "answer": 1
        },
        {
          "prompt": "„umtauschen“ heißt …",
          "options": [
            "to exchange",
            "to try on",
            "to pay"
          ],
          "answer": 0
        },
        {
          "prompt": "Gegenteil von „eng“:",
          "options": [
            "weit",
            "kurz",
            "teuer"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a21-8",
    "level": "a21",
    "number": 8,
    "title": "Essen gehen",
    "theme": "Restaurant & Küche",
    "grammarTopic": "Adjektive nach dem unbestimmten Artikel",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Essen und Trinken",
    "examFocus": "Goethe A2 · Sprechen Teil 3 (etwas gemeinsam planen)",
    "checkpoint": false,
    "objectives": [
      "Ich kann im Restaurant bestellen, nachfragen und bezahlen.",
      "Ich kann Adjektive nach ein, kein und Possessivartikeln deklinieren.",
      "Ich kann eine kurze Bewertung eines Restaurants schreiben."
    ],
    "vocabulary": [
      {
        "word": "die Speisekarte",
        "forms": "die Speisekarten",
        "english": "menu",
        "example": "Könnten wir bitte die Speisekarte haben?"
      },
      {
        "word": "die Vorspeise",
        "forms": "die Vorspeisen",
        "english": "starter",
        "example": "Als Vorspeise nehme ich eine Suppe."
      },
      {
        "word": "das Hauptgericht",
        "forms": "die Hauptgerichte",
        "english": "main course",
        "example": "Das Hauptgericht war ausgezeichnet."
      },
      {
        "word": "die Nachspeise",
        "forms": "die Nachspeisen",
        "english": "dessert",
        "example": "Zur Nachspeise gibt es Apfelstrudel."
      },
      {
        "word": "bestellen",
        "forms": "bestellt – hat bestellt",
        "english": "to order",
        "example": "Wir möchten bitte bestellen."
      },
      {
        "word": "die Rechnung",
        "forms": "die Rechnungen",
        "english": "bill",
        "example": "Die Rechnung, bitte!"
      },
      {
        "word": "das Trinkgeld",
        "forms": "",
        "english": "tip",
        "example": "In Deutschland gibt man etwa zehn Prozent Trinkgeld."
      },
      {
        "word": "scharf",
        "forms": "",
        "english": "spicy",
        "example": "Ist das Curry sehr scharf?"
      },
      {
        "word": "lecker",
        "forms": "",
        "english": "delicious",
        "example": "Das Essen war sehr lecker."
      },
      {
        "word": "vegetarisch",
        "forms": "",
        "english": "vegetarian",
        "example": "Haben Sie auch vegetarische Gerichte?"
      },
      {
        "word": "reservieren",
        "forms": "reserviert – hat reserviert",
        "english": "to book",
        "example": "Ich habe einen Tisch für vier Personen reserviert."
      },
      {
        "word": "zusammen oder getrennt",
        "forms": "",
        "english": "together or separately",
        "example": "Zahlen Sie zusammen oder getrennt?"
      }
    ],
    "grammar": {
      "explanation": "<p>After <b>ein, eine, kein</b> and possessives (mein, dein, unser …) the article sometimes shows no ending at all. Then the <b>adjective</b> must show the gender:</p><ul><li>Nominativ masculine: ein gut<b>er</b> Wein</li><li>Nominativ/Akkusativ neuter: ein klein<b>es</b> Bier</li><li>feminine Nom./Akk.: eine heiß<b>e</b> Suppe</li><li>Everything else (Akk. masc., Dativ, plural with kein/mein): <b>-en</b> – einen gut<b>en</b> Wein, mit einem klein<b>en</b> Salat, keine frisch<b>en</b> Brötchen.</li></ul><p>Memory trick: <b>er – es – e</b> fill the gaps where ein has no ending.</p>",
      "table": {
        "headers": [
          "",
          "maskulin",
          "feminin",
          "neutral",
          "Plural (keine/meine)"
        ],
        "rows": [
          [
            "Nom.",
            "ein guter Wein",
            "eine heiße Suppe",
            "ein kleines Bier",
            "keine frischen Brötchen"
          ],
          [
            "Akk.",
            "einen guten Wein",
            "eine heiße Suppe",
            "ein kleines Bier",
            "keine frischen Brötchen"
          ],
          [
            "Dat.",
            "einem guten Wein",
            "einer heißen Suppe",
            "einem kleinen Bier",
            "keinen frischen Brötchen"
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich hätte gern einen grünen Salat.",
          "english": "I would like a green salad."
        },
        {
          "german": "Das ist ein sehr gutes Restaurant.",
          "english": "That is a very good restaurant."
        },
        {
          "german": "Ich nehme eine große Portion Pommes.",
          "english": "I will take a large portion of fries."
        },
        {
          "german": "Wir sitzen an einem kleinen Tisch am Fenster.",
          "english": "We are sitting at a small table by the window."
        },
        {
          "german": "Er trinkt ein kaltes Wasser ohne Kohlensäure.",
          "english": "He drinks a cold still water."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich möchte einen heiß___ Tee.",
          "answers": [
            "en"
          ],
          "hint": ""
        },
        {
          "sentence": "Das ist ein lecker___ Kuchen.",
          "answers": [
            "er"
          ],
          "hint": "Nominativ masculine"
        },
        {
          "sentence": "Wir bestellen ein groß___ Bier.",
          "answers": [
            "es"
          ],
          "hint": ""
        },
        {
          "sentence": "Sie isst eine vegetarisch___ Pizza.",
          "answers": [
            "e"
          ],
          "hint": ""
        },
        {
          "sentence": "Mit einem scharf___ Messer schneidet man gut.",
          "answers": [
            "en"
          ],
          "hint": "Dativ"
        },
        {
          "sentence": "Es gibt keine frisch___ Brötchen mehr.",
          "answers": [
            "en"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Im bayerischen Wirtshaus",
      "text": "Am Samstagabend gehen Jonas und seine Freundin Hana in ein typisches bayerisches Wirtshaus. Sie haben einen Tisch für zwei Personen reserviert. Der Kellner bringt die Speisekarte. Jonas bestellt einen Schweinebraten mit Knödeln und ein großes Bier. Hana isst kein Fleisch, deshalb nimmt sie eine vegetarische Käsespätzle-Portion und eine kalte Apfelschorle. Das Essen ist sehr lecker, aber die Portionen sind riesig. Zur Nachspeise teilen sie einen warmen Apfelstrudel mit Vanillesoße. Am Ende zahlen sie zusammen. Die Rechnung macht achtundvierzig Euro, und Jonas gibt zwei Euro Trinkgeld.",
      "questions": [
        {
          "prompt": "Was bestellt Jonas?",
          "options": [
            "Käsespätzle",
            "einen Schweinebraten",
            "einen Salat"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum nimmt Hana Käsespätzle?",
          "options": [
            "Sie isst kein Fleisch.",
            "Sie hat wenig Geld.",
            "Sie mag keine Knödel."
          ],
          "answer": 0
        },
        {
          "prompt": "Was essen sie zur Nachspeise?",
          "options": [
            "Eis",
            "Apfelstrudel",
            "Kuchen"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie viel bezahlen sie insgesamt mit Trinkgeld?",
          "options": [
            "achtundvierzig Euro",
            "fünfzig Euro",
            "zweiundfünfzig Euro"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Neu in der Stadt: Restaurant „Zur Linde“",
      "examPart": "Goethe A2 · Lesen Teil 1 (Zeitungstext)",
      "textType": "Restaurantkritik",
      "text": "Seit einem Monat gibt es in der Altstadt ein neues Restaurant: „Zur Linde“. Der Koch kommt aus Österreich und bietet eine kleine, aber feine Speisekarte. Als Vorspeise hatten wir eine leckere Kürbissuppe. Danach gab es ein großes Schnitzel mit einem frischen Kartoffelsalat. Für Vegetarier gibt es jeden Tag ein anderes Gericht – an unserem Abend war es ein scharfes Gemüsecurry. Die Nachspeise, ein warmer Apfelstrudel, war der Höhepunkt. Der Service war freundlich, aber ein bisschen langsam: Auf die Rechnung haben wir zwanzig Minuten gewartet. Die Preise sind fair, ein Hauptgericht kostet etwa 16 Euro. Montags ist Ruhetag. Unser Tipp: Reservieren Sie am Wochenende einen Tisch!",
      "questions": [
        {
          "prompt": "Woher kommt der Koch?",
          "options": [
            "aus Deutschland",
            "aus Österreich",
            "aus Indien"
          ],
          "answer": 1
        },
        {
          "prompt": "Was war das vegetarische Gericht?",
          "options": [
            "eine Kürbissuppe",
            "ein Gemüsecurry",
            "ein Kartoffelsalat"
          ],
          "answer": 1
        },
        {
          "prompt": "Was hat dem Autor nicht so gut gefallen?",
          "options": [
            "der langsame Service",
            "die hohen Preise",
            "das Essen"
          ],
          "answer": 0
        },
        {
          "prompt": "Wann ist das Restaurant geschlossen?",
          "options": [
            "am Sonntag",
            "am Montag",
            "am Wochenende"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib eine Bewertung über ein Restaurant für eine Online-Plattform.",
      "points": [
        "Wo und wann warst du dort?",
        "Was hast du gegessen und getrunken?",
        "Wie waren Essen, Service und Preise?",
        "Empfiehlst du das Restaurant?"
      ],
      "wordRange": {
        "min": 60,
        "max": 100
      },
      "checklist": [
        {
          "label": "ein/eine + Adjektiv",
          "pattern": "\\b(ein|eine|einen|einem)\\s+\\w+(er|es|e|en)\\s+[A-ZÄÖÜ]"
        },
        {
          "label": "Essen beschreiben (lecker, frisch …)",
          "pattern": "\\b(lecker|frisch|scharf|salzig|süß|ausgezeichnet)"
        },
        {
          "label": "Service",
          "pattern": "\\b(service|kellner|bedienung)"
        },
        {
          "label": "Preis",
          "pattern": "\\b(preis|teuer|billig|günstig|euro)"
        },
        {
          "label": "Empfehlung",
          "pattern": "empfehl"
        }
      ],
      "phrases": [
        "Letzten Freitag war ich im …",
        "Ich hatte einen … und ein …",
        "Das Essen war …",
        "Der Service war …",
        "Die Preise sind …",
        "Ich kann das Restaurant empfehlen, weil …"
      ],
      "modelText": "Letzten Freitag war ich mit Freunden im Restaurant „Sultan“ in der Innenstadt. Ich hatte einen gemischten Grillteller und ein frisches Fladenbrot. Meine Freundin hat eine vegetarische Linsensuppe gegessen. Das Essen war wirklich lecker und gut gewürzt. Der Kellner war sehr freundlich, aber wir mussten lange auf die Rechnung warten. Die Preise sind fair: Ein großes Hauptgericht kostet etwa fünfzehn Euro. Ich kann das Restaurant empfehlen, besonders für eine kleine Gruppe."
    },
    "dialogue": {
      "title": "Bestellen im Restaurant",
      "situation": "A guest orders in a restaurant.",
      "lines": [
        {
          "speaker": "Kellner",
          "german": "Guten Abend! Haben Sie schon {gewählt}?",
          "english": "Good evening! Have you decided?"
        },
        {
          "speaker": "Gast",
          "german": "Ja. Als Vorspeise hätte ich gern eine {Tomatensuppe}.",
          "english": "Yes. As a starter I would like a tomato soup."
        },
        {
          "speaker": "Kellner",
          "german": "Gern. Und als {Hauptgericht}?",
          "english": "Sure. And as a main course?"
        },
        {
          "speaker": "Gast",
          "german": "Ist das Hähnchen-Curry sehr {scharf}?",
          "english": "Is the chicken curry very spicy?"
        },
        {
          "speaker": "Kellner",
          "german": "Ein bisschen. Ich kann es auch mild {bestellen}.",
          "english": "A little. I can also order it mild."
        },
        {
          "speaker": "Gast",
          "german": "Ja, bitte mild. Und ein großes {Wasser} ohne Kohlensäure.",
          "english": "Yes, mild please. And a large still water."
        },
        {
          "speaker": "Kellner",
          "german": "Sehr gern. Noch etwas?",
          "english": "Certainly. Anything else?"
        },
        {
          "speaker": "Gast",
          "german": "Nein, danke. Später möchte ich noch eine {Nachspeise}.",
          "english": "No, thanks. Later I would like a dessert."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 3 (etwas gemeinsam planen)",
      "task": "Ihr wollt am Freitag mit Kollegen essen gehen. Plant zusammen: Welches Restaurant, wann, was?",
      "points": [
        "Was für ein Restaurant?",
        "Um wie viel Uhr?",
        "Wer reserviert?",
        "Was möchtet ihr essen?"
      ],
      "phrases": [
        "Wie wäre es mit einem …?",
        "Ich kenne ein gemütliches …",
        "Passt dir 19 Uhr?",
        "Ich reserviere einen Tisch."
      ],
      "modelAnswer": "Wie wäre es mit einem italienischen Restaurant? Ich kenne ein kleines, gemütliches Lokal in der Nähe vom Büro. Dort gibt es eine sehr gute Pizza und auch ein leckeres vegetarisches Gericht. Passt dir Freitag um sieben Uhr? Das ist ein guter Zeitpunkt, denn dann sind alle mit der Arbeit fertig. Ich rufe morgen an und reserviere einen großen Tisch für acht Personen. Kannst du die anderen Kollegen fragen?"
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich bestelle einen ___ Kaffee.",
          "options": [
            "schwarzer",
            "schwarzen",
            "schwarze"
          ],
          "answer": 1
        },
        {
          "prompt": "Das ist ein ___ Restaurant.",
          "options": [
            "teures",
            "teure",
            "teuren"
          ],
          "answer": 0
        },
        {
          "prompt": "Er hat einen ___ Hunger.",
          "options": [
            "großen",
            "großer",
            "große"
          ],
          "answer": 0
        },
        {
          "prompt": "Hier ist ein ___ Tisch frei.",
          "options": [
            "kleiner",
            "kleinen",
            "kleines"
          ],
          "answer": 0
        },
        {
          "prompt": "Wir essen in einem ___ Café.",
          "options": [
            "schönes",
            "schönen",
            "schöne"
          ],
          "answer": 1
        }
      ],
      "mixed": [
        {
          "prompt": "Was sagt man, wenn man zahlen möchte?",
          "options": [
            "Die Rechnung, bitte!",
            "Die Speisekarte, bitte!",
            "Guten Appetit!"
          ],
          "answer": 0
        },
        {
          "prompt": "„Trinkgeld“ ist …",
          "options": [
            "Geld für Getränke",
            "Extra-Geld für den Service",
            "der Preis"
          ],
          "answer": 1
        },
        {
          "prompt": "Im Hörtext: Was trinkt Hana?",
          "options": [
            "ein Bier",
            "eine Apfelschorle",
            "Wasser"
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist eine „Vorspeise“?",
          "options": [
            "ein Gericht vor dem Hauptgericht",
            "ein Getränk",
            "ein Dessert"
          ],
          "answer": 0
        },
        {
          "prompt": "„Zusammen oder getrennt?“ fragt der Kellner …",
          "options": [
            "beim Bezahlen",
            "beim Bestellen",
            "bei der Reservierung"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a21-9",
    "level": "a21",
    "number": 9,
    "title": "Unterwegs",
    "theme": "Reisen & Urlaub",
    "grammarTopic": "Lokale Präpositionen: in, nach, zu, an, auf, bei, aus, von",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Reisen und Verkehr",
    "examFocus": "Goethe A2 · Hören Teil 1 (Ansagen und Durchsagen)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Reiseziele, Orte und Herkunft mit der passenden Präposition angeben.",
      "Ich kann Durchsagen am Bahnhof verstehen.",
      "Ich kann eine Urlaubsnachricht schreiben."
    ],
    "vocabulary": [
      {
        "word": "die Reise",
        "forms": "die Reisen",
        "english": "trip, journey",
        "example": "Die Reise nach Wien hat vier Stunden gedauert."
      },
      {
        "word": "die Unterkunft",
        "forms": "die Unterkünfte",
        "english": "accommodation",
        "example": "Wir suchen eine günstige Unterkunft."
      },
      {
        "word": "das Gepäck",
        "forms": "",
        "english": "luggage",
        "example": "Mein Gepäck ist noch im Zug."
      },
      {
        "word": "die Fahrkarte",
        "forms": "die Fahrkarten",
        "english": "ticket (train/bus)",
        "example": "Hast du die Fahrkarte schon gekauft?"
      },
      {
        "word": "der Bahnsteig",
        "forms": "die Bahnsteige",
        "english": "platform",
        "example": "Der Zug fährt von Bahnsteig vier ab."
      },
      {
        "word": "umsteigen",
        "forms": "steigt um – ist umgestiegen",
        "english": "to change trains",
        "example": "In Nürnberg müssen wir umsteigen."
      },
      {
        "word": "die Verspätung",
        "forms": "die Verspätungen",
        "english": "delay",
        "example": "Der ICE hat zwanzig Minuten Verspätung."
      },
      {
        "word": "der Strand",
        "forms": "die Strände",
        "english": "beach",
        "example": "Wir lagen den ganzen Tag am Strand."
      },
      {
        "word": "die Sehenswürdigkeit",
        "forms": "die Sehenswürdigkeiten",
        "english": "sight, attraction",
        "example": "Das Schloss ist die wichtigste Sehenswürdigkeit."
      },
      {
        "word": "das Ausland",
        "forms": "",
        "english": "abroad",
        "example": "Ich mache gern Urlaub im Ausland."
      },
      {
        "word": "übernachten",
        "forms": "übernachtet – hat übernachtet",
        "english": "to stay overnight",
        "example": "Wir haben in einer Jugendherberge übernachtet."
      },
      {
        "word": "buchen",
        "forms": "bucht – hat gebucht",
        "english": "to book",
        "example": "Ich habe den Flug online gebucht."
      }
    ],
    "grammar": {
      "explanation": "<p>Where to? Where? Where from? German uses different prepositions:</p><ul><li><b>nach</b> + cities and countries without article: nach Wien, nach Spanien – and <b>nach Hause</b>.</li><li><b>in</b> + countries with article and places you enter: in die Schweiz, in die Türkei, ins Kino. Position: <b>in der</b> Schweiz, <b>im</b> Kino.</li><li><b>zu</b> + people, shops, institutions: zum Arzt, zur Bank, zu meiner Oma. Position: <b>bei</b> + people/firms: beim Arzt, bei Oma. <b>zu Hause</b> = at home.</li><li><b>an</b> + water and borders: ans Meer, am Strand, an den See. <b>auf</b> + islands, mountains, open spaces: auf die Insel, auf den Markt.</li><li>From: <b>aus</b> (from inside / origin: aus Jemen, aus dem Haus), <b>von</b> (from a person / place on a surface: vom Arzt, vom Bahnhof).</li></ul>",
      "table": {
        "headers": [
          "",
          "Wohin?",
          "Wo?",
          "Woher?"
        ],
        "rows": [
          [
            "Stadt/Land ohne Artikel",
            "nach Rom",
            "in Rom",
            "aus Rom"
          ],
          [
            "Land mit Artikel",
            "in die Schweiz",
            "in der Schweiz",
            "aus der Schweiz"
          ],
          [
            "Person / Arzt",
            "zum Arzt",
            "beim Arzt",
            "vom Arzt"
          ],
          [
            "Meer / See",
            "ans Meer",
            "am Meer",
            "vom Meer"
          ],
          [
            "Insel / Berg",
            "auf die Insel",
            "auf der Insel",
            "von der Insel"
          ],
          [
            "Haus",
            "nach Hause",
            "zu Hause",
            "von zu Hause"
          ]
        ]
      },
      "examples": [
        {
          "german": "Im Sommer fahren wir an die Ostsee.",
          "english": "In summer we go to the Baltic Sea."
        },
        {
          "german": "Mein Freund kommt aus dem Jemen.",
          "english": "My friend comes from Yemen."
        },
        {
          "german": "Ich war gestern beim Zahnarzt.",
          "english": "I was at the dentist yesterday."
        },
        {
          "german": "Fliegst du nach Spanien oder in die Türkei?",
          "english": "Are you flying to Spain or to Turkey?"
        },
        {
          "german": "Nach der Arbeit gehe ich direkt nach Hause.",
          "english": "After work I go straight home."
        }
      ],
      "exercises": [
        {
          "sentence": "Morgen fliege ich ___ Berlin.",
          "answers": [
            "nach"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir fahren ___ die Schweiz.",
          "answers": [
            "in"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich muss heute ___ Arzt. (zu + dem)",
          "answers": [
            "zum"
          ],
          "hint": ""
        },
        {
          "sentence": "Am Wochenende sind wir ___ Hause.",
          "answers": [
            "zu"
          ],
          "hint": ""
        },
        {
          "sentence": "Im Urlaub liegen wir den ganzen Tag ___ Strand. (an + dem)",
          "answers": [
            "am"
          ],
          "hint": ""
        },
        {
          "sentence": "Sie kommt gerade ___ der Arbeit.",
          "answers": [
            "von",
            "aus"
          ],
          "hint": "coming back from work: von"
        }
      ]
    },
    "listening": {
      "title": "Durchsage und Reisebericht",
      "text": "Achtung am Gleis sieben. Der ICE nach Hamburg hat heute etwa fünfzehn Minuten Verspätung. Reisende nach Bremen steigen bitte in Hannover um. Wir bitten um Entschuldigung. Letzten Sommer bin ich mit meinem Bruder nach Norddeutschland gereist. Zuerst sind wir mit dem Zug nach Hamburg gefahren und haben zwei Nächte in einem kleinen Hotel am Hafen übernachtet. Dann sind wir an die Nordsee gefahren. Von dort haben wir eine Fähre auf die Insel Sylt genommen. Auf der Insel sind wir viel Fahrrad gefahren und haben den ganzen Tag am Strand gelegen. Das Wetter war leider oft windig, aber die Reise war wunderschön.",
      "questions": [
        {
          "prompt": "Wie viel Verspätung hat der ICE nach Hamburg?",
          "options": [
            "fünf Minuten",
            "fünfzehn Minuten",
            "fünfzig Minuten"
          ],
          "answer": 1
        },
        {
          "prompt": "Wo müssen Reisende nach Bremen umsteigen?",
          "options": [
            "in Hamburg",
            "in Hannover",
            "in Bremen"
          ],
          "answer": 1
        },
        {
          "prompt": "Wo haben die Brüder in Hamburg übernachtet?",
          "options": [
            "bei Freunden",
            "in einem Hotel am Hafen",
            "in einer Jugendherberge"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie sind sie auf die Insel gekommen?",
          "options": [
            "mit dem Flugzeug",
            "mit der Fähre",
            "mit dem Auto"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Reiseinformation der Bahn",
      "examPart": "Goethe A2 · Lesen Teil 2 (Informationstafel)",
      "textType": "Information",
      "text": "Wegen Bauarbeiten fahren vom 3. bis 17. August keine Züge zwischen München und Augsburg. Bitte fahren Sie mit den Ersatzbussen. Die Busse fahren vom Busbahnhof neben dem Hauptbahnhof ab, nicht vom Bahnsteig. Die Fahrt dauert etwa 30 Minuten länger. Reisende nach Stuttgart steigen in Augsburg in den Zug um. Fahrräder können Sie in den Bussen leider nicht mitnehmen. Ihre Fahrkarte gilt auch im Bus. Wenn Sie zum Flughafen wollen, nehmen Sie die S-Bahn – hier gibt es keine Änderungen. Bei Verspätungen von mehr als 60 Minuten bekommen Sie 25 Prozent des Fahrpreises zurück. Mehr Informationen bekommen Sie im Reisezentrum oder in unserer App.",
      "questions": [
        {
          "prompt": "Zwischen München und Augsburg fahren im August Busse statt Züge.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Busse fahren vom Bahnsteig ab.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Man braucht für den Bus eine neue Fahrkarte.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Die S-Bahn zum Flughafen fährt normal.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Schreib eine Postkarte (oder Nachricht) aus dem Urlaub an deine Kollegen.",
      "points": [
        "Wo bist du?",
        "Wie bist du dorthin gereist?",
        "Wo übernachtest du?",
        "Was hast du schon gemacht / gesehen?"
      ],
      "wordRange": {
        "min": 50,
        "max": 80
      },
      "checklist": [
        {
          "label": "Ort mit in/am/auf",
          "pattern": "\\b(in|am|an der|auf der)\\b"
        },
        {
          "label": "Reise im Perfekt (bin … gefahren/geflogen)",
          "pattern": "\\bbin\\b[^.]*\\b(gefahren|geflogen|gereist)"
        },
        {
          "label": "übernachten / Hotel",
          "pattern": "(übernacht|hotel|ferienwohnung|herberge)"
        },
        {
          "label": "Sehenswürdigkeit / Aktivität",
          "pattern": "(besichtig|gesehen|museum|strand|schloss|gewandert)"
        },
        {
          "label": "Gruß",
          "pattern": "(grüße|bis bald)"
        }
      ],
      "phrases": [
        "Liebe Kolleginnen und Kollegen,",
        "viele Grüße aus …!",
        "Wir sind mit dem Zug nach … gefahren.",
        "Wir übernachten in einer …",
        "Gestern haben wir … besichtigt.",
        "Bis bald!"
      ],
      "modelText": "Liebe Kolleginnen und Kollegen,\n\nviele Grüße aus Wien! Ich bin am Freitag mit dem Nachtzug von München nach Wien gefahren. Wir übernachten in einer kleinen Ferienwohnung in der Altstadt. Gestern haben wir das Schloss Schönbrunn besichtigt und waren am Abend im Prater. Heute fahren wir an die Donau und machen eine Schifffahrt. Das Essen ist fantastisch – der Kaiserschmarrn ist ein Traum!\n\nBis bald im Büro!\nAhmed"
    },
    "dialogue": {
      "title": "Am Fahrkartenautomaten",
      "situation": "A traveller asks for help at the train station.",
      "lines": [
        {
          "speaker": "Reisende",
          "german": "Entschuldigung, ich möchte {nach} Salzburg fahren. Wie geht das?",
          "english": "Excuse me, I want to go to Salzburg. How does that work?"
        },
        {
          "speaker": "Bahnmitarbeiter",
          "german": "Der nächste Zug fährt um 14:05 Uhr von {Gleis} elf.",
          "english": "The next train leaves at 14:05 from platform eleven."
        },
        {
          "speaker": "Reisende",
          "german": "Muss ich {umsteigen}?",
          "english": "Do I have to change trains?"
        },
        {
          "speaker": "Bahnmitarbeiter",
          "german": "Nein, das ist eine direkte {Verbindung}.",
          "english": "No, it is a direct connection."
        },
        {
          "speaker": "Reisende",
          "german": "Und wo kaufe ich die {Fahrkarte}?",
          "english": "And where do I buy the ticket?"
        },
        {
          "speaker": "Bahnmitarbeiter",
          "german": "Am Automaten oder in der App. Eine einfache Fahrt kostet 39 {Euro}.",
          "english": "At the machine or in the app. A single costs 39 euros."
        },
        {
          "speaker": "Reisende",
          "german": "Danke! Ach, ist hier eine Toilette {im} Bahnhof?",
          "english": "Thanks! Oh, is there a toilet in the station?"
        },
        {
          "speaker": "Bahnmitarbeiter",
          "german": "Ja, gleich da vorne, neben der {Bäckerei}.",
          "english": "Yes, just over there, next to the bakery."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 2 (über sich erzählen)",
      "task": "Erzähl von deiner letzten Reise: Wohin bist du gefahren und wie war die Fahrt?",
      "points": [
        "Wohin bist du gefahren?",
        "Mit welchem Verkehrsmittel?",
        "Wo hast du gewohnt?",
        "Was hast du dort gemacht?"
      ],
      "phrases": [
        "Ich bin nach … gefahren.",
        "Ich war bei … / in …",
        "Ich musste in … umsteigen.",
        "Wir sind an den Strand / auf den Berg …"
      ],
      "modelAnswer": "Letzten Sommer bin ich nach Italien gefahren. Ich bin mit dem Zug von München nach Venedig gefahren. Ich musste in Verona umsteigen, und der Zug hatte eine halbe Stunde Verspätung. In Venedig habe ich bei einer Freundin gewohnt. Wir sind jeden Tag in die Stadt gegangen und haben viele Museen besucht. Am Wochenende sind wir an den Strand gefahren. Die Reise war wunderschön."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich fliege ___ Türkei.",
          "options": [
            "nach",
            "in die",
            "zur"
          ],
          "answer": 1
        },
        {
          "prompt": "Morgen gehe ich ___ Friseur.",
          "options": [
            "zum",
            "beim",
            "nach"
          ],
          "answer": 0
        },
        {
          "prompt": "Er ist gerade ___ Arzt.",
          "options": [
            "zum",
            "beim",
            "nach"
          ],
          "answer": 1
        },
        {
          "prompt": "Wir fahren ___ Meer.",
          "options": [
            "ans",
            "im",
            "nach"
          ],
          "answer": 0
        },
        {
          "prompt": "Sie kommt ___ Syrien.",
          "options": [
            "von",
            "aus",
            "nach"
          ],
          "answer": 1
        }
      ],
      "mixed": [
        {
          "prompt": "Wo wartet man auf den Zug?",
          "options": [
            "am Bahnsteig",
            "am Schalter",
            "im Reisebüro"
          ],
          "answer": 0
        },
        {
          "prompt": "„umsteigen“ bedeutet …",
          "options": [
            "den Zug wechseln",
            "aussteigen",
            "eine Fahrkarte kaufen"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wie war das Wetter auf Sylt?",
          "options": [
            "sehr heiß",
            "oft windig",
            "immer regnerisch"
          ],
          "answer": 1
        },
        {
          "prompt": "„das Gepäck“ – welches Wort passt?",
          "options": [
            "der Koffer",
            "die Fahrkarte",
            "der Strand"
          ],
          "answer": 0
        },
        {
          "prompt": "Ergänze: „Wir haben in einer Jugendherberge ___.“",
          "options": [
            "übernachtet",
            "geübernachtet",
            "übernachten"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a21-10",
    "level": "a21",
    "number": 10,
    "title": "Feste & Geschenke",
    "theme": "Feiern, schenken, gratulieren",
    "grammarTopic": "Dativ: Verben und Personalpronomen",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Feste und Feiern",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann gratulieren, einladen, mich bedanken und absagen.",
      "Ich kann Verben mit Dativ und Personalpronomen im Dativ benutzen.",
      "Ich kann auf eine Einladung schriftlich antworten."
    ],
    "vocabulary": [
      {
        "word": "das Geschenk",
        "forms": "die Geschenke",
        "english": "present",
        "example": "Ich habe ein Geschenk für dich."
      },
      {
        "word": "schenken",
        "forms": "schenkt – hat geschenkt",
        "english": "to give (as a present)",
        "example": "Ich schenke meiner Mutter Blumen."
      },
      {
        "word": "gratulieren",
        "forms": "gratuliert – hat gratuliert",
        "english": "to congratulate",
        "example": "Wir gratulieren dir zum Geburtstag!"
      },
      {
        "word": "die Einladung",
        "forms": "die Einladungen",
        "english": "invitation",
        "example": "Danke für die Einladung!"
      },
      {
        "word": "einladen",
        "forms": "lädt ein – hat eingeladen",
        "english": "to invite",
        "example": "Ich lade dich zu meiner Party ein."
      },
      {
        "word": "die Hochzeit",
        "forms": "die Hochzeiten",
        "english": "wedding",
        "example": "Die Hochzeit ist im Juni."
      },
      {
        "word": "der Gast",
        "forms": "die Gäste",
        "english": "guest",
        "example": "Wir erwarten dreißig Gäste."
      },
      {
        "word": "gefallen",
        "forms": "gefällt – hat gefallen",
        "english": "to please, to like",
        "example": "Das Geschenk gefällt mir sehr."
      },
      {
        "word": "gehören",
        "forms": "gehört – hat gehört",
        "english": "to belong to",
        "example": "Wem gehört die Tasche?"
      },
      {
        "word": "helfen",
        "forms": "hilft – hat geholfen",
        "english": "to help",
        "example": "Kannst du mir beim Kochen helfen?"
      },
      {
        "word": "danken",
        "forms": "dankt – hat gedankt",
        "english": "to thank",
        "example": "Ich danke Ihnen für Ihre Hilfe."
      },
      {
        "word": "das Fest",
        "forms": "die Feste",
        "english": "celebration, festival",
        "example": "Ramadan und Weihnachten sind wichtige Feste."
      }
    ],
    "grammar": {
      "explanation": "<p>Some verbs always take the <b>Dativ</b>: <b>helfen, danken, gefallen, gehören, gratulieren, passen, schmecken, antworten</b>. Others have two objects: a person in Dativ and a thing in Akkusativ: <b>geben, schenken, zeigen, bringen, erklären, schicken</b>.</p><ul><li>Ich schenke <b>meinem Vater</b> (Dat.) <b>ein Buch</b> (Akk.).</li><li>Order: if both are nouns, Dativ before Akkusativ. If the Akkusativ is a pronoun, it comes first: Ich schenke <b>es ihm</b>.</li></ul><p>Personal pronouns in Dativ: mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen.</p>",
      "table": {
        "headers": [
          "Nominativ",
          "Akkusativ",
          "Dativ"
        ],
        "rows": [
          [
            "ich",
            "mich",
            "mir"
          ],
          [
            "du",
            "dich",
            "dir"
          ],
          [
            "er",
            "ihn",
            "ihm"
          ],
          [
            "sie",
            "sie",
            "ihr"
          ],
          [
            "es",
            "es",
            "ihm"
          ],
          [
            "wir",
            "uns",
            "uns"
          ],
          [
            "ihr",
            "euch",
            "euch"
          ],
          [
            "sie/Sie",
            "sie/Sie",
            "ihnen/Ihnen"
          ]
        ]
      },
      "examples": [
        {
          "german": "Das Kleid gefällt mir sehr gut.",
          "english": "I really like the dress."
        },
        {
          "german": "Ich helfe dir beim Umzug.",
          "english": "I will help you with the move."
        },
        {
          "german": "Wem gehört das Handy? – Es gehört ihm.",
          "english": "Whose phone is it? – It is his."
        },
        {
          "german": "Wir schenken unserer Lehrerin einen Blumenstrauß.",
          "english": "We give our teacher a bouquet."
        },
        {
          "german": "Kannst du ihr die Einladung zeigen?",
          "english": "Can you show her the invitation?"
        }
      ],
      "exercises": [
        {
          "sentence": "Kannst du ___ helfen? (ich)",
          "answers": [
            "mir"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Geschenk gefällt ___ sehr. (er)",
          "answers": [
            "ihm"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir gratulieren ___ zur Hochzeit! (du)",
          "answers": [
            "dir"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich danke ___ für die Einladung. (Sie, formal)",
          "answers": [
            "Ihnen"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Jacke gehört ___. (sie, Singular)",
          "answers": [
            "ihr"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich schenke mein___ Bruder eine Uhr.",
          "answers": [
            "em"
          ],
          "hint": "Dativ masculine"
        }
      ]
    },
    "listening": {
      "title": "Eine Geburtstagsüberraschung",
      "text": "Nächsten Freitag hat meine Kollegin Julia Geburtstag. Sie wird dreißig, und wir planen eine Überraschung im Büro. Unser Chef hilft uns und bezahlt den Kuchen. Ich habe allen Kollegen eine E-Mail geschickt, aber Julia weiß natürlich nichts. Wir möchten ihr einen Gutschein für einen Kochkurs schenken, weil sie gern kocht. Jeder gibt zehn Euro. Martin bringt Blumen mit, und Leyla dekoriert den Konferenzraum. Um zehn Uhr rufen wir Julia in den Raum und singen ihr ein Lied. Ich hoffe, die Überraschung gefällt ihr!",
      "questions": [
        {
          "prompt": "Wie alt wird Julia?",
          "options": [
            "zwanzig",
            "dreißig",
            "vierzig"
          ],
          "answer": 1
        },
        {
          "prompt": "Wer bezahlt den Kuchen?",
          "options": [
            "der Chef",
            "Martin",
            "jeder Kollege"
          ],
          "answer": 0
        },
        {
          "prompt": "Was schenken die Kollegen Julia?",
          "options": [
            "Blumen",
            "einen Gutschein für einen Kochkurs",
            "ein Kochbuch"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie viel Geld gibt jeder?",
          "options": [
            "fünf Euro",
            "zehn Euro",
            "zwanzig Euro"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Einladung zur Hochzeit",
      "examPart": "Goethe A2 · Lesen Teil 3 (E-Mail)",
      "textType": "Einladung",
      "text": "Liebe Freunde, wir heiraten! Am Samstag, dem 14. Juni, sagen wir im Rathaus „Ja“. Danach möchten wir mit euch feiern: ab 15 Uhr im Garten von Jonas’ Eltern in Freising. Bitte sagt uns bis zum 1. Mai, ob ihr kommen könnt. Wir haben schon fast alles für unsere Wohnung. Deshalb wünschen wir uns keine Geschenke, sondern einen kleinen Beitrag für unsere Hochzeitsreise nach Portugal. Wenn ihr uns eine Freude machen wollt, bringt gute Laune und Tanzschuhe mit! Für Gäste, die übernachten wollen, haben wir im Hotel Post Zimmer reserviert. Sagt uns einfach Bescheid. Wir freuen uns auf euch! Eure Marie und Jonas",
      "questions": [
        {
          "prompt": "Wo ist die Feier?",
          "options": [
            "im Rathaus",
            "im Garten von Jonas’ Eltern",
            "im Hotel Post"
          ],
          "answer": 1
        },
        {
          "prompt": "Bis wann soll man antworten?",
          "options": [
            "bis zum 1. Mai",
            "bis zum 14. Juni",
            "bis Samstag"
          ],
          "answer": 0
        },
        {
          "prompt": "Was wünschen sich Marie und Jonas?",
          "options": [
            "Möbel für die Wohnung",
            "Geld für die Hochzeitsreise",
            "Tanzschuhe"
          ],
          "answer": 1
        },
        {
          "prompt": "Was haben sie für die Gäste gemacht?",
          "options": [
            "Hotelzimmer reserviert",
            "einen Bus bestellt",
            "Geschenke gekauft"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Du bist zu einer Hochzeit eingeladen, aber du kannst nicht kommen. Schreib eine Antwort.",
      "points": [
        "Danke für die Einladung.",
        "Gratuliere dem Paar.",
        "Erkläre, warum du nicht kommen kannst (weil …).",
        "Was schenkst du dem Paar?"
      ],
      "wordRange": {
        "min": 60,
        "max": 90
      },
      "checklist": [
        {
          "label": "Dank / danke",
          "pattern": "\\bdank"
        },
        {
          "label": "gratulieren / Glückwunsch",
          "pattern": "(gratulier|glückwunsch)"
        },
        {
          "label": "weil-Satz",
          "pattern": "\\bweil\\b"
        },
        {
          "label": "Dativ-Pronomen (euch/dir/Ihnen …)",
          "pattern": "\\b(euch|dir|ihnen|ihm|ihr)\\b"
        },
        {
          "label": "schenken / Geschenk",
          "pattern": "schenk"
        }
      ],
      "phrases": [
        "Liebe Anna, lieber Max,",
        "vielen Dank für die Einladung!",
        "Herzlichen Glückwunsch zur Hochzeit!",
        "Leider kann ich nicht kommen, weil …",
        "Ich schicke euch …",
        "Ich wünsche euch …"
      ],
      "modelText": "Liebe Anna, lieber Max,\n\nvielen Dank für die schöne Einladung! Herzlichen Glückwunsch zu eurer Hochzeit – ich freue mich so sehr für euch.\n\nLeider kann ich am 14. Juni nicht kommen, weil ich an diesem Wochenende eine wichtige Prüfung habe. Das tut mir wirklich leid.\n\nIch schicke euch ein kleines Geschenk mit der Post: einen Gutschein für ein Abendessen. Ich hoffe, er gefällt euch. Ich wünsche euch einen wunderschönen Tag und alles Gute für die Zukunft!\n\nViele liebe Grüße\nAhmed"
    },
    "dialogue": {
      "title": "Was schenken wir?",
      "situation": "Two siblings choose a present for their father.",
      "lines": [
        {
          "speaker": "Lara",
          "german": "Papa hat bald Geburtstag. Was {schenken} wir ihm?",
          "english": "Dad's birthday is soon. What shall we give him?"
        },
        {
          "speaker": "Jan",
          "german": "Vielleicht ein Buch? Krimis gefallen {ihm} doch.",
          "english": "Maybe a book? He likes crime novels."
        },
        {
          "speaker": "Lara",
          "german": "Ein Buch haben wir {ihm} letztes Jahr geschenkt.",
          "english": "We gave him a book last year."
        },
        {
          "speaker": "Jan",
          "german": "Stimmt. Und ein Konzertticket? Er {hört} gern Jazz.",
          "english": "True. And a concert ticket? He likes listening to jazz."
        },
        {
          "speaker": "Lara",
          "german": "Gute Idee! Mama kann {uns} sagen, wann er Zeit hat.",
          "english": "Good idea! Mum can tell us when he has time."
        },
        {
          "speaker": "Jan",
          "german": "Ich rufe {ihr} heute Abend an. Nein – ich rufe sie an!",
          "english": "I will call her tonight. No – I will call her! (anrufen + Akk.)"
        },
        {
          "speaker": "Lara",
          "german": "Haha, ja, „anrufen“ braucht den {Akkusativ}.",
          "english": "Haha, yes, anrufen needs the accusative."
        },
        {
          "speaker": "Jan",
          "german": "Okay. Ich kaufe die Tickets, und du {hilfst} mir mit der Karte.",
          "english": "Okay. I buy the tickets and you help me with the card."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 3 (etwas gemeinsam planen)",
      "task": "Eure Kollegin hat Geburtstag. Plant zusammen ein Geschenk: Was schenkt ihr ihr?",
      "points": [
        "Was gefällt ihr?",
        "Was schenken wir ihr?",
        "Wie viel Geld gibt jeder?",
        "Wer kauft das Geschenk?"
      ],
      "phrases": [
        "Ihr gefällt …",
        "Wir könnten ihr … schenken.",
        "Das gefällt ihr bestimmt.",
        "Ich kann es ihr morgen geben."
      ],
      "modelAnswer": "Nächste Woche hat Anna Geburtstag. Was schenken wir ihr? Ich weiß, dass ihr Pflanzen sehr gut gefallen. Wir könnten ihr eine schöne Orchidee für ihr Büro schenken. Oder wir schenken ihr einen Gutschein für das neue Café, sie trinkt doch so gern Kaffee. Ich finde den Gutschein besser. Jeder gibt fünf Euro. Ich kaufe den Gutschein, und du schreibst die Karte. Am Freitag gratulieren wir ihr alle zusammen."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Das Essen schmeckt ___ (wir).",
          "options": [
            "uns",
            "euch",
            "ihnen"
          ],
          "answer": 0
        },
        {
          "prompt": "Ich antworte ___ (er) morgen.",
          "options": [
            "ihn",
            "ihm",
            "er"
          ],
          "answer": 1
        },
        {
          "prompt": "Wem gehört der Schlüssel? – Er gehört ___ (ich).",
          "options": [
            "mich",
            "mir",
            "mein"
          ],
          "answer": 1
        },
        {
          "prompt": "Wir schenken ___ ein Fahrrad. (die Tochter)",
          "options": [
            "der Tochter",
            "die Tochter",
            "den Tochter"
          ],
          "answer": 0
        },
        {
          "prompt": "„Kannst du ___ das Foto zeigen?“ (sie, Pl.)",
          "options": [
            "sie",
            "ihnen",
            "ihr"
          ],
          "answer": 1
        }
      ],
      "mixed": [
        {
          "prompt": "Was sagt man zum Geburtstag?",
          "options": [
            "Alles Gute!",
            "Gute Besserung!",
            "Guten Appetit!"
          ],
          "answer": 0
        },
        {
          "prompt": "„Die Gäste“ sind …",
          "options": [
            "Leute, die eingeladen sind",
            "die Gastgeber",
            "Kellner"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was macht Leyla?",
          "options": [
            "Sie kauft Blumen.",
            "Sie dekoriert den Raum.",
            "Sie backt den Kuchen."
          ],
          "answer": 1
        },
        {
          "prompt": "Welches Verb braucht den Dativ?",
          "options": [
            "besuchen",
            "helfen",
            "sehen"
          ],
          "answer": 1
        },
        {
          "prompt": "Ergänze: „Ich lade dich zu meiner Party ___.“",
          "options": [
            "an",
            "ein",
            "mit"
          ],
          "answer": 1
        }
      ]
    }
  },
  {
    "id": "a21-11",
    "level": "a21",
    "number": 11,
    "title": "Stadt oder Land?",
    "theme": "Wetter, Natur & Vergleiche",
    "grammarTopic": "Komparativ und Superlativ",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Natur und Wetter",
    "examFocus": "Goethe A2 · Hören Teil 1 (Ansagen und Durchsagen)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Orte, Wetter und Lebensformen miteinander vergleichen.",
      "Ich kann Komparativ und Superlativ bilden, auch unregelmäßige Formen.",
      "Ich kann einen einfachen Wetterbericht verstehen."
    ],
    "vocabulary": [
      {
        "word": "das Klima",
        "forms": "",
        "english": "climate",
        "example": "Das Klima in München ist kälter als in Jeddah."
      },
      {
        "word": "die Temperatur",
        "forms": "die Temperaturen",
        "english": "temperature",
        "example": "Die Temperatur steigt auf dreißig Grad."
      },
      {
        "word": "das Gewitter",
        "forms": "die Gewitter",
        "english": "thunderstorm",
        "example": "Am Nachmittag gab es ein starkes Gewitter."
      },
      {
        "word": "der Schnee",
        "forms": "",
        "english": "snow",
        "example": "Im Winter liegt in den Alpen viel Schnee."
      },
      {
        "word": "die Wolke",
        "forms": "die Wolken",
        "english": "cloud",
        "example": "Heute ist der Himmel voller Wolken."
      },
      {
        "word": "sonnig",
        "forms": "",
        "english": "sunny",
        "example": "Morgen wird es sonnig und warm."
      },
      {
        "word": "feucht",
        "forms": "",
        "english": "humid",
        "example": "Im Sommer ist es in Jeddah sehr feucht."
      },
      {
        "word": "die Landschaft",
        "forms": "die Landschaften",
        "english": "landscape",
        "example": "Die Landschaft in Bayern ist wunderschön."
      },
      {
        "word": "das Dorf",
        "forms": "die Dörfer",
        "english": "village",
        "example": "Meine Großeltern leben in einem kleinen Dorf."
      },
      {
        "word": "der Lärm",
        "forms": "",
        "english": "noise",
        "example": "In der Großstadt gibt es viel Lärm."
      },
      {
        "word": "ruhig",
        "forms": "",
        "english": "quiet",
        "example": "Auf dem Land ist es ruhiger."
      },
      {
        "word": "vergleichen",
        "forms": "vergleicht – hat verglichen",
        "english": "to compare",
        "example": "Vergleich mal die Preise!"
      }
    ],
    "grammar": {
      "explanation": "<p><b>Komparativ</b>: adjective + <b>-er</b> + <b>als</b>: Berlin ist größ<b>er als</b> München. Equal: <b>so</b> groß <b>wie</b>.</p><p><b>Superlativ</b>: <b>am</b> + adjective + <b>-sten</b>: Die Zugspitze ist am höchsten. Before a noun it takes adjective endings: der höch<b>ste</b> Berg, die schön<b>ste</b> Stadt.</p><ul><li>Short adjectives often get an umlaut: alt → älter → am ältesten, warm → wärmer, groß → größer, jung → jünger.</li><li>Ending in -t, -d, -s, -z, -ß: add <b>-esten</b>: am kältesten, am heißesten.</li><li>Irregular: gut – besser – am besten · viel – mehr – am meisten · gern – lieber – am liebsten · hoch – höher – am höchsten · nah – näher – am nächsten.</li></ul>",
      "table": {
        "headers": [
          "Positiv",
          "Komparativ",
          "Superlativ"
        ],
        "rows": [
          [
            "klein",
            "kleiner",
            "am kleinsten"
          ],
          [
            "warm",
            "wärmer",
            "am wärmsten"
          ],
          [
            "kalt",
            "kälter",
            "am kältesten"
          ],
          [
            "teuer",
            "teurer",
            "am teuersten"
          ],
          [
            "gut",
            "besser",
            "am besten"
          ],
          [
            "viel",
            "mehr",
            "am meisten"
          ],
          [
            "gern",
            "lieber",
            "am liebsten"
          ],
          [
            "hoch",
            "höher",
            "am höchsten"
          ]
        ]
      },
      "examples": [
        {
          "german": "Im Juli ist es wärmer als im April.",
          "english": "It is warmer in July than in April."
        },
        {
          "german": "Das Leben auf dem Land ist ruhiger als in der Stadt.",
          "english": "Life in the country is quieter than in the city."
        },
        {
          "german": "München ist nicht so groß wie Berlin.",
          "english": "Munich is not as big as Berlin."
        },
        {
          "german": "Die Zugspitze ist der höchste Berg Deutschlands.",
          "english": "The Zugspitze is Germany's highest mountain."
        },
        {
          "german": "Ich fahre am liebsten mit dem Fahrrad.",
          "english": "I like cycling best."
        }
      ],
      "exercises": [
        {
          "sentence": "Heute ist es ___ als gestern. (kalt)",
          "answers": [
            "kälter"
          ],
          "hint": ""
        },
        {
          "sentence": "Mein Bruder ist zwei Jahre ___ als ich. (alt)",
          "answers": [
            "älter"
          ],
          "hint": ""
        },
        {
          "sentence": "Im Sommer schwimme ich ___. (gern, Superlativ)",
          "answers": [
            "am liebsten"
          ],
          "hint": ""
        },
        {
          "sentence": "Der Zug ist schneller ___ der Bus.",
          "answers": [
            "als"
          ],
          "hint": ""
        },
        {
          "sentence": "Das ist die ___ Stadt in Europa. (schön, Superlativ)",
          "answers": [
            "schönste"
          ],
          "hint": ""
        },
        {
          "sentence": "Tee trinke ich gern, aber Kaffee trinke ich ___. (gern, Komparativ)",
          "answers": [
            "lieber"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Wetterbericht und Meinung",
      "text": "Und nun das Wetter für Bayern. Morgen wird es wärmer als heute, mit Temperaturen bis vierundzwanzig Grad. Am Vormittag ist es meist sonnig. Am Nachmittag kommen von Westen Wolken, und in den Alpen gibt es am Abend Gewitter. Am Wochenende wird es wieder kühler und regnerisch. Und jetzt unsere Umfrage: Wo leben Sie lieber, in der Stadt oder auf dem Land? Herr Berger sagt: Ich lebe am liebsten auf dem Land. Da ist es ruhiger und die Luft ist besser. Frau Lindner meint: Für mich ist die Stadt besser, weil die Wege kürzer sind und es mehr Kultur gibt.",
      "questions": [
        {
          "prompt": "Wie warm wird es morgen?",
          "options": [
            "bis zu vierzehn Grad",
            "bis zu vierundzwanzig Grad",
            "bis zu vierunddreißig Grad"
          ],
          "answer": 1
        },
        {
          "prompt": "Wo gibt es am Abend Gewitter?",
          "options": [
            "in München",
            "in den Alpen",
            "im Norden"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie wird das Wetter am Wochenende?",
          "options": [
            "heißer",
            "kühler und regnerisch",
            "sonnig"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum lebt Frau Lindner lieber in der Stadt?",
          "options": [
            "Die Luft ist besser.",
            "Die Wege sind kürzer und es gibt mehr Kultur.",
            "Es ist ruhiger."
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Leben auf dem Land – die bessere Wahl?",
      "examPart": "Goethe A2 · Lesen Teil 1 (Zeitungstext)",
      "textType": "Zeitungsartikel",
      "text": "Immer mehr junge Familien ziehen von der Stadt aufs Land. Der wichtigste Grund: Die Mieten sind dort viel niedriger als in München oder Frankfurt. Auf dem Land ist die Luft sauberer und es ist ruhiger. Die Kinder haben mehr Platz zum Spielen. Aber das Leben auf dem Land hat auch Nachteile. Der Weg zur Arbeit ist oft länger, und man braucht fast immer ein Auto. Busse fahren selten, besonders am Wochenende. Auch Ärzte und Geschäfte sind weiter weg. „Am schönsten ist es hier im Frühling“, sagt Familie Huber aus dem Allgäu. „Im Winter ist es allerdings härter: Es gibt mehr Schnee als in der Stadt, und es wird früher dunkel.“",
      "questions": [
        {
          "prompt": "Warum ziehen viele Familien aufs Land?",
          "options": [
            "weil die Mieten niedriger sind",
            "weil es dort mehr Arbeit gibt",
            "weil die Busse besser fahren"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist ein Nachteil auf dem Land?",
          "options": [
            "die schlechte Luft",
            "der lange Weg zur Arbeit",
            "der Lärm"
          ],
          "answer": 1
        },
        {
          "prompt": "Wann ist es laut Familie Huber am schönsten?",
          "options": [
            "im Winter",
            "im Frühling",
            "im Herbst"
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist im Winter auf dem Land anders?",
          "options": [
            "Es gibt mehr Schnee.",
            "Es ist wärmer.",
            "Es wird später dunkel."
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Vergleiche deine Heimatstadt mit deiner Stadt in Deutschland.",
      "points": [
        "Wie ist das Wetter / das Klima?",
        "Was ist größer, teurer, schöner?",
        "Was gefällt dir am besten?",
        "Wo möchtest du lieber leben – und warum?"
      ],
      "wordRange": {
        "min": 70,
        "max": 110
      },
      "checklist": [
        {
          "label": "Komparativ + als",
          "pattern": "\\b\\w+er als\\b"
        },
        {
          "label": "so … wie",
          "pattern": "\\bso\\s+\\S+\\s+wie\\b"
        },
        {
          "label": "Superlativ am …sten",
          "pattern": "\\bam\\s+\\w+(sten|ten)\\b"
        },
        {
          "label": "lieber / am liebsten",
          "pattern": "\\b(lieber|liebsten)\\b"
        },
        {
          "label": "Wetter",
          "pattern": "\\b(wetter|klima|warm|kalt|heiß|regen|sonn)"
        }
      ],
      "phrases": [
        "In … ist es viel wärmer als in …",
        "… ist nicht so … wie …",
        "Am besten gefällt mir …",
        "Ich lebe lieber in …, weil …",
        "Ein Vorteil ist …"
      ],
      "modelText": "Ich komme aus Jeddah und wohne jetzt in München. Das Klima ist ganz anders: In Jeddah ist es viel heißer und feuchter als in München. Im Winter ist es hier manchmal minus zehn Grad – das war für mich am Anfang am schwierigsten! München ist nicht so groß wie Jeddah, aber es ist grüner und ruhiger. Die Mieten in München sind leider viel teurer. Am besten gefällt mir in München der Englische Garten und die Nähe zu den Alpen. Im Moment lebe ich lieber hier, weil ich hier studiert habe und arbeiten möchte. Aber das Meer in Jeddah vermisse ich sehr."
    },
    "dialogue": {
      "title": "Welche Wohnung?",
      "situation": "A couple compares two flats.",
      "lines": [
        {
          "speaker": "Eva",
          "german": "Die Wohnung in der Stadt ist {kleiner}, aber sie ist zentral.",
          "english": "The flat in the city is smaller, but it is central."
        },
        {
          "speaker": "Tim",
          "german": "Ja, aber sie ist auch viel {teurer} als die Wohnung im Dorf.",
          "english": "Yes, but it is also much more expensive than the flat in the village."
        },
        {
          "speaker": "Eva",
          "german": "Im Dorf ist es {ruhiger}, das stimmt.",
          "english": "It is quieter in the village, that is true."
        },
        {
          "speaker": "Tim",
          "german": "Und der Garten! Der Garten ist {am} schönsten.",
          "english": "And the garden! The garden is the nicest."
        },
        {
          "speaker": "Eva",
          "german": "Aber ich brauche {länger} zur Arbeit – fast eine Stunde.",
          "english": "But I need longer to get to work – almost an hour."
        },
        {
          "speaker": "Tim",
          "german": "Mit dem Zug ist es nicht so schlimm {wie} mit dem Auto.",
          "english": "By train it is not as bad as by car."
        },
        {
          "speaker": "Eva",
          "german": "Hm. Was gefällt dir {besser}?",
          "english": "Hmm. Which do you like better?"
        },
        {
          "speaker": "Tim",
          "german": "Ich wohne {lieber} auf dem Land. Und du?",
          "english": "I prefer living in the country. And you?"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 2 (über sich erzählen)",
      "task": "Vergleich deine Heimatstadt mit dem Ort, wo du jetzt wohnst.",
      "points": [
        "Wo ist es wärmer oder kälter?",
        "Wo ist es größer oder lauter?",
        "Was gefällt dir am besten?",
        "Wo möchtest du am liebsten leben?"
      ],
      "phrases": [
        "In … ist es wärmer als in …",
        "… ist genauso … wie …",
        "Am besten gefällt mir …",
        "Am liebsten möchte ich …"
      ],
      "modelAnswer": "Meine Heimatstadt Valencia ist viel wärmer als München. Im Sommer ist es dort oft fast vierzig Grad heiß, in München sind es meistens nur fünfundzwanzig Grad. Dafür ist der Winter in München viel kälter, und manchmal schneit es. München ist ruhiger und grüner als Valencia. Am besten gefällt mir hier, dass man überall mit dem Fahrrad fahren kann. Am meisten vermisse ich das Meer. Am liebsten möchte ich in einer Stadt am Meer in Europa wohnen."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ein Auto ist schneller ___ ein Fahrrad.",
          "options": [
            "wie",
            "als",
            "so"
          ],
          "answer": 1
        },
        {
          "prompt": "Komparativ von „gut“:",
          "options": [
            "guter",
            "besser",
            "am besten"
          ],
          "answer": 1
        },
        {
          "prompt": "Mein Handy ist so teuer ___ deins.",
          "options": [
            "als",
            "wie",
            "von"
          ],
          "answer": 1
        },
        {
          "prompt": "Superlativ von „viel“:",
          "options": [
            "am vielsten",
            "am meisten",
            "am mehrsten"
          ],
          "answer": 1
        },
        {
          "prompt": "Das ist der ___ Tag des Jahres. (heiß)",
          "options": [
            "heißeste",
            "heißste",
            "heißer"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Bei einem Gewitter gibt es …",
          "options": [
            "Blitz und Donner",
            "nur Sonne",
            "Schnee"
          ],
          "answer": 0
        },
        {
          "prompt": "Gegenteil von „ruhig“:",
          "options": [
            "laut",
            "feucht",
            "kalt"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wo lebt Herr Berger am liebsten?",
          "options": [
            "in der Stadt",
            "auf dem Land",
            "am Meer"
          ],
          "answer": 1
        },
        {
          "prompt": "„das Dorf“ – Plural:",
          "options": [
            "die Dorfe",
            "die Dörfer",
            "die Dörfen"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie ist das Wetter, wenn es „feucht“ ist?",
          "options": [
            "Die Luft ist nass.",
            "Es ist sehr trocken.",
            "Es schneit."
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a21-12",
    "level": "a21",
    "number": 12,
    "title": "Online & vernetzt",
    "theme": "Medien & Kommunikation",
    "grammarTopic": "Nebensätze mit wenn + deshalb",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Medien und Kommunikation",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": true,
    "objectives": [
      "Ich kann über meine Mediennutzung sprechen.",
      "Ich kann Bedingungen mit wenn und Folgen mit deshalb ausdrücken.",
      "Ich kann kurz und begründet meine Meinung in einem Forum schreiben."
    ],
    "vocabulary": [
      {
        "word": "das Handy",
        "forms": "die Handys",
        "english": "mobile phone",
        "example": "Mein Handy ist schon wieder leer."
      },
      {
        "word": "die Nachricht",
        "forms": "die Nachrichten",
        "english": "message, news",
        "example": "Ich schicke dir eine Nachricht."
      },
      {
        "word": "herunterladen",
        "forms": "lädt herunter – hat heruntergeladen",
        "english": "to download",
        "example": "Du kannst die App kostenlos herunterladen."
      },
      {
        "word": "das Passwort",
        "forms": "die Passwörter",
        "english": "password",
        "example": "Ich habe mein Passwort vergessen."
      },
      {
        "word": "der Bildschirm",
        "forms": "die Bildschirme",
        "english": "screen",
        "example": "Ich sitze zu lange vor dem Bildschirm."
      },
      {
        "word": "das Netz",
        "forms": "die Netze",
        "english": "network, internet",
        "example": "Hier habe ich kein Netz."
      },
      {
        "word": "aufladen",
        "forms": "lädt auf – hat aufgeladen",
        "english": "to charge",
        "example": "Ich muss mein Handy aufladen."
      },
      {
        "word": "die Zeitung",
        "forms": "die Zeitungen",
        "english": "newspaper",
        "example": "Mein Vater liest jeden Morgen die Zeitung."
      },
      {
        "word": "teilen",
        "forms": "teilt – hat geteilt",
        "english": "to share",
        "example": "Sie hat das Video mit allen geteilt."
      },
      {
        "word": "erreichbar",
        "forms": "",
        "english": "reachable",
        "example": "Am Wochenende bin ich nicht erreichbar."
      },
      {
        "word": "süchtig",
        "forms": "",
        "english": "addicted",
        "example": "Manche Jugendliche sind handysüchtig."
      },
      {
        "word": "die Sendung",
        "forms": "die Sendungen",
        "english": "TV programme",
        "example": "Die Sendung beginnt um acht."
      }
    ],
    "grammar": {
      "explanation": "<p><b>wenn</b> = if / whenever. It starts a Nebensatz, so the verb goes to the end: <b>Wenn</b> ich Zeit <b>habe</b>, lese ich die Nachrichten.</p><ul><li>If the wenn-clause comes first, the main clause starts with its verb: Wenn es regnet, <b>bleibe</b> ich zu Hause.</li><li><b>deshalb</b> (= that is why) is different: it links two main clauses and counts as position 1, so the verb follows directly: Mein Akku ist leer, <b>deshalb kann</b> ich nicht anrufen.</li></ul><p>Compare: weil + reason (verb at the end) ↔ deshalb + consequence (verb in position 2).</p>",
      "table": {
        "headers": [
          "Typ",
          "Beispiel",
          "Verb"
        ],
        "rows": [
          [
            "wenn (Nebensatz)",
            "…, wenn ich Zeit habe.",
            "am Ende"
          ],
          [
            "wenn zuerst",
            "Wenn ich Zeit habe, rufe ich dich an.",
            "Hauptsatz: Verb zuerst"
          ],
          [
            "weil (Nebensatz)",
            "…, weil mein Akku leer ist.",
            "am Ende"
          ],
          [
            "deshalb (Hauptsatz)",
            "…, deshalb kann ich nicht anrufen.",
            "Position 2"
          ]
        ]
      },
      "examples": [
        {
          "german": "Wenn ich kein Netz habe, schreibe ich später.",
          "english": "If I have no signal, I will write later."
        },
        {
          "german": "Ich rufe dich an, wenn ich zu Hause bin.",
          "english": "I will call you when I am home."
        },
        {
          "german": "Mein Akku ist leer, deshalb antworte ich nicht.",
          "english": "My battery is dead, that is why I am not answering."
        },
        {
          "german": "Wenn du Fragen hast, schreib mir eine Nachricht.",
          "english": "If you have questions, send me a message."
        },
        {
          "german": "Ich habe das Passwort vergessen, deshalb kann ich mich nicht einloggen.",
          "english": "I forgot the password, so I cannot log in."
        }
      ],
      "exercises": [
        {
          "sentence": "Wenn ich müde ___, gehe ich schlafen. (sein)",
          "answers": [
            "bin"
          ],
          "hint": ""
        },
        {
          "sentence": "Wenn es regnet, ___ ich zu Hause. (bleiben)",
          "answers": [
            "bleibe"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich bin krank, deshalb ___ ich nicht. (kommen)",
          "answers": [
            "komme"
          ],
          "hint": ""
        },
        {
          "sentence": "Schreib mir, ___ du angekommen bist.",
          "answers": [
            "wenn"
          ],
          "hint": ""
        },
        {
          "sentence": "Das WLAN funktioniert nicht, ___ arbeite ich im Café.",
          "answers": [
            "deshalb"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich lade das Handy auf, wenn der Akku leer ___. (sein)",
          "answers": [
            "ist"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Wie viel Handy ist zu viel?",
      "text": "Eine Studie sagt: Junge Menschen in Deutschland sind jeden Tag fast vier Stunden am Handy. Die meisten nutzen Messenger und soziale Netzwerke. Wir haben drei Personen gefragt. Lina ist siebzehn: Wenn ich morgens aufwache, schaue ich zuerst aufs Handy. Ich weiß, das ist nicht gut. Herr Wolf ist fünfzig: Ich lese die Nachrichten lieber in der Zeitung. Online gibt es zu viel Werbung, deshalb nutze ich das Internet nur für E-Mails. Frau Demir ist Lehrerin: In meiner Klasse müssen die Schüler das Handy in eine Box legen. Wenn sie das Handy nicht sehen, können sie besser lernen.",
      "questions": [
        {
          "prompt": "Wie lange sind junge Menschen pro Tag am Handy?",
          "options": [
            "etwa zwei Stunden",
            "fast vier Stunden",
            "mehr als sechs Stunden"
          ],
          "answer": 1
        },
        {
          "prompt": "Was macht Lina zuerst am Morgen?",
          "options": [
            "Sie frühstückt.",
            "Sie schaut aufs Handy.",
            "Sie liest die Zeitung."
          ],
          "answer": 1
        },
        {
          "prompt": "Warum nutzt Herr Wolf das Internet wenig?",
          "options": [
            "Es ist zu teuer.",
            "Es gibt zu viel Werbung.",
            "Er hat kein Handy."
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist die Regel in Frau Demirs Klasse?",
          "options": [
            "Die Handys kommen in eine Box.",
            "Die Schüler dürfen nur Musik hören.",
            "Handys sind erlaubt."
          ],
          "answer": 0
        }
      ]
    },
    "reading": {
      "title": "Digitale Pause – eine Woche ohne Handy",
      "examPart": "Goethe A2 · Lesen Teil 1 (Zeitungstext)",
      "textType": "Erfahrungsbericht",
      "text": "Die Schülerin Lea, 17, hat ein Experiment gemacht: eine Woche ohne Smartphone. „Am ersten Tag war es schlimm“, erzählt sie. „Wenn ich mich gelangweilt habe, wollte ich sofort meine Nachrichten lesen.“ Ihre Freunde konnten sie nur über das Festnetz anrufen. Deshalb hat sie viele Termine verpasst. Aber nach drei Tagen wurde es besser. Sie hat wieder Bücher gelesen und ist mehr spazieren gegangen. „Ich habe besser geschlafen, weil der Bildschirm abends nicht mehr geleuchtet hat.“ Am Ende der Woche war sie froh, ihr Handy zurückzubekommen. Trotzdem will sie jetzt jeden Sonntag offline sein. „Wenn man ständig online ist, verpasst man das echte Leben.“",
      "questions": [
        {
          "prompt": "Lea fand den ersten Tag ohne Handy einfach.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Lea hat ohne Handy einige Termine verpasst.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Lea hat in dieser Woche schlechter geschlafen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Lea will jetzt einmal pro Woche offline sein.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Schreib deine Meinung in einem Forum: Wie wichtig ist das Handy für dich?",
      "points": [
        "Wie lange nutzt du das Handy pro Tag?",
        "Wofür nutzt du es?",
        "Was ist positiv, was negativ?",
        "Hast du Tipps gegen zu viel Bildschirmzeit?"
      ],
      "wordRange": {
        "min": 70,
        "max": 110
      },
      "checklist": [
        {
          "label": "wenn-Satz",
          "pattern": "\\bwenn\\b"
        },
        {
          "label": "deshalb + Verb",
          "pattern": "\\bdeshalb\\s+\\w+"
        },
        {
          "label": "weil-Satz",
          "pattern": "\\bweil\\b"
        },
        {
          "label": "Meinung (Ich finde / meiner Meinung nach)",
          "pattern": "(ich finde|meiner meinung|ich glaube|ich denke)"
        },
        {
          "label": "Tipp (man sollte / man kann)",
          "pattern": "\\bman (sollte|kann|muss)\\b"
        }
      ],
      "phrases": [
        "Ich nutze mein Handy ungefähr … Stunden pro Tag.",
        "Wenn ich …, dann …",
        "Ein Vorteil ist, dass …",
        "Ein Nachteil ist, dass …",
        "Meiner Meinung nach …",
        "Mein Tipp: Wenn …, …"
      ],
      "modelText": "Ich nutze mein Handy ungefähr drei Stunden pro Tag. Meistens schreibe ich Nachrichten mit meiner Familie, weil sie nicht in Deutschland wohnt. Außerdem lerne ich mit Apps Deutsch. Ein Vorteil ist, dass ich immer erreichbar bin. Ein Nachteil ist, dass ich abends zu lange vor dem Bildschirm sitze, deshalb schlafe ich manchmal schlecht. Meiner Meinung nach ist das Handy sehr praktisch, aber man muss aufpassen. Mein Tipp: Wenn man ins Bett geht, sollte man das Handy in die Küche legen. Man kann auch eine Bildschirmzeit-App benutzen."
    },
    "dialogue": {
      "title": "Technischer Notfall",
      "situation": "A student asks a friend for help with a phone problem.",
      "lines": [
        {
          "speaker": "Omar",
          "german": "Kannst du mir helfen? Mein Handy {funktioniert} nicht mehr.",
          "english": "Can you help me? My phone does not work any more."
        },
        {
          "speaker": "Clara",
          "german": "Was ist denn {los}?",
          "english": "What is wrong?"
        },
        {
          "speaker": "Omar",
          "german": "Wenn ich die App öffne, {ist} der Bildschirm schwarz.",
          "english": "When I open the app, the screen is black."
        },
        {
          "speaker": "Clara",
          "german": "Hast du das neue Update {heruntergeladen}?",
          "english": "Have you downloaded the new update?"
        },
        {
          "speaker": "Omar",
          "german": "Nein. Ich habe kein WLAN zu Hause, {deshalb} warte ich immer.",
          "english": "No. I do not have Wi-Fi at home, so I always wait."
        },
        {
          "speaker": "Clara",
          "german": "Dann mach es hier. Wenn das Update fertig {ist}, startest du das Handy neu.",
          "english": "Then do it here. When the update is finished, restart the phone."
        },
        {
          "speaker": "Omar",
          "german": "Okay. Oh nein, ich habe das {Passwort} vergessen!",
          "english": "Okay. Oh no, I have forgotten the password!"
        },
        {
          "speaker": "Clara",
          "german": "Kein Problem – das WLAN-Passwort steht auf dem {Zettel} da.",
          "english": "No problem – the Wi-Fi password is on that note."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe A2 · Sprechen Teil 1 (Fragen zur Person)",
      "task": "Erzähl, wie du Handy und Internet benutzt. Verwende wenn und deshalb.",
      "points": [
        "Wofür benutzt du dein Handy?",
        "Wie viele Stunden bist du online?",
        "Was machst du, wenn das Internet nicht funktioniert?",
        "Was ist ein Problem?"
      ],
      "phrases": [
        "Ich benutze mein Handy vor allem für …",
        "Wenn ich Zeit habe, …",
        "…, deshalb …",
        "Ein Problem ist, dass …"
      ],
      "modelAnswer": "Ich benutze mein Handy vor allem für Nachrichten an meine Familie in der Türkei. Wenn ich im Zug sitze, lerne ich mit einer App Deutsch. Ich bin wahrscheinlich vier Stunden am Tag online, deshalb möchte ich weniger am Bildschirm sein. Wenn das Internet nicht funktioniert, lese ich ein Buch oder gehe spazieren. Ein Problem ist, dass man abends oft zu lange im Netz surft. Deshalb lege ich das Handy jetzt um zehn Uhr weg."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Wenn ich Zeit habe, ___ ich dich.",
          "options": [
            "besuche",
            "ich besuche",
            "besuchen"
          ],
          "answer": 0
        },
        {
          "prompt": "Es ist spät, deshalb ___ ich nach Hause.",
          "options": [
            "gehe",
            "ich gehe",
            "gehen"
          ],
          "answer": 0
        },
        {
          "prompt": "Ich komme mit, wenn ich nicht arbeiten ___.",
          "options": [
            "muss",
            "müssen",
            "musst"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Satz ist richtig?",
          "options": [
            "Deshalb ich bleibe hier.",
            "Deshalb bleibe ich hier.",
            "Deshalb hier bleibe ich."
          ],
          "answer": 1
        },
        {
          "prompt": "„Ich rufe an, ___ ich ankomme.“",
          "options": [
            "wenn",
            "deshalb",
            "dass"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„Ich habe kein Netz“ bedeutet …",
          "options": [
            "Ich habe keinen Empfang.",
            "Ich habe keinen Akku.",
            "Ich habe kein Handy."
          ],
          "answer": 0
        },
        {
          "prompt": "„aufladen“ – was lädt man auf?",
          "options": [
            "den Akku",
            "das Passwort",
            "die Zeitung"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wo liest Herr Wolf die Nachrichten?",
          "options": [
            "im Handy",
            "in der Zeitung",
            "im Fernsehen"
          ],
          "answer": 1
        },
        {
          "prompt": "Was bedeutet „erreichbar“?",
          "options": [
            "Man kann die Person kontaktieren.",
            "Man ist reich.",
            "Man ist müde."
          ],
          "answer": 0
        },
        {
          "prompt": "„das Passwort“ – Plural:",
          "options": [
            "die Passworte",
            "die Passwörter",
            "die Passwörte"
          ],
          "answer": 1
        }
      ]
    }
  }
];
