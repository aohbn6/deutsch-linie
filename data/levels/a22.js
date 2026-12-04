/**
 * Level A2.2 — 12 sessions.
 * Schema: see docs/CONTENT.md. Validate with `npm run validate`.
 */
export default [
  {
    "id": "a22-1",
    "level": "a22",
    "number": 1,
    "title": "Lernen fürs Leben",
    "theme": "Schule, Ausbildung & Kurse",
    "grammarTopic": "Verben mit Präpositionen · worauf? – darauf",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Schule und Ausbildung",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann über Ausbildung, Kurse und Prüfungen sprechen.",
      "Ich kann Verben mit festen Präpositionen und wo(r)-/da(r)-Wörter benutzen.",
      "Ich kann mich schriftlich nach einem Kurs erkundigen."
    ],
    "vocabulary": [
      {
        "word": "die Ausbildung",
        "forms": "die Ausbildungen",
        "english": "vocational training",
        "example": "Sie macht eine Ausbildung als Mechatronikerin."
      },
      {
        "word": "das Zeugnis",
        "forms": "die Zeugnisse",
        "english": "school report, certificate",
        "example": "Ich brauche eine Kopie von meinem Zeugnis."
      },
      {
        "word": "die Prüfung",
        "forms": "die Prüfungen",
        "english": "exam",
        "example": "Die Prüfung findet im März statt."
      },
      {
        "word": "sich vorbereiten auf",
        "forms": "bereitet sich vor – hat sich vorbereitet",
        "english": "to prepare for",
        "example": "Ich bereite mich auf die B1-Prüfung vor."
      },
      {
        "word": "teilnehmen an",
        "forms": "nimmt teil – hat teilgenommen",
        "english": "to take part in",
        "example": "Er nimmt an einem Integrationskurs teil."
      },
      {
        "word": "sich kümmern um",
        "forms": "kümmert sich – hat sich gekümmert",
        "english": "to take care of",
        "example": "Wer kümmert sich um die Anmeldung?"
      },
      {
        "word": "warten auf",
        "forms": "wartet – hat gewartet",
        "english": "to wait for",
        "example": "Ich warte auf das Ergebnis."
      },
      {
        "word": "sprechen über",
        "forms": "spricht – hat gesprochen",
        "english": "to talk about",
        "example": "Wir sprechen über unsere Pläne."
      },
      {
        "word": "der Abschluss",
        "forms": "die Abschlüsse",
        "english": "degree, qualification",
        "example": "Mein Abschluss wird in Deutschland anerkannt."
      },
      {
        "word": "die Anerkennung",
        "forms": "die Anerkennungen",
        "english": "recognition",
        "example": "Die Anerkennung hat drei Monate gedauert."
      },
      {
        "word": "das Fach",
        "forms": "die Fächer",
        "english": "subject",
        "example": "Mathe war mein Lieblingsfach."
      },
      {
        "word": "bestehen",
        "forms": "besteht – hat bestanden",
        "english": "to pass (an exam)",
        "example": "Ich habe die Prüfung bestanden!"
      }
    ],
    "grammar": {
      "explanation": "<p>Many verbs have a <b>fixed preposition</b> – learn them as one unit: warten <b>auf</b> + Akk, sich interessieren <b>für</b> + Akk, sprechen <b>über</b> + Akk, teilnehmen <b>an</b> + Dat, sich kümmern <b>um</b> + Akk, träumen <b>von</b> + Dat, Angst haben <b>vor</b> + Dat.</p><ul><li>Asking about a <b>thing</b>: <b>wo(r) + Präposition</b>: <b>Worauf</b> wartest du? <b>Wofür</b> interessierst du dich? (add r before a vowel: wo<b>r</b>an, wo<b>r</b>über)</li><li>Answering with a pronoun for a thing: <b>da(r) + Präposition</b>: Ich warte <b>darauf</b>. Ich interessiere mich <b>dafür</b>.</li><li>For <b>people</b> use preposition + pronoun: <b>Auf wen</b> wartest du? – <b>Auf ihn</b>.</li></ul>",
      "table": {
        "headers": [
          "Verb + Präposition",
          "Frage (Sache)",
          "Antwort (Sache)",
          "Person"
        ],
        "rows": [
          [
            "warten auf + Akk",
            "Worauf?",
            "darauf",
            "auf wen? – auf ihn"
          ],
          [
            "sich interessieren für + Akk",
            "Wofür?",
            "dafür",
            "für wen? – für sie"
          ],
          [
            "sprechen über + Akk",
            "Worüber?",
            "darüber",
            "über wen? – über ihn"
          ],
          [
            "teilnehmen an + Dat",
            "Woran?",
            "daran",
            "—"
          ],
          [
            "träumen von + Dat",
            "Wovon?",
            "davon",
            "von wem? – von ihr"
          ],
          [
            "Angst haben vor + Dat",
            "Wovor?",
            "davor",
            "vor wem? – vor ihm"
          ]
        ]
      },
      "examples": [
        {
          "german": "Worauf freust du dich? – Auf die Ferien. Ich freue mich sehr darauf.",
          "english": "What are you looking forward to? – The holidays. I am really looking forward to them."
        },
        {
          "german": "Ich bereite mich auf die Prüfung vor.",
          "english": "I am preparing for the exam."
        },
        {
          "german": "Hast du an dem Workshop teilgenommen? – Ja, daran habe ich teilgenommen.",
          "english": "Did you take part in the workshop? – Yes, I took part in it."
        },
        {
          "german": "Über wen sprecht ihr? – Über den neuen Lehrer.",
          "english": "Who are you talking about? – About the new teacher."
        },
        {
          "german": "Wovon träumst du? – Von einem eigenen Haus.",
          "english": "What do you dream of? – Of a house of my own."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich warte ___ den Bus.",
          "answers": [
            "auf"
          ],
          "hint": ""
        },
        {
          "sentence": "___ interessierst du dich? – Für Technik.",
          "answers": [
            "Wofür",
            "wofür"
          ],
          "hint": ""
        },
        {
          "sentence": "Er nimmt ___ einem Deutschkurs teil.",
          "answers": [
            "an"
          ],
          "hint": ""
        },
        {
          "sentence": "Hast du Angst vor der Prüfung? – Nein, ich habe keine Angst ___.",
          "answers": [
            "davor"
          ],
          "hint": ""
        },
        {
          "sentence": "___ sprecht ihr? – Über das Wetter.",
          "answers": [
            "Worüber",
            "worüber"
          ],
          "hint": ""
        },
        {
          "sentence": "Wer kümmert sich ___ die Kinder?",
          "answers": [
            "um"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Mein Weg zur Ausbildung",
      "text": "Mein Name ist Kofi und ich komme aus Ghana. Seit zwei Jahren lebe ich in Stuttgart. Am Anfang habe ich an einem Integrationskurs teilgenommen und die B1-Prüfung bestanden. Danach habe ich lange über meine Zukunft nachgedacht. In Ghana hatte ich schon als Elektriker gearbeitet, aber ich hatte kein Zeugnis. Deshalb habe ich mich für eine Ausbildung entschieden. Jetzt mache ich eine Ausbildung zum Elektroniker. Drei Tage pro Woche arbeite ich im Betrieb, zwei Tage gehe ich in die Berufsschule. Am schwierigsten ist die Fachsprache. Ich bereite mich jeden Abend auf den Unterricht vor. Mein Chef kümmert sich sehr gut um uns Azubis.",
      "questions": [
        {
          "prompt": "Woher kommt Kofi?",
          "options": [
            "aus Nigeria",
            "aus Ghana",
            "aus Kenia"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum hat er sich für eine Ausbildung entschieden?",
          "options": [
            "Er hatte kein Zeugnis als Elektriker.",
            "Er wollte studieren.",
            "Sein Chef wollte das."
          ],
          "answer": 0
        },
        {
          "prompt": "Wie viele Tage pro Woche geht er in die Berufsschule?",
          "options": [
            "zwei",
            "drei",
            "fünf"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist für Kofi am schwierigsten?",
          "options": [
            "die Arbeit im Betrieb",
            "die Fachsprache",
            "der Chef"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib eine E-Mail an eine Sprachschule. Du möchtest an einem Prüfungsvorbereitungskurs teilnehmen.",
      "points": [
        "Stell dich vor und nenne dein Niveau.",
        "Auf welche Prüfung bereitest du dich vor?",
        "Frag nach Terminen, Preis und Material.",
        "Frag, ob es einen Einstufungstest gibt."
      ],
      "wordRange": {
        "min": 70,
        "max": 100
      },
      "checklist": [
        {
          "label": "formelle Anrede",
          "pattern": "^\\s*sehr geehrte"
        },
        {
          "label": "teilnehmen an",
          "pattern": "teilnehmen|teilzunehmen"
        },
        {
          "label": "sich vorbereiten auf",
          "pattern": "vorbereit"
        },
        {
          "label": "Frage nach Preis",
          "pattern": "(kostet|preis|gebühr)"
        },
        {
          "label": "Gruß",
          "pattern": "mit freundlichen grüßen"
        }
      ],
      "phrases": [
        "Sehr geehrte Damen und Herren,",
        "ich möchte gern an Ihrem … teilnehmen.",
        "Ich bereite mich auf … vor.",
        "Wann beginnt der nächste Kurs?",
        "Wie viel kostet der Kurs?",
        "Gibt es einen Einstufungstest?",
        "Mit freundlichen Grüßen"
      ],
      "modelText": "Sehr geehrte Damen und Herren,\n\nmein Name ist Ahmed Balabid und ich lerne seit zwei Jahren Deutsch. Mein Niveau ist A2. Ich möchte gern an Ihrem Kurs zur Prüfungsvorbereitung teilnehmen, weil ich mich auf die B1-Prüfung im Frühling vorbereite.\n\nWann beginnt der nächste Abendkurs? Wie viel kostet der Kurs, und ist das Material im Preis enthalten? Außerdem möchte ich wissen, ob es einen Einstufungstest gibt.\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "Nach der Prüfung",
      "situation": "Two classmates talk after their exam.",
      "lines": [
        {
          "speaker": "Selin",
          "german": "Endlich vorbei! Wie lange hast du dich {auf} die Prüfung vorbereitet?",
          "english": "Finally over! How long did you prepare for the exam?"
        },
        {
          "speaker": "Pedro",
          "german": "Drei Wochen. Ich hatte große Angst {vor} dem Hörteil.",
          "english": "Three weeks. I was really scared of the listening part."
        },
        {
          "speaker": "Selin",
          "german": "Ich auch! {Worüber} hast du im Sprechteil gesprochen?",
          "english": "Me too! What did you talk about in the speaking part?"
        },
        {
          "speaker": "Pedro",
          "german": "Über Hobbys. Ich interessiere mich für Fotografie, also habe ich {darüber} gesprochen.",
          "english": "About hobbies. I am interested in photography, so I talked about that."
        },
        {
          "speaker": "Selin",
          "german": "Gut! Und jetzt müssen wir {auf} die Ergebnisse warten.",
          "english": "Good! And now we have to wait for the results."
        },
        {
          "speaker": "Pedro",
          "german": "Ja, sechs Wochen. Ich denke lieber nicht {daran}.",
          "english": "Yes, six weeks. I would rather not think about it."
        },
        {
          "speaker": "Selin",
          "german": "Genau. Lass uns {über} etwas anderes sprechen – Pizza?",
          "english": "Exactly. Let us talk about something else – pizza?"
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich freue mich ___ das Wochenende.",
          "options": [
            "auf",
            "über",
            "für"
          ],
          "answer": 0
        },
        {
          "prompt": "___ wartest du? – Auf meine Freundin.",
          "options": [
            "Worauf",
            "Auf wen",
            "Darauf"
          ],
          "answer": 1
        },
        {
          "prompt": "Er träumt ___ einer Weltreise.",
          "options": [
            "von",
            "über",
            "auf"
          ],
          "answer": 0
        },
        {
          "prompt": "Interessierst du dich für Politik? – Ja, ich interessiere mich sehr ___.",
          "options": [
            "dafür",
            "für sie",
            "wofür"
          ],
          "answer": 0
        },
        {
          "prompt": "„teilnehmen“ braucht …",
          "options": [
            "an + Dativ",
            "auf + Akkusativ",
            "für + Akkusativ"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Eine Prüfung „bestehen“ bedeutet …",
          "options": [
            "sie schaffen",
            "sie wiederholen",
            "sie anmelden"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist ein „Azubi“?",
          "options": [
            "eine Person in der Ausbildung",
            "ein Lehrer",
            "ein Chef"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wo lebt Kofi?",
          "options": [
            "in München",
            "in Stuttgart",
            "in Köln"
          ],
          "answer": 1
        },
        {
          "prompt": "„das Fach“ – Plural:",
          "options": [
            "die Fache",
            "die Fächer",
            "die Fächen"
          ],
          "answer": 1
        },
        {
          "prompt": "„die Anerkennung“ eines Abschlusses heißt …",
          "options": [
            "dass er offiziell gilt",
            "dass er schwer ist",
            "dass er teuer ist"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a22-2",
    "level": "a22",
    "number": 2,
    "title": "Familie heute",
    "theme": "Beziehungen & Familienformen",
    "grammarTopic": "Der Genitiv",
    "cefr": "A2/B1",
    "grammarFocus": "productive",
    "domain": "Familie und Beziehungen",
    "examFocus": "Goethe A2 · Sprechen Teil 2 (über sich erzählen)",
    "checkpoint": false,
    "objectives": [
      "Ich kann meine Familie und Verwandtschaftsbeziehungen beschreiben.",
      "Ich kann Besitz und Zugehörigkeit mit dem Genitiv ausdrücken.",
      "Ich kann einen kurzen Blogbeitrag über meine Familie schreiben."
    ],
    "vocabulary": [
      {
        "word": "die Beziehung",
        "forms": "die Beziehungen",
        "english": "relationship",
        "example": "Sie haben eine gute Beziehung."
      },
      {
        "word": "verheiratet",
        "forms": "",
        "english": "married",
        "example": "Meine Eltern sind seit dreißig Jahren verheiratet."
      },
      {
        "word": "geschieden",
        "forms": "",
        "english": "divorced",
        "example": "Sein Onkel ist geschieden."
      },
      {
        "word": "die Schwiegermutter",
        "forms": "die Schwiegermütter",
        "english": "mother-in-law",
        "example": "Meine Schwiegermutter kocht fantastisch."
      },
      {
        "word": "der Enkel",
        "forms": "die Enkel",
        "english": "grandson",
        "example": "Die Großeltern spielen mit ihrem Enkel."
      },
      {
        "word": "die Alleinerziehende",
        "forms": "die Alleinerziehenden",
        "english": "single parent (f)",
        "example": "Als Alleinerziehende hat sie wenig Zeit."
      },
      {
        "word": "die Verwandten",
        "forms": "Pl.",
        "english": "relatives",
        "example": "Am Wochenende besuchen uns die Verwandten."
      },
      {
        "word": "sich verstehen",
        "forms": "versteht sich – hat sich verstanden",
        "english": "to get on",
        "example": "Ich verstehe mich gut mit meinem Bruder."
      },
      {
        "word": "sich streiten",
        "forms": "streitet sich – hat sich gestritten",
        "english": "to argue",
        "example": "Die Geschwister streiten sich oft."
      },
      {
        "word": "die Erziehung",
        "forms": "",
        "english": "upbringing",
        "example": "Die Erziehung der Kinder ist nicht leicht."
      },
      {
        "word": "die Geburt",
        "forms": "die Geburten",
        "english": "birth",
        "example": "Nach der Geburt bleibt er zu Hause."
      },
      {
        "word": "die Elternzeit",
        "forms": "",
        "english": "parental leave",
        "example": "Mein Kollege nimmt zwei Monate Elternzeit."
      }
    ],
    "grammar": {
      "explanation": "<p>The <b>Genitiv</b> shows possession or belonging – like English <i>of</i> or <i>'s</i>. It is common in writing; in speech people often use <b>von + Dativ</b>.</p><ul><li>Masculine and neuter: <b>des</b> + noun <b>-(e)s</b>: das Auto <b>des</b> Vater<b>s</b>, die Farbe <b>des</b> Haus<b>es</b>.</li><li>Feminine and plural: <b>der</b>, no change to the noun: das Zimmer <b>der</b> Tochter, die Spielsachen <b>der</b> Kinder.</li><li>Indefinite: <b>eines</b> Mannes, <b>einer</b> Frau. Possessives: mein<b>es</b> Bruders, mein<b>er</b> Schwester.</li><li>Names: just add <b>-s</b>: Annas Mann, Ahmeds Familie (no apostrophe!).</li><li>Question word: <b>Wessen</b> Buch ist das?</li></ul>",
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
            "bestimmt",
            "des Vaters",
            "der Mutter",
            "des Kindes",
            "der Eltern"
          ],
          [
            "unbestimmt",
            "eines Mannes",
            "einer Frau",
            "eines Babys",
            "—"
          ],
          [
            "Possessiv",
            "meines Bruders",
            "meiner Schwester",
            "meines Kindes",
            "meiner Großeltern"
          ]
        ]
      },
      "examples": [
        {
          "german": "Das ist das Haus meiner Großeltern.",
          "english": "That is my grandparents' house."
        },
        {
          "german": "Der Name des Babys ist Mia.",
          "english": "The baby's name is Mia."
        },
        {
          "german": "Wessen Jacke ist das? – Das ist Toms Jacke.",
          "english": "Whose jacket is that? – That is Tom's jacket."
        },
        {
          "german": "Die Hochzeit meines Bruders war wunderschön.",
          "english": "My brother's wedding was beautiful."
        },
        {
          "german": "Am Ende des Tages sind alle müde.",
          "english": "At the end of the day everyone is tired."
        }
      ],
      "exercises": [
        {
          "sentence": "Das ist das Auto ___ Vaters.",
          "answers": [
            "des"
          ],
          "hint": ""
        },
        {
          "sentence": "Der Geburtstag ___ Mutter ist im Mai.",
          "answers": [
            "der"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich kenne den Namen des Lehrer___ nicht.",
          "answers": [
            "s"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Zimmer meine___ Schwester ist groß.",
          "answers": [
            "r"
          ],
          "hint": "feminine → meiner"
        },
        {
          "sentence": "___ Handy ist das? – Saras.",
          "answers": [
            "Wessen",
            "wessen"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Spielsachen ___ Kinder liegen überall.",
          "answers": [
            "der"
          ],
          "hint": "plural"
        }
      ]
    },
    "listening": {
      "title": "Familienformen in Deutschland",
      "text": "Die Familie in Deutschland hat sich verändert. Früher war die typische Familie Vater, Mutter und zwei Kinder. Heute gibt es viele verschiedene Familienformen. Etwa jede fünfte Familie ist eine Familie mit nur einem Elternteil, meistens mit der Mutter. Es gibt auch viele Patchworkfamilien: Die Kinder des neuen Partners leben mit den Kindern der Frau zusammen. Immer mehr Väter nehmen nach der Geburt eines Kindes Elternzeit. Der Staat zahlt in dieser Zeit Elterngeld. Die Rolle der Großeltern ist auch wichtig. Viele Großeltern kümmern sich einmal pro Woche um ihre Enkel.",
      "questions": [
        {
          "prompt": "Wie war die typische Familie früher?",
          "options": [
            "Vater, Mutter, zwei Kinder",
            "nur Mutter und Kind",
            "drei Generationen zusammen"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie viele Familien haben nur einen Elternteil?",
          "options": [
            "etwa jede zehnte",
            "etwa jede fünfte",
            "etwa die Hälfte"
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist eine Patchworkfamilie?",
          "options": [
            "Kinder aus verschiedenen Beziehungen leben zusammen",
            "eine Familie ohne Kinder",
            "eine sehr große Familie"
          ],
          "answer": 0
        },
        {
          "prompt": "Was zahlt der Staat während der Elternzeit?",
          "options": [
            "Kindergeld",
            "Elterngeld",
            "Wohngeld"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Stell deine Familie in einem Blogbeitrag vor.",
      "points": [
        "Wer gehört zu deiner Familie?",
        "Wo leben die Familienmitglieder?",
        "Mit wem verstehst du dich besonders gut?",
        "Was ist typisch für Familien in deinem Heimatland?"
      ],
      "wordRange": {
        "min": 80,
        "max": 120
      },
      "checklist": [
        {
          "label": "Genitiv (des/der/meines/meiner …)",
          "pattern": "\\b(des|meines|meiner|deines|seiner|ihrer)\\b"
        },
        {
          "label": "Name + s (Annas …)",
          "pattern": "\\b[A-ZÄÖÜ][a-zäöü]+s\\s+[A-ZÄÖÜ]"
        },
        {
          "label": "sich verstehen",
          "pattern": "versteh"
        },
        {
          "label": "Familienwörter",
          "pattern": "(eltern|geschwister|bruder|schwester|onkel|tante|großeltern|cousin)"
        },
        {
          "label": "Vergleich mit Heimatland",
          "pattern": "(heimat|in meinem land|bei uns)"
        }
      ],
      "phrases": [
        "Meine Familie ist …",
        "Die Frau meines Bruders …",
        "Mit … verstehe ich mich am besten.",
        "In meinem Heimatland …",
        "Bei uns ist es normal, dass …"
      ],
      "modelText": "Meine Familie ist ziemlich groß. Meine Eltern leben in Jeddah, und ich habe drei Geschwister. Mein älterer Bruder ist mein Geschäftspartner; er wohnt auch in Saudi-Arabien. Die Frau meines Bruders kommt aus Ägypten, und ihre Kinder sprechen schon zwei Sprachen. Meine Schwester studiert Medizin – das war der Traum meiner Mutter! Mit meinem jüngsten Bruder verstehe ich mich am besten, weil wir die gleichen Hobbys haben. Bei uns ist es normal, dass die ganze Familie jeden Freitag zusammen isst. Das vermisse ich in Deutschland am meisten. Hier sehe ich viele Familien nur an Weihnachten zusammen."
    },
    "dialogue": {
      "title": "Das Familienfoto",
      "situation": "A colleague shows a wedding photo.",
      "lines": [
        {
          "speaker": "Paula",
          "german": "Wer ist das auf dem Foto? Ist das die Hochzeit {deines} Bruders?",
          "english": "Who is that in the photo? Is that your brother's wedding?"
        },
        {
          "speaker": "Hamid",
          "german": "Genau. Und das ist die Familie {der} Braut.",
          "english": "Exactly. And that is the bride's family."
        },
        {
          "speaker": "Paula",
          "german": "Und die Frau im grünen Kleid?",
          "english": "And the woman in the green dress?"
        },
        {
          "speaker": "Hamid",
          "german": "Das ist meine Tante, die Schwester {meiner} Mutter.",
          "english": "That is my aunt, my mother's sister."
        },
        {
          "speaker": "Paula",
          "german": "Verstehst du dich gut mit deinen {Verwandten}?",
          "english": "Do you get on well with your relatives?"
        },
        {
          "speaker": "Hamid",
          "german": "Meistens. Nur mein Onkel und ich {streiten} uns oft über Politik.",
          "english": "Mostly. Only my uncle and I often argue about politics."
        },
        {
          "speaker": "Paula",
          "german": "Haha, das kenne ich! {Wessen} Hund ist das da vorne?",
          "english": "Haha, I know that! Whose dog is that at the front?"
        },
        {
          "speaker": "Hamid",
          "german": "Das ist der Hund {des} Fotografen!",
          "english": "That is the photographer's dog!"
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Das ist das Fahrrad ___ Bruders.",
          "options": [
            "meines",
            "meinem",
            "meiner"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Farbe ___ Autos gefällt mir.",
          "options": [
            "des",
            "der",
            "dem"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie heißt das: „Das Buch von Anna“ im Genitiv?",
          "options": [
            "Annas Buch",
            "Anna's Buch",
            "des Annas Buch"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Wohnung ___ Eltern ist alt.",
          "options": [
            "der",
            "des",
            "den"
          ],
          "answer": 0
        },
        {
          "prompt": "„Wessen“ fragt nach …",
          "options": [
            "dem Besitzer",
            "dem Ort",
            "der Zeit"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„geschieden“ bedeutet …",
          "options": [
            "nicht mehr verheiratet",
            "verlobt",
            "verwitwet"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Mutter meiner Frau ist meine …",
          "options": [
            "Schwiegermutter",
            "Großmutter",
            "Tante"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wer kümmert sich oft um die Enkel?",
          "options": [
            "die Großeltern",
            "der Staat",
            "die Nachbarn"
          ],
          "answer": 0
        },
        {
          "prompt": "„sich streiten“ – Perfekt:",
          "options": [
            "hat sich gestreitet",
            "hat sich gestritten",
            "ist sich gestritten"
          ],
          "answer": 1
        },
        {
          "prompt": "„Elternzeit“ nimmt man …",
          "options": [
            "nach der Geburt eines Kindes",
            "im Urlaub",
            "bei Krankheit"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a22-3",
    "level": "a22",
    "number": 3,
    "title": "Auf dem Amt",
    "theme": "Behörden & Formulare",
    "grammarTopic": "Indirekte Fragen mit ob und W-Wörtern",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Ämter und Behörden",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann auf dem Amt höflich um Informationen bitten.",
      "Ich kann indirekte Fragen mit ob und W-Wörtern bilden.",
      "Ich kann eine E-Mail mit Fragen an eine Behörde schreiben."
    ],
    "vocabulary": [
      {
        "word": "das Amt",
        "forms": "die Ämter",
        "english": "public office",
        "example": "Ich muss morgen aufs Amt."
      },
      {
        "word": "die Behörde",
        "forms": "die Behörden",
        "english": "authority",
        "example": "Die Behörde ist nur vormittags geöffnet."
      },
      {
        "word": "das Formular",
        "forms": "die Formulare",
        "english": "form",
        "example": "Füllen Sie bitte dieses Formular aus."
      },
      {
        "word": "ausfüllen",
        "forms": "füllt aus – hat ausgefüllt",
        "english": "to fill in",
        "example": "Ich habe das Formular schon ausgefüllt."
      },
      {
        "word": "die Anmeldung",
        "forms": "die Anmeldungen",
        "english": "registration",
        "example": "Für die Anmeldung brauchen Sie einen Termin."
      },
      {
        "word": "der Antrag",
        "forms": "die Anträge",
        "english": "application",
        "example": "Ich möchte einen Antrag auf Kindergeld stellen."
      },
      {
        "word": "die Unterlagen",
        "forms": "Pl.",
        "english": "documents",
        "example": "Bringen Sie bitte alle Unterlagen mit."
      },
      {
        "word": "die Unterschrift",
        "forms": "die Unterschriften",
        "english": "signature",
        "example": "Hier fehlt noch Ihre Unterschrift."
      },
      {
        "word": "gültig",
        "forms": "",
        "english": "valid",
        "example": "Ist mein Ausweis noch gültig?"
      },
      {
        "word": "die Wartenummer",
        "forms": "die Wartenummern",
        "english": "queue ticket",
        "example": "Ziehen Sie bitte eine Wartenummer."
      },
      {
        "word": "der Wohnsitz",
        "forms": "die Wohnsitze",
        "english": "place of residence",
        "example": "Sie müssen Ihren Wohnsitz anmelden."
      },
      {
        "word": "zuständig",
        "forms": "",
        "english": "responsible",
        "example": "Wer ist dafür zuständig?"
      }
    ],
    "grammar": {
      "explanation": "<p>Polite questions often start with a phrase like <b>Können Sie mir sagen, …? / Wissen Sie, …? / Ich möchte wissen, …</b> The real question becomes a <b>Nebensatz</b>: verb at the end.</p><ul><li>W-question → keep the W-word: Wann öffnet das Amt? → Können Sie mir sagen, <b>wann</b> das Amt <b>öffnet</b>?</li><li>Yes/no question → use <b>ob</b>: Brauche ich einen Termin? → Wissen Sie, <b>ob</b> ich einen Termin <b>brauche</b>?</li><li>Separable verbs join at the end: …, wann der Kurs <b>anfängt</b>. With modals: …, ob ich hier parken <b>darf</b>.</li></ul><p>Note: ob ≠ wenn. <b>ob</b> = whether; <b>wenn</b> = if/when (condition).</p>",
      "table": {
        "headers": [
          "direkte Frage",
          "indirekte Frage"
        ],
        "rows": [
          [
            "Wo ist Zimmer 12?",
            "Können Sie mir sagen, wo Zimmer 12 ist?"
          ],
          [
            "Wie lange dauert das?",
            "Ich möchte wissen, wie lange das dauert."
          ],
          [
            "Ist der Pass gültig?",
            "Wissen Sie, ob der Pass gültig ist?"
          ],
          [
            "Muss ich unterschreiben?",
            "Ich weiß nicht, ob ich unterschreiben muss."
          ],
          [
            "Wann fängt der Termin an?",
            "Weißt du, wann der Termin anfängt?"
          ]
        ]
      },
      "examples": [
        {
          "german": "Können Sie mir sagen, wo ich das Formular bekomme?",
          "english": "Can you tell me where I get the form?"
        },
        {
          "german": "Wissen Sie, ob das Amt am Freitag geöffnet ist?",
          "english": "Do you know whether the office is open on Friday?"
        },
        {
          "german": "Ich möchte wissen, welche Unterlagen ich brauche.",
          "english": "I would like to know which documents I need."
        },
        {
          "german": "Ich bin nicht sicher, ob mein Visum noch gültig ist.",
          "english": "I am not sure whether my visa is still valid."
        },
        {
          "german": "Könnten Sie mir erklären, wie man den Antrag ausfüllt?",
          "english": "Could you explain to me how to fill in the application?"
        }
      ],
      "exercises": [
        {
          "sentence": "Wissen Sie, ___ ich hier richtig bin? (yes/no)",
          "answers": [
            "ob"
          ],
          "hint": ""
        },
        {
          "sentence": "Können Sie mir sagen, wann das Büro ___? (öffnen)",
          "answers": [
            "öffnet"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich möchte wissen, wie viel der Pass ___. (kosten)",
          "answers": [
            "kostet"
          ],
          "hint": ""
        },
        {
          "sentence": "Weißt du, ob wir einen Termin ___? (brauchen)",
          "answers": [
            "brauchen"
          ],
          "hint": ""
        },
        {
          "sentence": "Können Sie mir sagen, wo ich ___ muss? (unterschreiben)",
          "answers": [
            "unterschreiben"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich frage mich, ___ das so lange dauert. (why)",
          "answers": [
            "warum"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Im Bürgerbüro",
      "text": "Herr Novak ist neu in Leipzig und muss seinen Wohnsitz anmelden. Er hat online einen Termin im Bürgerbüro gebucht. Am Eingang fragt er: Können Sie mir sagen, wo ich mich anmelden kann? Die Mitarbeiterin sagt, dass er in den ersten Stock gehen soll, Zimmer 104. Dort zeigt er seinen Pass, seinen Mietvertrag und die Wohnungsgeberbestätigung von seinem Vermieter. Er fragt, ob er auch seine Frau anmelden kann. Das geht nur mit einer Vollmacht. Nach fünfzehn Minuten bekommt er die Meldebescheinigung. Die Anmeldung ist kostenlos. Herr Novak ist froh, dass alles so schnell gegangen ist.",
      "questions": [
        {
          "prompt": "Warum geht Herr Novak ins Bürgerbüro?",
          "options": [
            "Er braucht einen Pass.",
            "Er muss seinen Wohnsitz anmelden.",
            "Er sucht eine Wohnung."
          ],
          "answer": 1
        },
        {
          "prompt": "In welches Zimmer soll er gehen?",
          "options": [
            "Zimmer 14",
            "Zimmer 104",
            "Zimmer 140"
          ],
          "answer": 1
        },
        {
          "prompt": "Was braucht er, um seine Frau anzumelden?",
          "options": [
            "eine Vollmacht",
            "einen neuen Termin",
            "ihren Mietvertrag"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie viel kostet die Anmeldung?",
          "options": [
            "nichts",
            "zehn Euro",
            "fünfzehn Euro"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Du möchtest ein Kindergeld- oder Wohngeldformular abgeben, hast aber Fragen. Schreib eine E-Mail an das Amt.",
      "points": [
        "Warum schreibst du?",
        "Stell mindestens drei höfliche indirekte Fragen.",
        "Frag nach einem Termin.",
        "Bedanke dich."
      ],
      "wordRange": {
        "min": 70,
        "max": 110
      },
      "checklist": [
        {
          "label": "formelle Anrede",
          "pattern": "^\\s*sehr geehrte"
        },
        {
          "label": "indirekte Frage mit ob",
          "pattern": "\\bob\\b"
        },
        {
          "label": "indirekte Frage mit W-Wort",
          "pattern": "(sagen|wissen|mitteilen|erklären),?\\s*(wann|wo|wie|welche|was|warum|wer)"
        },
        {
          "label": "Termin",
          "pattern": "termin"
        },
        {
          "label": "Dank / Gruß",
          "pattern": "(vielen dank|mit freundlichen grüßen)"
        }
      ],
      "phrases": [
        "Sehr geehrte Damen und Herren,",
        "ich habe eine Frage zu meinem Antrag auf …",
        "Können Sie mir bitte sagen, welche Unterlagen …",
        "Ich möchte wissen, ob …",
        "Könnten Sie mir mitteilen, wann …",
        "Vielen Dank im Voraus.",
        "Mit freundlichen Grüßen"
      ],
      "modelText": "Sehr geehrte Damen und Herren,\n\nich möchte einen Antrag auf Wohngeld stellen und habe dazu einige Fragen.\n\nKönnen Sie mir bitte sagen, welche Unterlagen ich mitbringen muss? Außerdem möchte ich wissen, ob ich das Formular auch online ausfüllen kann. Und könnten Sie mir mitteilen, wie lange die Bearbeitung ungefähr dauert?\n\nIch würde gern einen Termin vereinbaren. Am besten passt es mir dienstags oder donnerstags am Vormittag.\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "An der Information",
      "situation": "A visitor asks for help at the town hall information desk.",
      "lines": [
        {
          "speaker": "Besucherin",
          "german": "Entschuldigung, können Sie mir sagen, {wo} ich einen neuen Pass beantrage?",
          "english": "Excuse me, can you tell me where I apply for a new passport?"
        },
        {
          "speaker": "Mitarbeiter",
          "german": "Im Erdgeschoss, Schalter drei. Haben Sie einen {Termin}?",
          "english": "On the ground floor, counter three. Do you have an appointment?"
        },
        {
          "speaker": "Besucherin",
          "german": "Nein. Wissen Sie, {ob} ich auch ohne Termin kommen kann?",
          "english": "No. Do you know whether I can come without an appointment?"
        },
        {
          "speaker": "Mitarbeiter",
          "german": "Heute leider nicht. Aber Sie können online einen Termin {buchen}.",
          "english": "Not today, unfortunately. But you can book an appointment online."
        },
        {
          "speaker": "Besucherin",
          "german": "Und können Sie mir sagen, welche {Unterlagen} ich brauche?",
          "english": "And can you tell me which documents I need?"
        },
        {
          "speaker": "Mitarbeiter",
          "german": "Ihren alten Pass, ein biometrisches {Foto} und die Gebühr.",
          "english": "Your old passport, a biometric photo and the fee."
        },
        {
          "speaker": "Besucherin",
          "german": "Ich möchte noch wissen, wie lange es {dauert}.",
          "english": "I would also like to know how long it takes."
        },
        {
          "speaker": "Mitarbeiter",
          "german": "Ungefähr vier {Wochen}.",
          "english": "About four weeks."
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Wissen Sie, ___ der Bus schon weg ist?",
          "options": [
            "ob",
            "wenn",
            "dass"
          ],
          "answer": 0
        },
        {
          "prompt": "Können Sie mir sagen, wo der Bahnhof ___?",
          "options": [
            "ist",
            "sein",
            "ist er"
          ],
          "answer": 0
        },
        {
          "prompt": "Indirekte Frage von „Wann kommt der Zug an?“:",
          "options": [
            "…, wann kommt der Zug an?",
            "…, wann der Zug ankommt?",
            "…, ob der Zug ankommt wann?"
          ],
          "answer": 1
        },
        {
          "prompt": "Ich weiß nicht, ob ich morgen kommen ___.",
          "options": [
            "kann",
            "können",
            "kannst"
          ],
          "answer": 0
        },
        {
          "prompt": "Welches Wort leitet eine Ja/Nein-Frage indirekt ein?",
          "options": [
            "ob",
            "was",
            "dass"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Ein „Formular“ muss man …",
          "options": [
            "ausfüllen",
            "anrufen",
            "kochen"
          ],
          "answer": 0
        },
        {
          "prompt": "„gültig“ bedeutet …",
          "options": [
            "valid",
            "free",
            "expensive"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was hat Herr Novak vom Vermieter?",
          "options": [
            "die Wohnungsgeberbestätigung",
            "die Vollmacht",
            "den Pass"
          ],
          "answer": 0
        },
        {
          "prompt": "„die Unterschrift“ macht man mit …",
          "options": [
            "einem Stift",
            "einem Stempel",
            "einem Foto"
          ],
          "answer": 0
        },
        {
          "prompt": "„Wer ist dafür zuständig?“ fragt nach …",
          "options": [
            "der verantwortlichen Person",
            "dem Preis",
            "der Öffnungszeit"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a22-4",
    "level": "a22",
    "number": 4,
    "title": "Wohnung gesucht",
    "theme": "Wohnungssuche & Mietvertrag",
    "grammarTopic": "Relativsätze im Nominativ und Akkusativ",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Wohnen",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Wohnungsanzeigen verstehen und auf eine Anzeige antworten.",
      "Ich kann Personen und Dinge mit Relativsätzen im Nominativ und Akkusativ genauer beschreiben.",
      "Ich kann bei einer Besichtigung gezielt nachfragen."
    ],
    "vocabulary": [
      {
        "word": "die Miete",
        "forms": "die Mieten",
        "english": "rent",
        "example": "Die Miete ist in München sehr hoch."
      },
      {
        "word": "die Kaltmiete",
        "forms": "die Kaltmieten",
        "english": "rent without utilities",
        "example": "Die Kaltmiete beträgt 900 Euro."
      },
      {
        "word": "die Nebenkosten",
        "forms": "Pl.",
        "english": "additional costs, utilities",
        "example": "Die Nebenkosten sind 200 Euro im Monat."
      },
      {
        "word": "die Kaution",
        "forms": "die Kautionen",
        "english": "deposit",
        "example": "Die Kaution sind drei Monatsmieten."
      },
      {
        "word": "der Vermieter",
        "forms": "die Vermieter",
        "english": "landlord",
        "example": "Der Vermieter wohnt im Erdgeschoss."
      },
      {
        "word": "der Mieter",
        "forms": "die Mieter",
        "english": "tenant",
        "example": "Die Mieter treffen sich einmal im Jahr."
      },
      {
        "word": "die Besichtigung",
        "forms": "die Besichtigungen",
        "english": "viewing",
        "example": "Zur Besichtigung kamen zwanzig Leute."
      },
      {
        "word": "möbliert",
        "forms": "",
        "english": "furnished",
        "example": "Ich suche ein möbliertes Zimmer."
      },
      {
        "word": "die WG",
        "forms": "die WGs",
        "english": "shared flat",
        "example": "Ich wohne in einer WG mit drei Studenten."
      },
      {
        "word": "der Mietvertrag",
        "forms": "die Mietverträge",
        "english": "rental contract",
        "example": "Lies den Mietvertrag genau durch!"
      },
      {
        "word": "die Anzeige",
        "forms": "die Anzeigen",
        "english": "advert",
        "example": "Ich habe eine interessante Anzeige gesehen."
      },
      {
        "word": "einziehen",
        "forms": "zieht ein – ist eingezogen",
        "english": "to move in",
        "example": "Wann können wir einziehen?"
      }
    ],
    "grammar": {
      "explanation": "<p>A <b>Relativsatz</b> gives more information about a noun. It starts with a <b>relative pronoun</b> (mostly like der/die/das) and the verb goes to the end. Commas around it!</p><ul><li>The <b>gender and number</b> of the pronoun come from the noun it describes.</li><li>The <b>case</b> comes from its role inside the relative clause: subject → Nominativ, direct object → Akkusativ.</li><li>Die Wohnung, <b>die</b> groß ist, … (die = subject) · Die Wohnung, <b>die</b> ich gesehen habe, … (die = object, Akk.)</li><li>Only masculine changes in Akkusativ: der Vermieter, <b>den</b> ich angerufen habe.</li></ul>",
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
            "Nominativ",
            "der",
            "die",
            "das",
            "die"
          ],
          [
            "Akkusativ",
            "den",
            "die",
            "das",
            "die"
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich suche eine Wohnung, die einen Balkon hat.",
          "english": "I am looking for a flat that has a balcony."
        },
        {
          "german": "Der Vermieter, der sehr nett ist, hat uns die Wohnung gezeigt.",
          "english": "The landlord, who is very nice, showed us the flat."
        },
        {
          "german": "Das Zimmer, das ich besichtigt habe, war zu dunkel.",
          "english": "The room I viewed was too dark."
        },
        {
          "german": "Der Makler, den ich angerufen habe, antwortet nicht.",
          "english": "The estate agent I called is not answering."
        },
        {
          "german": "Die Möbel, die in der Wohnung stehen, kann man kaufen.",
          "english": "You can buy the furniture that is in the flat."
        }
      ],
      "exercises": [
        {
          "sentence": "Das ist der Nachbar, ___ immer laut Musik hört.",
          "answers": [
            "der"
          ],
          "hint": ""
        },
        {
          "sentence": "Das ist der Nachbar, ___ ich gestern getroffen habe.",
          "answers": [
            "den"
          ],
          "hint": "Akkusativ"
        },
        {
          "sentence": "Die Wohnung, ___ wir mieten möchten, ist teuer.",
          "answers": [
            "die"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Haus, ___ am See liegt, ist alt.",
          "answers": [
            "das"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Mieter, ___ hier wohnen, sind sehr freundlich.",
          "answers": [
            "die"
          ],
          "hint": ""
        },
        {
          "sentence": "Wie heißt der Film, ___ du so gut findest?",
          "answers": [
            "den"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Anrufbeantworter: Antwort auf eine Anzeige",
      "text": "Guten Tag, hier spricht Frau Schuster. Sie haben auf meine Anzeige geantwortet, und ich möchte Ihnen noch ein paar Informationen geben. Die Wohnung, die ich vermiete, hat zwei Zimmer, eine Küche und ein Bad mit Fenster. Sie liegt im dritten Stock, und leider gibt es keinen Aufzug. Die Kaltmiete beträgt achthundertfünfzig Euro, plus hundertachtzig Euro Nebenkosten. Die Kaution sind zwei Monatsmieten. Die Küche, die neu ist, können Sie für fünfhundert Euro übernehmen. Die Besichtigung ist am Donnerstag um achtzehn Uhr. Bitte bringen Sie eine Schufa-Auskunft und Ihre letzten drei Gehaltsnachweise mit. Sie können am ersten März einziehen.",
      "questions": [
        {
          "prompt": "In welchem Stock liegt die Wohnung?",
          "options": [
            "im ersten",
            "im zweiten",
            "im dritten"
          ],
          "answer": 2
        },
        {
          "prompt": "Wie hoch ist die Warmmiete insgesamt?",
          "options": [
            "850 Euro",
            "1030 Euro",
            "1180 Euro"
          ],
          "answer": 1
        },
        {
          "prompt": "Was kostet die neue Küche?",
          "options": [
            "nichts",
            "500 Euro",
            "850 Euro"
          ],
          "answer": 1
        },
        {
          "prompt": "Wann ist die Besichtigung?",
          "options": [
            "Donnerstag, 18 Uhr",
            "Dienstag, 8 Uhr",
            "am ersten März"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Schreib eine Antwort auf eine Wohnungsanzeige.",
      "points": [
        "Stell dich vor (Beruf, Alter, Haustiere, Raucher?).",
        "Warum interessiert dich die Wohnung?",
        "Beschreib, was für eine Wohnung du suchst (Relativsätze!).",
        "Frag nach einem Besichtigungstermin."
      ],
      "wordRange": {
        "min": 80,
        "max": 120
      },
      "checklist": [
        {
          "label": "Relativsatz (Komma + der/die/das …)",
          "pattern": ",\\s*(der|die|das|den)\\s"
        },
        {
          "label": "Beruf / Vorstellung",
          "pattern": "(arbeite|beruf|ingenieur|student)"
        },
        {
          "label": "Besichtigung",
          "pattern": "besichtig"
        },
        {
          "label": "Miete / Kaution",
          "pattern": "(miete|kaution|nebenkosten)"
        },
        {
          "label": "Gruß",
          "pattern": "mit freundlichen grüßen"
        }
      ],
      "phrases": [
        "Sehr geehrte Frau …,",
        "mit großem Interesse habe ich Ihre Anzeige gelesen.",
        "Ich bin … Jahre alt und arbeite als …",
        "Ich suche eine Wohnung, die …",
        "Ich bin Nichtraucher und habe keine Haustiere.",
        "Wann wäre eine Besichtigung möglich?"
      ],
      "modelText": "Sehr geehrte Frau Schuster,\n\nmit großem Interesse habe ich Ihre Anzeige für die Zweizimmerwohnung in Schwabing gelesen.\n\nIch bin 28 Jahre alt und arbeite als Ingenieur bei einer Firma, die Flugzeugteile entwickelt. Ich bin Nichtraucher, ruhig und habe keine Haustiere. Ich suche schon lange eine Wohnung, die in der Nähe der U-Bahn liegt und ein helles Arbeitszimmer hat. Ihre Wohnung, die ich auf den Fotos gesehen habe, passt perfekt. Die Miete und die Kaution sind für mich kein Problem.\n\nWann wäre eine Besichtigung möglich? Gehaltsnachweise und eine Schufa-Auskunft kann ich gern mitbringen.\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "Bei der Besichtigung",
      "situation": "A flat hunter visits a flat with the landlord.",
      "lines": [
        {
          "speaker": "Vermieter",
          "german": "Hier ist das Wohnzimmer, {das} nach Süden geht.",
          "english": "Here is the living room, which faces south."
        },
        {
          "speaker": "Interessentin",
          "german": "Sehr hell! Ist die Küche, {die} hier steht, im Preis enthalten?",
          "english": "Very bright! Is the kitchen that is here included in the price?"
        },
        {
          "speaker": "Vermieter",
          "german": "Nein, die Küche gehört dem Mieter, {der} jetzt hier wohnt.",
          "english": "No, the kitchen belongs to the tenant who lives here now."
        },
        {
          "speaker": "Interessentin",
          "german": "Ah, okay. Wie hoch sind die {Nebenkosten}?",
          "english": "Ah, okay. How high are the utilities?"
        },
        {
          "speaker": "Vermieter",
          "german": "Etwa 150 Euro. Heizung und Wasser sind {inklusive}.",
          "english": "About 150 euros. Heating and water are included."
        },
        {
          "speaker": "Interessentin",
          "german": "Und die Kaution?",
          "english": "And the deposit?"
        },
        {
          "speaker": "Vermieter",
          "german": "Drei {Kaltmieten}. Haben Sie noch Fragen?",
          "english": "Three months' basic rent. Do you have any more questions?"
        },
        {
          "speaker": "Interessentin",
          "german": "Ja – der Keller, {den} Sie erwähnt haben: Darf ich ihn sehen?",
          "english": "Yes – the cellar you mentioned: may I see it?"
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Der Mann, ___ dort steht, ist mein Chef.",
          "options": [
            "der",
            "den",
            "die"
          ],
          "answer": 0
        },
        {
          "prompt": "Der Mann, ___ du siehst, ist mein Chef.",
          "options": [
            "der",
            "den",
            "dem"
          ],
          "answer": 1
        },
        {
          "prompt": "Das Auto, ___ ich gekauft habe, ist rot.",
          "options": [
            "das",
            "den",
            "der"
          ],
          "answer": 0
        },
        {
          "prompt": "Wo steht das Verb im Relativsatz?",
          "options": [
            "am Ende",
            "auf Position 2",
            "am Anfang"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Leute, ___ neben uns wohnen, sind laut.",
          "options": [
            "die",
            "der",
            "den"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„Kaltmiete“ ist die Miete …",
          "options": [
            "ohne Nebenkosten",
            "mit Heizung",
            "für den Winter"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist eine „WG“?",
          "options": [
            "Wohngemeinschaft",
            "Wohngeld",
            "Wohngebiet"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was gibt es leider nicht?",
          "options": [
            "einen Balkon",
            "einen Aufzug",
            "ein Fenster im Bad"
          ],
          "answer": 1
        },
        {
          "prompt": "Die „Kaution“ bekommt man …",
          "options": [
            "am Ende des Mietvertrags zurück",
            "nie zurück",
            "jeden Monat"
          ],
          "answer": 0
        },
        {
          "prompt": "„einziehen“ – Perfekt:",
          "options": [
            "hat eingezogen",
            "ist eingezogen",
            "ist eingeziehen"
          ],
          "answer": 1
        }
      ]
    }
  },
  {
    "id": "a22-5",
    "level": "a22",
    "number": 5,
    "title": "Die Bewerbung",
    "theme": "Jobsuche & Vorstellungsgespräch",
    "grammarTopic": "Relativsätze im Dativ und mit Präposition",
    "cefr": "A2/B1",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Goethe B1 · Schreiben Teil 3 (formelle Nachricht)",
    "checkpoint": false,
    "objectives": [
      "Ich kann ein kurzes Bewerbungsanschreiben verfassen.",
      "Ich kann Relativsätze im Dativ und mit Präposition bilden.",
      "Ich kann in einem Vorstellungsgespräch über Stärken und Erfahrung sprechen."
    ],
    "vocabulary": [
      {
        "word": "die Bewerbung",
        "forms": "die Bewerbungen",
        "english": "application",
        "example": "Ich habe zehn Bewerbungen geschrieben."
      },
      {
        "word": "sich bewerben um",
        "forms": "bewirbt sich – hat sich beworben",
        "english": "to apply for",
        "example": "Ich bewerbe mich um die Stelle als Ingenieur."
      },
      {
        "word": "der Lebenslauf",
        "forms": "die Lebensläufe",
        "english": "CV",
        "example": "Mein Lebenslauf ist zwei Seiten lang."
      },
      {
        "word": "das Anschreiben",
        "forms": "die Anschreiben",
        "english": "cover letter",
        "example": "Das Anschreiben ist sehr wichtig."
      },
      {
        "word": "das Vorstellungsgespräch",
        "forms": "die Vorstellungsgespräche",
        "english": "job interview",
        "example": "Morgen habe ich ein Vorstellungsgespräch."
      },
      {
        "word": "die Stärke",
        "forms": "die Stärken",
        "english": "strength",
        "example": "Was sind Ihre Stärken?"
      },
      {
        "word": "die Schwäche",
        "forms": "die Schwächen",
        "english": "weakness",
        "example": "Meine Schwäche ist Ungeduld."
      },
      {
        "word": "die Kenntnisse",
        "forms": "Pl.",
        "english": "knowledge, skills",
        "example": "Ich habe gute Kenntnisse in Python."
      },
      {
        "word": "die Probezeit",
        "forms": "die Probezeiten",
        "english": "probation period",
        "example": "Die Probezeit dauert sechs Monate."
      },
      {
        "word": "der Vertrag",
        "forms": "die Verträge",
        "english": "contract",
        "example": "Der Vertrag ist unbefristet."
      },
      {
        "word": "die Gehaltsvorstellung",
        "forms": "die Gehaltsvorstellungen",
        "english": "salary expectation",
        "example": "Bitte nennen Sie Ihre Gehaltsvorstellung."
      },
      {
        "word": "zuverlässig",
        "forms": "",
        "english": "reliable",
        "example": "Ich bin pünktlich und zuverlässig."
      }
    ],
    "grammar": {
      "explanation": "<p>When the relative pronoun is a <b>Dativ</b> object or follows a <b>preposition</b>, it takes that case.</p><ul><li>Dativ forms: <b>dem</b> (m), <b>der</b> (f), <b>dem</b> (n), <b>denen</b> (Pl!).</li><li>Der Kollege, <b>dem</b> ich helfe, … (helfen + Dativ)</li><li>Preposition + pronoun: the preposition goes first: Die Firma, <b>bei der</b> ich arbeite, … · Das Projekt, <b>an dem</b> ich arbeite, … · Die Stelle, <b>um die</b> ich mich bewerbe, …</li><li>Watch the verb's preposition and its case: sich bewerben <b>um + Akk</b> → um die / um den / um das.</li></ul>",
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
            "Nominativ",
            "der",
            "die",
            "das",
            "die"
          ],
          [
            "Akkusativ",
            "den",
            "die",
            "das",
            "die"
          ],
          [
            "Dativ",
            "dem",
            "der",
            "dem",
            "denen"
          ]
        ]
      },
      "examples": [
        {
          "german": "Die Firma, bei der ich mich beworben habe, sitzt in Hamburg.",
          "english": "The company I applied to is based in Hamburg."
        },
        {
          "german": "Das ist der Kollege, dem ich viel verdanke.",
          "english": "That is the colleague to whom I owe a lot."
        },
        {
          "german": "Die Stelle, um die ich mich bewerbe, ist befristet.",
          "english": "The position I am applying for is temporary."
        },
        {
          "german": "Die Bewerber, denen wir abgesagt haben, bekommen eine E-Mail.",
          "english": "The applicants we have rejected receive an e-mail."
        },
        {
          "german": "Das Projekt, an dem ich arbeite, ist sehr spannend.",
          "english": "The project I am working on is very exciting."
        }
      ],
      "exercises": [
        {
          "sentence": "Das ist die Chefin, ___ ich das Anschreiben geschickt habe.",
          "answers": [
            "der"
          ],
          "hint": "schicken + Dativ (person)"
        },
        {
          "sentence": "Der Kunde, ___ wir helfen, ist zufrieden.",
          "answers": [
            "dem"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Kollegen, mit ___ ich arbeite, sind nett.",
          "answers": [
            "denen"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Firma, ___ der ich ein Praktikum gemacht habe, ist groß.",
          "answers": [
            "bei",
            "in"
          ],
          "hint": ""
        },
        {
          "sentence": "Der Job, um ___ ich mich bewerbe, ist in Berlin.",
          "answers": [
            "den"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Team, mit ___ ich spreche, plant ein neues Projekt.",
          "answers": [
            "dem"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Das Vorstellungsgespräch",
      "text": "Personalleiterin: Herzlich willkommen, Herr Haddad. Erzählen Sie doch bitte etwas über sich. Herr Haddad: Gern. Ich habe in Syrien Maschinenbau studiert und lebe seit vier Jahren in Deutschland. Die Firma, bei der ich zurzeit arbeite, produziert Autoteile. Personalleiterin: Warum möchten Sie wechseln? Herr Haddad: Ich möchte mehr Verantwortung übernehmen. Die Stelle, um die ich mich bei Ihnen bewerbe, ist genau das Richtige für mich. Personalleiterin: Was sind Ihre Stärken? Herr Haddad: Ich bin zuverlässig und arbeite gern im Team. Außerdem habe ich sehr gute Kenntnisse in CAD. Personalleiterin: Und Ihre Schwäche? Herr Haddad: Manchmal bin ich zu perfektionistisch. Personalleiterin: Danke. Wir melden uns bis Ende der Woche bei Ihnen.",
      "questions": [
        {
          "prompt": "Was hat Herr Haddad studiert?",
          "options": [
            "Elektrotechnik",
            "Maschinenbau",
            "Informatik"
          ],
          "answer": 1
        },
        {
          "prompt": "Was produziert seine jetzige Firma?",
          "options": [
            "Autoteile",
            "Flugzeuge",
            "Software"
          ],
          "answer": 0
        },
        {
          "prompt": "Warum möchte er wechseln?",
          "options": [
            "mehr Geld",
            "mehr Verantwortung",
            "kürzerer Arbeitsweg"
          ],
          "answer": 1
        },
        {
          "prompt": "Was nennt er als Schwäche?",
          "options": [
            "Er ist zu perfektionistisch.",
            "Er ist unpünktlich.",
            "Er arbeitet nicht gern im Team."
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Schreib ein kurzes Anschreiben für eine Stelle, die dich interessiert.",
      "points": [
        "Auf welche Stelle bewirbst du dich und wo hast du die Anzeige gesehen?",
        "Deine Ausbildung und Erfahrung",
        "Deine Stärken und Kenntnisse",
        "Wann kannst du anfangen? Bitte um ein Gespräch."
      ],
      "wordRange": {
        "min": 100,
        "max": 150
      },
      "checklist": [
        {
          "label": "Betreff / Bewerbung",
          "pattern": "bewerbung|bewerbe"
        },
        {
          "label": "Relativsatz mit Präposition (bei der / an dem …)",
          "pattern": "\\b(bei|an|mit|in|um|für)\\s+(der|dem|den|denen|die|das)\\s+(ich|wir)\\b"
        },
        {
          "label": "Kenntnisse / Erfahrung",
          "pattern": "(kenntnisse|erfahrung)"
        },
        {
          "label": "Stärken (zuverlässig, teamfähig …)",
          "pattern": "(zuverlässig|teamfähig|selbstständig|flexibel|motiviert)"
        },
        {
          "label": "Bitte um Gespräch",
          "pattern": "(gespräch|einladung)"
        }
      ],
      "phrases": [
        "Bewerbung als …",
        "Sehr geehrte Frau …,",
        "mit großem Interesse habe ich Ihre Stellenanzeige auf … gelesen.",
        "Zurzeit arbeite ich bei einer Firma, die …",
        "Zu meinen Stärken gehören …",
        "Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr."
      ],
      "modelText": "Bewerbung als Berechnungsingenieur (m/w/d)\n\nSehr geehrte Frau Hoffmann,\n\nmit großem Interesse habe ich Ihre Stellenanzeige auf StepStone gelesen. Die Stelle, um die ich mich bewerbe, passt sehr gut zu meinem Profil.\n\nIch habe an der Technischen Universität München Luft- und Raumfahrttechnik studiert. In meiner Masterarbeit, an der ich ein Jahr gearbeitet habe, habe ich Bauteile aus CFK mit FEM-Simulationen berechnet. Ich habe sehr gute Kenntnisse in ANSYS, CATIA und Python.\n\nIch arbeite zuverlässig, strukturiert und gern im Team. Ich kann ab sofort anfangen.\n\nÜber eine Einladung zu einem persönlichen Gespräch freue ich mich sehr.\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "Am Telefon: Einladung",
      "situation": "A company calls an applicant to invite her to an interview.",
      "lines": [
        {
          "speaker": "Herr Lang",
          "german": "Guten Tag, Frau Rossi. Hier ist Lang von der Firma Technova. Sie haben sich {um} die Stelle als Projektassistentin beworben.",
          "english": "Hello, Ms Rossi. This is Lang from Technova. You applied for the position as project assistant."
        },
        {
          "speaker": "Frau Rossi",
          "german": "Ja, richtig! Schön, dass Sie {anrufen}.",
          "english": "Yes, that is right! Nice of you to call."
        },
        {
          "speaker": "Herr Lang",
          "german": "Wir möchten Sie gern zu einem {Vorstellungsgespräch} einladen.",
          "english": "We would like to invite you to a job interview."
        },
        {
          "speaker": "Frau Rossi",
          "german": "Sehr gern! Wann {passt} es Ihnen?",
          "english": "With pleasure! When suits you?"
        },
        {
          "speaker": "Herr Lang",
          "german": "Am Dienstag um zehn. Sie sprechen mit Frau Weber, {der} Leiterin der Abteilung.",
          "english": "On Tuesday at ten. You will speak with Ms Weber, the head of department."
        },
        {
          "speaker": "Frau Rossi",
          "german": "Perfekt. Soll ich noch {Unterlagen} mitbringen?",
          "english": "Perfect. Should I bring any documents?"
        },
        {
          "speaker": "Herr Lang",
          "german": "Bitte bringen Sie die Zeugnisse mit, {die} noch fehlen.",
          "english": "Please bring the certificates that are still missing."
        },
        {
          "speaker": "Frau Rossi",
          "german": "Mache ich. Vielen Dank und bis {Dienstag}!",
          "english": "I will. Thank you very much and see you on Tuesday!"
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Die Freunde, mit ___ ich Fußball spiele, sind nett.",
          "options": [
            "denen",
            "den",
            "die"
          ],
          "answer": 0
        },
        {
          "prompt": "Der Mann, ___ ich geholfen habe, war dankbar.",
          "options": [
            "den",
            "dem",
            "der"
          ],
          "answer": 1
        },
        {
          "prompt": "Die Stadt, in ___ ich wohne, ist schön.",
          "options": [
            "der",
            "die",
            "dem"
          ],
          "answer": 0
        },
        {
          "prompt": "Das Problem, über ___ wir sprechen, ist groß.",
          "options": [
            "das",
            "dem",
            "den"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Frau, ___ das Auto gehört, ist nicht da.",
          "options": [
            "der",
            "die",
            "dem"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was gehört NICHT in eine Bewerbung?",
          "options": [
            "Lebenslauf",
            "Anschreiben",
            "Kontoauszug"
          ],
          "answer": 2
        },
        {
          "prompt": "„Probezeit“ ist …",
          "options": [
            "die erste Zeit im Job zum Testen",
            "eine Prüfung",
            "Urlaub"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: In welchem Bereich hat Herr Haddad gute Kenntnisse?",
          "options": [
            "CAD",
            "Marketing",
            "Buchhaltung"
          ],
          "answer": 0
        },
        {
          "prompt": "„unbefristet“ bedeutet …",
          "options": [
            "ohne Enddatum",
            "nur für ein Jahr",
            "in Teilzeit"
          ],
          "answer": 0
        },
        {
          "prompt": "Ergänze: „Ich bewerbe mich ___ die Stelle.“",
          "options": [
            "um",
            "für",
            "an"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a22-6",
    "level": "a22",
    "number": 6,
    "title": "Gesund leben",
    "theme": "Ernährung, Sport & Stress",
    "grammarTopic": "Konjunktiv II: Ratschläge und Wünsche",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Gesundheit",
    "examFocus": "Goethe A2 · Schreiben Teil 2 (E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Ratschläge geben und Wünsche äußern.",
      "Ich kann würde, hätte, wäre, könnte und sollte im Konjunktiv II benutzen.",
      "Ich kann einer Freundin schriftlich Tipps gegen Stress geben."
    ],
    "vocabulary": [
      {
        "word": "die Ernährung",
        "forms": "",
        "english": "diet, nutrition",
        "example": "Eine gesunde Ernährung ist wichtig."
      },
      {
        "word": "sich ernähren",
        "forms": "ernährt sich – hat sich ernährt",
        "english": "to eat, to nourish oneself",
        "example": "Er ernährt sich vegetarisch."
      },
      {
        "word": "der Stress",
        "forms": "",
        "english": "stress",
        "example": "Ich habe im Moment viel Stress."
      },
      {
        "word": "sich bewegen",
        "forms": "bewegt sich – hat sich bewegt",
        "english": "to move, exercise",
        "example": "Du solltest dich mehr bewegen."
      },
      {
        "word": "das Gewicht",
        "forms": "die Gewichte",
        "english": "weight",
        "example": "Er möchte sein Gewicht halten."
      },
      {
        "word": "abnehmen",
        "forms": "nimmt ab – hat abgenommen",
        "english": "to lose weight",
        "example": "Sie hat fünf Kilo abgenommen."
      },
      {
        "word": "zunehmen",
        "forms": "nimmt zu – hat zugenommen",
        "english": "to gain weight",
        "example": "Im Winter nehme ich immer zu."
      },
      {
        "word": "der Ratschlag",
        "forms": "die Ratschläge",
        "english": "piece of advice",
        "example": "Danke für den Ratschlag!"
      },
      {
        "word": "die Gewohnheit",
        "forms": "die Gewohnheiten",
        "english": "habit",
        "example": "Rauchen ist eine schlechte Gewohnheit."
      },
      {
        "word": "ausgewogen",
        "forms": "",
        "english": "balanced",
        "example": "Er isst ausgewogen und gesund."
      },
      {
        "word": "der Schlaf",
        "forms": "",
        "english": "sleep",
        "example": "Genug Schlaf ist sehr wichtig."
      },
      {
        "word": "vorbeugen",
        "forms": "beugt vor – hat vorgebeugt",
        "english": "to prevent",
        "example": "Sport beugt vielen Krankheiten vor."
      }
    ],
    "grammar": {
      "explanation": "<p>The <b>Konjunktiv II</b> expresses advice, wishes, polite requests and unreal situations.</p><ul><li>Most verbs: <b>würde</b> + infinitive at the end: Ich <b>würde</b> mehr schlafen.</li><li>sein → <b>wäre</b>, haben → <b>hätte</b>, können → <b>könnte</b>, sollen → <b>sollte</b>, müssen → <b>müsste</b>, dürfen → <b>dürfte</b>.</li><li>Advice: Du <b>solltest</b> mehr Wasser trinken. / <b>An deiner Stelle würde</b> ich zum Arzt gehen.</li><li>Wishes: Ich <b>hätte</b> gern mehr Zeit. Ich <b>wäre</b> gern fitter. <b>Wenn</b> ich nur mehr Zeit <b>hätte</b>!</li><li>Polite: <b>Könnten</b> Sie mir helfen?</li></ul>",
      "table": {
        "headers": [
          "",
          "werden",
          "sein",
          "haben",
          "können",
          "sollen"
        ],
        "rows": [
          [
            "ich",
            "würde",
            "wäre",
            "hätte",
            "könnte",
            "sollte"
          ],
          [
            "du",
            "würdest",
            "wärst",
            "hättest",
            "könntest",
            "solltest"
          ],
          [
            "er/sie/es",
            "würde",
            "wäre",
            "hätte",
            "könnte",
            "sollte"
          ],
          [
            "wir",
            "würden",
            "wären",
            "hätten",
            "könnten",
            "sollten"
          ],
          [
            "ihr",
            "würdet",
            "wärt",
            "hättet",
            "könntet",
            "solltet"
          ],
          [
            "sie/Sie",
            "würden",
            "wären",
            "hätten",
            "könnten",
            "sollten"
          ]
        ]
      },
      "examples": [
        {
          "german": "Du solltest weniger Zucker essen.",
          "english": "You should eat less sugar."
        },
        {
          "german": "An deiner Stelle würde ich mit dem Fahrrad fahren.",
          "english": "In your position I would cycle."
        },
        {
          "german": "Ich hätte gern mehr Energie am Morgen.",
          "english": "I would like to have more energy in the morning."
        },
        {
          "german": "Wenn ich mehr Zeit hätte, würde ich jeden Tag joggen.",
          "english": "If I had more time, I would go jogging every day."
        },
        {
          "german": "Könnten Sie mir einen Ernährungsplan geben?",
          "english": "Could you give me a nutrition plan?"
        }
      ],
      "exercises": [
        {
          "sentence": "Du ___ mehr schlafen. (sollen)",
          "answers": [
            "solltest"
          ],
          "hint": ""
        },
        {
          "sentence": "An deiner Stelle ___ ich weniger arbeiten.",
          "answers": [
            "würde"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich ___ gern fitter. (sein)",
          "answers": [
            "wäre"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir ___ gern einen Garten. (haben)",
          "answers": [
            "hätten"
          ],
          "hint": ""
        },
        {
          "sentence": "___ Sie mir bitte helfen? (können)",
          "answers": [
            "Könnten",
            "könnten"
          ],
          "hint": ""
        },
        {
          "sentence": "Wenn ich Zeit hätte, ___ ich mehr kochen.",
          "answers": [
            "würde"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Radiosendung: Tipps gegen Stress",
      "text": "Willkommen zu unserer Sendung Gesund im Alltag. Heute ist die Ärztin Dr. Meyer bei uns. Ein Hörer schreibt: Ich arbeite viel, schlafe schlecht und esse oft Fast Food. Was soll ich tun? Dr. Meyer: Zuerst sollten Sie feste Pausen machen, auch wenn die Arbeit wichtig ist. Ich würde mittags immer zehn Minuten spazieren gehen. Außerdem sollten Sie abends nicht mehr auf den Bildschirm schauen, dann schlafen Sie besser. Und statt Fast Food könnten Sie am Sonntag für die ganze Woche vorkochen. Das spart Zeit und Geld. Wenn ich nur einen Tipp geben dürfte, wäre es dieser: Bewegen Sie sich jeden Tag mindestens dreißig Minuten.",
      "questions": [
        {
          "prompt": "Welche Probleme hat der Hörer?",
          "options": [
            "Er arbeitet viel, schläft schlecht, isst Fast Food.",
            "Er hat Rückenschmerzen.",
            "Er ist arbeitslos."
          ],
          "answer": 0
        },
        {
          "prompt": "Was würde Dr. Meyer mittags machen?",
          "options": [
            "schlafen",
            "zehn Minuten spazieren gehen",
            "Kaffee trinken"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum soll man am Sonntag vorkochen?",
          "options": [
            "Es spart Zeit und Geld.",
            "Es schmeckt besser.",
            "Der Arzt sagt das."
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist der wichtigste Tipp?",
          "options": [
            "jeden Tag 30 Minuten Bewegung",
            "acht Stunden Schlaf",
            "kein Kaffee"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Eine Freundin schreibt: „Ich bin immer müde und gestresst.“ Schreib ihr eine Antwort mit Ratschlägen.",
      "points": [
        "Zeig Verständnis.",
        "Gib mindestens drei Ratschläge.",
        "Erzähl, was dir hilft.",
        "Mach einen Vorschlag für ein Treffen."
      ],
      "wordRange": {
        "min": 70,
        "max": 110
      },
      "checklist": [
        {
          "label": "solltest",
          "pattern": "\\bsolltest\\b"
        },
        {
          "label": "An deiner Stelle würde ich",
          "pattern": "an deiner stelle"
        },
        {
          "label": "würde / würdest",
          "pattern": "\\bwürde(st)?\\b"
        },
        {
          "label": "könnte / könntest / hätte / wäre",
          "pattern": "\\b(könntest|könnte|hätte|wäre|hättest|wärst)\\b"
        },
        {
          "label": "Vorschlag (Wollen wir / Hast du Lust)",
          "pattern": "(wollen wir|hast du lust|wie wäre es)"
        }
      ],
      "phrases": [
        "Liebe Mia,",
        "das tut mir leid, dass …",
        "Du solltest …",
        "An deiner Stelle würde ich …",
        "Mir hilft es, wenn …",
        "Wie wäre es, wenn wir …?",
        "Hast du Lust, …?"
      ],
      "modelText": "Liebe Mia,\n\ndas tut mir wirklich leid, dass es dir nicht gut geht. Ich kenne das Gefühl!\n\nDu solltest abends früher ins Bett gehen und das Handy nicht mitnehmen. An deiner Stelle würde ich auch weniger Kaffee trinken, besonders am Nachmittag. Außerdem könntest du in der Mittagspause einen kleinen Spaziergang machen. Mir hilft es sehr, wenn ich zweimal pro Woche schwimmen gehe.\n\nWie wäre es, wenn wir am Samstag zusammen im Englischen Garten joggen? Danach könnten wir gesund frühstücken.\n\nLiebe Grüße und gute Besserung\nAhmed"
    },
    "dialogue": {
      "title": "Neue Vorsätze",
      "situation": "Two friends talk about healthy habits.",
      "lines": [
        {
          "speaker": "Lena",
          "german": "Ich {wäre} so gern fitter. Aber ich habe nie Zeit.",
          "english": "I would so like to be fitter. But I never have time."
        },
        {
          "speaker": "David",
          "german": "Du {könntest} mit dem Fahrrad zur Arbeit fahren.",
          "english": "You could cycle to work."
        },
        {
          "speaker": "Lena",
          "german": "Das sind zwölf Kilometer! Wenn es näher {wäre}, würde ich es machen.",
          "english": "That is twelve kilometres! If it were closer, I would do it."
        },
        {
          "speaker": "David",
          "german": "An deiner Stelle {würde} ich es zweimal pro Woche probieren.",
          "english": "In your position I would try it twice a week."
        },
        {
          "speaker": "Lena",
          "german": "Hm. Und was machst du gegen {Stress}?",
          "english": "Hmm. And what do you do against stress?"
        },
        {
          "speaker": "David",
          "german": "Yoga. Du {solltest} mal mitkommen.",
          "english": "Yoga. You should come along sometime."
        },
        {
          "speaker": "Lena",
          "german": "Gute Idee. {Hättest} du am Mittwoch Zeit?",
          "english": "Good idea. Would you have time on Wednesday?"
        },
        {
          "speaker": "David",
          "german": "Ja, um sieben. Ich {freue} mich!",
          "english": "Yes, at seven. I am looking forward to it!"
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Konjunktiv II von „ich habe“:",
          "options": [
            "ich hätte",
            "ich hatte",
            "ich habe gehabt"
          ],
          "answer": 0
        },
        {
          "prompt": "Du ___ mehr Obst essen.",
          "options": [
            "solltest",
            "sollst",
            "sollte"
          ],
          "answer": 0
        },
        {
          "prompt": "Wenn ich reich ___, würde ich reisen.",
          "options": [
            "wäre",
            "war",
            "bin"
          ],
          "answer": 0
        },
        {
          "prompt": "___ Sie bitte das Fenster schließen?",
          "options": [
            "Könnten",
            "Können würden",
            "Konnten"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Satz ist ein Wunsch?",
          "options": [
            "Ich hätte gern mehr Freizeit.",
            "Ich habe mehr Freizeit.",
            "Ich hatte mehr Freizeit."
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„abnehmen“ bedeutet …",
          "options": [
            "Gewicht verlieren",
            "Gewicht gewinnen",
            "schlafen gehen"
          ],
          "answer": 0
        },
        {
          "prompt": "Eine „ausgewogene“ Ernährung ist …",
          "options": [
            "gesund und abwechslungsreich",
            "nur Gemüse",
            "sehr süß"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was soll man abends nicht machen?",
          "options": [
            "auf den Bildschirm schauen",
            "essen",
            "spazieren gehen"
          ],
          "answer": 0
        },
        {
          "prompt": "„die Gewohnheit“ – Plural:",
          "options": [
            "die Gewohnheiten",
            "die Gewohnheits",
            "die Gewohnheite"
          ],
          "answer": 0
        },
        {
          "prompt": "„vorbeugen“ heißt …",
          "options": [
            "to prevent",
            "to bend",
            "to repeat"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a22-7",
    "level": "a22",
    "number": 7,
    "title": "Grüner leben",
    "theme": "Umwelt & Nachhaltigkeit",
    "grammarTopic": "Infinitiv mit zu",
    "cefr": "A2/B1",
    "grammarFocus": "productive",
    "domain": "Natur und Umwelt",
    "examFocus": "Goethe B1 · Schreiben Teil 2 (Meinung im Forum)",
    "checkpoint": false,
    "objectives": [
      "Ich kann über Umweltschutz im Alltag sprechen.",
      "Ich kann den Infinitiv mit zu nach Verben und Ausdrücken benutzen.",
      "Ich kann Tipps für einen nachhaltigen Alltag schriftlich formulieren."
    ],
    "vocabulary": [
      {
        "word": "die Umwelt",
        "forms": "",
        "english": "environment",
        "example": "Wir müssen die Umwelt schützen."
      },
      {
        "word": "schützen",
        "forms": "schützt – hat geschützt",
        "english": "to protect",
        "example": "Bäume schützen das Klima."
      },
      {
        "word": "der Müll",
        "forms": "",
        "english": "rubbish",
        "example": "Den Müll trennt man in Deutschland."
      },
      {
        "word": "trennen",
        "forms": "trennt – hat getrennt",
        "english": "to separate",
        "example": "Es ist wichtig, den Müll zu trennen."
      },
      {
        "word": "die Mülltonne",
        "forms": "die Mülltonnen",
        "english": "bin",
        "example": "Papier kommt in die blaue Mülltonne."
      },
      {
        "word": "das Pfand",
        "forms": "",
        "english": "deposit (bottles)",
        "example": "Auf die Flasche gibt es 25 Cent Pfand."
      },
      {
        "word": "verschwenden",
        "forms": "verschwendet – hat verschwendet",
        "english": "to waste",
        "example": "Wir verschwenden zu viel Wasser."
      },
      {
        "word": "sparen",
        "forms": "spart – hat gespart",
        "english": "to save",
        "example": "Ich versuche, Energie zu sparen."
      },
      {
        "word": "der Verbrauch",
        "forms": "",
        "english": "consumption",
        "example": "Der Stromverbrauch ist gestiegen."
      },
      {
        "word": "nachhaltig",
        "forms": "",
        "english": "sustainable",
        "example": "Ich kaufe gern nachhaltige Produkte."
      },
      {
        "word": "die Verpackung",
        "forms": "die Verpackungen",
        "english": "packaging",
        "example": "Ich vermeide Plastikverpackungen."
      },
      {
        "word": "vermeiden",
        "forms": "vermeidet – hat vermieden",
        "english": "to avoid",
        "example": "Versuch, Plastik zu vermeiden!"
      }
    ],
    "grammar": {
      "explanation": "<p>After certain verbs, nouns and adjectives, a second verb comes as <b>zu + infinitive</b> at the end of the sentence, usually after a comma.</p><ul><li>Verbs: versuchen, vergessen, anfangen, aufhören, vorhaben, Lust haben, Zeit haben, beschließen, empfehlen: Ich <b>versuche</b>, weniger Fleisch <b>zu essen</b>.</li><li>Expressions: <b>Es ist wichtig / schwer / leicht / verboten</b>, … zu …: Es ist wichtig, Wasser <b>zu sparen</b>.</li><li>Separable verbs: <b>zu</b> goes in the middle: aus<b>zu</b>schalten, ein<b>zu</b>kaufen.</li><li>NOT after modal verbs: Ich <b>muss</b> den Müll trennen (no zu!).</li></ul>",
      "table": {
        "headers": [
          "Hauptsatz",
          "Infinitiv mit zu"
        ],
        "rows": [
          [
            "Ich versuche,",
            "weniger Plastik zu kaufen."
          ],
          [
            "Vergiss nicht,",
            "das Licht auszuschalten!"
          ],
          [
            "Es ist wichtig,",
            "den Müll zu trennen."
          ],
          [
            "Hast du Lust,",
            "mit dem Rad zu fahren?"
          ],
          [
            "Wir haben beschlossen,",
            "kein Auto mehr zu benutzen."
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich habe angefangen, Gemüse im Garten anzubauen.",
          "english": "I have started growing vegetables in the garden."
        },
        {
          "german": "Es ist nicht schwer, Energie zu sparen.",
          "english": "It is not hard to save energy."
        },
        {
          "german": "Vergiss nicht, die Flaschen zurückzubringen!",
          "english": "Do not forget to take the bottles back!"
        },
        {
          "german": "Wir haben vor, im Sommer mit dem Zug zu reisen.",
          "english": "We plan to travel by train in summer."
        },
        {
          "german": "Hör auf, so viel Wasser zu verschwenden!",
          "english": "Stop wasting so much water!"
        }
      ],
      "exercises": [
        {
          "sentence": "Ich versuche, weniger Auto ___ fahren.",
          "answers": [
            "zu"
          ],
          "hint": ""
        },
        {
          "sentence": "Vergiss nicht, das Licht ___. (ausschalten)",
          "answers": [
            "auszuschalten"
          ],
          "hint": "separable: zu in the middle"
        },
        {
          "sentence": "Es ist wichtig, Müll ___. (trennen)",
          "answers": [
            "zu trennen"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich muss heute den Müll ___. (rausbringen)",
          "answers": [
            "rausbringen"
          ],
          "hint": "after modal verbs: no zu"
        },
        {
          "sentence": "Hast du Lust, mit mir ___? (einkaufen)",
          "answers": [
            "einzukaufen"
          ],
          "hint": ""
        },
        {
          "sentence": "Er hat aufgehört, Fleisch ___. (essen)",
          "answers": [
            "zu essen"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Mülltrennung in Deutschland",
      "text": "Wer nach Deutschland zieht, muss lernen, den Müll richtig zu trennen. In die gelbe Tonne kommen Verpackungen aus Plastik und Metall. Papier und Karton gehören in die blaue Tonne. Für Essensreste gibt es die braune Biotonne. Alles andere kommt in den Restmüll, meistens in eine graue oder schwarze Tonne. Glas bringt man zum Glascontainer, und man muss daran denken, weißes, grünes und braunes Glas zu trennen. Für viele Flaschen gibt es Pfand. Man bringt sie in den Supermarkt zurück und bekommt Geld. Es ist verboten, Glas am Sonntag einzuwerfen, weil es zu laut ist.",
      "questions": [
        {
          "prompt": "Was kommt in die gelbe Tonne?",
          "options": [
            "Papier",
            "Verpackungen aus Plastik und Metall",
            "Essensreste"
          ],
          "answer": 1
        },
        {
          "prompt": "Welche Farbe hat die Biotonne?",
          "options": [
            "blau",
            "braun",
            "gelb"
          ],
          "answer": 1
        },
        {
          "prompt": "Was bekommt man für Pfandflaschen?",
          "options": [
            "Geld",
            "einen Gutschein",
            "nichts"
          ],
          "answer": 0
        },
        {
          "prompt": "Warum darf man am Sonntag kein Glas einwerfen?",
          "options": [
            "Die Container sind zu.",
            "Es ist zu laut.",
            "Es ist teurer."
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib einen Beitrag für die Schülerzeitung / Firmenzeitung: Was kann jeder für die Umwelt tun?",
      "points": [
        "Warum ist Umweltschutz wichtig?",
        "Was machst du schon?",
        "Was hast du vor zu ändern?",
        "Gib Tipps für die Leser."
      ],
      "wordRange": {
        "min": 80,
        "max": 120
      },
      "checklist": [
        {
          "label": "Es ist wichtig, … zu",
          "pattern": "es ist (wichtig|leicht|nicht schwer|einfach|sinnvoll)"
        },
        {
          "label": "zu + Infinitiv",
          "pattern": "\\bzu\\s+\\w+en\\b"
        },
        {
          "label": "trennbares Verb mit zu (…zu…)",
          "pattern": "\\b\\w+zu\\w+en\\b"
        },
        {
          "label": "versuchen / vorhaben / anfangen",
          "pattern": "(versuche|vorhabe|habe vor|angefangen|fange)"
        },
        {
          "label": "Umweltwörter",
          "pattern": "(müll|energie|plastik|umwelt|klima)"
        }
      ],
      "phrases": [
        "Umweltschutz geht uns alle an.",
        "Es ist wichtig, …",
        "Ich versuche schon, …",
        "Ich habe vor, …",
        "Mein Tipp: Vergesst nicht, …",
        "Es ist gar nicht schwer, …"
      ],
      "modelText": "Umweltschutz geht uns alle an, denn das Klima verändert sich schnell. Ich glaube, es ist nicht schwer, im Alltag etwas zu ändern. Ich versuche schon seit einem Jahr, im Supermarkt keine Plastiktüten zu kaufen. Außerdem habe ich angefangen, mit dem Fahrrad ins Büro zu fahren. Ich habe vor, im nächsten Urlaub mit dem Zug statt mit dem Flugzeug zu reisen. Mein Tipp für euch: Vergesst nicht, abends den Computer auszuschalten, und versucht, weniger Fleisch zu essen. Es ist wichtig, dass wir alle mitmachen!"
    },
    "dialogue": {
      "title": "Die WG-Regeln",
      "situation": "New flatmates discuss rubbish and energy in their shared flat.",
      "lines": [
        {
          "speaker": "Max",
          "german": "Hey, wir müssen über den {Müll} sprechen.",
          "english": "Hey, we need to talk about the rubbish."
        },
        {
          "speaker": "Aylin",
          "german": "Oh nein, habe ich vergessen, die Tonne {rauszustellen}?",
          "english": "Oh no, did I forget to put the bin out?"
        },
        {
          "speaker": "Max",
          "german": "Ja, und es ist wichtig, Papier und Plastik zu {trennen}.",
          "english": "Yes, and it is important to separate paper and plastic."
        },
        {
          "speaker": "Aylin",
          "german": "Sorry! Ich versuche, besser {aufzupassen}.",
          "english": "Sorry! I will try to pay more attention."
        },
        {
          "speaker": "Max",
          "german": "Kein Problem. Und hast du Lust, einen Putzplan {zu} machen?",
          "english": "No problem. And do you fancy making a cleaning schedule?"
        },
        {
          "speaker": "Aylin",
          "german": "Klar! Und wir sollten aufhören, so viel Strom zu {verschwenden}.",
          "english": "Sure! And we should stop wasting so much electricity."
        },
        {
          "speaker": "Max",
          "german": "Stimmt. Die {Heizung} läuft immer, auch wenn das Fenster offen ist.",
          "english": "True. The heating is always on, even when the window is open."
        },
        {
          "speaker": "Aylin",
          "german": "Okay, neue Regel: Fenster zu, Heizung {runter}!",
          "english": "Okay, new rule: window closed, heating down!"
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich habe keine Zeit, dich ___.",
          "options": [
            "anzurufen",
            "zu anrufen",
            "anrufen"
          ],
          "answer": 0
        },
        {
          "prompt": "Ich kann heute nicht ___.",
          "options": [
            "kommen",
            "zu kommen",
            "kommen zu"
          ],
          "answer": 0
        },
        {
          "prompt": "Es ist verboten, hier ___.",
          "options": [
            "zu parken",
            "parken",
            "geparkt"
          ],
          "answer": 0
        },
        {
          "prompt": "Vergiss nicht, ___!",
          "options": [
            "einzukaufen",
            "zu einkaufen",
            "einkaufen zu"
          ],
          "answer": 0
        },
        {
          "prompt": "Nach welchem Verb steht KEIN zu?",
          "options": [
            "versuchen",
            "müssen",
            "vergessen"
          ],
          "answer": 1
        }
      ],
      "mixed": [
        {
          "prompt": "Was ist „Pfand“?",
          "options": [
            "Geld zurück für Flaschen",
            "eine Mülltonne",
            "ein Supermarkt"
          ],
          "answer": 0
        },
        {
          "prompt": "„verschwenden“ ist das Gegenteil von …",
          "options": [
            "sparen",
            "trennen",
            "schützen"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was kommt in die blaue Tonne?",
          "options": [
            "Glas",
            "Papier und Karton",
            "Restmüll"
          ],
          "answer": 1
        },
        {
          "prompt": "„nachhaltig“ bedeutet …",
          "options": [
            "gut für die Umwelt auf lange Zeit",
            "teuer",
            "neu"
          ],
          "answer": 0
        },
        {
          "prompt": "„vermeiden“ – Perfekt:",
          "options": [
            "hat vermeidet",
            "hat vermieden",
            "ist vermieden"
          ],
          "answer": 1
        }
      ]
    }
  },
  {
    "id": "a22-8",
    "level": "a22",
    "number": 8,
    "title": "Kultur erleben",
    "theme": "Museen, Theater & Kunst",
    "grammarTopic": "Passiv Präsens",
    "cefr": "A2/B1",
    "grammarFocus": "productive",
    "domain": "Kultur",
    "examFocus": "Goethe B1 · Hören Teil 2 (Vortrag / Führung)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Informationen bei einer Museumsführung verstehen.",
      "Ich kann Vorgänge und Regeln mit dem Passiv im Präsens beschreiben.",
      "Ich kann beschreiben, wie ein typisches Gericht zubereitet wird."
    ],
    "vocabulary": [
      {
        "word": "die Ausstellung",
        "forms": "die Ausstellungen",
        "english": "exhibition",
        "example": "Die Ausstellung wird morgen eröffnet."
      },
      {
        "word": "das Gemälde",
        "forms": "die Gemälde",
        "english": "painting",
        "example": "Das Gemälde ist über 300 Jahre alt."
      },
      {
        "word": "der Künstler",
        "forms": "die Künstler",
        "english": "artist",
        "example": "Der Künstler kommt aus Wien."
      },
      {
        "word": "die Aufführung",
        "forms": "die Aufführungen",
        "english": "performance",
        "example": "Die Aufführung dauert drei Stunden."
      },
      {
        "word": "die Bühne",
        "forms": "die Bühnen",
        "english": "stage",
        "example": "Die Schauspieler stehen auf der Bühne."
      },
      {
        "word": "der Eintritt",
        "forms": "",
        "english": "admission",
        "example": "Der Eintritt ist am Sonntag frei."
      },
      {
        "word": "die Führung",
        "forms": "die Führungen",
        "english": "guided tour",
        "example": "Die Führung beginnt um 14 Uhr."
      },
      {
        "word": "bauen",
        "forms": "baut – hat gebaut",
        "english": "to build",
        "example": "Das Schloss wurde im 19. Jahrhundert gebaut."
      },
      {
        "word": "malen",
        "forms": "malt – hat gemalt",
        "english": "to paint",
        "example": "Sie malt am liebsten Landschaften."
      },
      {
        "word": "zeigen",
        "forms": "zeigt – hat gezeigt",
        "english": "to show",
        "example": "Im Museum werden Bilder von Dürer gezeigt."
      },
      {
        "word": "beeindruckend",
        "forms": "",
        "english": "impressive",
        "example": "Das Konzert war beeindruckend."
      },
      {
        "word": "das Publikum",
        "forms": "",
        "english": "audience",
        "example": "Das Publikum hat lange geklatscht."
      }
    ],
    "grammar": {
      "explanation": "<p>The <b>Passiv</b> focuses on the action, not on who does it: <b>werden</b> (position 2) + <b>Partizip II</b> (end).</p><ul><li>Aktiv: Der Museumsführer <b>erklärt</b> das Bild. → Passiv: Das Bild <b>wird erklärt</b>.</li><li>The Akkusativ object of the active sentence becomes the subject (Nominativ).</li><li>If you need the doer: <b>von</b> + Dativ: Das Bild wird <b>von dem Führer</b> erklärt.</li><li>Typical uses: processes, rules, news, instructions: Hier <b>wird</b> nicht <b>fotografiert</b>. Die Tickets <b>werden</b> online <b>verkauft</b>.</li></ul>",
      "table": {
        "headers": [
          "",
          "werden",
          "Beispiel"
        ],
        "rows": [
          [
            "ich",
            "werde",
            "Ich werde abgeholt."
          ],
          [
            "du",
            "wirst",
            "Du wirst gefragt."
          ],
          [
            "er/sie/es",
            "wird",
            "Das Museum wird renoviert."
          ],
          [
            "wir",
            "werden",
            "Wir werden eingeladen."
          ],
          [
            "ihr",
            "werdet",
            "Ihr werdet informiert."
          ],
          [
            "sie/Sie",
            "werden",
            "Die Bilder werden gezeigt."
          ]
        ]
      },
      "examples": [
        {
          "german": "Im Museum wird nicht gegessen.",
          "english": "Eating is not allowed in the museum."
        },
        {
          "german": "Die Karten werden an der Kasse verkauft.",
          "english": "Tickets are sold at the box office."
        },
        {
          "german": "Das Theater wird gerade renoviert.",
          "english": "The theatre is being renovated at the moment."
        },
        {
          "german": "Der Preis wird jedes Jahr an junge Künstler vergeben.",
          "english": "The prize is awarded to young artists every year."
        },
        {
          "german": "Die Besucher werden um 18 Uhr gebeten, das Museum zu verlassen.",
          "english": "Visitors are asked to leave the museum at 6 pm."
        }
      ],
      "exercises": [
        {
          "sentence": "Das Museum ___ um zehn Uhr geöffnet.",
          "answers": [
            "wird"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Gemälde werden von Experten ___. (prüfen)",
          "answers": [
            "geprüft"
          ],
          "hint": ""
        },
        {
          "sentence": "Hier ___ nicht fotografiert.",
          "answers": [
            "wird"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Tickets ___ online verkauft.",
          "answers": [
            "werden"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Konzert wird im Radio ___. (übertragen)",
          "answers": [
            "übertragen"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir ___ vom Museumsdirektor begrüßt.",
          "answers": [
            "werden"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Museumsführung",
      "text": "Herzlich willkommen im Deutschen Museum! Unser Museum wurde 1903 gegründet und ist eines der größten Technikmuseen der Welt. Jedes Jahr wird es von über einer Million Menschen besucht. Bitte beachten Sie: In den Ausstellungsräumen wird nicht gegessen und nicht getrunken. Fotografieren ist erlaubt, aber ohne Blitz. Zuerst gehen wir in die Halle der Luftfahrt. Hier werden historische Flugzeuge gezeigt, zum Beispiel ein Flugzeug der Brüder Wright. Danach besuchen wir die Abteilung Energie. Dort wird jeden Tag um elf Uhr ein Experiment mit Hochspannung vorgeführt. Die Führung dauert etwa neunzig Minuten.",
      "questions": [
        {
          "prompt": "Wann wurde das Museum gegründet?",
          "options": [
            "1903",
            "1930",
            "1803"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie viele Menschen besuchen das Museum pro Jahr?",
          "options": [
            "über hunderttausend",
            "über eine Million",
            "über zehn Millionen"
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist in den Ausstellungsräumen verboten?",
          "options": [
            "fotografieren",
            "essen und trinken",
            "sprechen"
          ],
          "answer": 1
        },
        {
          "prompt": "Was wird um elf Uhr vorgeführt?",
          "options": [
            "ein Film",
            "ein Experiment mit Hochspannung",
            "ein Flug"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Beschreib einen Prozess: Wie wird in deinem Heimatland ein typisches Gericht gemacht oder ein Fest vorbereitet?",
      "points": [
        "Was wird zuerst gemacht?",
        "Was wird danach gemacht?",
        "Wer macht was? (von …)",
        "Wann und wie wird es gegessen oder gefeiert?"
      ],
      "wordRange": {
        "min": 70,
        "max": 110
      },
      "checklist": [
        {
          "label": "Passiv: wird + Partizip",
          "pattern": "\\bwird\\b[^.]*\\b(ge\\w+t|ge\\w+en|\\w+iert)\\b"
        },
        {
          "label": "Passiv Plural: werden + Partizip",
          "pattern": "\\bwerden\\b[^.]*\\b(ge\\w+t|ge\\w+en)\\b"
        },
        {
          "label": "Reihenfolge (zuerst, dann, danach, zum Schluss)",
          "pattern": "(zuerst|danach|dann|zum schluss|am ende)"
        },
        {
          "label": "von + Dativ",
          "pattern": "\\bvon (der|dem|den|meiner|meinem)\\b"
        },
        {
          "label": "Heimatland",
          "pattern": "(heimat|bei uns|in meinem land|saudi|jemen)"
        }
      ],
      "phrases": [
        "Bei uns wird zum Fest … gekocht.",
        "Zuerst wird … gewaschen.",
        "Dann werden die … geschnitten.",
        "Danach wird alles …",
        "Das Essen wird von … vorbereitet.",
        "Zum Schluss wird …"
      ],
      "modelText": "Bei uns im Jemen wird zu besonderen Anlässen oft Mandi gekocht. Das ist Reis mit Fleisch. Zuerst wird das Fleisch mit vielen Gewürzen eingerieben. Dann wird es in einem tiefen Ofen in der Erde gegart – das dauert mehrere Stunden. Der Reis wird in der Brühe gekocht, deshalb schmeckt er so intensiv. Das Essen wird meistens von den Männern der Familie vorbereitet. Dazu werden ein scharfer Dip und Salat gereicht. Zum Schluss wird alles auf eine große Platte gelegt. Gegessen wird traditionell auf dem Boden, und alle essen von derselben Platte."
    },
    "dialogue": {
      "title": "An der Theaterkasse",
      "situation": "A visitor buys theatre tickets.",
      "lines": [
        {
          "speaker": "Kundin",
          "german": "Guten Abend. Gibt es noch {Karten} für „Faust“ heute?",
          "english": "Good evening. Are there still tickets for Faust tonight?"
        },
        {
          "speaker": "Kassierer",
          "german": "Ja, im zweiten Rang. Die Aufführung {wird} um 19:30 Uhr eröffnet.",
          "english": "Yes, in the second circle. The performance starts at 7:30 pm."
        },
        {
          "speaker": "Kundin",
          "german": "Wie lange {dauert} das Stück?",
          "english": "How long is the play?"
        },
        {
          "speaker": "Kassierer",
          "german": "Drei Stunden, mit einer {Pause}.",
          "english": "Three hours, with an interval."
        },
        {
          "speaker": "Kundin",
          "german": "Wird in der Pause etwas zu essen {verkauft}?",
          "english": "Is anything to eat sold during the interval?"
        },
        {
          "speaker": "Kassierer",
          "german": "Ja, im Foyer werden Snacks und Getränke {angeboten}.",
          "english": "Yes, snacks and drinks are offered in the foyer."
        },
        {
          "speaker": "Kundin",
          "german": "Gibt es eine {Ermäßigung} für Studenten?",
          "english": "Is there a discount for students?"
        },
        {
          "speaker": "Kassierer",
          "german": "Ja, mit Ausweis zahlen Sie die {Hälfte}.",
          "english": "Yes, with ID you pay half."
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Das Haus ___ gebaut.",
          "options": [
            "wird",
            "werden",
            "ist werden"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Briefe werden morgen ___.",
          "options": [
            "geschickt",
            "schicken",
            "schickt"
          ],
          "answer": 0
        },
        {
          "prompt": "Passiv von „Man spricht hier Deutsch“:",
          "options": [
            "Hier wird Deutsch gesprochen.",
            "Hier ist Deutsch gesprochen.",
            "Hier spricht Deutsch."
          ],
          "answer": 0
        },
        {
          "prompt": "Das Bild wird ___ einem Experten restauriert.",
          "options": [
            "von",
            "durch den",
            "mit"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Fenster ___ geputzt.",
          "options": [
            "werden",
            "wird",
            "werdet"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Wo stehen Schauspieler?",
          "options": [
            "auf der Bühne",
            "im Publikum",
            "an der Kasse"
          ],
          "answer": 0
        },
        {
          "prompt": "„Eintritt frei“ bedeutet …",
          "options": [
            "Man muss nichts bezahlen.",
            "Der Eingang ist offen.",
            "Es gibt keinen Platz."
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Welche Flugzeuge werden gezeigt?",
          "options": [
            "moderne Jets",
            "historische Flugzeuge",
            "nur Modelle"
          ],
          "answer": 1
        },
        {
          "prompt": "„beeindruckend“ bedeutet …",
          "options": [
            "impressive",
            "boring",
            "expensive"
          ],
          "answer": 0
        },
        {
          "prompt": "Ein „Gemälde“ ist …",
          "options": [
            "ein gemaltes Bild",
            "ein Foto",
            "eine Statue"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a22-9",
    "level": "a22",
    "number": 9,
    "title": "Rund ums Geld",
    "theme": "Bank, Konto & Finanzen",
    "grammarTopic": "Finalsätze: um … zu und damit",
    "cefr": "A2/B1",
    "grammarFocus": "productive",
    "domain": "Geld und Bank",
    "examFocus": "Goethe A2 · Sprechen Teil 3 (etwas gemeinsam planen)",
    "checkpoint": false,
    "objectives": [
      "Ich kann am Bankschalter ein Anliegen erklären.",
      "Ich kann Ziele und Zwecke mit um … zu und damit ausdrücken.",
      "Ich kann einer Person Tipps zu Konto und Finanzen geben."
    ],
    "vocabulary": [
      {
        "word": "das Konto",
        "forms": "die Konten",
        "english": "bank account",
        "example": "Ich möchte ein Konto eröffnen."
      },
      {
        "word": "eröffnen",
        "forms": "eröffnet – hat eröffnet",
        "english": "to open",
        "example": "Für das Konto brauchen Sie Ihren Pass."
      },
      {
        "word": "überweisen",
        "forms": "überweist – hat überwiesen",
        "english": "to transfer",
        "example": "Ich überweise die Miete am Monatsanfang."
      },
      {
        "word": "die Überweisung",
        "forms": "die Überweisungen",
        "english": "bank transfer",
        "example": "Die Überweisung dauert einen Tag."
      },
      {
        "word": "abheben",
        "forms": "hebt ab – hat abgehoben",
        "english": "to withdraw",
        "example": "Ich hebe 100 Euro am Automaten ab."
      },
      {
        "word": "die Gebühr",
        "forms": "die Gebühren",
        "english": "fee",
        "example": "Das Konto kostet keine Gebühren."
      },
      {
        "word": "der Kredit",
        "forms": "die Kredite",
        "english": "loan",
        "example": "Sie brauchen einen Kredit für das Auto."
      },
      {
        "word": "die Zinsen",
        "forms": "Pl.",
        "english": "interest",
        "example": "Die Zinsen sind gestiegen."
      },
      {
        "word": "die Geheimzahl",
        "forms": "die Geheimzahlen",
        "english": "PIN",
        "example": "Sagen Sie niemandem Ihre Geheimzahl!"
      },
      {
        "word": "der Geldautomat",
        "forms": "die Geldautomaten",
        "english": "cash machine",
        "example": "Wo ist der nächste Geldautomat?"
      },
      {
        "word": "sparen für",
        "forms": "spart – hat gespart",
        "english": "to save for",
        "example": "Ich spare für ein neues Fahrrad."
      },
      {
        "word": "ausgeben",
        "forms": "gibt aus – hat ausgegeben",
        "english": "to spend",
        "example": "Ich gebe zu viel Geld für Kleidung aus."
      }
    ],
    "grammar": {
      "explanation": "<p>To express a <b>purpose</b> (wozu? = what for?), use <b>um … zu</b> or <b>damit</b>.</p><ul><li><b>um … zu + infinitive</b>: when the subject of both parts is the <b>same</b>: Ich spare, <b>um</b> ein Auto <b>zu kaufen</b>. (ich spare / ich kaufe)</li><li><b>damit + Nebensatz</b>: when the subjects are <b>different</b>: Ich spare, <b>damit</b> meine Kinder studieren <b>können</b>.</li><li>damit also works with the same subject, but um … zu sounds better.</li><li>Separable verbs: um Geld ab<b>zu</b>heben.</li></ul>",
      "table": {
        "headers": [
          "Subjekte",
          "Beispiel"
        ],
        "rows": [
          [
            "gleich → um … zu",
            "Ich gehe zur Bank, um ein Konto zu eröffnen."
          ],
          [
            "gleich → um … zu (trennbar)",
            "Er geht zum Automaten, um Geld abzuheben."
          ],
          [
            "verschieden → damit",
            "Ich gebe dir meine IBAN, damit du mir das Geld überweist."
          ],
          [
            "verschieden → damit",
            "Die Bank schickt eine TAN, damit niemand anders Geld abhebt."
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich arbeite am Wochenende, um mehr Geld zu verdienen.",
          "english": "I work at weekends to earn more money."
        },
        {
          "german": "Wir brauchen einen Kredit, um eine Wohnung zu kaufen.",
          "english": "We need a loan to buy a flat."
        },
        {
          "german": "Ich schreibe dir die IBAN auf, damit du sie nicht vergisst.",
          "english": "I will write down the IBAN for you so that you do not forget it."
        },
        {
          "german": "Sie geht zur Bank, um Geld abzuheben.",
          "english": "She goes to the bank to withdraw money."
        },
        {
          "german": "Die Eltern sparen, damit die Kinder später studieren können.",
          "english": "The parents save so that the children can study later."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich gehe zur Bank, ___ ein Konto zu eröffnen.",
          "answers": [
            "um"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich lerne viel, um die Prüfung ___. (bestehen)",
          "answers": [
            "zu bestehen"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich erkläre es dir, ___ du es verstehst.",
          "answers": [
            "damit"
          ],
          "hint": ""
        },
        {
          "sentence": "Er fährt zum Automaten, um Geld ___. (abheben)",
          "answers": [
            "abzuheben"
          ],
          "hint": ""
        },
        {
          "sentence": "Sprich lauter, damit alle dich ___. (hören)",
          "answers": [
            "hören"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir sparen, ___ wir in den Urlaub fahren können.",
          "answers": [
            "damit",
            "um"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Ein Konto eröffnen",
      "text": "Bankberaterin: Guten Tag, wie kann ich Ihnen helfen? Kunde: Ich möchte ein Girokonto eröffnen, um mein Gehalt zu bekommen. Bankberaterin: Gern. Haben Sie Ihren Pass und eine Meldebescheinigung dabei? Kunde: Ja, hier bitte. Was kostet das Konto? Bankberaterin: Wenn monatlich mindestens tausend Euro eingehen, ist das Konto kostenlos. Sonst kostet es vier Euro fünfzig im Monat. Sie bekommen eine Bankkarte, um am Automaten Geld abzuheben, und eine App für das Online-Banking. Ihre Geheimzahl schicken wir Ihnen per Post, damit sie sicher ist. Kunde: Wie lange dauert das? Bankberaterin: Die Karte kommt in etwa einer Woche.",
      "questions": [
        {
          "prompt": "Warum möchte der Kunde ein Konto?",
          "options": [
            "um sein Gehalt zu bekommen",
            "um einen Kredit zu bekommen",
            "um zu sparen"
          ],
          "answer": 0
        },
        {
          "prompt": "Wann ist das Konto kostenlos?",
          "options": [
            "immer",
            "wenn mindestens 1000 Euro im Monat eingehen",
            "für Studenten"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie kommt die Geheimzahl?",
          "options": [
            "per E-Mail",
            "per Post",
            "per SMS"
          ],
          "answer": 1
        },
        {
          "prompt": "Wann kommt die Karte?",
          "options": [
            "sofort",
            "in etwa einer Woche",
            "in einem Monat"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib einem Freund, der neu in Deutschland ist: Wie organisiert man seine Finanzen hier?",
      "points": [
        "Wie und wo eröffnet man ein Konto?",
        "Wofür braucht man das Konto? (um … zu)",
        "Tipps zum Sparen",
        "Warnung: Was sollte man nicht tun? (damit …)"
      ],
      "wordRange": {
        "min": 80,
        "max": 120
      },
      "checklist": [
        {
          "label": "um … zu",
          "pattern": "\\bum\\b[^.,]*\\bzu\\s+\\w+"
        },
        {
          "label": "damit-Satz",
          "pattern": "\\bdamit\\b"
        },
        {
          "label": "Konto / Bank",
          "pattern": "(konto|bank)"
        },
        {
          "label": "sparen / ausgeben",
          "pattern": "(spar|ausgeb|gibst)"
        },
        {
          "label": "Ratschlag (solltest / musst)",
          "pattern": "\\b(solltest|musst|kannst)\\b"
        }
      ],
      "phrases": [
        "Lieber Samir,",
        "Zuerst solltest du ein Konto eröffnen, um …",
        "Du brauchst das Konto, damit …",
        "Mein Spartipp: …",
        "Pass auf, damit …",
        "Wenn du Fragen hast, …"
      ],
      "modelText": "Lieber Samir,\n\nwillkommen in Deutschland! Zuerst solltest du ein Girokonto eröffnen, um dein Gehalt zu bekommen und die Miete zu überweisen. Viele Online-Banken sind kostenlos. Du brauchst nur deinen Pass und die Meldebescheinigung.\n\nMein Spartipp: Mach am Monatsanfang einen Dauerauftrag auf ein Sparkonto, damit du das Geld nicht ausgibst. In Deutschland bezahlt man übrigens oft noch bar, deshalb solltest du immer etwas Bargeld dabeihaben.\n\nPass gut auf deine Geheimzahl auf, damit niemand dein Konto benutzen kann. Und klick nie auf Links in E-Mails von der „Bank“!\n\nViele Grüße\nAhmed"
    },
    "dialogue": {
      "title": "Am Bankschalter",
      "situation": "A customer has a problem with his card.",
      "lines": [
        {
          "speaker": "Kunde",
          "german": "Guten Tag. Der Automat hat meine Karte {behalten}.",
          "english": "Hello. The machine kept my card."
        },
        {
          "speaker": "Bankangestellte",
          "german": "Oh. Haben Sie die Geheimzahl dreimal falsch {eingegeben}?",
          "english": "Oh. Did you enter the PIN wrong three times?"
        },
        {
          "speaker": "Kunde",
          "german": "Ja, leider. Ich brauche die Karte, um Geld {abzuheben}.",
          "english": "Yes, unfortunately. I need the card to withdraw money."
        },
        {
          "speaker": "Bankangestellte",
          "german": "Ich bestelle Ihnen eine neue Karte. Sie {kostet} zehn Euro.",
          "english": "I will order you a new card. It costs ten euros."
        },
        {
          "speaker": "Kunde",
          "german": "Und was mache ich bis dahin? Ich muss die {Miete} bezahlen.",
          "english": "And what do I do until then? I have to pay the rent."
        },
        {
          "speaker": "Bankangestellte",
          "german": "Sie können online eine {Überweisung} machen.",
          "english": "You can make a transfer online."
        },
        {
          "speaker": "Kunde",
          "german": "Gut. Können Sie mir die neue PIN per App schicken, {damit} es schneller geht?",
          "english": "Good. Can you send me the new PIN via the app so it goes faster?"
        },
        {
          "speaker": "Bankangestellte",
          "german": "Ja, das geht. Bitte {unterschreiben} Sie hier.",
          "english": "Yes, that works. Please sign here."
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich lerne Deutsch, ___ in Deutschland zu arbeiten.",
          "options": [
            "um",
            "damit",
            "dass"
          ],
          "answer": 0
        },
        {
          "prompt": "Ich gebe dir Geld, ___ du ein Ticket kaufst.",
          "options": [
            "um",
            "damit",
            "zu"
          ],
          "answer": 1
        },
        {
          "prompt": "Er trainiert, um fit ___ bleiben.",
          "options": [
            "zu",
            "um",
            "damit"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Satz ist richtig?",
          "options": [
            "Ich spare, um ein Auto kaufen.",
            "Ich spare, um ein Auto zu kaufen.",
            "Ich spare, um zu ein Auto kaufen."
          ],
          "answer": 1
        },
        {
          "prompt": "„damit“ benutzt man, wenn …",
          "options": [
            "die Subjekte verschieden sind",
            "es keinen Grund gibt",
            "man über die Zeit spricht"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Geld vom Automaten holen heißt …",
          "options": [
            "abheben",
            "überweisen",
            "sparen"
          ],
          "answer": 0
        },
        {
          "prompt": "„die Gebühr“ ist …",
          "options": [
            "Geld, das man für einen Service zahlt",
            "ein Kredit",
            "ein Geschenk"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was kostet das Konto sonst?",
          "options": [
            "4,50 Euro im Monat",
            "10 Euro im Monat",
            "nichts"
          ],
          "answer": 0
        },
        {
          "prompt": "„ausgeben“ – Perfekt:",
          "options": [
            "hat ausgegeben",
            "hat ausgegebt",
            "ist ausgegeben"
          ],
          "answer": 0
        },
        {
          "prompt": "Die „Geheimzahl“ heißt auch …",
          "options": [
            "PIN",
            "IBAN",
            "TAN"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a22-10",
    "level": "a22",
    "number": 10,
    "title": "Technik im Alltag",
    "theme": "Geräte, Erfindungen & Reparaturen",
    "grammarTopic": "n-Deklination",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Technik",
    "examFocus": "Goethe B1 · Schreiben Teil 3 (formelle Nachricht)",
    "checkpoint": false,
    "objectives": [
      "Ich kann ein technisches Problem beschreiben und reklamieren.",
      "Ich kann Nomen der n-Deklination richtig verwenden.",
      "Ich kann am Telefon mit einer Hotline sprechen."
    ],
    "vocabulary": [
      {
        "word": "das Gerät",
        "forms": "die Geräte",
        "english": "device, appliance",
        "example": "Das Gerät ist kaputt."
      },
      {
        "word": "die Erfindung",
        "forms": "die Erfindungen",
        "english": "invention",
        "example": "Das Telefon war eine wichtige Erfindung."
      },
      {
        "word": "der Kunde",
        "forms": "die Kunden",
        "english": "customer",
        "example": "Der Kunde möchte das Geld zurück."
      },
      {
        "word": "der Techniker",
        "forms": "die Techniker",
        "english": "technician",
        "example": "Der Techniker kommt morgen."
      },
      {
        "word": "der Experte",
        "forms": "die Experten",
        "english": "expert",
        "example": "Wir fragen einen Experten."
      },
      {
        "word": "der Kollege",
        "forms": "die Kollegen",
        "english": "colleague",
        "example": "Ich helfe meinem Kollegen mit dem Computer."
      },
      {
        "word": "die Garantie",
        "forms": "die Garantien",
        "english": "warranty",
        "example": "Das Handy hat noch zwei Jahre Garantie."
      },
      {
        "word": "reparieren",
        "forms": "repariert – hat repariert",
        "english": "to repair",
        "example": "Kann man den Drucker reparieren?"
      },
      {
        "word": "funktionieren",
        "forms": "funktioniert – hat funktioniert",
        "english": "to work, function",
        "example": "Die Waschmaschine funktioniert nicht."
      },
      {
        "word": "die Bedienungsanleitung",
        "forms": "die Bedienungsanleitungen",
        "english": "user manual",
        "example": "Lies zuerst die Bedienungsanleitung!"
      },
      {
        "word": "einschalten",
        "forms": "schaltet ein – hat eingeschaltet",
        "english": "to switch on",
        "example": "Schalte bitte den Fernseher ein."
      },
      {
        "word": "der Nachbar",
        "forms": "die Nachbarn",
        "english": "neighbour",
        "example": "Ich frage den Nachbarn nach einer Bohrmaschine."
      }
    ],
    "grammar": {
      "explanation": "<p>A group of <b>masculine</b> nouns takes <b>-(e)n</b> in every case except Nominativ singular: this is the <b>n-Deklination</b>.</p><ul><li>Nouns ending in <b>-e</b> for people/animals: der Kunde, der Kollege, der Junge, der Experte, der Löwe.</li><li>Many foreign words ending in <b>-ent, -ant, -ist, -at, -oge</b>: der Student, der Praktikant, der Journalist, der Automat (!), der Biologe.</li><li>Some others: der Mensch, der Herr (→ Herrn), der Nachbar, der Bauer, der Name (→ Namens in Genitiv).</li><li>Der Techniker repariert das Gerät. BUT: Ich rufe den Techniker an (normal noun) · Ich rufe den Experte<b>n</b> an (n-Deklination).</li></ul>",
      "table": {
        "headers": [
          "",
          "Singular",
          "Plural"
        ],
        "rows": [
          [
            "Nominativ",
            "der Kunde",
            "die Kunden"
          ],
          [
            "Akkusativ",
            "den Kunden",
            "die Kunden"
          ],
          [
            "Dativ",
            "dem Kunden",
            "den Kunden"
          ],
          [
            "Genitiv",
            "des Kunden",
            "der Kunden"
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich habe den Kunden zurückgerufen.",
          "english": "I called the customer back."
        },
        {
          "german": "Kannst du dem Kollegen helfen?",
          "english": "Can you help the colleague?"
        },
        {
          "german": "Wir haben einen Experten gefragt.",
          "english": "We asked an expert."
        },
        {
          "german": "Der Automat gibt dem Studenten kein Geld.",
          "english": "The machine does not give the student any money."
        },
        {
          "german": "Guten Tag, Herr Müller – ich habe eine Frage an Herrn Müller.",
          "english": "Good day, Mr Müller – I have a question for Mr Müller."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich spreche mit dem Kollege___.",
          "answers": [
            "n"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir brauchen einen Experte___.",
          "answers": [
            "n"
          ],
          "hint": ""
        },
        {
          "sentence": "Kennst du den Student___ aus Spanien?",
          "answers": [
            "en"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich schreibe Herr___ Schmidt eine E-Mail.",
          "answers": [
            "n"
          ],
          "hint": ""
        },
        {
          "sentence": "Der Kunde ___ zufrieden. (sein)",
          "answers": [
            "ist"
          ],
          "hint": "Nominativ – no -n"
        },
        {
          "sentence": "Frag doch den Nachbar___!",
          "answers": [
            "n"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Die Hotline",
      "text": "Sie sind mit dem Kundenservice von ElektroPlus verbunden. Mitarbeiter: Guten Tag, mein Name ist Stein. Was kann ich für Sie tun? Kundin: Meine neue Spülmaschine funktioniert nicht. Sie piept nur und zeigt einen Fehler an: E vierundzwanzig. Mitarbeiter: Haben Sie schon in der Bedienungsanleitung nachgeschaut? Kundin: Ja, aber ich verstehe den Text nicht. Mitarbeiter: Der Fehler bedeutet, dass das Wasser nicht abläuft. Bitte kontrollieren Sie zuerst den Filter. Kundin: Den Filter habe ich schon sauber gemacht. Mitarbeiter: Dann schicke ich Ihnen einen Techniker. Das Gerät hat noch Garantie, deshalb ist die Reparatur kostenlos. Der Kollege kommt am Mittwoch zwischen acht und zwölf Uhr.",
      "questions": [
        {
          "prompt": "Welches Gerät ist kaputt?",
          "options": [
            "die Waschmaschine",
            "die Spülmaschine",
            "der Kühlschrank"
          ],
          "answer": 1
        },
        {
          "prompt": "Was bedeutet der Fehler?",
          "options": [
            "Das Wasser läuft nicht ab.",
            "Es gibt keinen Strom.",
            "Die Tür ist offen."
          ],
          "answer": 0
        },
        {
          "prompt": "Warum ist die Reparatur kostenlos?",
          "options": [
            "Das Gerät hat noch Garantie.",
            "Der Techniker ist ein Freund.",
            "Es ist ein Sonderangebot."
          ],
          "answer": 0
        },
        {
          "prompt": "Wann kommt der Techniker?",
          "options": [
            "Mittwochvormittag",
            "Montagnachmittag",
            "heute Abend"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Dein Laptop, Handy oder Haushaltsgerät ist kaputt. Schreib eine Reklamation an den Händler.",
      "points": [
        "Was hast du wann gekauft?",
        "Was funktioniert nicht?",
        "Was hast du schon probiert?",
        "Was erwartest du (Reparatur, neues Gerät, Geld)?"
      ],
      "wordRange": {
        "min": 80,
        "max": 120
      },
      "checklist": [
        {
          "label": "formelle Anrede",
          "pattern": "^\\s*sehr geehrte"
        },
        {
          "label": "funktioniert nicht / kaputt",
          "pattern": "(funktioniert nicht|kaputt|defekt)"
        },
        {
          "label": "Garantie",
          "pattern": "garantie"
        },
        {
          "label": "n-Deklination (Kunden/Kollegen/Experten/Techniker…)",
          "pattern": "\\b(kunden|kollegen|experten|technikern|nachbarn|herrn)\\b"
        },
        {
          "label": "Forderung (Ich erwarte / Bitte …)",
          "pattern": "(erwarte|bitte|möchte)"
        }
      ],
      "phrases": [
        "Sehr geehrte Damen und Herren,",
        "am … habe ich bei Ihnen … gekauft.",
        "Leider funktioniert … seit … nicht mehr.",
        "Ich habe schon …",
        "Das Gerät hat noch Garantie.",
        "Ich bitte Sie, …",
        "Mit freundlichen Grüßen"
      ],
      "modelText": "Sehr geehrte Damen und Herren,\n\nam 12. Januar habe ich in Ihrem Geschäft einen Laptop der Marke Nova gekauft. Leider funktioniert der Akku seit einer Woche nicht mehr richtig: Der Laptop geht nach zwanzig Minuten aus.\n\nIch habe schon alle Updates installiert und einen Kollegen gefragt, der Experte für Computer ist. Er meint, dass der Akku defekt ist. Das Gerät hat noch zwei Jahre Garantie.\n\nIch bitte Sie, den Laptop zu reparieren oder mir ein neues Gerät zu schicken. Als Kunde erwarte ich eine schnelle Lösung, weil ich den Laptop für die Arbeit brauche.\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "Im Elektronikladen",
      "situation": "A customer wants to buy a new phone.",
      "lines": [
        {
          "speaker": "Verkäufer",
          "german": "Guten Tag! Kann ich Ihnen {helfen}?",
          "english": "Hello! Can I help you?"
        },
        {
          "speaker": "Kundin",
          "german": "Ja, ich suche ein Handy für meinen {Neffen}. Er ist sechzehn.",
          "english": "Yes, I am looking for a phone for my nephew. He is sixteen."
        },
        {
          "speaker": "Verkäufer",
          "german": "Dieses Modell ist sehr beliebt bei {Studenten} und Schülern.",
          "english": "This model is very popular with students and pupils."
        },
        {
          "speaker": "Kundin",
          "german": "Wie lange hält der {Akku}?",
          "english": "How long does the battery last?"
        },
        {
          "speaker": "Verkäufer",
          "german": "Ungefähr zwei Tage. Und es hat zwei Jahre {Garantie}.",
          "english": "About two days. And it has a two-year warranty."
        },
        {
          "speaker": "Kundin",
          "german": "Kann ich es umtauschen, wenn es dem {Jungen} nicht gefällt?",
          "english": "Can I exchange it if the boy does not like it?"
        },
        {
          "speaker": "Verkäufer",
          "german": "Ja, innerhalb von vierzehn {Tagen}.",
          "english": "Yes, within fourteen days."
        },
        {
          "speaker": "Kundin",
          "german": "Super, dann nehme ich es. Kann ich mit {Karte} zahlen?",
          "english": "Great, then I will take it. Can I pay by card?"
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich habe den ___ angerufen.",
          "options": [
            "Kunde",
            "Kunden",
            "Kundes"
          ],
          "answer": 1
        },
        {
          "prompt": "Der ___ hat eine Frage.",
          "options": [
            "Student",
            "Studenten",
            "Studente"
          ],
          "answer": 0
        },
        {
          "prompt": "Wir helfen dem ___.",
          "options": [
            "Nachbarn",
            "Nachbar",
            "Nachbare"
          ],
          "answer": 0
        },
        {
          "prompt": "Welches Nomen gehört zur n-Deklination?",
          "options": [
            "der Lehrer",
            "der Kollege",
            "der Tisch"
          ],
          "answer": 1
        },
        {
          "prompt": "Ich schreibe Herrn Wolf. „Herrn“ ist …",
          "options": [
            "Dativ der n-Deklination",
            "Plural",
            "ein Fehler"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was liest man, wenn man ein Gerät nicht versteht?",
          "options": [
            "die Bedienungsanleitung",
            "die Rechnung",
            "den Vertrag"
          ],
          "answer": 0
        },
        {
          "prompt": "„funktionieren“ – Gegenteil:",
          "options": [
            "kaputt sein",
            "einschalten",
            "reparieren"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was hat die Kundin schon sauber gemacht?",
          "options": [
            "die Tür",
            "den Filter",
            "den Boden"
          ],
          "answer": 1
        },
        {
          "prompt": "„die Erfindung“ kommt von …",
          "options": [
            "erfinden",
            "finden",
            "empfinden"
          ],
          "answer": 0
        },
        {
          "prompt": "„einschalten“ – Gegenteil:",
          "options": [
            "ausschalten",
            "umschalten",
            "anschalten"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a22-11",
    "level": "a22",
    "number": 11,
    "title": "Reiseerinnerungen",
    "theme": "Erlebnisse & Zeitangaben",
    "grammarTopic": "Temporale Nebensätze: als, wenn, bevor, während",
    "cefr": "A2/B1",
    "grammarFocus": "productive",
    "domain": "Reisen und Verkehr",
    "examFocus": "Goethe A2 · Sprechen Teil 2 (über sich erzählen)",
    "checkpoint": false,
    "objectives": [
      "Ich kann von einer Reise oder einem Erlebnis zusammenhängend erzählen.",
      "Ich kann zeitliche Beziehungen mit als, wenn, bevor und während ausdrücken.",
      "Ich kann den Unterschied zwischen als und wenn erklären und anwenden."
    ],
    "vocabulary": [
      {
        "word": "das Erlebnis",
        "forms": "die Erlebnisse",
        "english": "experience (event)",
        "example": "Die Reise war ein tolles Erlebnis."
      },
      {
        "word": "die Erinnerung",
        "forms": "die Erinnerungen",
        "english": "memory",
        "example": "Ich habe viele Erinnerungen an Italien."
      },
      {
        "word": "der Rucksack",
        "forms": "die Rucksäcke",
        "english": "backpack",
        "example": "Ich reise nur mit einem Rucksack."
      },
      {
        "word": "die Abfahrt",
        "forms": "die Abfahrten",
        "english": "departure",
        "example": "Die Abfahrt ist um sechs Uhr."
      },
      {
        "word": "die Ankunft",
        "forms": "die Ankünfte",
        "english": "arrival",
        "example": "Bei der Ankunft hat es geregnet."
      },
      {
        "word": "verpassen",
        "forms": "verpasst – hat verpasst",
        "english": "to miss",
        "example": "Wir haben den letzten Bus verpasst."
      },
      {
        "word": "sich verlaufen",
        "forms": "verläuft sich – hat sich verlaufen",
        "english": "to get lost (on foot)",
        "example": "In Venedig haben wir uns verlaufen."
      },
      {
        "word": "unterwegs",
        "forms": "",
        "english": "on the way",
        "example": "Unterwegs haben wir nette Leute getroffen."
      },
      {
        "word": "der Reiseführer",
        "forms": "die Reiseführer",
        "english": "guidebook, guide",
        "example": "Laut Reiseführer ist das Museum montags zu."
      },
      {
        "word": "die Grenze",
        "forms": "die Grenzen",
        "english": "border",
        "example": "An der Grenze mussten wir lange warten."
      },
      {
        "word": "abenteuerlich",
        "forms": "",
        "english": "adventurous",
        "example": "Die Fahrt durch die Berge war abenteuerlich."
      },
      {
        "word": "einmalig",
        "forms": "",
        "english": "unique, once-in-a-lifetime",
        "example": "Der Sonnenuntergang war einmalig."
      }
    ],
    "grammar": {
      "explanation": "<p>Time clauses are Nebensätze (verb at the end).</p><ul><li><b>als</b> = when, for a <b>single</b> event in the <b>past</b>: <b>Als</b> ich in Rom war, habe ich den Papst gesehen.</li><li><b>wenn</b> = when/whenever, for the <b>present/future</b> or for <b>repeated</b> events in the past: (Immer) <b>wenn</b> wir in Italien waren, haben wir Pizza gegessen.</li><li><b>bevor</b> = before: <b>Bevor</b> ich reise, packe ich den Koffer.</li><li><b>während</b> = while (two things at the same time): <b>Während</b> ich fahre, hört mein Mann Musik.</li></ul><p>Don't mix up the Präposition <b>vor</b> + noun (vor der Reise) with the Konjunktion <b>bevor</b> + clause.</p>",
      "table": {
        "headers": [
          "Konnektor",
          "Bedeutung",
          "Beispiel"
        ],
        "rows": [
          [
            "als",
            "einmal, Vergangenheit",
            "Als ich zwölf war, bin ich nach Deutschland gekommen."
          ],
          [
            "wenn",
            "immer / Gegenwart / Zukunft",
            "Wenn ich in München bin, besuche ich dich."
          ],
          [
            "bevor",
            "zuerst A, dann B",
            "Bevor du losfährst, ruf mich an."
          ],
          [
            "während",
            "gleichzeitig",
            "Während es regnete, waren wir im Museum."
          ]
        ]
      },
      "examples": [
        {
          "german": "Als wir in Wien ankamen, war es schon dunkel.",
          "english": "When we arrived in Vienna, it was already dark."
        },
        {
          "german": "Immer wenn ich fliege, bin ich nervös.",
          "english": "Whenever I fly, I am nervous."
        },
        {
          "german": "Bevor wir abfahren, tanken wir.",
          "english": "Before we set off, we will fill up."
        },
        {
          "german": "Während ich im Zug saß, habe ich ein Buch gelesen.",
          "english": "While I sat on the train, I read a book."
        },
        {
          "german": "Als ich den Bus verpasst habe, bin ich zu Fuß gegangen.",
          "english": "When I missed the bus, I walked."
        }
      ],
      "exercises": [
        {
          "sentence": "___ ich ein Kind war, bin ich oft gereist.",
          "answers": [
            "Als",
            "als"
          ],
          "hint": "once, past"
        },
        {
          "sentence": "Immer ___ ich Zeit habe, gehe ich wandern.",
          "answers": [
            "wenn"
          ],
          "hint": ""
        },
        {
          "sentence": "___ du gehst, mach bitte das Licht aus.",
          "answers": [
            "Bevor",
            "bevor"
          ],
          "hint": ""
        },
        {
          "sentence": "___ ich koche, höre ich Radio.",
          "answers": [
            "Während",
            "während"
          ],
          "hint": ""
        },
        {
          "sentence": "Als wir in Paris ___, hat es geregnet. (sein, Präteritum)",
          "answers": [
            "waren"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich putze die Zähne, bevor ich ins Bett ___. (gehen)",
          "answers": [
            "gehe"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Meine abenteuerlichste Reise",
      "text": "Als ich zwanzig war, bin ich mit zwei Freunden mit dem Rucksack durch Marokko gereist. Bevor wir losgefahren sind, haben wir nur die erste Nacht gebucht. Als wir in Marrakesch ankamen, war es schon dunkel, und wir haben uns sofort in der Altstadt verlaufen. Ein netter Junge hat uns zum Hotel gebracht. Während wir in der Wüste waren, haben wir in einem Zelt geschlafen. Der Sternenhimmel war einmalig. Einmal haben wir den Bus verpasst und mussten zehn Stunden warten. Aber immer wenn ich heute daran denke, muss ich lachen. Das war die beste Reise meines Lebens.",
      "questions": [
        {
          "prompt": "Wie alt war die Person bei der Reise?",
          "options": [
            "achtzehn",
            "zwanzig",
            "dreißig"
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist passiert, als sie in Marrakesch ankamen?",
          "options": [
            "Sie haben sich verlaufen.",
            "Sie haben den Bus verpasst.",
            "Sie haben im Zelt geschlafen."
          ],
          "answer": 0
        },
        {
          "prompt": "Wo haben sie in der Wüste geschlafen?",
          "options": [
            "im Hotel",
            "im Zelt",
            "im Bus"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie lange mussten sie auf den nächsten Bus warten?",
          "options": [
            "zwei Stunden",
            "zehn Stunden",
            "einen Tag"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Erzähl von einer besonderen Reise oder einem Erlebnis.",
      "points": [
        "Wann und wohin bist du gereist?",
        "Was ist passiert, als du angekommen bist?",
        "Was hast du gemacht, während …?",
        "Was hast du gelernt? Woran denkst du gern?"
      ],
      "wordRange": {
        "min": 90,
        "max": 130
      },
      "checklist": [
        {
          "label": "als (einmal, Vergangenheit)",
          "pattern": "\\bals\\b"
        },
        {
          "label": "wenn (immer)",
          "pattern": "\\bwenn\\b"
        },
        {
          "label": "bevor",
          "pattern": "\\bbevor\\b"
        },
        {
          "label": "während",
          "pattern": "\\bwährend\\b"
        },
        {
          "label": "Perfekt / Präteritum",
          "pattern": "\\b(bin|habe|war|hatte|sind|haben)\\b"
        }
      ],
      "phrases": [
        "Als ich … war, bin ich nach … gereist.",
        "Bevor wir losgefahren sind, …",
        "Als wir angekommen sind, …",
        "Während wir …, …",
        "Immer wenn ich daran denke, …"
      ],
      "modelText": "Als ich 2019 mein Masterstudium begonnen habe, bin ich zum ersten Mal in die Alpen gefahren. Bevor wir losgefahren sind, hat mein Freund mir Wanderschuhe geliehen, weil ich keine hatte. Als wir an der Hütte angekommen sind, hat es plötzlich geschneit – im Juni! Während die anderen Karten gespielt haben, habe ich stundenlang aus dem Fenster geschaut. Am nächsten Morgen war der Himmel ganz klar, und wir sind auf den Gipfel gestiegen. Immer wenn ich heute Fotos von dieser Tour sehe, bekomme ich Lust auf die Berge. Ich habe gelernt: Man sollte immer warme Kleidung mitnehmen."
    },
    "dialogue": {
      "title": "Urlaubsfotos",
      "situation": "Colleagues talk about a holiday after returning.",
      "lines": [
        {
          "speaker": "Jonas",
          "german": "Und, wie war Portugal? {Als} du losgefahren bist, hat es hier geregnet.",
          "english": "So, how was Portugal? When you left, it was raining here."
        },
        {
          "speaker": "Elena",
          "german": "Fantastisch! Aber {bevor} wir in Lissabon waren, gab es Chaos.",
          "english": "Fantastic! But before we were in Lisbon, there was chaos."
        },
        {
          "speaker": "Jonas",
          "german": "Was ist {passiert}?",
          "english": "What happened?"
        },
        {
          "speaker": "Elena",
          "german": "Wir haben in Madrid den Anschlusszug {verpasst}.",
          "english": "We missed the connecting train in Madrid."
        },
        {
          "speaker": "Jonas",
          "german": "Oh nein! Was habt ihr gemacht, {während} ihr gewartet habt?",
          "english": "Oh no! What did you do while you were waiting?"
        },
        {
          "speaker": "Elena",
          "german": "Wir haben die Stadt angeschaut. {Wenn} man Zeit hat, ist Madrid super.",
          "english": "We looked around the city. If you have time, Madrid is great."
        },
        {
          "speaker": "Jonas",
          "german": "Und in Lissabon?",
          "english": "And in Lisbon?"
        },
        {
          "speaker": "Elena",
          "german": "{Immer} wenn wir Hunger hatten, haben wir Pastéis de Nata gegessen!",
          "english": "Whenever we were hungry, we ate pastéis de nata!"
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "___ ich gestern nach Hause kam, war niemand da.",
          "options": [
            "Als",
            "Wenn",
            "Während"
          ],
          "answer": 0
        },
        {
          "prompt": "___ ich nach Hamburg fahre, besuche ich meine Tante.",
          "options": [
            "Wenn",
            "Als",
            "Bevor nicht"
          ],
          "answer": 0
        },
        {
          "prompt": "___ du schläfst, räume ich auf.",
          "options": [
            "Während",
            "Als",
            "Bevor"
          ],
          "answer": 0
        },
        {
          "prompt": "„vor“ oder „bevor“? ___ dem Essen wasche ich die Hände.",
          "options": [
            "Vor",
            "Bevor",
            "Als"
          ],
          "answer": 0
        },
        {
          "prompt": "Immer ___ es regnete, blieben wir zu Hause.",
          "options": [
            "wenn",
            "als",
            "bevor"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„verpassen“ heißt …",
          "options": [
            "zu spät kommen und etwas nicht bekommen",
            "etwas kaufen",
            "sich anziehen"
          ],
          "answer": 0
        },
        {
          "prompt": "„die Ankunft“ – Gegenteil:",
          "options": [
            "die Abfahrt",
            "die Grenze",
            "die Reise"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wer hat ihnen in Marrakesch geholfen?",
          "options": [
            "ein Polizist",
            "ein netter Junge",
            "der Hotelbesitzer"
          ],
          "answer": 1
        },
        {
          "prompt": "„einmalig“ bedeutet …",
          "options": [
            "einzigartig, besonders",
            "einmal pro Woche",
            "langweilig"
          ],
          "answer": 0
        },
        {
          "prompt": "„sich verlaufen“ passiert …",
          "options": [
            "zu Fuß",
            "im Flugzeug",
            "beim Essen"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "a22-12",
    "level": "a22",
    "number": 12,
    "title": "Feste & Traditionen",
    "theme": "Feiertage in Deutschland und anderswo",
    "grammarTopic": "Konnektoren: denn, trotzdem, sonst, deshalb",
    "cefr": "A2",
    "grammarFocus": "productive",
    "domain": "Feste und Traditionen",
    "examFocus": "Goethe A2 · Sprechen Teil 3 (etwas gemeinsam planen)",
    "checkpoint": true,
    "objectives": [
      "Ich kann ein Fest aus meinem Land beschreiben und mit Deutschland vergleichen.",
      "Ich kann Sätze mit denn, deshalb, trotzdem und sonst verbinden.",
      "Ich kann eine Einladung aushandeln und gemeinsam etwas planen."
    ],
    "vocabulary": [
      {
        "word": "der Feiertag",
        "forms": "die Feiertage",
        "english": "public holiday",
        "example": "Am Feiertag sind die Geschäfte zu."
      },
      {
        "word": "die Tradition",
        "forms": "die Traditionen",
        "english": "tradition",
        "example": "Das ist eine alte Tradition."
      },
      {
        "word": "der Brauch",
        "forms": "die Bräuche",
        "english": "custom",
        "example": "Zu Ostern gibt es viele Bräuche."
      },
      {
        "word": "Weihnachten",
        "forms": "",
        "english": "Christmas",
        "example": "An Weihnachten trifft sich die Familie."
      },
      {
        "word": "Ostern",
        "forms": "",
        "english": "Easter",
        "example": "Zu Ostern suchen Kinder Eier."
      },
      {
        "word": "das Zuckerfest",
        "forms": "die Zuckerfeste",
        "english": "Eid al-Fitr",
        "example": "Zum Zuckerfest besuchen wir die Familie."
      },
      {
        "word": "der Weihnachtsmarkt",
        "forms": "die Weihnachtsmärkte",
        "english": "Christmas market",
        "example": "Der Weihnachtsmarkt öffnet Ende November."
      },
      {
        "word": "das Feuerwerk",
        "forms": "die Feuerwerke",
        "english": "fireworks",
        "example": "An Silvester gibt es ein großes Feuerwerk."
      },
      {
        "word": "die Fastenzeit",
        "forms": "die Fastenzeiten",
        "english": "fasting period",
        "example": "In der Fastenzeit isst man tagsüber nichts."
      },
      {
        "word": "dekorieren",
        "forms": "dekoriert – hat dekoriert",
        "english": "to decorate",
        "example": "Wir dekorieren die Wohnung mit Lichtern."
      },
      {
        "word": "sich verkleiden",
        "forms": "verkleidet sich – hat sich verkleidet",
        "english": "to dress up",
        "example": "Im Fasching verkleiden sich viele Leute."
      },
      {
        "word": "feierlich",
        "forms": "",
        "english": "festive, solemn",
        "example": "Die Stimmung war sehr feierlich."
      }
    ],
    "grammar": {
      "explanation": "<p>Connectors link ideas. Their <b>position</b> changes word order:</p><ul><li><b>Position 0</b> (no effect on word order): <b>und, aber, oder, denn, sondern</b>: Ich gehe nicht zum Fest, <b>denn</b> ich <b>bin</b> krank. (denn = because, but verb stays in position 2)</li><li><b>Position 1</b> (verb follows directly): <b>deshalb</b> (consequence), <b>trotzdem</b> (nevertheless), <b>sonst</b> (otherwise), <b>dann, danach</b>: Ich bin krank, <b>trotzdem gehe</b> ich zum Fest.</li><li><b>Nebensatz</b> (verb at the end): weil, obwohl, wenn, dass.</li></ul><p>Compare: weil ich krank <b>bin</b> · denn ich <b>bin</b> krank · deshalb <b>bleibe</b> ich zu Hause.</p>",
      "table": {
        "headers": [
          "Konnektor",
          "Position",
          "Beispiel"
        ],
        "rows": [
          [
            "denn (Grund)",
            "0",
            "Wir feiern nicht, denn wir haben keine Zeit."
          ],
          [
            "deshalb (Folge)",
            "1",
            "Es ist Feiertag, deshalb ist alles zu."
          ],
          [
            "trotzdem (Gegensatz)",
            "1",
            "Es ist kalt, trotzdem gehen wir zum Weihnachtsmarkt."
          ],
          [
            "sonst (Alternative)",
            "1",
            "Kauf die Geschenke jetzt, sonst ist es zu spät."
          ],
          [
            "weil (Grund)",
            "Nebensatz",
            "Wir feiern nicht, weil wir keine Zeit haben."
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich komme nicht zur Party, denn ich muss arbeiten.",
          "english": "I am not coming to the party because I have to work."
        },
        {
          "german": "Es hat geregnet, trotzdem war das Fest toll.",
          "english": "It rained; nevertheless the festival was great."
        },
        {
          "german": "Morgen ist Feiertag, deshalb habe ich frei.",
          "english": "Tomorrow is a public holiday, so I am off."
        },
        {
          "german": "Beeil dich, sonst verpassen wir das Feuerwerk!",
          "english": "Hurry up, otherwise we will miss the fireworks!"
        },
        {
          "german": "Er isst während Ramadan tagsüber nichts, trotzdem arbeitet er normal.",
          "english": "He eats nothing during the day in Ramadan, yet he works normally."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich bin müde, trotzdem ___ ich mit. (kommen)",
          "answers": [
            "komme"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir bleiben zu Hause, ___ es regnet. (because, position 0)",
          "answers": [
            "denn"
          ],
          "hint": ""
        },
        {
          "sentence": "Morgen ist Sonntag, deshalb ___ die Läden zu. (sein)",
          "answers": [
            "sind"
          ],
          "hint": ""
        },
        {
          "sentence": "Zieh eine Jacke an, ___ wirst du krank.",
          "answers": [
            "sonst"
          ],
          "hint": ""
        },
        {
          "sentence": "Es ist sehr kalt, ___ gehen wir auf den Markt. (nevertheless)",
          "answers": [
            "trotzdem"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich esse kein Fleisch, denn ich ___ Vegetarier. (sein)",
          "answers": [
            "bin"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Feste im Jahr",
      "text": "In Deutschland gibt es viele Feste. Im Februar feiert man in manchen Regionen Fasching oder Karneval. Viele Menschen verkleiden sich und gehen auf die Straße. Zu Ostern suchen die Kinder bunte Eier im Garten. Im Herbst gibt es in München das Oktoberfest, das größte Volksfest der Welt. Es ist sehr voll, trotzdem kommen jedes Jahr sechs Millionen Besucher. Im Dezember öffnen die Weihnachtsmärkte. Man trinkt Glühwein und isst gebrannte Mandeln. An Silvester, dem letzten Tag des Jahres, gibt es um Mitternacht ein Feuerwerk. Auch das Zuckerfest wird in vielen deutschen Städten gefeiert, denn hier leben über fünf Millionen Muslime.",
      "questions": [
        {
          "prompt": "Was machen viele Menschen im Fasching?",
          "options": [
            "Sie verkleiden sich.",
            "Sie suchen Eier.",
            "Sie trinken Glühwein."
          ],
          "answer": 0
        },
        {
          "prompt": "Wie viele Besucher hat das Oktoberfest pro Jahr?",
          "options": [
            "sechshunderttausend",
            "sechs Millionen",
            "sechzig Millionen"
          ],
          "answer": 1
        },
        {
          "prompt": "Was isst man auf dem Weihnachtsmarkt?",
          "options": [
            "gebrannte Mandeln",
            "Ostereier",
            "Bratwurst nur im Sommer"
          ],
          "answer": 0
        },
        {
          "prompt": "Warum wird das Zuckerfest in vielen Städten gefeiert?",
          "options": [
            "Weil es ein Feiertag ist.",
            "Weil dort viele Muslime leben.",
            "Weil es im Dezember ist."
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Beschreib ein wichtiges Fest aus deinem Heimatland für deine deutschen Kollegen.",
      "points": [
        "Wie heißt das Fest und wann feiert man es?",
        "Welche Traditionen und Bräuche gibt es?",
        "Was isst man?",
        "Was ist anders als bei deutschen Festen?"
      ],
      "wordRange": {
        "min": 90,
        "max": 130
      },
      "checklist": [
        {
          "label": "denn",
          "pattern": "\\bdenn\\b"
        },
        {
          "label": "deshalb + Verb",
          "pattern": "\\bdeshalb\\b"
        },
        {
          "label": "trotzdem + Verb",
          "pattern": "\\btrotzdem\\b"
        },
        {
          "label": "Fest / Tradition",
          "pattern": "(fest|tradition|brauch|feier)"
        },
        {
          "label": "Vergleich mit Deutschland",
          "pattern": "(deutschland|hier|anders als)"
        }
      ],
      "phrases": [
        "Das wichtigste Fest in … ist …",
        "Man feiert es im … / am Ende von …",
        "Es ist eine Tradition, dass …",
        "Man isst …, denn …",
        "Es ist sehr heiß, trotzdem …",
        "Anders als in Deutschland …"
      ],
      "modelText": "Das wichtigste Fest in Saudi-Arabien ist das Zuckerfest, Eid al-Fitr. Man feiert es am Ende des Fastenmonats Ramadan, deshalb ist das Datum jedes Jahr anders. Am Morgen gehen die Männer zum Festgebet, und danach besucht man die ganze Familie. Es ist eine Tradition, dass Kinder neue Kleidung tragen und Geld bekommen. Man isst viele Süßigkeiten, denn nach einem Monat Fasten hat jeder Lust darauf. Oft ist es sehr heiß, trotzdem sind alle Straßen voll. Anders als bei Weihnachten in Deutschland dauert das Fest drei Tage, und es gibt keine Geschenke unter einem Baum."
    },
    "dialogue": {
      "title": "Einladung zum Fest",
      "situation": "A colleague invites another to celebrate with her family.",
      "lines": [
        {
          "speaker": "Fatima",
          "german": "Nächste Woche ist das Zuckerfest. Möchtest du zu uns kommen? Wir {feiern} groß.",
          "english": "Next week is Eid. Would you like to come to ours? We are celebrating big."
        },
        {
          "speaker": "Lukas",
          "german": "Sehr gern! Aber ich weiß nicht viel darüber, {denn} ich war noch nie dabei.",
          "english": "With pleasure! But I do not know much about it, because I have never been."
        },
        {
          "speaker": "Fatima",
          "german": "Kein Problem. Komm einfach, und bring Hunger mit, {sonst} ist meine Mutter traurig!",
          "english": "No problem. Just come, and bring an appetite, otherwise my mother will be sad!"
        },
        {
          "speaker": "Lukas",
          "german": "Haha! Soll ich ein {Geschenk} mitbringen?",
          "english": "Haha! Should I bring a present?"
        },
        {
          "speaker": "Fatima",
          "german": "Vielleicht Blumen oder {Süßigkeiten}.",
          "english": "Maybe flowers or sweets."
        },
        {
          "speaker": "Lukas",
          "german": "Am Donnerstag habe ich lange Arbeit, {trotzdem} komme ich.",
          "english": "I have a long day at work on Thursday, but I will come anyway."
        },
        {
          "speaker": "Fatima",
          "german": "Super! Wir fangen spät an, {deshalb} ist das kein Problem.",
          "english": "Great! We start late, so that is no problem."
        },
        {
          "speaker": "Lukas",
          "german": "Dann bis Donnerstag. Ich {freue} mich!",
          "english": "See you Thursday then. I am looking forward to it!"
        }
      ]
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Es regnet, trotzdem ___ wir spazieren.",
          "options": [
            "gehen",
            "wir gehen",
            "gegangen"
          ],
          "answer": 0
        },
        {
          "prompt": "Ich bleibe hier, denn ich ___ krank.",
          "options": [
            "bin",
            "sein",
            "ich bin"
          ],
          "answer": 0
        },
        {
          "prompt": "Schnell, ___ kommen wir zu spät!",
          "options": [
            "sonst",
            "denn",
            "trotzdem"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Satz ist richtig?",
          "options": [
            "Deshalb ich habe frei.",
            "Deshalb habe ich frei.",
            "Deshalb frei habe ich."
          ],
          "answer": 1
        },
        {
          "prompt": "„denn“ steht auf Position …",
          "options": [
            "0",
            "1",
            "am Ende"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was gibt es an Silvester um Mitternacht?",
          "options": [
            "ein Feuerwerk",
            "Ostereier",
            "einen Weihnachtsbaum"
          ],
          "answer": 0
        },
        {
          "prompt": "„sich verkleiden“ macht man …",
          "options": [
            "im Fasching",
            "an Weihnachten",
            "im Büro"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wo ist das Oktoberfest?",
          "options": [
            "in Köln",
            "in München",
            "in Berlin"
          ],
          "answer": 1
        },
        {
          "prompt": "„der Brauch“ – Plural:",
          "options": [
            "die Brauche",
            "die Bräuche",
            "die Bräuchen"
          ],
          "answer": 1
        },
        {
          "prompt": "„feierlich“ bedeutet …",
          "options": [
            "festlich und ernst",
            "lustig und laut",
            "langweilig"
          ],
          "answer": 0
        }
      ]
    }
  }
];
