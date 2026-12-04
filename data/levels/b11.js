/**
 * Level B1.1 — 12 sessions.
 * Schema: see docs/CONTENT.md. Validate with `npm run validate`.
 */
export default [
  {
    "id": "b11-1",
    "level": "b11",
    "number": 1,
    "title": "Lebensstationen",
    "theme": "Biografien & Wendepunkte",
    "grammarTopic": "Plusquamperfekt und nachdem",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Biografie",
    "examFocus": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Lebensstationen in der richtigen zeitlichen Reihenfolge erzählen.",
      "Ich kann das Plusquamperfekt und Nebensätze mit nachdem verwenden.",
      "Ich kann über einen Wendepunkt in meinem Leben schreiben."
    ],
    "vocabulary": [
      {
        "word": "der Lebenslauf",
        "forms": "die Lebensläufe",
        "english": "course of life, CV",
        "example": "Ihr Lebenslauf ist sehr ungewöhnlich."
      },
      {
        "word": "der Wendepunkt",
        "forms": "die Wendepunkte",
        "english": "turning point",
        "example": "Der Umzug war ein Wendepunkt in meinem Leben."
      },
      {
        "word": "auswandern",
        "forms": "wandert aus – ist ausgewandert",
        "english": "to emigrate",
        "example": "Seine Großeltern sind nach Kanada ausgewandert."
      },
      {
        "word": "die Herkunft",
        "forms": "",
        "english": "origin",
        "example": "Die Herkunft spielt für mich keine Rolle."
      },
      {
        "word": "aufwachsen",
        "forms": "wächst auf – ist aufgewachsen",
        "english": "to grow up",
        "example": "Ich bin in einer Großstadt aufgewachsen."
      },
      {
        "word": "die Entscheidung",
        "forms": "die Entscheidungen",
        "english": "decision",
        "example": "Das war die beste Entscheidung meines Lebens."
      },
      {
        "word": "sich entscheiden für",
        "forms": "entscheidet sich – hat sich entschieden",
        "english": "to decide on",
        "example": "Sie hat sich für ein Studium in Wien entschieden."
      },
      {
        "word": "die Heimat",
        "forms": "",
        "english": "home(land)",
        "example": "München ist meine zweite Heimat geworden."
      },
      {
        "word": "das Heimweh",
        "forms": "",
        "english": "homesickness",
        "example": "Am Anfang hatte ich großes Heimweh."
      },
      {
        "word": "der Neuanfang",
        "forms": "die Neuanfänge",
        "english": "fresh start",
        "example": "Nach der Scheidung brauchte sie einen Neuanfang."
      },
      {
        "word": "erreichen",
        "forms": "erreicht – hat erreicht",
        "english": "to achieve, reach",
        "example": "Er hat alle seine Ziele erreicht."
      },
      {
        "word": "prägen",
        "forms": "prägt – hat geprägt",
        "english": "to shape, influence",
        "example": "Diese Zeit hat mich sehr geprägt."
      }
    ],
    "grammar": {
      "explanation": "<p>The <b>Plusquamperfekt</b> (past perfect) describes something that happened <b>before</b> another past event: <b>hatte/war</b> (Präteritum) + Partizip II.</p><ul><li>Nachdem ich mein Studium <b>beendet hatte</b>, bin ich nach Deutschland gezogen.</li><li>Haben/sein choice is the same as in the Perfekt: Ich <b>war</b> schon <b>abgefahren</b>, als er anrief.</li><li><b>nachdem</b> (after) introduces a Nebensatz. Rule of tenses: nachdem + <b>Plusquamperfekt</b> → main clause in <b>Präteritum/Perfekt</b>; nachdem + <b>Perfekt</b> → main clause in <b>Präsens</b>.</li><li>Opposite: <b>bevor</b> (before) uses the same tense in both clauses.</li></ul>",
      "table": {
        "headers": [
          "Zeit",
          "Hilfsverb",
          "Beispiel"
        ],
        "rows": [
          [
            "Perfekt",
            "habe / bin",
            "Ich habe gegessen."
          ],
          [
            "Plusquamperfekt",
            "hatte / war",
            "Ich hatte gegessen."
          ],
          [
            "nachdem + Plusqu.",
            "→ Präteritum",
            "Nachdem ich gegessen hatte, ging ich spazieren."
          ],
          [
            "nachdem + Perfekt",
            "→ Präsens",
            "Nachdem ich gegessen habe, gehe ich spazieren."
          ]
        ]
      },
      "examples": [
        {
          "german": "Nachdem sie das Abitur gemacht hatte, zog sie nach Berlin.",
          "english": "After she had finished school, she moved to Berlin."
        },
        {
          "german": "Als wir ankamen, war der Film schon vorbei.",
          "english": "When we arrived, the film had already finished."
        },
        {
          "german": "Er hatte nie Deutsch gelernt, bevor er hierherkam.",
          "english": "He had never learned German before he came here."
        },
        {
          "german": "Nachdem ich die Stelle bekommen hatte, habe ich eine Wohnung gesucht.",
          "english": "After I had got the job, I looked for a flat."
        },
        {
          "german": "Die Firma war schon pleite gegangen, als ich davon hörte.",
          "english": "The company had already gone bankrupt when I heard about it."
        }
      ],
      "exercises": [
        {
          "sentence": "Nachdem ich gefrühstückt ___, ging ich zur Arbeit.",
          "answers": [
            "hatte"
          ],
          "hint": ""
        },
        {
          "sentence": "Als ich ankam, ___ der Zug schon abgefahren.",
          "answers": [
            "war"
          ],
          "hint": ""
        },
        {
          "sentence": "Nachdem er das Studium ___ hatte, fand er sofort einen Job. (beenden)",
          "answers": [
            "beendet"
          ],
          "hint": ""
        },
        {
          "sentence": "Sie ___ nie im Ausland gewesen, bevor sie nach Japan ging.",
          "answers": [
            "war"
          ],
          "hint": ""
        },
        {
          "sentence": "___ ich die E-Mail geschrieben hatte, rief ich ihn an. (after)",
          "answers": [
            "Nachdem",
            "nachdem"
          ],
          "hint": ""
        },
        {
          "sentence": "Nachdem wir gegessen haben, ___ wir spazieren. (gehen, Präsens)",
          "answers": [
            "gehen"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Porträt: Vom Flüchtling zur Unternehmerin",
      "text": "Amina Yusuf ist in Somalia aufgewachsen. Nachdem ihre Familie wegen des Bürgerkriegs das Land verlassen hatte, lebte sie drei Jahre in einem Lager in Kenia. Mit sechzehn kam sie allein nach Deutschland. Am Anfang hatte sie großes Heimweh, und sie sprach kein Wort Deutsch. Nachdem sie einen Integrationskurs besucht hatte, machte sie ihren Realschulabschluss mit sehr guten Noten. Danach entschied sie sich für eine Ausbildung zur Friseurin. Heute ist sie fünfunddreißig und hat einen eigenen Salon in Frankfurt mit sechs Angestellten. Sie sagt: Die schwierige Zeit hat mich geprägt. Ich hatte nie gedacht, dass ich einmal Chefin sein würde.",
      "questions": [
        {
          "prompt": "Wo ist Amina aufgewachsen?",
          "options": [
            "in Kenia",
            "in Somalia",
            "in Frankfurt"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie alt war sie, als sie nach Deutschland kam?",
          "options": [
            "dreizehn",
            "sechzehn",
            "zwanzig"
          ],
          "answer": 1
        },
        {
          "prompt": "Was hat sie gemacht, nachdem sie den Integrationskurs besucht hatte?",
          "options": [
            "Sie hat einen Salon eröffnet.",
            "Sie hat den Realschulabschluss gemacht.",
            "Sie hat studiert."
          ],
          "answer": 1
        },
        {
          "prompt": "Wie viele Angestellte hat sie heute?",
          "options": [
            "drei",
            "sechs",
            "zehn"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Neuanfang mit 45",
      "examPart": "Goethe B1 · Lesen Teil 1 (Blogtext)",
      "textType": "Blog",
      "text": "Nachdem ich zwanzig Jahre lang als Bankkauffrau gearbeitet hatte, traf ich mit 45 eine Entscheidung, die mein Leben veränderte: Ich kündigte und machte eine Ausbildung zur Tischlerin. Meine Familie war schockiert. Mein Vater hatte schon immer gesagt, dass ein sicherer Job das Wichtigste ist. Aber nachdem man meine Abteilung zum dritten Mal umstrukturiert hatte, hatte ich keine Freude mehr an der Arbeit. Die ersten Monate in der Werkstatt waren hart. Ich war die Älteste in der Berufsschule und verdiente plötzlich nur noch ein Drittel. Doch nachdem ich mein erstes eigenes Regal gebaut hatte, wusste ich: Es war die richtige Entscheidung. Heute habe ich eine kleine eigene Werkstatt.",
      "questions": [
        {
          "prompt": "Die Autorin arbeitete zwanzig Jahre bei einer Bank.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Ihre Familie unterstützte die Entscheidung sofort.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "In der Ausbildung verdiente sie weniger als vorher.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Sie arbeitet heute wieder in einer Bank.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Wann wusste sie, dass ihre Entscheidung richtig war?",
          "options": [
            "nach dem ersten eigenen Regal",
            "am ersten Tag",
            "nach der Prüfung"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Schreib einen kurzen Text über einen Wendepunkt in deinem Leben.",
      "points": [
        "Wie war dein Leben vorher?",
        "Was ist passiert? Welche Entscheidung hast du getroffen?",
        "Was hattest du vorher (nicht) erwartet?",
        "Wie hat dich das geprägt?"
      ],
      "wordRange": {
        "min": 80,
        "max": 130
      },
      "checklist": [
        {
          "label": "Plusquamperfekt (hatte/war … Partizip)",
          "pattern": "\\b(hatte|hatten|war|waren)\\b[^.]*\\b(ge\\w+t|ge\\w+en|\\w+iert)\\b"
        },
        {
          "label": "nachdem",
          "pattern": "\\bnachdem\\b"
        },
        {
          "label": "bevor / als",
          "pattern": "\\b(bevor|als)\\b"
        },
        {
          "label": "Entscheidung",
          "pattern": "entsch"
        },
        {
          "label": "prägen / verändern",
          "pattern": "(geprägt|verändert)"
        }
      ],
      "phrases": [
        "Ein Wendepunkt in meinem Leben war …",
        "Bevor ich …, hatte ich nie …",
        "Nachdem ich … hatte, …",
        "Ich hatte nicht erwartet, dass …",
        "Diese Erfahrung hat mich geprägt, weil …"
      ],
      "modelText": "Ein Wendepunkt in meinem Leben war mein Umzug nach Deutschland. Bevor ich nach München kam, hatte ich nur in arabischsprachigen Ländern und in der Türkei gelebt. Ich hatte zwar ein bisschen Deutsch gelernt, aber im Alltag verstand ich am Anfang fast nichts. Nachdem ich mich für das Masterstudium an der TU München entschieden hatte, musste ich alles allein organisieren: Wohnung, Konto, Versicherung. Ich hatte nicht erwartet, dass die Bürokratie so kompliziert ist! Aber nachdem ich die ersten Monate geschafft hatte, wurde es leichter. Diese Zeit hat mich sehr geprägt: Ich bin selbstständiger und geduldiger geworden."
    },
    "dialogue": {
      "title": "Klassentreffen",
      "situation": "Two old classmates meet after fifteen years.",
      "lines": [
        {
          "speaker": "Clara",
          "german": "Mensch, Yusuf! Was hast du gemacht, {nachdem} wir das Abitur hatten?",
          "english": "Wow, Yusuf! What did you do after we finished school?"
        },
        {
          "speaker": "Yusuf",
          "german": "Ich bin nach Spanien gegangen. Ich {hatte} dort ein Stipendium bekommen.",
          "english": "I went to Spain. I had got a scholarship there."
        },
        {
          "speaker": "Clara",
          "german": "Echt? Davon hatte ich gar nichts {gehört}!",
          "english": "Really? I had not heard anything about that!"
        },
        {
          "speaker": "Yusuf",
          "german": "Ja, und nachdem ich drei Jahre dort {gewohnt} hatte, habe ich meine Frau kennengelernt.",
          "english": "Yes, and after I had lived there for three years, I met my wife."
        },
        {
          "speaker": "Clara",
          "german": "Wie schön! Ich war damals schon nach Hamburg {gezogen}.",
          "english": "How lovely! I had already moved to Hamburg by then."
        },
        {
          "speaker": "Yusuf",
          "german": "Und was war für dich der größte {Wendepunkt}?",
          "english": "And what was the biggest turning point for you?"
        },
        {
          "speaker": "Clara",
          "german": "Die Geburt meiner Tochter. Das hat alles {verändert}.",
          "english": "The birth of my daughter. That changed everything."
        },
        {
          "speaker": "Yusuf",
          "german": "Das glaube ich. Lass uns in {Kontakt} bleiben!",
          "english": "I believe that. Let us stay in touch!"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
      "task": "Präsentiere einen Wendepunkt in deinem Leben. Benutze Plusquamperfekt und nachdem.",
      "points": [
        "Wie war dein Leben vorher?",
        "Was ist passiert?",
        "Wie hast du dich entschieden?",
        "Was hat sich danach verändert?"
      ],
      "phrases": [
        "Ich möchte über … sprechen.",
        "Nachdem ich … hatte, …",
        "Das war ein Wendepunkt, weil …",
        "Seitdem …"
      ],
      "modelAnswer": "Ich möchte über einen Wendepunkt in meinem Leben sprechen: meinen Umzug nach Deutschland. Vorher hatte ich in meiner Heimat studiert und bei meinen Eltern gewohnt. Nachdem ich mein Bachelorstudium abgeschlossen hatte, bekam ich die Zusage für einen Master in Deutschland. Die Entscheidung war nicht leicht, denn ich hatte noch nie allein gelebt. Nachdem ich die ersten schwierigen Monate überstanden hatte, wurde alles leichter. Seitdem bin ich viel selbstständiger geworden."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Plusquamperfekt von „ich gehe“:",
          "options": [
            "ich war gegangen",
            "ich hatte gegangen",
            "ich bin gegangen"
          ],
          "answer": 0
        },
        {
          "prompt": "Nachdem er gegessen ___, schlief er ein.",
          "options": [
            "hatte",
            "hat",
            "war"
          ],
          "answer": 0
        },
        {
          "prompt": "Nachdem ich angekommen ___, rief ich dich an.",
          "options": [
            "war",
            "hatte",
            "bin"
          ],
          "answer": 0
        },
        {
          "prompt": "Welche Kombination ist korrekt?",
          "options": [
            "nachdem + Plusquamperfekt, Hauptsatz Präteritum",
            "nachdem + Präsens, Hauptsatz Präteritum",
            "nachdem + Futur, Hauptsatz Perfekt"
          ],
          "answer": 0
        },
        {
          "prompt": "Als ich zum Bahnhof kam, ___ der Zug schon weg.",
          "options": [
            "war",
            "hatte",
            "ist"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„auswandern“ bedeutet …",
          "options": [
            "in ein anderes Land ziehen",
            "spazieren gehen",
            "umziehen in der Stadt"
          ],
          "answer": 0
        },
        {
          "prompt": "„das Heimweh“ ist …",
          "options": [
            "Sehnsucht nach der Heimat",
            "Kopfschmerzen",
            "ein Hausproblem"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Welchen Beruf hat Amina gelernt?",
          "options": [
            "Friseurin",
            "Krankenpflegerin",
            "Köchin"
          ],
          "answer": 0
        },
        {
          "prompt": "„prägen“ – Perfekt:",
          "options": [
            "hat geprägt",
            "ist geprägt",
            "hat geprägen"
          ],
          "answer": 0
        },
        {
          "prompt": "„aufwachsen“ – Perfekt:",
          "options": [
            "ist aufgewachsen",
            "hat aufgewachsen",
            "ist aufgewachst"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-2",
    "level": "b11",
    "number": 2,
    "title": "Arbeitswelt im Wandel",
    "theme": "Digitalisierung & neue Arbeitsformen",
    "grammarTopic": "Passiv im Präteritum und Perfekt",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Goethe B1 · Lesen Teil 2 (Zeitungsartikel)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Wirtschaftsnachrichten in den Hauptpunkten verstehen.",
      "Ich kann das Passiv im Präteritum und Perfekt bilden.",
      "Ich kann über Veränderungen an meinem Arbeitsplatz berichten."
    ],
    "vocabulary": [
      {
        "word": "die Digitalisierung",
        "forms": "",
        "english": "digitalisation",
        "example": "Die Digitalisierung verändert jeden Beruf."
      },
      {
        "word": "der Arbeitsplatz",
        "forms": "die Arbeitsplätze",
        "english": "job, workplace",
        "example": "Viele Arbeitsplätze wurden abgebaut."
      },
      {
        "word": "abschaffen",
        "forms": "schafft ab – hat abgeschafft",
        "english": "to abolish",
        "example": "Die Stechuhr wurde abgeschafft."
      },
      {
        "word": "einführen",
        "forms": "führt ein – hat eingeführt",
        "english": "to introduce",
        "example": "Letztes Jahr wurde die Vier-Tage-Woche eingeführt."
      },
      {
        "word": "entlassen",
        "forms": "entlässt – hat entlassen",
        "english": "to dismiss, lay off",
        "example": "Hundert Mitarbeiter wurden entlassen."
      },
      {
        "word": "einstellen",
        "forms": "stellt ein – hat eingestellt",
        "english": "to hire",
        "example": "Wir stellen neue Ingenieure ein."
      },
      {
        "word": "die Weiterbildung",
        "forms": "die Weiterbildungen",
        "english": "further training",
        "example": "Die Firma bezahlt die Weiterbildung."
      },
      {
        "word": "der Fachkräftemangel",
        "forms": "",
        "english": "skills shortage",
        "example": "Der Fachkräftemangel ist ein großes Problem."
      },
      {
        "word": "die Gewerkschaft",
        "forms": "die Gewerkschaften",
        "english": "trade union",
        "example": "Die Gewerkschaft fordert mehr Lohn."
      },
      {
        "word": "der Streik",
        "forms": "die Streiks",
        "english": "strike",
        "example": "Wegen des Streiks fahren keine Züge."
      },
      {
        "word": "automatisieren",
        "forms": "automatisiert – hat automatisiert",
        "english": "to automate",
        "example": "Die Produktion wurde automatisiert."
      },
      {
        "word": "die Arbeitsbedingungen",
        "forms": "Pl.",
        "english": "working conditions",
        "example": "Die Arbeitsbedingungen haben sich verbessert."
      }
    ],
    "grammar": {
      "explanation": "<p>The passive also exists in the past:</p><ul><li><b>Präteritum</b>: <b>wurde</b> + Partizip II: Die Fabrik <b>wurde</b> 1950 <b>gebaut</b>.</li><li><b>Perfekt</b>: <b>ist</b> + Partizip II + <b>worden</b> (not geworden!): Die Fabrik <b>ist</b> 1950 <b>gebaut worden</b>.</li><li>Präteritum is more common in written texts and news; Perfekt in conversation.</li><li>Agent with <b>von</b> + Dativ (persons, institutions) or <b>durch</b> + Akkusativ (means, causes): Die Arbeitsplätze wurden <b>durch</b> Roboter ersetzt.</li></ul>",
      "table": {
        "headers": [
          "",
          "Präteritum",
          "Perfekt"
        ],
        "rows": [
          [
            "ich",
            "wurde gefragt",
            "bin gefragt worden"
          ],
          [
            "du",
            "wurdest gefragt",
            "bist gefragt worden"
          ],
          [
            "er/sie/es",
            "wurde gefragt",
            "ist gefragt worden"
          ],
          [
            "wir",
            "wurden gefragt",
            "sind gefragt worden"
          ],
          [
            "ihr",
            "wurdet gefragt",
            "seid gefragt worden"
          ],
          [
            "sie/Sie",
            "wurden gefragt",
            "sind gefragt worden"
          ]
        ]
      },
      "examples": [
        {
          "german": "Das Homeoffice wurde während der Pandemie eingeführt.",
          "english": "Working from home was introduced during the pandemic."
        },
        {
          "german": "Viele Prozesse sind automatisiert worden.",
          "english": "Many processes have been automated."
        },
        {
          "german": "Ich wurde von der Personalabteilung angerufen.",
          "english": "I was called by the HR department."
        },
        {
          "german": "Die alten Maschinen wurden durch Roboter ersetzt.",
          "english": "The old machines were replaced by robots."
        },
        {
          "german": "Ist der Vertrag schon unterschrieben worden?",
          "english": "Has the contract been signed yet?"
        }
      ],
      "exercises": [
        {
          "sentence": "Die Firma ___ 1998 gegründet. (Präteritum)",
          "answers": [
            "wurde"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Mitarbeiter ___ gestern informiert. (Präteritum)",
          "answers": [
            "wurden"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Büro ist renoviert ___.",
          "answers": [
            "worden"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich bin zum Gespräch eingeladen ___.",
          "answers": [
            "worden"
          ],
          "hint": ""
        },
        {
          "sentence": "Der Streik wurde ___ der Gewerkschaft organisiert.",
          "answers": [
            "von"
          ],
          "hint": ""
        },
        {
          "sentence": "Die Produktion ___ letztes Jahr automatisiert worden.",
          "answers": [
            "ist"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Nachrichten aus der Wirtschaft",
      "text": "Und nun die Wirtschaftsnachrichten. Beim Autohersteller Mobila in Wolfsburg wurden gestern neue Pläne vorgestellt. Bis zum Jahr 2030 sollen dort zweitausend Arbeitsplätze abgebaut werden. Viele Tätigkeiten in der Produktion sind in den letzten Jahren automatisiert worden. Gleichzeitig wurden fünfhundert neue Stellen in der Softwareentwicklung geschaffen. Die Gewerkschaft kritisierte die Pläne scharf. Sie fordert, dass die Mitarbeiter weitergebildet und nicht entlassen werden. In einem Interview sagte der Personalchef, dass bereits dreihundert Beschäftigte eine Weiterbildung zum IT-Spezialisten begonnen hätten. Für Donnerstag wurde ein Warnstreik angekündigt.",
      "questions": [
        {
          "prompt": "Wie viele Arbeitsplätze sollen bis 2030 abgebaut werden?",
          "options": [
            "fünfhundert",
            "zweitausend",
            "dreihundert"
          ],
          "answer": 1
        },
        {
          "prompt": "Wo wurden neue Stellen geschaffen?",
          "options": [
            "in der Produktion",
            "in der Softwareentwicklung",
            "im Verkauf"
          ],
          "answer": 1
        },
        {
          "prompt": "Was fordert die Gewerkschaft?",
          "options": [
            "mehr Urlaub",
            "Weiterbildung statt Entlassung",
            "höhere Löhne"
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist für Donnerstag angekündigt?",
          "options": [
            "eine Pressekonferenz",
            "ein Warnstreik",
            "eine Feier"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Wenn der Kollege ein Roboter ist",
      "examPart": "Goethe B1 · Lesen Teil 2 (Zeitungsartikel)",
      "textType": "Zeitungsartikel",
      "text": "In den letzten zehn Jahren sind in deutschen Fabriken tausende Roboter eingeführt worden. Bei einem Autozulieferer in Niederbayern wurden zum Beispiel 2019 zwanzig Arbeitsplätze am Fließband abgeschafft. Entlassen wurde aber niemand. Stattdessen wurden die Mitarbeiter weitergebildet und kontrollieren heute die Maschinen. „Am Anfang hatten viele Angst“, berichtet der Betriebsrat. Gleichzeitig wurden neue Stellen für IT-Fachleute geschaffen, die allerdings kaum besetzt werden können. Der Fachkräftemangel ist inzwischen das größere Problem. Experten fordern deshalb, dass die Weiterbildung stärker vom Staat gefördert wird. Nur so kann die Digitalisierung für alle ein Gewinn werden.",
      "questions": [
        {
          "prompt": "Was passierte 2019 bei dem Autozulieferer?",
          "options": [
            "Viele Mitarbeiter wurden entlassen.",
            "Arbeitsplätze am Fließband wurden abgeschafft.",
            "Die Fabrik wurde geschlossen."
          ],
          "answer": 1
        },
        {
          "prompt": "Was machen die früheren Fließbandarbeiter heute?",
          "options": [
            "Sie kontrollieren die Maschinen.",
            "Sie sind arbeitslos.",
            "Sie arbeiten in der IT."
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist laut Artikel inzwischen das größere Problem?",
          "options": [
            "die Angst vor Robotern",
            "der Fachkräftemangel",
            "zu viele IT-Fachleute"
          ],
          "answer": 1
        },
        {
          "prompt": "Was fordern die Experten?",
          "options": [
            "weniger Roboter",
            "mehr staatliche Förderung der Weiterbildung",
            "höhere Löhne"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib einen Bericht für die Firmenzeitung: Was hat sich in deiner Firma / an deiner Uni in den letzten Jahren verändert?",
      "points": [
        "Was wurde eingeführt oder abgeschafft?",
        "Was ist automatisiert oder digitalisiert worden?",
        "Wie finden die Mitarbeiter das?",
        "Was sollte noch verbessert werden?"
      ],
      "wordRange": {
        "min": 80,
        "max": 130
      },
      "checklist": [
        {
          "label": "Passiv Präteritum (wurde/wurden + Partizip)",
          "pattern": "\\b(wurde|wurden)\\b[^.]*\\b(ge\\w+t|ge\\w+en|\\w+iert)\\b"
        },
        {
          "label": "Passiv Perfekt (… worden)",
          "pattern": "\\bworden\\b"
        },
        {
          "label": "eingeführt / abgeschafft",
          "pattern": "(eingeführt|abgeschafft)"
        },
        {
          "label": "Meinung",
          "pattern": "(meiner meinung|ich finde|viele kollegen|die mitarbeiter)"
        },
        {
          "label": "Verbesserungsvorschlag",
          "pattern": "(sollte|verbessert werden|wäre gut)"
        }
      ],
      "phrases": [
        "In den letzten Jahren hat sich viel verändert.",
        "Zuerst wurde … eingeführt.",
        "Außerdem ist … abgeschafft worden.",
        "Viele Prozesse sind digitalisiert worden.",
        "Die meisten Kollegen finden, dass …",
        "In Zukunft sollte noch … verbessert werden."
      ],
      "modelText": "In den letzten Jahren hat sich an unserem Institut viel verändert. Zuerst wurde 2020 das Homeoffice für alle eingeführt. Außerdem ist die Papierakte abgeschafft worden: Alle Dokumente werden heute digital gespeichert. Auch die Simulationen sind automatisiert worden, sodass sie nachts auf einem Rechencluster laufen. Neue Mitarbeiter wurden besser eingearbeitet, weil ein Mentorenprogramm gestartet wurde. Die meisten Kollegen finden die Veränderungen positiv, aber einige vermissen den direkten Kontakt im Büro. Meiner Meinung nach sollte die Kommunikation zwischen den Abteilungen noch verbessert werden, zum Beispiel durch regelmäßige Teamtage."
    },
    "dialogue": {
      "title": "In der Kaffeeküche",
      "situation": "Colleagues talk about changes at their company.",
      "lines": [
        {
          "speaker": "Sven",
          "german": "Hast du gehört? Die Abteilung von Petra ist {aufgelöst} worden.",
          "english": "Did you hear? Petra's department has been dissolved."
        },
        {
          "speaker": "Nadia",
          "german": "Was? Wann wurde das {entschieden}?",
          "english": "What? When was that decided?"
        },
        {
          "speaker": "Sven",
          "german": "Gestern. Die Mitarbeiter {wurden} in einem Meeting informiert.",
          "english": "Yesterday. The staff were informed in a meeting."
        },
        {
          "speaker": "Nadia",
          "german": "Sind sie {entlassen} worden?",
          "english": "Have they been laid off?"
        },
        {
          "speaker": "Sven",
          "german": "Nein, zum Glück nicht. Sie werden in andere Teams {versetzt}.",
          "english": "No, luckily not. They are being moved to other teams."
        },
        {
          "speaker": "Nadia",
          "german": "Na ja. Bei uns ist letztes Jahr die {Gleitzeit} eingeführt worden. Das war gut.",
          "english": "Well. Flexitime was introduced in our team last year. That was good."
        },
        {
          "speaker": "Sven",
          "german": "Stimmt. Aber das neue Programm wurde ohne {Schulung} installiert.",
          "english": "True. But the new program was installed without training."
        },
        {
          "speaker": "Nadia",
          "german": "Typisch! Darüber sollten wir mit der {Gewerkschaft} sprechen.",
          "english": "Typical! We should talk to the union about that."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
      "task": "Präsentiere, wie sich die Arbeit in deinem Beruf in den letzten Jahren verändert hat. Benutze das Passiv im Präteritum oder Perfekt.",
      "points": [
        "Wie wurde früher gearbeitet?",
        "Was ist eingeführt worden?",
        "Vorteile und Nachteile",
        "Deine Meinung"
      ],
      "phrases": [
        "Früher wurde … mit der Hand gemacht.",
        "Inzwischen ist … eingeführt worden.",
        "Ein Vorteil ist, dass …",
        "Meiner Meinung nach …"
      ],
      "modelAnswer": "Ich möchte zeigen, wie sich die Arbeit von Ingenieuren verändert hat. Früher wurden Bauteile auf Papier gezeichnet und Prototypen wurden immer gebaut und getestet. Inzwischen sind fast überall Simulationsprogramme eingeführt worden. Viele Tests werden heute nur noch am Computer gemacht. Ein Vorteil ist, dass viel Zeit und Geld gespart wird. Ein Nachteil ist, dass man ständig neue Programme lernen muss. Meiner Meinung nach ist die Digitalisierung trotzdem eine große Chance."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Das Haus ___ 1900 gebaut. (Präteritum)",
          "options": [
            "wurde",
            "ist",
            "war"
          ],
          "answer": 0
        },
        {
          "prompt": "Der Brief ist gestern geschickt ___.",
          "options": [
            "worden",
            "geworden",
            "wurden"
          ],
          "answer": 0
        },
        {
          "prompt": "Perfekt Passiv von „Man hat ihn eingestellt.“:",
          "options": [
            "Er ist eingestellt worden.",
            "Er hat eingestellt worden.",
            "Er wurde eingestellt geworden."
          ],
          "answer": 0
        },
        {
          "prompt": "Die Stadt wurde ___ ein Erdbeben zerstört.",
          "options": [
            "durch",
            "von dem",
            "mit"
          ],
          "answer": 0
        },
        {
          "prompt": "Wir ___ nicht gefragt. (Präteritum)",
          "options": [
            "wurden",
            "wurde",
            "worden"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„einstellen“ (Personal) bedeutet …",
          "options": [
            "to hire",
            "to dismiss",
            "to train"
          ],
          "answer": 0
        },
        {
          "prompt": "Ein „Streik“ ist, wenn …",
          "options": [
            "Arbeiter aus Protest nicht arbeiten",
            "eine Firma neu gegründet wird",
            "man Urlaub hat"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wie viele Beschäftigte machen schon eine Weiterbildung?",
          "options": [
            "dreihundert",
            "fünfhundert",
            "zweitausend"
          ],
          "answer": 0
        },
        {
          "prompt": "„Fachkräftemangel“ bedeutet …",
          "options": [
            "Es fehlen qualifizierte Arbeitskräfte.",
            "Es gibt zu viele Ingenieure.",
            "Fächer fehlen in der Schule."
          ],
          "answer": 0
        },
        {
          "prompt": "„abschaffen“ – Partizip II:",
          "options": [
            "abgeschafft",
            "abgeschaffen",
            "geabschafft"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-3",
    "level": "b11",
    "number": 3,
    "title": "Medienwelten",
    "theme": "Nachrichten, soziale Medien, Fake News",
    "grammarTopic": "Konjunktiv II der Vergangenheit",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Medien",
    "examFocus": "Goethe B1 · Schreiben Teil 1 (persönliche E-Mail)",
    "checkpoint": false,
    "objectives": [
      "Ich kann über Mediennutzung und Falschmeldungen diskutieren.",
      "Ich kann mit dem Konjunktiv II der Vergangenheit Bedauern ausdrücken.",
      "Ich kann erzählen, was ich in einer Situation anders hätte machen sollen."
    ],
    "vocabulary": [
      {
        "word": "die Quelle",
        "forms": "die Quellen",
        "english": "source",
        "example": "Prüf immer die Quelle!"
      },
      {
        "word": "seriös",
        "forms": "",
        "english": "reputable",
        "example": "Das ist eine seriöse Zeitung."
      },
      {
        "word": "die Falschmeldung",
        "forms": "die Falschmeldungen",
        "english": "fake news",
        "example": "Die Falschmeldung wurde tausendfach geteilt."
      },
      {
        "word": "verbreiten",
        "forms": "verbreitet – hat verbreitet",
        "english": "to spread",
        "example": "Gerüchte verbreiten sich schnell."
      },
      {
        "word": "der Beitrag",
        "forms": "die Beiträge",
        "english": "post, contribution",
        "example": "Ihr Beitrag hat viele Likes bekommen."
      },
      {
        "word": "die Schlagzeile",
        "forms": "die Schlagzeilen",
        "english": "headline",
        "example": "Die Schlagzeile war übertrieben."
      },
      {
        "word": "berichten über",
        "forms": "berichtet – hat berichtet",
        "english": "to report on",
        "example": "Alle Sender berichten über die Wahl."
      },
      {
        "word": "der Datenschutz",
        "forms": "",
        "english": "data protection",
        "example": "Der Datenschutz ist in Deutschland streng."
      },
      {
        "word": "beeinflussen",
        "forms": "beeinflusst – hat beeinflusst",
        "english": "to influence",
        "example": "Werbung beeinflusst unsere Meinung."
      },
      {
        "word": "die Meinungsfreiheit",
        "forms": "",
        "english": "freedom of opinion",
        "example": "Meinungsfreiheit ist ein Grundrecht."
      },
      {
        "word": "kritisch",
        "forms": "",
        "english": "critical",
        "example": "Man sollte Nachrichten kritisch lesen."
      },
      {
        "word": "überprüfen",
        "forms": "überprüft – hat überprüft",
        "english": "to check, verify",
        "example": "Journalisten müssen Fakten überprüfen."
      }
    ],
    "grammar": {
      "explanation": "<p>To talk about <b>unreal situations in the past</b> (regret, missed chances), use the Konjunktiv II of the past: <b>hätte / wäre</b> + Partizip II.</p><ul><li>Ich <b>hätte</b> die Nachricht nicht <b>geteilt</b>. (but I did)</li><li>Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich nicht <b>gekommen</b>.</li><li>hätte vs. wäre follows the Perfekt: gekommen → wäre; geteilt → hätte.</li><li>With modal verbs: <b>hätte</b> + infinitive + modal infinitive: Du <b>hättest</b> die Quelle <b>prüfen sollen</b>. (you should have)</li></ul>",
      "table": {
        "headers": [
          "Realität (Perfekt)",
          "Irreal (Konjunktiv II Vergangenheit)"
        ],
        "rows": [
          [
            "Ich habe es nicht gewusst.",
            "Wenn ich es gewusst hätte, …"
          ],
          [
            "Er ist zu spät gekommen.",
            "Wäre er doch pünktlich gekommen!"
          ],
          [
            "Sie hat die Quelle nicht geprüft.",
            "Sie hätte die Quelle prüfen sollen."
          ],
          [
            "Wir sind zu Hause geblieben.",
            "Wir wären gern ins Kino gegangen."
          ]
        ]
      },
      "examples": [
        {
          "german": "Wenn ich die Quelle geprüft hätte, hätte ich den Fehler bemerkt.",
          "english": "If I had checked the source, I would have noticed the mistake."
        },
        {
          "german": "Ich wäre gern zur Konferenz gefahren.",
          "english": "I would have liked to go to the conference."
        },
        {
          "german": "Du hättest mich anrufen können!",
          "english": "You could have called me!"
        },
        {
          "german": "Hätte ich das nur nicht gepostet!",
          "english": "If only I had not posted that!"
        },
        {
          "german": "Ohne das Internet wären wir nie so schnell informiert worden.",
          "english": "Without the internet we would never have been informed so quickly."
        }
      ],
      "exercises": [
        {
          "sentence": "Wenn ich Zeit gehabt ___, hätte ich dir geholfen.",
          "answers": [
            "hätte"
          ],
          "hint": ""
        },
        {
          "sentence": "Wenn er früher losgefahren wäre, ___ er pünktlich gewesen.",
          "answers": [
            "wäre"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich ___ gern mitgekommen.",
          "answers": [
            "wäre"
          ],
          "hint": ""
        },
        {
          "sentence": "Du hättest die Nachricht nicht teilen ___.",
          "answers": [
            "sollen"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir ___ den Film gern gesehen.",
          "answers": [
            "hätten"
          ],
          "hint": ""
        },
        {
          "sentence": "Wenn sie die Wahrheit gesagt hätte, ___ es keinen Streit gegeben.",
          "answers": [
            "hätte"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Podcast: Reingefallen!",
      "text": "Willkommen zu unserem Podcast Medienkompetenz. Heute erzählt Marco, wie er auf eine Falschmeldung hereingefallen ist. Marco: Letzten Winter habe ich auf Social Media gelesen, dass alle Schulen in Bayern wegen Schnee eine Woche geschlossen bleiben. Ich habe die Nachricht sofort in unserer Elterngruppe geteilt. Viele Eltern haben sich frei genommen. Am nächsten Morgen kam die Wahrheit heraus: Die Schulen waren offen. Das war mir sehr peinlich. Ich hätte die Webseite des Kultusministeriums überprüfen sollen. Wenn ich nur zwei Minuten gewartet hätte, wäre das nicht passiert. Heute lese ich jede Meldung kritisch und frage mich: Was ist die Quelle?",
      "questions": [
        {
          "prompt": "Was stand in der Falschmeldung?",
          "options": [
            "Die Schulen bleiben wegen Schnee geschlossen.",
            "Es gibt keinen Unterricht wegen Streik.",
            "Die Ferien werden verlängert."
          ],
          "answer": 0
        },
        {
          "prompt": "Wo hat Marco die Nachricht geteilt?",
          "options": [
            "auf seiner Webseite",
            "in der Elterngruppe",
            "in der Zeitung"
          ],
          "answer": 1
        },
        {
          "prompt": "Was hätte Marco machen sollen?",
          "options": [
            "die offizielle Webseite überprüfen",
            "den Lehrer anrufen",
            "nichts"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie fühlte sich Marco?",
          "options": [
            "Es war ihm peinlich.",
            "Er war stolz.",
            "Es war ihm egal."
          ],
          "answer": 0
        }
      ]
    },
    "reading": {
      "title": "Ich hätte es fast geteilt",
      "examPart": "Goethe B1 · Lesen Teil 1 (Blogtext)",
      "textType": "Blog",
      "text": "Letzte Woche sah ich in einer Gruppe einen Beitrag mit der Schlagzeile: „Ab Januar wird das Bargeld abgeschafft!“ Ich war so empört, dass ich den Beitrag fast sofort weitergeleitet hätte. Zum Glück fragte mich meine Tochter, woher die Information kam. Es gab keine Quelle, nur ein unscharfes Foto. Ich suchte auf seriösen Nachrichtenseiten und fand nichts – die Meldung war erfunden. Hätte ich sie geteilt, hätten vielleicht hunderte Menschen die Falschmeldung geglaubt. Seitdem überprüfe ich jede Nachricht, bevor ich sie verbreite. Mein Rat: Wenn eine Meldung zu unglaublich klingt, um wahr zu sein, ist sie es oft auch nicht.",
      "questions": [
        {
          "prompt": "Die Autorin hat den Beitrag an viele Freunde geschickt.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Ihre Tochter fragte nach der Quelle.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Auf seriösen Nachrichtenseiten stand dieselbe Meldung.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Die Autorin prüft jetzt Nachrichten, bevor sie sie teilt.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Erzähl von einer Situation, in der du etwas anders hättest machen sollen.",
      "points": [
        "Was ist passiert?",
        "Was hast du gemacht?",
        "Was hättest du besser machen können?",
        "Was hast du daraus gelernt?"
      ],
      "wordRange": {
        "min": 80,
        "max": 130
      },
      "checklist": [
        {
          "label": "hätte … Partizip",
          "pattern": "\\b(hätte|hättest|hätten)\\b[^.]*\\b(ge\\w+t|ge\\w+en|\\w+iert)\\b"
        },
        {
          "label": "wäre … Partizip",
          "pattern": "\\b(wäre|wären)\\b[^.]*\\bge\\w+en\\b"
        },
        {
          "label": "Wenn … hätte/wäre",
          "pattern": "\\bwenn\\b[^.]*\\b(hätte|wäre)\\b"
        },
        {
          "label": "hätte … sollen/können",
          "pattern": "\\b(sollen|können|müssen)\\b"
        },
        {
          "label": "gelernt",
          "pattern": "gelernt"
        }
      ],
      "phrases": [
        "Vor einiger Zeit ist mir etwas Peinliches passiert.",
        "Ich hätte … sollen.",
        "Wenn ich …, wäre … nicht passiert.",
        "Im Nachhinein hätte ich lieber …",
        "Daraus habe ich gelernt, dass …"
      ],
      "modelText": "Vor zwei Jahren ist mir bei einer Bewerbung etwas Peinliches passiert. Ich hatte zwanzig Bewerbungen an einem Abend verschickt und dabei in einem Anschreiben den falschen Firmennamen stehen lassen. Natürlich habe ich eine Absage bekommen. Ich hätte jedes Anschreiben noch einmal genau lesen sollen. Wenn ich mir mehr Zeit genommen hätte, wäre das nicht passiert. Wenn ich vorsichtiger gewesen wäre, wäre ich vielleicht zum Vorstellungsgespräch gekommen. Im Nachhinein hätte ich lieber nur fünf, aber perfekte Bewerbungen geschrieben. Außerdem hätte ich einen Freund bitten können, die Texte zu kontrollieren. Daraus habe ich gelernt, dass Qualität wichtiger ist als Quantität."
    },
    "dialogue": {
      "title": "Der verpasste Termin",
      "situation": "A flatmate missed an important appointment.",
      "lines": [
        {
          "speaker": "Tobi",
          "german": "Mist! Ich habe den Termin beim Bürgeramt {verpasst}.",
          "english": "Damn! I missed the appointment at the citizens' office."
        },
        {
          "speaker": "Rana",
          "german": "Oh nein. Warum hast du keinen Wecker {gestellt}?",
          "english": "Oh no. Why did you not set an alarm?"
        },
        {
          "speaker": "Tobi",
          "german": "Hab ich ja! Aber ich hätte früher ins Bett gehen {sollen}.",
          "english": "I did! But I should have gone to bed earlier."
        },
        {
          "speaker": "Rana",
          "german": "Wenn du mich gefragt {hättest}, hätte ich dich geweckt.",
          "english": "If you had asked me, I would have woken you."
        },
        {
          "speaker": "Tobi",
          "german": "Ich weiß. Ich {wäre} jetzt so froh, wenn ich den Ausweis hätte.",
          "english": "I know. I would be so happy now if I had the ID card."
        },
        {
          "speaker": "Rana",
          "german": "Ruf einfach an. Vielleicht {bekommst} du einen neuen Termin.",
          "english": "Just call. Maybe you will get a new appointment."
        },
        {
          "speaker": "Tobi",
          "german": "Hätte ich das nur gestern schon {gemacht}!",
          "english": "If only I had done that yesterday!"
        },
        {
          "speaker": "Rana",
          "german": "Hör auf zu jammern und ruf {an}!",
          "english": "Stop moaning and call!"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 3 (über ein Thema sprechen)",
      "task": "Erzähl von einer Situation, in der du etwas anders hättest machen sollen. Benutze Konjunktiv II der Vergangenheit.",
      "points": [
        "Was ist passiert?",
        "Was hast du gemacht?",
        "Was hättest du besser machen können?",
        "Was hast du daraus gelernt?"
      ],
      "phrases": [
        "Damals habe ich …",
        "Ich hätte lieber … sollen.",
        "Wenn ich … hätte, wäre …",
        "Daraus habe ich gelernt, dass …"
      ],
      "modelAnswer": "Vor zwei Jahren habe ich online eine günstige Kamera gekauft. Der Preis war sehr niedrig, aber ich habe mir die Bewertungen nicht angesehen. Die Kamera ist nie angekommen, und der Shop war plötzlich verschwunden. Ich hätte vorher die Bewertungen lesen sollen. Wenn ich mit Kreditkarte bezahlt hätte, hätte ich mein Geld vielleicht zurückbekommen. Ich wäre auch nicht so enttäuscht gewesen, wenn ich bei einem bekannten Händler gekauft hätte. Seitdem bin ich viel vorsichtiger."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Wenn ich das gewusst ___, wäre ich gekommen.",
          "options": [
            "hätte",
            "wäre",
            "würde"
          ],
          "answer": 0
        },
        {
          "prompt": "Ich ___ gern länger geblieben.",
          "options": [
            "wäre",
            "hätte",
            "würde"
          ],
          "answer": 0
        },
        {
          "prompt": "Du ___ früher anrufen sollen.",
          "options": [
            "hättest",
            "wärst",
            "würdest"
          ],
          "answer": 0
        },
        {
          "prompt": "„Ich habe zu viel gegessen.“ → Bedauern:",
          "options": [
            "Ich hätte weniger essen sollen.",
            "Ich wäre weniger gegessen.",
            "Ich würde weniger essen gehabt."
          ],
          "answer": 0
        },
        {
          "prompt": "Wenn wir den Bus nicht verpasst ___, wären wir pünktlich gewesen.",
          "options": [
            "hätten",
            "wären",
            "würden"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Eine „seriöse“ Quelle ist …",
          "options": [
            "vertrauenswürdig",
            "lustig",
            "geheim"
          ],
          "answer": 0
        },
        {
          "prompt": "„verbreiten“ heißt …",
          "options": [
            "weitergeben an viele Leute",
            "löschen",
            "schreiben"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wie lange hätte Marco warten sollen?",
          "options": [
            "zwei Minuten",
            "zwei Stunden",
            "zwei Tage"
          ],
          "answer": 0
        },
        {
          "prompt": "Die „Schlagzeile“ steht …",
          "options": [
            "ganz oben über dem Artikel",
            "am Ende des Artikels",
            "im Impressum"
          ],
          "answer": 0
        },
        {
          "prompt": "„überprüfen“ – Partizip II:",
          "options": [
            "überprüft",
            "geüberprüft",
            "überprüfen"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-4",
    "level": "b11",
    "number": 4,
    "title": "Wohnen der Zukunft",
    "theme": "Smart Home, Stadtplanung & Prognosen",
    "grammarTopic": "Futur I und Vermutungen",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Wohnen",
    "examFocus": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
    "checkpoint": false,
    "objectives": [
      "Ich kann über Pläne und Prognosen für die Zukunft sprechen.",
      "Ich kann das Futur I für Vorhersagen und Vermutungen benutzen.",
      "Ich kann einem Vortrag über Zukunftsthemen folgen."
    ],
    "vocabulary": [
      {
        "word": "die Zukunft",
        "forms": "",
        "english": "future",
        "example": "In Zukunft werden wir anders wohnen."
      },
      {
        "word": "die Prognose",
        "forms": "die Prognosen",
        "english": "forecast",
        "example": "Die Prognose ist eher pessimistisch."
      },
      {
        "word": "das Smart Home",
        "forms": "die Smart Homes",
        "english": "smart home",
        "example": "Im Smart Home steuert man alles per App."
      },
      {
        "word": "steuern",
        "forms": "steuert – hat gesteuert",
        "english": "to control",
        "example": "Die Heizung wird automatisch gesteuert."
      },
      {
        "word": "vernetzt",
        "forms": "",
        "english": "connected",
        "example": "Alle Geräte sind miteinander vernetzt."
      },
      {
        "word": "die Wohnungsnot",
        "forms": "",
        "english": "housing shortage",
        "example": "In Großstädten herrscht Wohnungsnot."
      },
      {
        "word": "bezahlbar",
        "forms": "",
        "english": "affordable",
        "example": "Wir brauchen mehr bezahlbare Wohnungen."
      },
      {
        "word": "das Mehrgenerationenhaus",
        "forms": "die Mehrgenerationenhäuser",
        "english": "multi-generation house",
        "example": "Im Mehrgenerationenhaus leben Jung und Alt zusammen."
      },
      {
        "word": "der Stadtrand",
        "forms": "die Stadtränder",
        "english": "outskirts",
        "example": "Viele Familien ziehen an den Stadtrand."
      },
      {
        "word": "vermutlich",
        "forms": "",
        "english": "presumably",
        "example": "Die Mieten werden vermutlich weiter steigen."
      },
      {
        "word": "wahrscheinlich",
        "forms": "",
        "english": "probably",
        "example": "Wahrscheinlich ziehen wir nächstes Jahr um."
      },
      {
        "word": "sich verändern",
        "forms": "verändert sich – hat sich verändert",
        "english": "to change",
        "example": "Die Städte werden sich stark verändern."
      }
    ],
    "grammar": {
      "explanation": "<p>The <b>Futur I</b>: <b>werden</b> (position 2) + infinitive (end). In everyday German you often use the Präsens + time word for plans (Morgen <b>ziehe</b> ich um). Futur I is used for:</p><ul><li><b>Predictions and forecasts</b>: Im Jahr 2050 <b>werden</b> mehr Menschen in Städten <b>leben</b>.</li><li><b>Promises and intentions</b>: Ich <b>werde</b> dir beim Umzug <b>helfen</b>.</li><li><b>Assumptions about the present</b> with <b>wohl / wahrscheinlich / sicher</b>: Er ist nicht da. Er <b>wird wohl</b> krank <b>sein</b>. (= He is probably ill.)</li></ul><p>In a Nebensatz, werden goes to the end: …, dass die Mieten weiter steigen <b>werden</b>.</p>",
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
            "Ich werde umziehen."
          ],
          [
            "du",
            "wirst",
            "Du wirst staunen."
          ],
          [
            "er/sie/es",
            "wird",
            "Es wird regnen."
          ],
          [
            "wir",
            "werden",
            "Wir werden sehen."
          ],
          [
            "ihr",
            "werdet",
            "Ihr werdet es schaffen."
          ],
          [
            "sie/Sie",
            "werden",
            "Sie werden zufrieden sein."
          ]
        ]
      },
      "examples": [
        {
          "german": "In zwanzig Jahren werden die meisten Autos elektrisch fahren.",
          "english": "In twenty years most cars will run on electricity."
        },
        {
          "german": "Ich werde nie wieder so viel Miete zahlen!",
          "english": "I will never pay so much rent again!"
        },
        {
          "german": "Das Licht ist an – sie wird wohl zu Hause sein.",
          "english": "The light is on – she is probably at home."
        },
        {
          "german": "Experten glauben, dass die Städte grüner werden.",
          "english": "Experts believe the cities will become greener."
        },
        {
          "german": "Wird es in Zukunft genug Wohnungen geben?",
          "english": "Will there be enough flats in the future?"
        }
      ],
      "exercises": [
        {
          "sentence": "Morgen ___ es regnen. (Futur)",
          "answers": [
            "wird"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich ___ dich nächste Woche anrufen.",
          "answers": [
            "werde"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir werden im Sommer ___. (umziehen)",
          "answers": [
            "umziehen"
          ],
          "hint": ""
        },
        {
          "sentence": "Er antwortet nicht. Er ___ wohl schlafen.",
          "answers": [
            "wird"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich glaube, dass die Preise steigen ___.",
          "answers": [
            "werden"
          ],
          "hint": ""
        },
        {
          "sentence": "___ du mir helfen? (Futur, du)",
          "answers": [
            "Wirst",
            "wirst"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Vortrag: Wie werden wir 2050 wohnen?",
      "text": "Meine Damen und Herren, wie werden wir im Jahr 2050 wohnen? Nach den Prognosen der Vereinten Nationen werden fast siebzig Prozent aller Menschen in Städten leben. Platz wird also knapp und teuer sein. Ich vermute, dass Wohnungen kleiner, aber flexibler werden. Möbel werden sich automatisch an die Situation anpassen: Morgens wird das Bett zum Schreibtisch. Alle Geräte werden vernetzt sein und Energie sparen. Außerdem wird es mehr Mehrgenerationenhäuser geben, weil die Gesellschaft älter wird. Und die Straßen? Wahrscheinlich werden weniger private Autos fahren, dafür wird es mehr Grünflächen geben. Ob das alles wirklich passieren wird, werden wir sehen.",
      "questions": [
        {
          "prompt": "Wie viel Prozent der Menschen werden 2050 in Städten leben?",
          "options": [
            "fast fünfzig",
            "fast siebzig",
            "fast neunzig"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie werden Wohnungen laut Sprecher sein?",
          "options": [
            "größer und teurer",
            "kleiner, aber flexibler",
            "genauso wie heute"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum wird es mehr Mehrgenerationenhäuser geben?",
          "options": [
            "weil die Gesellschaft älter wird",
            "weil es billiger ist",
            "weil Kinder das wollen"
          ],
          "answer": 0
        },
        {
          "prompt": "Was wird es auf den Straßen wahrscheinlich geben?",
          "options": [
            "mehr Autos",
            "mehr Grünflächen",
            "mehr Parkhäuser"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "So werden wir 2050 wohnen",
      "examPart": "Goethe B1 · Lesen Teil 2 (Zeitungsartikel)",
      "textType": "Zeitungsartikel",
      "text": "Wie werden wir in Zukunft wohnen? Zukunftsforscher sind sich einig: Die Wohnungen werden kleiner, aber intelligenter sein. Licht, Heizung und Haushaltsgeräte werden per App gesteuert werden, und der Kühlschrank wird selbst Milch bestellen. In den Städten wird es wohl noch weniger bezahlbaren Wohnraum geben, weil immer mehr Menschen vom Land wegziehen. Deshalb werden gemeinschaftliche Wohnformen wichtiger werden, etwa Mehrgenerationenhäuser, in denen junge Familien und Senioren sich gegenseitig helfen. Nicht alle Prognosen werden aber eintreffen. „Vor dreißig Jahren dachte man, wir würden heute in fliegenden Autos sitzen“, sagt die Forscherin Dr. Maier. „Die Zukunft wird uns sicher überraschen.“",
      "questions": [
        {
          "prompt": "Wie werden die Wohnungen laut Forschern sein?",
          "options": [
            "größer und billiger",
            "kleiner und intelligenter",
            "genauso wie heute"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum wird es in Städten weniger bezahlbaren Wohnraum geben?",
          "options": [
            "weil mehr Menschen in die Stadt ziehen",
            "weil weniger gebaut wird",
            "weil die Häuser zu alt sind"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist ein Mehrgenerationenhaus?",
          "options": [
            "ein Haus nur für Senioren",
            "ein Haus, in dem Jung und Alt sich helfen",
            "ein sehr altes Haus"
          ],
          "answer": 1
        },
        {
          "prompt": "Was meint Dr. Maier?",
          "options": [
            "Alle Prognosen werden eintreffen.",
            "Die Zukunft ist schwer vorherzusagen.",
            "Es wird bald fliegende Autos geben."
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Wie wirst du in zehn Jahren leben? Schreib einen Text über deine Zukunftspläne und Vermutungen.",
      "points": [
        "Wo wirst du wohnen?",
        "Wie wird deine Wohnung aussehen?",
        "Was wird sich in der Gesellschaft verändern?",
        "Was wirst du auf jeden Fall tun, was vermutlich?"
      ],
      "wordRange": {
        "min": 80,
        "max": 130
      },
      "checklist": [
        {
          "label": "Futur I (werde … Infinitiv)",
          "pattern": "\\b(werde|wirst|wird|werden)\\b[^.]*\\b\\w+en\\b"
        },
        {
          "label": "Vermutung: wohl / vermutlich / wahrscheinlich",
          "pattern": "\\b(wohl|vermutlich|wahrscheinlich)\\b"
        },
        {
          "label": "dass … werde/werden (Nebensatz)",
          "pattern": "\\bdass\\b[^.]*\\bwerde"
        },
        {
          "label": "Ich glaube / ich vermute",
          "pattern": "(ich glaube|ich vermute|ich denke)"
        },
        {
          "label": "Zeitangabe (in zehn Jahren …)",
          "pattern": "(in zehn jahren|in zukunft|2035|später)"
        }
      ],
      "phrases": [
        "In zehn Jahren werde ich …",
        "Ich vermute, dass …",
        "Wahrscheinlich wird …",
        "Ich werde auf jeden Fall …",
        "Es wird wohl …",
        "Ob …, werden wir sehen."
      ],
      "modelText": "In zehn Jahren werde ich vermutlich nicht mehr in München wohnen, weil die Mieten hier zu hoch sind. Ich glaube, dass ich in einer kleineren Stadt in der Nähe eines Flughafens leben werde, denn ich möchte in der Luftfahrtindustrie arbeiten. Wahrscheinlich werde ich eine eigene Wohnung mit Balkon haben, und alle Geräte werden per App gesteuert werden. Ich werde auf jeden Fall jeden Tag mit dem Fahrrad fahren. In der Gesellschaft wird sich viel verändern: Es wird wohl weniger Autos geben, und viele Menschen werden zu Hause arbeiten. Ob das wirklich so kommt, werden wir sehen."
    },
    "dialogue": {
      "title": "Wo ist Paul?",
      "situation": "Two colleagues wonder why their colleague has not arrived.",
      "lines": [
        {
          "speaker": "Ines",
          "german": "Paul ist noch nicht da. Er {wird} wohl im Stau stehen.",
          "english": "Paul is not here yet. He is probably stuck in traffic."
        },
        {
          "speaker": "Rafael",
          "german": "Vermutlich. Oder die S-Bahn {wird} wieder ausgefallen sein.",
          "english": "Presumably. Or the S-Bahn has probably been cancelled again."
        },
        {
          "speaker": "Ines",
          "german": "Das Meeting fängt in fünf Minuten an. Er wird es {nicht} schaffen.",
          "english": "The meeting starts in five minutes. He will not make it."
        },
        {
          "speaker": "Rafael",
          "german": "Ich {werde} ihn mal anrufen.",
          "english": "I will call him."
        },
        {
          "speaker": "Ines",
          "german": "Gute Idee. Ich {werde} schon mal die Präsentation starten.",
          "english": "Good idea. I will start the presentation."
        },
        {
          "speaker": "Rafael",
          "german": "Er geht nicht ran. Er wird wohl {fahren}.",
          "english": "He is not picking up. He is probably driving."
        },
        {
          "speaker": "Ines",
          "german": "Na ja, er wird schon {kommen}.",
          "english": "Oh well, he will come."
        },
        {
          "speaker": "Rafael",
          "german": "Und wenn nicht, {schicken} wir ihm die Folien.",
          "english": "And if not, we will send him the slides."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
      "task": "Präsentiere deine Prognose: Wie wirst du in zehn Jahren wohnen und arbeiten? Benutze Futur I und Vermutungen.",
      "points": [
        "Wo wirst du wohnen?",
        "Wie wird deine Wohnung aussehen?",
        "Wie wirst du arbeiten?",
        "Was ist unsicher?"
      ],
      "phrases": [
        "In zehn Jahren werde ich …",
        "Ich vermute, dass …",
        "Wahrscheinlich wird …",
        "Es kann sein, dass …"
      ],
      "modelAnswer": "In zehn Jahren werde ich wahrscheinlich in einer mittelgroßen Stadt in Deutschland wohnen. Ich vermute, dass ich eine kleine Wohnung mit vielen intelligenten Geräten haben werde. Die Heizung wird sich wohl automatisch an mein Leben anpassen. Beruflich werde ich hoffentlich in einem internationalen Team arbeiten. Vielleicht werde ich zwei Tage pro Woche im Homeoffice sein. Es kann aber auch sein, dass alles ganz anders kommt. Das Leben wird mich bestimmt überraschen."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Morgen ___ wir nach Berlin fahren.",
          "options": [
            "werden",
            "wird",
            "würden"
          ],
          "answer": 0
        },
        {
          "prompt": "Er ist nicht im Büro. Er ___ wohl krank sein.",
          "options": [
            "wird",
            "werden",
            "wurde"
          ],
          "answer": 0
        },
        {
          "prompt": "Ich glaube, dass es morgen regnen ___.",
          "options": [
            "wird",
            "werde",
            "werden"
          ],
          "answer": 0
        },
        {
          "prompt": "„Sie wird wohl zu Hause sein“ bedeutet …",
          "options": [
            "Sie ist wahrscheinlich zu Hause.",
            "Sie wird morgen zu Hause sein.",
            "Sie war zu Hause."
          ],
          "answer": 0
        },
        {
          "prompt": "Futur I von „Ich helfe dir“:",
          "options": [
            "Ich werde dir helfen.",
            "Ich wurde dir helfen.",
            "Ich würde dir geholfen."
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„bezahlbar“ bedeutet …",
          "options": [
            "nicht zu teuer",
            "kostenlos",
            "sehr teuer"
          ],
          "answer": 0
        },
        {
          "prompt": "Im „Mehrgenerationenhaus“ wohnen …",
          "options": [
            "Alt und Jung zusammen",
            "nur Studenten",
            "nur Familien mit Kindern"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was wird morgens aus dem Bett?",
          "options": [
            "ein Sofa",
            "ein Schreibtisch",
            "ein Schrank"
          ],
          "answer": 1
        },
        {
          "prompt": "„vermutlich“ ist ein Synonym von …",
          "options": [
            "wahrscheinlich",
            "sicher",
            "nie"
          ],
          "answer": 0
        },
        {
          "prompt": "Die „Wohnungsnot“ bedeutet …",
          "options": [
            "Es gibt zu wenige Wohnungen.",
            "Die Wohnung ist kaputt.",
            "Man hat zu viele Wohnungen."
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-5",
    "level": "b11",
    "number": 5,
    "title": "Konsum & Werbung",
    "theme": "Kaufen, werben, reklamieren",
    "grammarTopic": "Adjektive ohne Artikel",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Konsum und Werbung",
    "examFocus": "Goethe B1 · Schreiben Teil 3 (formelle Nachricht)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Werbestrategien erkennen und kritisch beschreiben.",
      "Ich kann Adjektive ohne Artikel deklinieren.",
      "Ich kann ein Produkt reklamieren und eine Lösung fordern."
    ],
    "vocabulary": [
      {
        "word": "die Werbung",
        "forms": "",
        "english": "advertising",
        "example": "Im Fernsehen läuft zu viel Werbung."
      },
      {
        "word": "der Verbraucher",
        "forms": "die Verbraucher",
        "english": "consumer",
        "example": "Verbraucher vergleichen Preise online."
      },
      {
        "word": "die Marke",
        "forms": "die Marken",
        "english": "brand",
        "example": "Teure Marken sind nicht immer besser."
      },
      {
        "word": "die Qualität",
        "forms": "die Qualitäten",
        "english": "quality",
        "example": "Ich achte auf gute Qualität."
      },
      {
        "word": "der Rabatt",
        "forms": "die Rabatte",
        "english": "discount",
        "example": "Heute gibt es zwanzig Prozent Rabatt."
      },
      {
        "word": "die Zielgruppe",
        "forms": "die Zielgruppen",
        "english": "target group",
        "example": "Die Zielgruppe sind junge Erwachsene."
      },
      {
        "word": "verführen",
        "forms": "verführt – hat verführt",
        "english": "to tempt, seduce",
        "example": "Werbung verführt uns zum Kaufen."
      },
      {
        "word": "der Impulskauf",
        "forms": "die Impulskäufe",
        "english": "impulse buy",
        "example": "Die Süßigkeiten an der Kasse sind für Impulskäufe."
      },
      {
        "word": "reklamieren",
        "forms": "reklamiert – hat reklamiert",
        "english": "to complain (about a product)",
        "example": "Ich habe die kaputte Lampe reklamiert."
      },
      {
        "word": "das Schnäppchen",
        "forms": "die Schnäppchen",
        "english": "bargain",
        "example": "Die Jacke war ein echtes Schnäppchen!"
      },
      {
        "word": "der Konsum",
        "forms": "",
        "english": "consumption",
        "example": "Unser Konsum schadet der Umwelt."
      },
      {
        "word": "überzeugen",
        "forms": "überzeugt – hat überzeugt",
        "english": "to convince",
        "example": "Das Produkt hat mich nicht überzeugt."
      }
    ],
    "grammar": {
      "explanation": "<p>When there is <b>no article</b> before the adjective, the adjective takes the endings of the definite article (<b>strong declension</b>) – it has to show case and gender alone.</p><ul><li>der → <b>-er</b>: frisch<b>er</b> Kaffee · die → <b>-e</b>: frisch<b>e</b> Milch · das → <b>-es</b>: frisch<b>es</b> Brot · Plural → <b>-e</b>: frisch<b>e</b> Brötchen</li><li>Dativ: <b>-em, -er, -em, -en</b>: mit frisch<b>em</b> Obst, mit heiß<b>er</b> Schokolade.</li><li>Exception: Genitiv masculine/neuter takes <b>-en</b> (because the noun already has -s): trotz schlecht<b>en</b> Wetters.</li><li>Typical in ads, menus, signs, and after numbers or viel/wenig: Zwei klein<b>e</b> Wünsche. Viel<b>e</b> günstig<b>e</b> Angebote.</li></ul>",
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
            "guter Kaffee",
            "gute Milch",
            "gutes Brot",
            "gute Preise"
          ],
          [
            "Akk.",
            "guten Kaffee",
            "gute Milch",
            "gutes Brot",
            "gute Preise"
          ],
          [
            "Dat.",
            "gutem Kaffee",
            "guter Milch",
            "gutem Brot",
            "guten Preisen"
          ],
          [
            "Gen.",
            "guten Kaffees",
            "guter Milch",
            "guten Brotes",
            "guter Preise"
          ]
        ]
      },
      "examples": [
        {
          "german": "Frisches Obst direkt vom Bauernhof!",
          "english": "Fresh fruit straight from the farm!"
        },
        {
          "german": "Wir bieten günstige Preise und schnellen Service.",
          "english": "We offer low prices and fast service."
        },
        {
          "german": "Mit neuem Design und starkem Akku!",
          "english": "With new design and powerful battery!"
        },
        {
          "german": "Ich trinke morgens schwarzen Tee mit warmer Milch.",
          "english": "In the morning I drink black tea with warm milk."
        },
        {
          "german": "Trotz hohen Preises ist das Produkt ein Bestseller.",
          "english": "Despite its high price, the product is a bestseller."
        }
      ],
      "exercises": [
        {
          "sentence": "Wir verkaufen frisch___ Brot.",
          "answers": [
            "es"
          ],
          "hint": ""
        },
        {
          "sentence": "Heute gibt es billig___ Kaffee. (Akk.)",
          "answers": [
            "en"
          ],
          "hint": ""
        },
        {
          "sentence": "Mit groß___ Freude stellen wir vor …",
          "answers": [
            "er"
          ],
          "hint": "Dativ feminine"
        },
        {
          "sentence": "Toll___ Angebote warten auf Sie!",
          "answers": [
            "e"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich esse gern Pasta mit frisch___ Gemüse. (das Gemüse, Dativ)",
          "answers": [
            "em"
          ],
          "hint": ""
        },
        {
          "sentence": "Neu___ Kollege gesucht! (Nominativ masculine)",
          "answers": [
            "er"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Wie Supermärkte uns verführen",
      "text": "Haben Sie schon einmal mehr gekauft, als Sie wollten? Dann sind Sie nicht allein. Supermärkte nutzen viele Tricks. Am Eingang finden Sie meistens frisches Obst und buntes Gemüse, denn diese Farben machen gute Laune. Teure Markenprodukte stehen auf Augenhöhe, günstige Produkte liegen ganz unten im Regal. Milch und Brot, die man jeden Tag braucht, stehen oft ganz hinten. So muss man durch den ganzen Laden laufen. Leise Musik sorgt dafür, dass wir langsamer gehen. Und an der Kasse warten kleine Süßigkeiten für Impulskäufe. Experten empfehlen deshalb: Schreiben Sie vorher eine Einkaufsliste und gehen Sie nie mit leerem Magen einkaufen.",
      "questions": [
        {
          "prompt": "Was findet man meistens am Eingang?",
          "options": [
            "Milch und Brot",
            "frisches Obst und Gemüse",
            "Süßigkeiten"
          ],
          "answer": 1
        },
        {
          "prompt": "Wo stehen teure Markenprodukte?",
          "options": [
            "auf Augenhöhe",
            "ganz unten",
            "an der Kasse"
          ],
          "answer": 0
        },
        {
          "prompt": "Warum stehen Milch und Brot oft hinten?",
          "options": [
            "Damit man durch den ganzen Laden läuft.",
            "Weil sie kühl bleiben müssen.",
            "Weil sie billig sind."
          ],
          "answer": 0
        },
        {
          "prompt": "Was empfehlen Experten?",
          "options": [
            "mit Hunger einkaufen",
            "eine Einkaufsliste schreiben",
            "nur Marken kaufen"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Tricks im Supermarkt",
      "examPart": "Goethe B1 · Lesen Teil 2 (Zeitungsartikel)",
      "textType": "Verbraucherartikel",
      "text": "Frisches Obst direkt am Eingang, leise Musik und warmes Licht – nichts davon ist Zufall. Supermärkte wollen, dass Kunden möglichst lange bleiben und mehr kaufen. Teure Markenprodukte stehen meistens auf Augenhöhe, günstige Eigenmarken findet man weiter unten. An der Kasse warten kleine Süßigkeiten auf Kinder und gelangweilte Erwachsene: der klassische Impulskauf. Auch große Rabattschilder mit roter Farbe verführen uns, obwohl der Preisvorteil oft gering ist. Verbraucherschützer raten deshalb: Schreiben Sie vorher einen Einkaufszettel und gehen Sie nicht hungrig einkaufen. Wer so einkauft, kann pro Monat leicht 50 Euro sparen.",
      "questions": [
        {
          "prompt": "Die Musik im Supermarkt wird zufällig ausgewählt.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Günstige Produkte stehen oft weiter unten im Regal.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Rabattschilder bedeuten immer einen großen Preisvorteil.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Man sollte mit einem Einkaufszettel einkaufen gehen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Schreib einen Werbetext für ein Produkt oder ein Café (echt oder erfunden) – und danach einen Satz, was du von Werbung hältst.",
      "points": [
        "Was ist das Produkt / das Angebot?",
        "Beschreib es mit vielen Adjektiven ohne Artikel.",
        "Gibt es einen Rabatt oder ein Sonderangebot?",
        "Deine Meinung: Wie beeinflusst Werbung dich?"
      ],
      "wordRange": {
        "min": 70,
        "max": 130
      },
      "checklist": [
        {
          "label": "Adjektiv ohne Artikel -es (frisches …)",
          "pattern": "\\b[a-zäöü]\\w*es\\s+[A-ZÄÖÜ]"
        },
        {
          "label": "Adjektiv ohne Artikel -er/-e",
          "pattern": "(^|[.!]\\s+|\\bmit\\s+|\\bund\\s+)[A-ZÄÖÜ]?[a-zäöü]+(er|e)\\s+[A-ZÄÖÜ]"
        },
        {
          "label": "mit + Dativ -em/-er",
          "pattern": "\\bmit\\s+\\w+(em|er)\\s"
        },
        {
          "label": "Rabatt / Angebot",
          "pattern": "(rabatt|angebot|prozent|gratis)"
        },
        {
          "label": "Meinung zu Werbung",
          "pattern": "werbung"
        }
      ],
      "phrases": [
        "Neu in der Stadt: …!",
        "Frischer Kaffee, hausgemachter Kuchen und …",
        "Mit kostenlosem WLAN und …",
        "Nur diese Woche: … Prozent Rabatt!",
        "Ich glaube, Werbung …"
      ],
      "modelText": "Neu in Schwabing: Café Sonnenseite!\n\nFrischer Kaffee aus eigener Röstung, hausgemachter Kuchen und warme Croissants – jeden Morgen ab sieben Uhr. Genießen Sie leckeres Frühstück mit regionalem Käse und frischem Obst. Gemütliche Sessel, kostenloses WLAN und leise Musik machen unser Café zum perfekten Ort für lange Gespräche. Nur diese Woche: zwanzig Prozent Rabatt auf alle Getränke!\n\nMeine Meinung: Werbung wie diese funktioniert bei mir leider sehr gut. Wenn ich „frischer Kuchen“ lese, bekomme ich sofort Hunger."
    },
    "dialogue": {
      "title": "Reklamation",
      "situation": "A customer returns a faulty product to a shop.",
      "lines": [
        {
          "speaker": "Kunde",
          "german": "Guten Tag, ich möchte diesen Mixer {reklamieren}.",
          "english": "Hello, I would like to make a complaint about this blender."
        },
        {
          "speaker": "Verkäuferin",
          "german": "Was ist denn das {Problem}?",
          "english": "What is the problem?"
        },
        {
          "speaker": "Kunde",
          "german": "Er macht laute {Geräusche} und wird sehr heiß.",
          "english": "It makes loud noises and gets very hot."
        },
        {
          "speaker": "Verkäuferin",
          "german": "Haben Sie den {Kassenbon} dabei?",
          "english": "Do you have the receipt with you?"
        },
        {
          "speaker": "Kunde",
          "german": "Ja, hier. Ich habe ihn vor zwei Wochen gekauft – mit dreißig Prozent {Rabatt}.",
          "english": "Yes, here. I bought it two weeks ago – with thirty percent off."
        },
        {
          "speaker": "Verkäuferin",
          "german": "Möchten Sie das Geld zurück oder ein neues {Gerät}?",
          "english": "Would you like your money back or a new appliance?"
        },
        {
          "speaker": "Kunde",
          "german": "Lieber das Geld. Die {Qualität} hat mich nicht überzeugt.",
          "english": "The money, please. The quality did not convince me."
        },
        {
          "speaker": "Verkäuferin",
          "german": "Kein Problem. Ich brauche nur noch Ihre {Unterschrift}.",
          "english": "No problem. I just need your signature."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 3 (über ein Thema sprechen)",
      "task": "Beschreib eine Werbung, die dir gefällt oder nicht gefällt. Benutze Adjektive ohne Artikel.",
      "points": [
        "Für welches Produkt ist die Werbung?",
        "Was sieht und hört man?",
        "Wer ist die Zielgruppe?",
        "Wirkt sie bei dir?"
      ],
      "phrases": [
        "Man sieht glückliche Menschen …",
        "Mit frischem … und warmem …",
        "Die Zielgruppe sind …",
        "Mich überzeugt sie (nicht), weil …"
      ],
      "modelAnswer": "Ich möchte eine Werbung für Kaffee beschreiben. Man sieht junge Leute in einer gemütlichen Küche mit warmem Licht. Im Hintergrund hört man ruhige Musik. Am Ende sagt eine Stimme: „Echter Genuss aus frischen Bohnen.“ Die Zielgruppe sind wahrscheinlich Menschen, die viel arbeiten und eine kurze Pause brauchen. Mich überzeugt die Werbung aber nicht, weil sie keine konkreten Informationen gibt. Gute Qualität erkennt man nicht an schönen Bildern."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich trinke gern heiß___ Tee.",
          "options": [
            "en",
            "er",
            "es"
          ],
          "answer": 0
        },
        {
          "prompt": "Frisch___ Brot schmeckt am besten.",
          "options": [
            "es",
            "e",
            "en"
          ],
          "answer": 0
        },
        {
          "prompt": "Mit schnell___ Lieferung!",
          "options": [
            "er",
            "en",
            "em"
          ],
          "answer": 0
        },
        {
          "prompt": "Gut___ Ideen sind gefragt.",
          "options": [
            "e",
            "en",
            "er"
          ],
          "answer": 0
        },
        {
          "prompt": "Wir essen Nudeln mit frisch___ Salat. (der Salat)",
          "options": [
            "em",
            "en",
            "er"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Ein „Schnäppchen“ ist …",
          "options": [
            "ein sehr günstiger Kauf",
            "ein kleiner Snack",
            "ein Fehler"
          ],
          "answer": 0
        },
        {
          "prompt": "„reklamieren“ heißt …",
          "options": [
            "sich über ein kaputtes Produkt beschweren",
            "Werbung machen",
            "etwas kaufen"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Warum gibt es leise Musik?",
          "options": [
            "Damit wir langsamer gehen.",
            "Damit wir uns freuen.",
            "Damit wir nichts hören."
          ],
          "answer": 0
        },
        {
          "prompt": "Die „Zielgruppe“ einer Werbung sind …",
          "options": [
            "die Menschen, die man erreichen will",
            "die Verkäufer",
            "die Konkurrenten"
          ],
          "answer": 0
        },
        {
          "prompt": "„Impulskauf“ bedeutet …",
          "options": [
            "ein Kauf ohne Planung",
            "ein großer Kauf",
            "ein Online-Kauf"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-6",
    "level": "b11",
    "number": 6,
    "title": "Das Gesundheitssystem",
    "theme": "Krankenversicherung, Klinik & Pflege",
    "grammarTopic": "Präpositionen mit Genitiv",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Gesundheit",
    "examFocus": "Goethe B1 · Schreiben Teil 2 (Meinung im Forum)",
    "checkpoint": false,
    "objectives": [
      "Ich kann das deutsche Gesundheitssystem in Grundzügen erklären.",
      "Ich kann die Präpositionen wegen, trotz, während, statt und innerhalb mit Genitiv benutzen.",
      "Ich kann zwei Systeme schriftlich vergleichen."
    ],
    "vocabulary": [
      {
        "word": "die Krankenversicherung",
        "forms": "die Krankenversicherungen",
        "english": "health insurance",
        "example": "In Deutschland ist die Krankenversicherung Pflicht."
      },
      {
        "word": "gesetzlich",
        "forms": "",
        "english": "statutory",
        "example": "Die meisten Menschen sind gesetzlich versichert."
      },
      {
        "word": "der Hausarzt",
        "forms": "die Hausärzte",
        "english": "GP, family doctor",
        "example": "Zuerst geht man zum Hausarzt."
      },
      {
        "word": "die Überweisung",
        "forms": "die Überweisungen",
        "english": "referral",
        "example": "Für den Facharzt brauche ich eine Überweisung."
      },
      {
        "word": "der Facharzt",
        "forms": "die Fachärzte",
        "english": "specialist",
        "example": "Die Wartezeit beim Facharzt ist lang."
      },
      {
        "word": "die Notaufnahme",
        "forms": "die Notaufnahmen",
        "english": "emergency room",
        "example": "Nach dem Unfall war er in der Notaufnahme."
      },
      {
        "word": "die Pflege",
        "forms": "",
        "english": "care, nursing",
        "example": "Die Pflege alter Menschen ist teuer."
      },
      {
        "word": "der Eingriff",
        "forms": "die Eingriffe",
        "english": "procedure, operation",
        "example": "Der Eingriff dauert nur zwanzig Minuten."
      },
      {
        "word": "behandeln",
        "forms": "behandelt – hat behandelt",
        "english": "to treat",
        "example": "Der Arzt behandelt den Patienten."
      },
      {
        "word": "die Wartezeit",
        "forms": "die Wartezeiten",
        "english": "waiting time",
        "example": "Die Wartezeit beträgt drei Monate."
      },
      {
        "word": "der Beitrag",
        "forms": "die Beiträge",
        "english": "contribution, fee",
        "example": "Der Beitrag hängt vom Gehalt ab."
      },
      {
        "word": "die Vorsorge",
        "forms": "",
        "english": "preventive care",
        "example": "Zur Vorsorge geht man einmal im Jahr."
      }
    ],
    "grammar": {
      "explanation": "<p>Some prepositions take the <b>Genitiv</b>. They are typical of written and formal German:</p><ul><li><b>wegen</b> (because of): wegen <b>des</b> Streiks</li><li><b>trotz</b> (despite): trotz <b>der</b> Schmerzen</li><li><b>während</b> (during): während <b>der</b> Operation</li><li><b>statt / anstatt</b> (instead of): statt <b>eines</b> Termins</li><li><b>innerhalb / außerhalb</b> (within / outside): innerhalb <b>einer</b> Woche, außerhalb <b>der</b> Sprechzeiten</li></ul><p>In spoken German you often hear wegen + Dativ (wegen dem Streik) – but in writing and exams use the Genitiv.</p>",
      "table": {
        "headers": [
          "Präposition",
          "Bedeutung",
          "Beispiel"
        ],
        "rows": [
          [
            "wegen",
            "because of",
            "Wegen des Fiebers bleibe ich zu Hause."
          ],
          [
            "trotz",
            "despite",
            "Trotz der langen Wartezeit war ich zufrieden."
          ],
          [
            "während",
            "during",
            "Während der Behandlung darf man nicht sprechen."
          ],
          [
            "statt",
            "instead of",
            "Statt einer Tablette bekam ich eine Spritze."
          ],
          [
            "innerhalb",
            "within",
            "Bitte melden Sie sich innerhalb eines Monats."
          ],
          [
            "außerhalb",
            "outside",
            "Außerhalb der Sprechzeiten rufen Sie 116117 an."
          ]
        ]
      },
      "examples": [
        {
          "german": "Wegen der Grippewelle sind die Praxen voll.",
          "english": "Because of the flu wave, the practices are full."
        },
        {
          "german": "Trotz des Regens ging sie zur Vorsorge.",
          "english": "Despite the rain, she went for her check-up."
        },
        {
          "german": "Während der Operation war er nicht wach.",
          "english": "During the operation he was not awake."
        },
        {
          "german": "Innerhalb einer Woche bekommen Sie das Ergebnis.",
          "english": "You will get the result within a week."
        },
        {
          "german": "Statt eines Arztes kam eine Krankenschwester.",
          "english": "Instead of a doctor, a nurse came."
        }
      ],
      "exercises": [
        {
          "sentence": "Wegen ___ Schmerzen konnte er nicht schlafen. (die, Pl.)",
          "answers": [
            "der"
          ],
          "hint": ""
        },
        {
          "sentence": "Trotz ___ Medikaments hatte sie Fieber.",
          "answers": [
            "des"
          ],
          "hint": ""
        },
        {
          "sentence": "Während ___ Nacht ist die Notaufnahme geöffnet.",
          "answers": [
            "der"
          ],
          "hint": ""
        },
        {
          "sentence": "Innerhalb ___ Monats muss man sich anmelden.",
          "answers": [
            "eines"
          ],
          "hint": ""
        },
        {
          "sentence": "Statt ___ Termins bekam ich nur eine E-Mail.",
          "answers": [
            "eines"
          ],
          "hint": ""
        },
        {
          "sentence": "Außerhalb ___ Sprechzeiten ist die Praxis zu.",
          "answers": [
            "der"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Das deutsche Gesundheitssystem",
      "text": "In Deutschland muss jeder krankenversichert sein. Etwa neunzig Prozent der Menschen sind in einer gesetzlichen Krankenkasse. Der Beitrag beträgt etwa vierzehn Prozent des Bruttolohns, und Arbeitgeber und Arbeitnehmer bezahlen jeweils die Hälfte. Wer viel verdient oder selbstständig ist, kann sich privat versichern. Normalerweise geht man zuerst zum Hausarzt. Wegen der langen Wartezeiten bei Fachärzten ist eine Überweisung sinnvoll. Außerhalb der Sprechzeiten hilft der ärztliche Bereitschaftsdienst unter der Nummer 116117. Bei Lebensgefahr wählt man die 112. Trotz hoher Kosten gilt das System als eines der besten der Welt.",
      "questions": [
        {
          "prompt": "Wie viel Prozent sind gesetzlich versichert?",
          "options": [
            "etwa fünfzig",
            "etwa siebzig",
            "etwa neunzig"
          ],
          "answer": 2
        },
        {
          "prompt": "Wer zahlt den Beitrag?",
          "options": [
            "nur der Arbeitnehmer",
            "Arbeitgeber und Arbeitnehmer je die Hälfte",
            "der Staat"
          ],
          "answer": 1
        },
        {
          "prompt": "Welche Nummer wählt man außerhalb der Sprechzeiten?",
          "options": [
            "110",
            "112",
            "116117"
          ],
          "answer": 2
        },
        {
          "prompt": "Wann wählt man die 112?",
          "options": [
            "bei Lebensgefahr",
            "für einen Termin",
            "bei Erkältung"
          ],
          "answer": 0
        }
      ]
    },
    "reading": {
      "title": "Notaufnahme oder Bereitschaftsdienst?",
      "examPart": "Goethe B1 · Lesen Teil 5 (Hinweise und Regeln)",
      "textType": "Patienteninformation",
      "text": "Die Notaufnahme ist für lebensbedrohliche Notfälle da, zum Beispiel bei starken Brustschmerzen oder nach schweren Unfällen. Wegen der vielen Patienten mit leichten Beschwerden müssen echte Notfälle aber oft lange warten. Außerhalb der Sprechzeiten Ihres Hausarztes erreichen Sie deshalb den ärztlichen Bereitschaftsdienst unter der Nummer 116 117. Dieser hilft bei Fieber, Erkältungen oder Rückenschmerzen, auch während der Nacht und am Wochenende. Bei Bedarf kommt ein Arzt auch zu Ihnen nach Hause. Innerhalb der Sprechzeiten wenden Sie sich bitte immer zuerst an Ihre Hausarztpraxis. Bei Lebensgefahr wählen Sie trotz allem sofort 112.",
      "questions": [
        {
          "prompt": "Wofür ist die Notaufnahme gedacht?",
          "options": [
            "für leichte Erkältungen",
            "für lebensbedrohliche Notfälle",
            "für Rezepte"
          ],
          "answer": 1
        },
        {
          "prompt": "Wann ruft man die 116 117 an?",
          "options": [
            "bei Lebensgefahr",
            "außerhalb der Sprechzeiten des Hausarztes",
            "nur am Vormittag"
          ],
          "answer": 1
        },
        {
          "prompt": "Was macht der Bereitschaftsdienst manchmal?",
          "options": [
            "Er kommt nach Hause.",
            "Er schickt einen Krankenwagen.",
            "Er gibt telefonisch Medikamente."
          ],
          "answer": 0
        },
        {
          "prompt": "Wen kontaktiert man während der Sprechzeiten zuerst?",
          "options": [
            "die Notaufnahme",
            "den Hausarzt",
            "die 112"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Vergleiche das Gesundheitssystem in Deutschland mit dem System in deinem Heimatland (Forumsbeitrag).",
      "points": [
        "Wie ist man versichert?",
        "Wie bekommt man einen Termin?",
        "Was ist besser, was schlechter?",
        "Eine eigene Erfahrung"
      ],
      "wordRange": {
        "min": 80,
        "max": 130
      },
      "checklist": [
        {
          "label": "wegen + Genitiv",
          "pattern": "\\bwegen\\s+(des|der|eines|einer)\\b"
        },
        {
          "label": "trotz + Genitiv",
          "pattern": "\\btrotz\\s+(des|der|eines|einer)\\b"
        },
        {
          "label": "während / innerhalb / außerhalb",
          "pattern": "\\b(während|innerhalb|außerhalb)\\s+(des|der|eines|einer)\\b"
        },
        {
          "label": "Vergleich (besser / im Gegensatz zu)",
          "pattern": "(besser|schlechter|im gegensatz|anders als)"
        },
        {
          "label": "Versicherung",
          "pattern": "versicher"
        }
      ],
      "phrases": [
        "In Deutschland ist man …, in … dagegen …",
        "Im Gegensatz zu Deutschland …",
        "Wegen der langen Wartezeiten …",
        "Trotz der hohen Kosten …",
        "Ich habe selbst erlebt, dass …"
      ],
      "modelText": "In Deutschland muss jeder krankenversichert sein. In Saudi-Arabien ist die Behandlung für Staatsbürger in staatlichen Krankenhäusern dagegen kostenlos, und viele Firmen bezahlen eine private Versicherung. Im Gegensatz zu Deutschland geht man bei uns oft direkt ins Krankenhaus statt zum Hausarzt. Ein Nachteil in Deutschland sind die Wartezeiten: Wegen des Fachärztemangels habe ich einmal drei Monate auf einen Termin beim Hautarzt gewartet. Trotz der langen Wartezeit war ich mit der Behandlung sehr zufrieden. Außerdem finde ich gut, dass man außerhalb der Sprechzeiten den Bereitschaftsdienst anrufen kann. Insgesamt ist das deutsche System gut organisiert, aber manchmal sehr bürokratisch."
    },
    "dialogue": {
      "title": "In der Notaufnahme",
      "situation": "A patient arrives at the emergency room with a hand injury.",
      "lines": [
        {
          "speaker": "Pfleger",
          "german": "Guten Abend. Was ist {passiert}?",
          "english": "Good evening. What happened?"
        },
        {
          "speaker": "Patientin",
          "german": "Ich habe mich beim Kochen in die Hand geschnitten. Es {blutet} stark.",
          "english": "I cut my hand while cooking. It is bleeding a lot."
        },
        {
          "speaker": "Pfleger",
          "german": "Halten Sie die Hand hoch. Sind Sie gesetzlich {versichert}?",
          "english": "Hold your hand up. Do you have statutory insurance?"
        },
        {
          "speaker": "Patientin",
          "german": "Ja, hier ist meine {Versichertenkarte}.",
          "english": "Yes, here is my insurance card."
        },
        {
          "speaker": "Pfleger",
          "german": "Wegen {des} hohen Andrangs müssen Sie etwa eine Stunde warten.",
          "english": "Because of the high number of patients, you will have to wait about an hour."
        },
        {
          "speaker": "Patientin",
          "german": "Trotz {der} Wunde?",
          "english": "Despite the wound?"
        },
        {
          "speaker": "Pfleger",
          "german": "Ich mache Ihnen jetzt einen {Verband}. Der Arzt wird die Wunde dann nähen.",
          "english": "I will bandage it now. The doctor will then stitch the wound."
        },
        {
          "speaker": "Patientin",
          "german": "Danke. Darf ich {während} der Wartezeit etwas trinken?",
          "english": "Thank you. May I drink something while I wait?"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
      "task": "Vergleiche das Gesundheitssystem in Deutschland mit dem in einem anderen Land. Benutze Präpositionen mit Genitiv.",
      "points": [
        "Wie ist man versichert?",
        "Wie bekommt man einen Termin?",
        "Was ist besser oder schlechter?",
        "Deine Meinung"
      ],
      "phrases": [
        "Innerhalb Deutschlands …",
        "Wegen der langen Wartezeiten …",
        "Trotz der hohen Kosten …",
        "Statt eines Hausarztes …"
      ],
      "modelAnswer": "Ich möchte das deutsche Gesundheitssystem mit dem System in Spanien vergleichen. In Deutschland muss jeder eine Krankenversicherung haben, entweder gesetzlich oder privat. Wegen der hohen Beiträge ist das ziemlich teuer. Trotz der Kosten muss man oft wochenlang auf einen Facharzttermin warten. In Spanien ist die Behandlung im öffentlichen System kostenlos, aber auch dort gibt es lange Wartezeiten. Innerhalb weniger Stunden bekommt man in Deutschland aber meistens einen Termin beim Hausarzt. Meiner Meinung nach haben beide Systeme Vor- und Nachteile."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Wegen ___ Wetters fällt das Spiel aus.",
          "options": [
            "des schlechten",
            "dem schlechten",
            "das schlechte"
          ],
          "answer": 0
        },
        {
          "prompt": "Trotz ___ Krankheit ging er arbeiten.",
          "options": [
            "seiner",
            "seine",
            "seinem"
          ],
          "answer": 0
        },
        {
          "prompt": "___ der Pause darf man telefonieren.",
          "options": [
            "Während",
            "Wegen",
            "Statt"
          ],
          "answer": 0
        },
        {
          "prompt": "Bitte bezahlen Sie innerhalb ___ Woche.",
          "options": [
            "einer",
            "eine",
            "einem"
          ],
          "answer": 0
        },
        {
          "prompt": "Welche Präposition braucht den Genitiv?",
          "options": [
            "mit",
            "trotz",
            "für"
          ],
          "answer": 1
        }
      ],
      "mixed": [
        {
          "prompt": "Was braucht man oft für den Facharzt?",
          "options": [
            "eine Überweisung",
            "ein Rezept",
            "einen Krankenschein"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist die „Notaufnahme“?",
          "options": [
            "Abteilung für Notfälle im Krankenhaus",
            "eine Apotheke",
            "ein Pflegeheim"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wie hoch ist der Beitrag ungefähr?",
          "options": [
            "4 % des Bruttolohns",
            "14 % des Bruttolohns",
            "40 % des Bruttolohns"
          ],
          "answer": 1
        },
        {
          "prompt": "„die Vorsorge“ ist …",
          "options": [
            "Untersuchung, um Krankheiten früh zu finden",
            "eine Operation",
            "eine Versicherung"
          ],
          "answer": 0
        },
        {
          "prompt": "„behandeln“ – Partizip II:",
          "options": [
            "behandelt",
            "gebehandelt",
            "behandeln"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-7",
    "level": "b11",
    "number": 7,
    "title": "Bildung für alle?",
    "theme": "Schulsystem & lebenslanges Lernen",
    "grammarTopic": "Zweiteilige Konnektoren",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Schule und Ausbildung",
    "examFocus": "Goethe B1 · Schreiben Teil 2 (Meinung im Forum)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Bildungswege in Deutschland beschreiben.",
      "Ich kann zweiteilige Konnektoren für Aufzählung, Alternative und Einschränkung benutzen.",
      "Ich kann Vor- und Nachteile schriftlich gegenüberstellen."
    ],
    "vocabulary": [
      {
        "word": "das Schulsystem",
        "forms": "die Schulsysteme",
        "english": "school system",
        "example": "Das deutsche Schulsystem ist kompliziert."
      },
      {
        "word": "das Gymnasium",
        "forms": "die Gymnasien",
        "english": "grammar school",
        "example": "Nach dem Gymnasium macht man das Abitur."
      },
      {
        "word": "die Chancengleichheit",
        "forms": "",
        "english": "equal opportunities",
        "example": "Chancengleichheit ist ein wichtiges Ziel."
      },
      {
        "word": "der Bildungsweg",
        "forms": "die Bildungswege",
        "english": "educational path",
        "example": "Es gibt viele Bildungswege."
      },
      {
        "word": "das Studium",
        "forms": "die Studien",
        "english": "university studies",
        "example": "Das Studium dauert fünf Jahre."
      },
      {
        "word": "die Studiengebühr",
        "forms": "die Studiengebühren",
        "english": "tuition fee",
        "example": "In Bayern gibt es keine Studiengebühren."
      },
      {
        "word": "das Stipendium",
        "forms": "die Stipendien",
        "english": "scholarship",
        "example": "Sie hat ein Stipendium bekommen."
      },
      {
        "word": "lebenslang",
        "forms": "",
        "english": "lifelong",
        "example": "Lebenslanges Lernen ist heute normal."
      },
      {
        "word": "die Volkshochschule",
        "forms": "die Volkshochschulen",
        "english": "adult education centre",
        "example": "An der Volkshochschule lerne ich Spanisch."
      },
      {
        "word": "fördern",
        "forms": "fördert – hat gefördert",
        "english": "to support, promote",
        "example": "Begabte Kinder werden besonders gefördert."
      },
      {
        "word": "benachteiligt",
        "forms": "",
        "english": "disadvantaged",
        "example": "Kinder aus armen Familien sind oft benachteiligt."
      },
      {
        "word": "der Abschluss",
        "forms": "die Abschlüsse",
        "english": "qualification",
        "example": "Ohne Abschluss ist es schwer, Arbeit zu finden."
      }
    ],
    "grammar": {
      "explanation": "<p><b>Two-part connectors</b> link two ideas elegantly – very useful at B1:</p><ul><li><b>sowohl … als auch</b> (both … and): Ich spreche <b>sowohl</b> Arabisch <b>als auch</b> Englisch.</li><li><b>nicht nur … sondern auch</b> (not only … but also): Das Studium ist <b>nicht nur</b> interessant, <b>sondern auch</b> nützlich.</li><li><b>weder … noch</b> (neither … nor): Er hat <b>weder</b> Zeit <b>noch</b> Geld.</li><li><b>entweder … oder</b> (either … or): <b>Entweder</b> mache ich eine Ausbildung, <b>oder</b> ich studiere.</li><li><b>zwar … aber</b> (admittedly … but): Die Uni ist <b>zwar</b> kostenlos, <b>aber</b> das Leben ist teuer.</li><li><b>je … desto</b> comes in B1.2!</li></ul><p>Word order: if entweder or zwar stands in position 1, the verb follows: <b>Zwar ist</b> es teuer, aber …</p>",
      "table": {
        "headers": [
          "Konnektor",
          "Bedeutung",
          "Beispiel"
        ],
        "rows": [
          [
            "sowohl … als auch",
            "beides",
            "Sowohl Kinder als auch Erwachsene lernen hier."
          ],
          [
            "nicht nur … sondern auch",
            "beides (Betonung)",
            "Sie arbeitet nicht nur, sondern sie studiert auch."
          ],
          [
            "weder … noch",
            "keins von beiden",
            "Ich habe weder ein Auto noch ein Fahrrad."
          ],
          [
            "entweder … oder",
            "eins von beiden",
            "Entweder du lernst, oder du fällst durch."
          ],
          [
            "zwar … aber",
            "Einschränkung",
            "Er ist zwar jung, aber sehr erfahren."
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich habe sowohl in Ankara als auch in München studiert.",
          "english": "I studied both in Ankara and in Munich."
        },
        {
          "german": "Die Volkshochschule bietet nicht nur Sprachkurse, sondern auch Kochkurse an.",
          "english": "The adult education centre offers not only language courses but also cookery courses."
        },
        {
          "german": "Er hat weder das Abitur noch eine Ausbildung.",
          "english": "He has neither the Abitur nor vocational training."
        },
        {
          "german": "Entweder bekomme ich ein Stipendium, oder ich muss neben dem Studium arbeiten.",
          "english": "Either I get a scholarship or I have to work alongside my studies."
        },
        {
          "german": "Das Gymnasium ist zwar anstrengend, aber es lohnt sich.",
          "english": "Grammar school is admittedly hard work, but it is worth it."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich spreche sowohl Deutsch ___ auch Englisch.",
          "answers": [
            "als"
          ],
          "hint": ""
        },
        {
          "sentence": "Er ist nicht nur klug, ___ auch fleißig.",
          "answers": [
            "sondern"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich trinke weder Kaffee ___ Tee.",
          "answers": [
            "noch"
          ],
          "hint": ""
        },
        {
          "sentence": "___ wir fahren mit dem Zug, oder wir nehmen das Auto.",
          "answers": [
            "Entweder",
            "entweder"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Studium ist zwar teuer, ___ es lohnt sich.",
          "answers": [
            "aber"
          ],
          "hint": ""
        },
        {
          "sentence": "Sie hat ___ Zeit noch Lust. (neither)",
          "answers": [
            "weder"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Das deutsche Schulsystem",
      "text": "Das Schulsystem in Deutschland ist Sache der Bundesländer, deshalb ist es nicht überall gleich. Alle Kinder gehen zuerst vier Jahre in die Grundschule. Danach müssen sich die Eltern entscheiden: Entweder das Kind geht auf das Gymnasium, oder es besucht eine Realschule oder Mittelschule. Viele Eltern finden diese Entscheidung sehr schwierig. Kritiker sagen, dass die Kinder mit zehn Jahren zu jung für diese Entscheidung sind. Außerdem hängt der Bildungsweg sowohl von den Noten als auch von der Herkunft der Eltern ab. Das Abitur ist der höchste Schulabschluss. Das System ist zwar kompliziert, aber es ist auch durchlässig: Man kann später nicht nur die Schule wechseln, sondern auch auf dem zweiten Bildungsweg das Abitur machen. Und an den meisten Universitäten gibt es weder Studiengebühren noch Aufnahmeprüfungen.",
      "questions": [
        {
          "prompt": "Wer ist für das Schulsystem zuständig?",
          "options": [
            "der Bund",
            "die Bundesländer",
            "die Städte"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie lange geht man in die Grundschule?",
          "options": [
            "vier Jahre",
            "sechs Jahre",
            "zehn Jahre"
          ],
          "answer": 0
        },
        {
          "prompt": "Was kritisieren Kritiker?",
          "options": [
            "Die Kinder sind für die Entscheidung zu jung.",
            "Die Schulen sind zu teuer.",
            "Es gibt zu viele Ferien."
          ],
          "answer": 0
        },
        {
          "prompt": "Was gibt es an den meisten Unis nicht?",
          "options": [
            "Prüfungen",
            "Studiengebühren und Aufnahmeprüfungen",
            "Professoren"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Forum: Studium oder Ausbildung?",
      "examPart": "Goethe B1 · Lesen Teil 4 (Meinungen)",
      "textType": "Forum",
      "text": "Lukas: Ich habe sowohl eine Ausbildung als auch ein Studium gemacht. Die Ausbildung war praktischer, das Studium dagegen hat mir mehr Theorie gegeben. Beides war wichtig. Selin: In Deutschland entscheidet die Schule viel zu früh über den Bildungsweg. Entweder man kommt nach der vierten Klasse aufs Gymnasium oder man hat es später viel schwerer. Das ist keine Chancengleichheit. Paul: Ich halte nichts davon, dass alle studieren sollen. Handwerker werden dringend gebraucht und verdienen inzwischen nicht nur gut, sondern sind auch selbstständig. Weder meine Eltern noch meine Lehrer haben mir das damals gesagt. Ich habe zum Glück trotzdem den richtigen Weg gefunden.",
      "questions": [
        {
          "prompt": "Lukas hat nur ein Studium gemacht.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Selin kritisiert, dass die Entscheidung über den Bildungsweg früh fällt.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Paul findet, dass alle studieren sollten.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Pauls Eltern haben ihm geraten, Handwerker zu werden.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Welche Vorteile und Nachteile haben ein Studium und eine Ausbildung? Schreib einen kurzen Erörterungstext.",
      "points": [
        "Vorteile eines Studiums",
        "Vorteile einer Ausbildung",
        "Nachteile von beiden",
        "Deine Meinung und deine Erfahrung"
      ],
      "wordRange": {
        "min": 80,
        "max": 140
      },
      "checklist": [
        {
          "label": "sowohl … als auch",
          "pattern": "sowohl[^.]*als auch"
        },
        {
          "label": "nicht nur … sondern auch",
          "pattern": "nicht nur[^.]*sondern"
        },
        {
          "label": "weder … noch",
          "pattern": "weder[^.]*noch"
        },
        {
          "label": "entweder … oder",
          "pattern": "entweder[^.]*oder"
        },
        {
          "label": "zwar … aber",
          "pattern": "zwar[^.]*aber"
        }
      ],
      "phrases": [
        "Viele junge Menschen fragen sich, ob …",
        "Ein Studium bietet nicht nur …, sondern auch …",
        "Eine Ausbildung ist zwar …, aber …",
        "Sowohl … als auch …",
        "Meiner Meinung nach …",
        "Zusammenfassend kann man sagen, …"
      ],
      "modelText": "Viele junge Menschen fragen sich, ob sie studieren oder eine Ausbildung machen sollen. Ein Studium bietet nicht nur viel theoretisches Wissen, sondern auch bessere Chancen auf Führungspositionen. Eine Ausbildung ist zwar kürzer, aber man verdient von Anfang an Geld und sammelt praktische Erfahrung. Sowohl Akademiker als auch Fachkräfte werden in Deutschland dringend gesucht. Es gibt aber auch Nachteile: Studenten haben oft weder ein Einkommen noch viel Praxis, und Azubis verdienen später manchmal weniger. Ich selbst habe sowohl einen Bachelor als auch einen Master gemacht. Meiner Meinung nach muss man entweder seinen Interessen folgen, oder man wird im Beruf nicht glücklich."
    },
    "dialogue": {
      "title": "Was nach der Schule?",
      "situation": "A father talks with his daughter about her plans.",
      "lines": [
        {
          "speaker": "Vater",
          "german": "Hast du dich schon entschieden? {Entweder} Studium oder Ausbildung?",
          "english": "Have you decided yet? Either university or training?"
        },
        {
          "speaker": "Tochter",
          "german": "Ich weiß es noch nicht. Mich interessiert {sowohl} Medizin als auch Biologie.",
          "english": "I do not know yet. I am interested in both medicine and biology."
        },
        {
          "speaker": "Vater",
          "german": "Medizin ist {zwar} lang, aber ein sicherer Beruf.",
          "english": "Medicine is admittedly long, but a secure profession."
        },
        {
          "speaker": "Tochter",
          "german": "Ja, aber ich habe {weder} den Notendurchschnitt noch Lust auf sechs Jahre Studium.",
          "english": "Yes, but I have neither the grade average nor the desire for six years of study."
        },
        {
          "speaker": "Vater",
          "german": "Und eine Ausbildung als Physiotherapeutin? Das ist {nicht} nur praktisch, sondern auch medizinisch.",
          "english": "And training as a physiotherapist? That is not only practical but also medical."
        },
        {
          "speaker": "Tochter",
          "german": "Hm, {sondern} auch gut bezahlt?",
          "english": "Hmm, but also well paid?"
        },
        {
          "speaker": "Vater",
          "german": "Das musst du recherchieren. {Weder} ich noch Mama kennen uns da aus.",
          "english": "You have to research that. Neither I nor Mum know much about it."
        },
        {
          "speaker": "Tochter",
          "german": "Okay, ich gehe zur {Berufsberatung}.",
          "english": "Okay, I will go to the careers advice service."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
      "task": "Präsentiere das Schulsystem in deinem Heimatland und vergleiche es mit Deutschland. Benutze zweiteilige Konnektoren.",
      "points": [
        "Wie lange geht man zur Schule?",
        "Welche Bildungswege gibt es?",
        "Was kostet ein Studium?",
        "Was findest du besser?"
      ],
      "phrases": [
        "Sowohl … als auch …",
        "Entweder … oder …",
        "Nicht nur …, sondern auch …",
        "Weder … noch …"
      ],
      "modelAnswer": "In meinem Heimatland gehen die Kinder zwölf Jahre zur Schule. Danach können sie entweder studieren oder eine Berufsschule besuchen. Anders als in Deutschland lernen die Kinder nicht nur bis zur vierten, sondern bis zur neunten Klasse zusammen. An staatlichen Universitäten zahlt man weder Studiengebühren noch Prüfungsgebühren. Sowohl in Deutschland als auch in meiner Heimat ist ein Studium also relativ günstig. Ich finde das gemeinsame Lernen bis zum Abschluss besser."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich habe ___ Hunger noch Durst.",
          "options": [
            "weder",
            "entweder",
            "sowohl"
          ],
          "answer": 0
        },
        {
          "prompt": "Sie spielt sowohl Klavier ___ Gitarre.",
          "options": [
            "als auch",
            "oder",
            "noch"
          ],
          "answer": 0
        },
        {
          "prompt": "Er ist nicht nur Arzt, ___ auch Musiker.",
          "options": [
            "sondern",
            "aber",
            "oder"
          ],
          "answer": 0
        },
        {
          "prompt": "___ du kommst mit, oder du bleibst hier.",
          "options": [
            "Entweder",
            "Weder",
            "Zwar"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Wohnung ist zwar klein, ___ hell.",
          "options": [
            "aber",
            "sondern",
            "noch"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Nach dem Gymnasium macht man …",
          "options": [
            "das Abitur",
            "eine Grundschule",
            "ein Praktikum"
          ],
          "answer": 0
        },
        {
          "prompt": "Ein „Stipendium“ ist …",
          "options": [
            "finanzielle Unterstützung für Studenten",
            "ein Abschluss",
            "eine Prüfung"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was bedeutet „durchlässig“ im Kontext?",
          "options": [
            "Man kann später wechseln.",
            "Die Schulen sind offen.",
            "Die Prüfungen sind leicht."
          ],
          "answer": 0
        },
        {
          "prompt": "„fördern“ bedeutet …",
          "options": [
            "unterstützen",
            "fordern",
            "verbieten"
          ],
          "answer": 0
        },
        {
          "prompt": "„benachteiligt“ – Gegenteil:",
          "options": [
            "bevorzugt",
            "verletzt",
            "beliebt"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-8",
    "level": "b11",
    "number": 8,
    "title": "Klimawandel",
    "theme": "Ursachen, Folgen & Lösungen",
    "grammarTopic": "Passiv mit Modalverben",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Natur und Umwelt",
    "examFocus": "Goethe B1 · Hören Teil 4 (Radiodiskussion)",
    "checkpoint": false,
    "objectives": [
      "Ich kann einem Interview über den Klimawandel folgen.",
      "Ich kann Forderungen und Möglichkeiten mit Passiv und Modalverb formulieren.",
      "Ich kann einen Leserbrief mit Vorschlägen schreiben."
    ],
    "vocabulary": [
      {
        "word": "der Klimawandel",
        "forms": "",
        "english": "climate change",
        "example": "Der Klimawandel betrifft uns alle."
      },
      {
        "word": "die Erderwärmung",
        "forms": "",
        "english": "global warming",
        "example": "Die Erderwärmung muss begrenzt werden."
      },
      {
        "word": "der Ausstoß",
        "forms": "",
        "english": "emission",
        "example": "Der CO2-Ausstoß muss sinken."
      },
      {
        "word": "erneuerbar",
        "forms": "",
        "english": "renewable",
        "example": "Erneuerbare Energien werden gefördert."
      },
      {
        "word": "die Windkraft",
        "forms": "",
        "english": "wind power",
        "example": "Im Norden wird viel Windkraft genutzt."
      },
      {
        "word": "die Dürre",
        "forms": "die Dürren",
        "english": "drought",
        "example": "Die Dürre hat die Ernte zerstört."
      },
      {
        "word": "die Überschwemmung",
        "forms": "die Überschwemmungen",
        "english": "flood",
        "example": "Nach dem Regen gab es Überschwemmungen."
      },
      {
        "word": "verringern",
        "forms": "verringert – hat verringert",
        "english": "to reduce",
        "example": "Der Verbrauch muss verringert werden."
      },
      {
        "word": "die Maßnahme",
        "forms": "die Maßnahmen",
        "english": "measure",
        "example": "Die Regierung plant neue Maßnahmen."
      },
      {
        "word": "der Verzicht",
        "forms": "",
        "english": "doing without",
        "example": "Klimaschutz bedeutet nicht nur Verzicht."
      },
      {
        "word": "die Folge",
        "forms": "die Folgen",
        "english": "consequence",
        "example": "Die Folgen sind schon heute sichtbar."
      },
      {
        "word": "umsteigen auf",
        "forms": "steigt um – ist umgestiegen",
        "english": "to switch to",
        "example": "Viele steigen auf das Fahrrad um."
      }
    ],
    "grammar": {
      "explanation": "<p>To say what <b>must / can / should be done</b>, combine a modal verb with the passive infinitive (<b>Partizip II + werden</b>):</p><ul><li>Der CO2-Ausstoß <b>muss verringert werden</b>.</li><li>Plastik <b>kann recycelt werden</b>.</li><li>Kohlekraftwerke <b>sollen abgeschaltet werden</b>.</li><li>Hier <b>darf</b> nicht <b>geraucht werden</b>.</li></ul><p>In a Nebensatz the modal goes last: …, dass mehr Bäume <b>gepflanzt werden müssen</b>.</p><p>Past (Präteritum): Das Problem <b>musste gelöst werden</b>.</p>",
      "table": {
        "headers": [
          "Modalverb",
          "Passiv-Infinitiv",
          "Beispiel"
        ],
        "rows": [
          [
            "muss/müssen",
            "… gemacht werden",
            "Energie muss gespart werden."
          ],
          [
            "kann/können",
            "… genutzt werden",
            "Sonnenenergie kann überall genutzt werden."
          ],
          [
            "soll/sollen",
            "… gebaut werden",
            "Neue Radwege sollen gebaut werden."
          ],
          [
            "darf/dürfen",
            "… weggeworfen werden",
            "Batterien dürfen nicht in den Hausmüll geworfen werden."
          ],
          [
            "Nebensatz",
            "…, dass … werden muss",
            "Ich finde, dass mehr getan werden muss."
          ]
        ]
      },
      "examples": [
        {
          "german": "Erneuerbare Energien müssen schneller ausgebaut werden.",
          "english": "Renewable energy must be expanded faster."
        },
        {
          "german": "Viele Verpackungen können vermieden werden.",
          "english": "Much packaging can be avoided."
        },
        {
          "german": "Bis 2045 soll Deutschland klimaneutral werden.",
          "english": "Germany is to become climate-neutral by 2045."
        },
        {
          "german": "Alte Geräte dürfen nicht einfach weggeworfen werden.",
          "english": "Old devices may not simply be thrown away."
        },
        {
          "german": "Experten sagen, dass mehr Bäume gepflanzt werden müssen.",
          "english": "Experts say more trees must be planted."
        }
      ],
      "exercises": [
        {
          "sentence": "Der Müll muss getrennt ___.",
          "answers": [
            "werden"
          ],
          "hint": ""
        },
        {
          "sentence": "Energie kann ___ werden. (sparen)",
          "answers": [
            "gespart"
          ],
          "hint": ""
        },
        {
          "sentence": "Neue Windräder ___ gebaut werden. (sollen, Plural)",
          "answers": [
            "sollen"
          ],
          "hint": ""
        },
        {
          "sentence": "Hier darf nicht geparkt ___.",
          "answers": [
            "werden"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich glaube, dass mehr getan werden ___. (müssen)",
          "answers": [
            "muss"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Problem musste schnell gelöst ___.",
          "answers": [
            "werden"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Interview mit einer Klimaforscherin",
      "text": "Reporter: Frau Professor Lang, wie schlimm ist die Lage? Professorin: Die Folgen des Klimawandels sind schon heute sichtbar, auch in Deutschland. Wir hatten in den letzten Jahren sowohl Dürren als auch schwere Überschwemmungen. Reporter: Was muss getan werden? Professorin: Vor allem muss der CO2-Ausstoß schnell verringert werden. Kohlekraftwerke sollen bis spätestens 2038 abgeschaltet werden. Gleichzeitig muss die Windkraft viel schneller ausgebaut werden. Reporter: Und was kann jeder Einzelne tun? Professorin: Sehr viel. Kurze Strecken können mit dem Rad gefahren werden, und Flüge können oft durch Zugreisen ersetzt werden. Klimaschutz bedeutet übrigens nicht nur Verzicht, sondern auch mehr Lebensqualität.",
      "questions": [
        {
          "prompt": "Welche Extremwetter gab es in Deutschland?",
          "options": [
            "Dürren und Überschwemmungen",
            "nur Stürme",
            "Erdbeben"
          ],
          "answer": 0
        },
        {
          "prompt": "Bis wann sollen Kohlekraftwerke abgeschaltet werden?",
          "options": [
            "2030",
            "2038",
            "2050"
          ],
          "answer": 1
        },
        {
          "prompt": "Was muss schneller ausgebaut werden?",
          "options": [
            "die Autobahnen",
            "die Windkraft",
            "die Flughäfen"
          ],
          "answer": 1
        },
        {
          "prompt": "Was bedeutet Klimaschutz laut der Professorin?",
          "options": [
            "nur Verzicht",
            "auch mehr Lebensqualität",
            "hohe Kosten"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Was können Städte gegen Hitze tun?",
      "examPart": "Goethe B1 · Lesen Teil 2 (Zeitungsartikel)",
      "textType": "Zeitungsartikel",
      "text": "Die Sommer in Deutschland werden immer heißer. In Großstädten ist es oft bis zu zehn Grad wärmer als im Umland. Experten sagen, dass die Städte schnell angepasst werden müssen. Mehr Bäume sollen gepflanzt und Dächer begrünt werden. Asphaltflächen könnten durch helle Materialien ersetzt werden, die weniger Wärme speichern. Wichtig ist auch das Wasser: Bei Starkregen muss es aufgenommen werden können, statt die Keller zu überschwemmen. Diese Idee wird „Schwammstadt“ genannt. Kopenhagen und Wien gelten als Vorbilder. Die Kosten sind allerdings hoch, und viele Maßnahmen können erst in Jahrzehnten wirken. Deshalb darf nicht länger gewartet werden, sagen die Forscher.",
      "questions": [
        {
          "prompt": "Wie viel wärmer kann es in der Stadt sein?",
          "options": [
            "bis zu zwei Grad",
            "bis zu zehn Grad",
            "bis zu zwanzig Grad"
          ],
          "answer": 1
        },
        {
          "prompt": "Was soll mit Dächern passieren?",
          "options": [
            "Sie sollen begrünt werden.",
            "Sie sollen schwarz gestrichen werden.",
            "Sie sollen abgerissen werden."
          ],
          "answer": 0
        },
        {
          "prompt": "Was bedeutet „Schwammstadt“?",
          "options": [
            "eine Stadt, die Regenwasser aufnimmt",
            "eine Stadt ohne Bäume",
            "eine sehr saubere Stadt"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist ein Problem der Maßnahmen?",
          "options": [
            "Sie sind zu billig.",
            "Sie sind teuer und wirken langsam.",
            "Niemand will sie."
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib einen Leserbrief an eine Zeitung: Was muss in deiner Stadt für den Klimaschutz getan werden?",
      "points": [
        "Welches Problem siehst du?",
        "Was muss / sollte getan werden? (mind. 3 Vorschläge)",
        "Was kann jeder Einzelne tun?",
        "Fazit"
      ],
      "wordRange": {
        "min": 80,
        "max": 140
      },
      "checklist": [
        {
          "label": "muss … werden",
          "pattern": "\\b(muss|müssen)\\b[^.]*\\bwerden\\b"
        },
        {
          "label": "kann … werden",
          "pattern": "\\b(kann|können)\\b[^.]*\\bwerden\\b"
        },
        {
          "label": "soll/sollte … werden",
          "pattern": "\\b(soll|sollen|sollte|sollten)\\b[^.]*\\bwerden\\b"
        },
        {
          "label": "Leserbrief-Anrede",
          "pattern": "(sehr geehrte|liebe redaktion)"
        },
        {
          "label": "Fazit",
          "pattern": "(fazit|zusammenfassend|abschließend)"
        }
      ],
      "phrases": [
        "Sehr geehrte Damen und Herren,",
        "mit Interesse habe ich Ihren Artikel über … gelesen.",
        "Meiner Meinung nach muss … werden.",
        "Außerdem sollte … werden.",
        "Jeder Einzelne kann …",
        "Zusammenfassend …"
      ],
      "modelText": "Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihren Artikel über den Verkehr in München gelesen. Ich wohne in Schwabing, und jeden Morgen stehen hier hunderte Autos im Stau.\n\nMeiner Meinung nach muss der öffentliche Nahverkehr dringend ausgebaut werden. Außerdem sollten mehr sichere Radwege gebaut werden, damit auch Familien Fahrrad fahren. Parkplätze in der Innenstadt könnten in kleine Parks umgewandelt werden. Auch auf Dächern können Solaranlagen installiert werden.\n\nJeder Einzelne kann etwas tun: Kurze Strecken müssen nicht mit dem Auto gefahren werden.\n\nZusammenfassend: Klimaschutz in der Stadt ist möglich, wenn alle mitmachen.\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "Diskussion in der Bürgerversammlung",
      "situation": "Two residents discuss a new wind turbine project.",
      "lines": [
        {
          "speaker": "Frau Kern",
          "german": "Ich finde, dass das Windrad nicht so nah am Dorf gebaut {werden} darf.",
          "english": "I think the wind turbine must not be built so close to the village."
        },
        {
          "speaker": "Herr Aydin",
          "german": "Aber erneuerbare Energie muss irgendwo {produziert} werden.",
          "english": "But renewable energy has to be produced somewhere."
        },
        {
          "speaker": "Frau Kern",
          "german": "Natürlich. Aber der Lärm kann nicht {ignoriert} werden.",
          "english": "Of course. But the noise cannot be ignored."
        },
        {
          "speaker": "Herr Aydin",
          "german": "Moderne Windräder sind leise. Und die Gemeinde {soll} daran mitverdienen.",
          "english": "Modern turbines are quiet. And the community is supposed to earn from it."
        },
        {
          "speaker": "Frau Kern",
          "german": "Wirklich? Das sollte den Bürgern besser {erklärt} werden.",
          "english": "Really? That should be explained better to the citizens."
        },
        {
          "speaker": "Herr Aydin",
          "german": "Da haben Sie recht. Es muss mehr {informiert} werden.",
          "english": "You are right. There needs to be more information."
        },
        {
          "speaker": "Frau Kern",
          "german": "Und die Bürger müssen gefragt {werden}!",
          "english": "And the citizens must be asked!"
        },
        {
          "speaker": "Herr Aydin",
          "german": "Einverstanden. Lassen Sie uns eine {Abstimmung} vorschlagen.",
          "english": "Agreed. Let us propose a vote."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 3 (über ein Thema sprechen)",
      "task": "Was muss gegen den Klimawandel getan werden? Nenne Maßnahmen mit Passiv und Modalverben.",
      "points": [
        "Was muss im Verkehr geändert werden?",
        "Was kann zu Hause gemacht werden?",
        "Was sollte die Politik tun?",
        "Was ist realistisch?"
      ],
      "phrases": [
        "Es muss mehr … gebaut werden.",
        "… kann leicht ersetzt werden.",
        "… sollte stärker gefördert werden.",
        "Ich glaube, dass … nicht umgesetzt werden kann."
      ],
      "modelAnswer": "Meiner Meinung nach muss vor allem im Verkehr viel verändert werden. Es müssen mehr Radwege gebaut werden, und der öffentliche Nahverkehr sollte billiger gemacht werden. Zu Hause kann auch einiges getan werden: Alte Heizungen können durch Wärmepumpen ersetzt werden, und Strom kann gespart werden. Die erneuerbaren Energien sollten von der Politik noch stärker gefördert werden. Ich glaube allerdings, dass nicht alles sofort umgesetzt werden kann, weil es sehr teuer ist."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Das Fenster muss geschlossen ___.",
          "options": [
            "werden",
            "worden",
            "wird"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Aufgabe kann heute ___ werden.",
          "options": [
            "erledigt",
            "erledigen",
            "erledigte"
          ],
          "answer": 0
        },
        {
          "prompt": "Hier darf nicht ___ werden.",
          "options": [
            "fotografiert",
            "fotografieren",
            "fotografiere"
          ],
          "answer": 0
        },
        {
          "prompt": "Ich glaube, dass das Problem gelöst werden ___.",
          "options": [
            "kann",
            "können",
            "kannst"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Satz ist Passiv mit Modalverb?",
          "options": [
            "Die Straße soll repariert werden.",
            "Die Straße wird repariert.",
            "Man repariert die Straße."
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Eine „Dürre“ ist …",
          "options": [
            "eine lange Zeit ohne Regen",
            "ein großer Sturm",
            "viel Schnee"
          ],
          "answer": 0
        },
        {
          "prompt": "„erneuerbare Energie“ kommt z. B. von …",
          "options": [
            "Sonne und Wind",
            "Kohle",
            "Öl"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wodurch können Flüge ersetzt werden?",
          "options": [
            "durch Zugreisen",
            "durch Autofahrten",
            "durch Videokonferenzen"
          ],
          "answer": 0
        },
        {
          "prompt": "„verringern“ ist ein Synonym für …",
          "options": [
            "reduzieren",
            "erhöhen",
            "verändern"
          ],
          "answer": 0
        },
        {
          "prompt": "„die Maßnahme“ – Plural:",
          "options": [
            "die Maßnahmen",
            "die Maßnahme",
            "die Maßnähme"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-9",
    "level": "b11",
    "number": 9,
    "title": "Engagement",
    "theme": "Ehrenamt, Nachbarschaft & Gesellschaft",
    "grammarTopic": "Relativsätze mit wo, was und wer",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Gesellschaft",
    "examFocus": "Goethe B1 · Schreiben Teil 3 (formelle Nachricht)",
    "checkpoint": false,
    "objectives": [
      "Ich kann über ehrenamtliches Engagement sprechen.",
      "Ich kann Relativsätze mit wo, was und wer bilden.",
      "Ich kann mich schriftlich für ein Ehrenamt anbieten."
    ],
    "vocabulary": [
      {
        "word": "das Ehrenamt",
        "forms": "die Ehrenämter",
        "english": "voluntary work",
        "example": "Sie arbeitet im Ehrenamt bei der Tafel."
      },
      {
        "word": "ehrenamtlich",
        "forms": "",
        "english": "voluntary, unpaid",
        "example": "Er hilft ehrenamtlich bei der Feuerwehr."
      },
      {
        "word": "sich engagieren",
        "forms": "engagiert sich – hat sich engagiert",
        "english": "to get involved",
        "example": "Ich engagiere mich für Geflüchtete."
      },
      {
        "word": "die Tafel",
        "forms": "die Tafeln",
        "english": "food bank",
        "example": "Die Tafel verteilt Lebensmittel an Bedürftige."
      },
      {
        "word": "bedürftig",
        "forms": "",
        "english": "needy",
        "example": "Bedürftige Menschen bekommen Unterstützung."
      },
      {
        "word": "die Spende",
        "forms": "die Spenden",
        "english": "donation",
        "example": "Vielen Dank für Ihre Spende!"
      },
      {
        "word": "die Nachbarschaftshilfe",
        "forms": "",
        "english": "neighbourly help",
        "example": "Die Nachbarschaftshilfe ist sehr aktiv."
      },
      {
        "word": "der Zusammenhalt",
        "forms": "",
        "english": "cohesion, solidarity",
        "example": "Der Zusammenhalt in unserem Viertel ist stark."
      },
      {
        "word": "die Gemeinschaft",
        "forms": "die Gemeinschaften",
        "english": "community",
        "example": "Ich fühle mich hier als Teil der Gemeinschaft."
      },
      {
        "word": "einsam",
        "forms": "",
        "english": "lonely",
        "example": "Viele alte Menschen sind einsam."
      },
      {
        "word": "unterstützen",
        "forms": "unterstützt – hat unterstützt",
        "english": "to support",
        "example": "Wir unterstützen Kinder bei den Hausaufgaben."
      },
      {
        "word": "sich lohnen",
        "forms": "lohnt sich – hat sich gelohnt",
        "english": "to be worth it",
        "example": "Die Arbeit lohnt sich."
      }
    ],
    "grammar": {
      "explanation": "<p>Besides der/die/das, relative clauses can start with <b>wo, was, wer</b>:</p><ul><li><b>wo</b> after places (instead of in dem / in der): Das ist die Stadt, <b>wo</b> ich geboren bin. Also after time: in dem Jahr, wo …</li><li><b>was</b> after <b>das, alles, nichts, etwas, vieles</b>, after superlatives used as nouns (das Beste, <b>was</b> …) and to refer to a <b>whole clause</b>: Er hilft mir, <b>was</b> ich toll finde.</li><li><b>wer</b> = whoever (general statements), often followed by <b>der</b>: <b>Wer</b> sich engagiert, (<b>der</b>) lernt viele Menschen kennen.</li></ul>",
      "table": {
        "headers": [
          "Bezug",
          "Relativwort",
          "Beispiel"
        ],
        "rows": [
          [
            "Ort",
            "wo",
            "Das ist das Café, wo wir uns kennengelernt haben."
          ],
          [
            "alles / nichts / etwas / das",
            "was",
            "Alles, was du brauchst, ist Zeit."
          ],
          [
            "Superlativ",
            "was",
            "Das ist das Schönste, was ich erlebt habe."
          ],
          [
            "ganzer Satz",
            "was",
            "Sie spendet jeden Monat, was ich bewundere."
          ],
          [
            "unbestimmte Person",
            "wer … (der)",
            "Wer hilft, (der) bekommt auch Hilfe."
          ]
        ]
      },
      "examples": [
        {
          "german": "Die Tafel ist ein Ort, wo Bedürftige Lebensmittel bekommen.",
          "english": "The food bank is a place where needy people get food."
        },
        {
          "german": "Das ist alles, was ich weiß.",
          "english": "That is all I know."
        },
        {
          "german": "Er engagiert sich bei der Feuerwehr, was viel Zeit kostet.",
          "english": "He volunteers with the fire brigade, which takes a lot of time."
        },
        {
          "german": "Wer einsam ist, kann zum Nachbarschaftscafé kommen.",
          "english": "Whoever is lonely can come to the neighbourhood café."
        },
        {
          "german": "Das Beste, was du tun kannst, ist zuzuhören.",
          "english": "The best thing you can do is listen."
        }
      ],
      "exercises": [
        {
          "sentence": "Das ist das Dorf, ___ meine Oma wohnt.",
          "answers": [
            "wo"
          ],
          "hint": ""
        },
        {
          "sentence": "Gibt es etwas, ___ ich für dich tun kann?",
          "answers": [
            "was"
          ],
          "hint": ""
        },
        {
          "sentence": "___ Hilfe braucht, soll sich melden.",
          "answers": [
            "Wer",
            "wer"
          ],
          "hint": ""
        },
        {
          "sentence": "Das ist das Schönste, ___ ich je gesehen habe.",
          "answers": [
            "was"
          ],
          "hint": ""
        },
        {
          "sentence": "Er kommt immer zu spät, ___ mich ärgert.",
          "answers": [
            "was"
          ],
          "hint": ""
        },
        {
          "sentence": "Nichts, ___ er sagt, ist wahr.",
          "answers": [
            "was"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Ehrenamt in Deutschland",
      "text": "Fast dreißig Millionen Menschen in Deutschland engagieren sich ehrenamtlich. Das ist mehr als jeder Dritte. Sie trainieren Kinder im Sportverein, helfen bei der Tafel oder arbeiten bei der freiwilligen Feuerwehr. Wer auf dem Land wohnt, weiß: Ohne die Freiwilligen gäbe es dort oft keine Feuerwehr. Eine von ihnen ist Lea Brandt. Sie ist Studentin und besucht jeden Donnerstag Herrn Fischer, der neunzig Jahre alt ist und allein lebt. Sie spielen Schach und trinken Kaffee, was beiden viel Freude macht. Lea sagt: Das Schönste, was ich hier lerne, sind seine Geschichten aus dem Krieg und der Nachkriegszeit. Das Ehrenamt hat sich für mich gelohnt.",
      "questions": [
        {
          "prompt": "Wie viele Menschen engagieren sich ehrenamtlich?",
          "options": [
            "fast drei Millionen",
            "fast dreißig Millionen",
            "fast dreihundert Millionen"
          ],
          "answer": 1
        },
        {
          "prompt": "Wo wäre es ohne Freiwillige schwierig?",
          "options": [
            "bei der Feuerwehr auf dem Land",
            "in großen Firmen",
            "an Universitäten"
          ],
          "answer": 0
        },
        {
          "prompt": "Was machen Lea und Herr Fischer zusammen?",
          "options": [
            "Sie kochen.",
            "Sie spielen Schach und trinken Kaffee.",
            "Sie gehen spazieren."
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist für Lea das Schönste?",
          "options": [
            "das Geld",
            "seine Geschichten",
            "der Kuchen"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Helfen, wo Hilfe gebraucht wird",
      "examPart": "Goethe B1 · Lesen Teil 1 (Blogtext)",
      "textType": "Porträt",
      "text": "Wer samstags um acht Uhr an der Tafel in Giesing vorbeikommt, sieht schon eine lange Schlange. Hier bekommen bedürftige Menschen Lebensmittel, die Supermärkte sonst wegwerfen würden. Organisiert wird alles von Ehrenamtlichen. Eine von ihnen ist Ingrid, 71. „Das, was mich am meisten motiviert, ist die Dankbarkeit der Menschen“, sagt sie. Seit ihrer Rente engagiert sie sich jede Woche. Wer mitmachen möchte, muss nicht viel Zeit haben: Schon zwei Stunden im Monat helfen. Besonders gesucht werden Menschen mit Führerschein, die die Lebensmittel abholen. Alles, was übrig bleibt, wird an ein Obdachlosenheim gespendet. Nichts landet im Müll.",
      "questions": [
        {
          "prompt": "Die Lebensmittel der Tafel kommen von Supermärkten.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Ingrid wird für ihre Arbeit bezahlt.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Man muss jede Woche mehrere Stunden Zeit haben, um mitzumachen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Übrige Lebensmittel werden an ein Obdachlosenheim gegeben.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Du möchtest dich ehrenamtlich engagieren. Schreib an eine Organisation (z. B. Tafel, Sportverein, Hausaufgabenhilfe).",
      "points": [
        "Wer bist du und warum schreibst du?",
        "Was kannst du gut / was möchtest du machen?",
        "Wann hast du Zeit?",
        "Fragen an die Organisation"
      ],
      "wordRange": {
        "min": 100,
        "max": 150
      },
      "checklist": [
        {
          "label": "Relativsatz mit wo",
          "pattern": "\\bwo\\b"
        },
        {
          "label": "Relativsatz mit was",
          "pattern": "\\b(alles|etwas|nichts|das|vieles),\\s*was\\b|,\\s*was\\b"
        },
        {
          "label": "sich engagieren / ehrenamtlich",
          "pattern": "(engagier|ehrenamt)"
        },
        {
          "label": "Zeitangabe",
          "pattern": "(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|wochenende|abend)"
        },
        {
          "label": "formelle Schlussformel",
          "pattern": "mit freundlichen grüßen"
        }
      ],
      "phrases": [
        "Sehr geehrte Damen und Herren,",
        "ich möchte mich gern ehrenamtlich bei Ihnen engagieren.",
        "Ich wohne in …, wo …",
        "Alles, was ich mitbringe, ist …",
        "Ich habe vor allem … Zeit.",
        "Gibt es etwas, was ich vorher wissen muss?"
      ],
      "modelText": "Sehr geehrte Damen und Herren,\n\nich habe auf Ihrer Webseite gelesen, dass Sie Freiwillige für die Hausaufgabenhilfe suchen. Ich möchte mich gern ehrenamtlich bei Ihnen engagieren.\n\nIch bin Ingenieur und wohne in Milbertshofen, wo Ihr Jugendzentrum liegt. Mathematik und Physik kann ich gut erklären, was vielen Schülern helfen könnte. Außerdem spreche ich Arabisch, Türkisch und Englisch. Alles, was ich mitbringe, ist Geduld und Spaß am Erklären.\n\nIch habe vor allem dienstags und donnerstags am Abend Zeit. Gibt es etwas, was ich vorher wissen oder vorbereiten muss? Brauche ich ein Führungszeugnis?\n\nIch freue mich auf Ihre Antwort.\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "Neu im Viertel",
      "situation": "A new resident asks a neighbour about the neighbourhood.",
      "lines": [
        {
          "speaker": "Neue Nachbarin",
          "german": "Kennen Sie einen Ort, {wo} man hier Leute kennenlernen kann?",
          "english": "Do you know a place where you can meet people here?"
        },
        {
          "speaker": "Herr Becker",
          "german": "Ja, das Nachbarschaftscafé, {wo} ich jeden Mittwoch helfe.",
          "english": "Yes, the neighbourhood café, where I help every Wednesday."
        },
        {
          "speaker": "Neue Nachbarin",
          "german": "Was macht man da?",
          "english": "What do people do there?"
        },
        {
          "speaker": "Herr Becker",
          "german": "Alles, {was} Spaß macht: Spiele, Kochen, Reparaturen.",
          "english": "Everything that is fun: games, cooking, repairs."
        },
        {
          "speaker": "Neue Nachbarin",
          "german": "Klingt toll! Kann jeder {mitmachen}?",
          "english": "Sounds great! Can anyone join in?"
        },
        {
          "speaker": "Herr Becker",
          "german": "Natürlich. {Wer} kommt, ist willkommen.",
          "english": "Of course. Whoever comes is welcome."
        },
        {
          "speaker": "Neue Nachbarin",
          "german": "Ich kann gut backen, {was} vielleicht nützlich ist.",
          "english": "I am good at baking, which might be useful."
        },
        {
          "speaker": "Herr Becker",
          "german": "Perfekt! Das Beste, {was} Sie mitbringen können, ist Kuchen!",
          "english": "Perfect! The best thing you can bring is cake!"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
      "task": "Präsentiere ein Ehrenamt, das du interessant findest. Benutze Relativsätze mit wo, was und wer.",
      "points": [
        "Was ist das für ein Ehrenamt?",
        "Wo und wie hilft man?",
        "Was gefällt dir daran?",
        "Wer könnte mitmachen?"
      ],
      "phrases": [
        "Ein Ehrenamt, das mich interessiert, …",
        "Dort, wo …",
        "Alles, was …",
        "Wer …, der …"
      ],
      "modelAnswer": "Ein Ehrenamt, das mich sehr interessiert, ist die Hausaufgabenhilfe für Kinder. In meinem Viertel gibt es ein Jugendzentrum, wo Studierende Schülern bei Mathe und Physik helfen. Alles, was man braucht, ist ein bisschen Geduld und zwei Stunden Zeit pro Woche. Besonders gefällt mir, dass man direkt sieht, wie die Kinder Fortschritte machen. Wer gut erklären kann, der sollte unbedingt mitmachen. Das ist etwas, was ich im nächsten Semester ausprobieren möchte."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Das ist das Restaurant, ___ wir gegessen haben.",
          "options": [
            "wo",
            "was",
            "wer"
          ],
          "answer": 0
        },
        {
          "prompt": "Alles, ___ er kocht, schmeckt gut.",
          "options": [
            "was",
            "das",
            "wo"
          ],
          "answer": 0
        },
        {
          "prompt": "___ zu spät kommt, muss draußen warten.",
          "options": [
            "Wer",
            "Was",
            "Wo"
          ],
          "answer": 0
        },
        {
          "prompt": "Sie hat die Prüfung bestanden, ___ alle überrascht hat.",
          "options": [
            "was",
            "das",
            "die"
          ],
          "answer": 0
        },
        {
          "prompt": "Das ist das Beste, ___ ich je gegessen habe.",
          "options": [
            "was",
            "das",
            "wo"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„ehrenamtlich“ bedeutet …",
          "options": [
            "ohne Bezahlung",
            "mit hohem Gehalt",
            "nur am Wochenende"
          ],
          "answer": 0
        },
        {
          "prompt": "Was macht die „Tafel“?",
          "options": [
            "Sie verteilt Lebensmittel an Bedürftige.",
            "Sie verkauft Möbel.",
            "Sie unterrichtet Kinder."
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wie alt ist Herr Fischer?",
          "options": [
            "siebzig",
            "achtzig",
            "neunzig"
          ],
          "answer": 2
        },
        {
          "prompt": "„einsam“ bedeutet …",
          "options": [
            "allein und traurig",
            "einmalig",
            "frei"
          ],
          "answer": 0
        },
        {
          "prompt": "„sich lohnen“ – Bedeutung:",
          "options": [
            "einen Wert / Nutzen haben",
            "Geld bezahlen",
            "lange dauern"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-10",
    "level": "b11",
    "number": 10,
    "title": "Andere Länder, andere Sitten",
    "theme": "Interkulturelle Erfahrungen",
    "grammarTopic": "lassen und Verben ohne zu (sehen, hören, lassen)",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Interkulturelles",
    "examFocus": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
    "checkpoint": false,
    "objectives": [
      "Ich kann über kulturelle Missverständnisse berichten.",
      "Ich kann lassen und Verben wie sehen und hören mit Infinitiv benutzen.",
      "Ich kann Tipps für das Leben in einer neuen Kultur geben."
    ],
    "vocabulary": [
      {
        "word": "die Sitte",
        "forms": "die Sitten",
        "english": "custom",
        "example": "Andere Länder, andere Sitten."
      },
      {
        "word": "das Missverständnis",
        "forms": "die Missverständnisse",
        "english": "misunderstanding",
        "example": "Das war ein kulturelles Missverständnis."
      },
      {
        "word": "die Gewohnheit",
        "forms": "die Gewohnheiten",
        "english": "habit",
        "example": "Pünktlichkeit ist eine deutsche Gewohnheit."
      },
      {
        "word": "höflich",
        "forms": "",
        "english": "polite",
        "example": "In Japan ist man sehr höflich."
      },
      {
        "word": "direkt",
        "forms": "",
        "english": "direct",
        "example": "Viele finden die Deutschen sehr direkt."
      },
      {
        "word": "sich anpassen",
        "forms": "passt sich an – hat sich angepasst",
        "english": "to adapt",
        "example": "Man muss sich an die neue Kultur anpassen."
      },
      {
        "word": "das Vorurteil",
        "forms": "die Vorurteile",
        "english": "prejudice",
        "example": "Vorurteile sind oft falsch."
      },
      {
        "word": "der Kulturschock",
        "forms": "die Kulturschocks",
        "english": "culture shock",
        "example": "Am Anfang hatte ich einen Kulturschock."
      },
      {
        "word": "fremd",
        "forms": "",
        "english": "foreign, strange",
        "example": "Am Anfang war alles fremd für mich."
      },
      {
        "word": "die Begrüßung",
        "forms": "die Begrüßungen",
        "english": "greeting",
        "example": "Zur Begrüßung gibt man sich die Hand."
      },
      {
        "word": "vermeiden",
        "forms": "vermeidet – hat vermieden",
        "english": "to avoid",
        "example": "Man sollte Missverständnisse vermeiden."
      },
      {
        "word": "sich wundern über",
        "forms": "wundert sich – hat sich gewundert",
        "english": "to be surprised at",
        "example": "Ich habe mich über die Ruhe am Sonntag gewundert."
      }
    ],
    "grammar": {
      "explanation": "<p><b>lassen</b> has several meanings and, like modal verbs, takes an infinitive <b>without zu</b>:</p><ul><li>to have something done (by someone else): Ich <b>lasse</b> meine Haare <b>schneiden</b>. Ich <b>lasse</b> das Auto <b>reparieren</b>.</li><li>to allow: Meine Eltern <b>ließen</b> mich allein <b>reisen</b>.</li><li>to leave something: Ich <b>lasse</b> den Schlüssel zu Hause.</li><li>Suggestion: <b>Lass uns</b> gehen! / <b>Lasst uns</b> anfangen!</li></ul><p>Also without zu: <b>sehen, hören, gehen, bleiben, lernen</b> + infinitive: Ich <b>sehe</b> ihn <b>kommen</b>. Ich <b>höre</b> die Kinder <b>singen</b>. Wir <b>gehen</b> heute <b>essen</b>.</p><p>Perfekt: double infinitive: Ich <b>habe</b> das Auto <b>reparieren lassen</b>.</p>",
      "table": {
        "headers": [
          "Präsens",
          "Präteritum",
          "Perfekt"
        ],
        "rows": [
          [
            "ich lasse",
            "ich ließ",
            "ich habe … machen lassen"
          ],
          [
            "du lässt",
            "du ließt",
            "du hast … machen lassen"
          ],
          [
            "er/sie lässt",
            "er/sie ließ",
            "er hat … machen lassen"
          ],
          [
            "wir lassen",
            "wir ließen",
            "wir haben … machen lassen"
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich lasse meine Dokumente übersetzen.",
          "english": "I am having my documents translated."
        },
        {
          "german": "In Deutschland lässt man die Schuhe oft an der Tür.",
          "english": "In Germany people often leave their shoes at the door."
        },
        {
          "german": "Er hat seinen Pass verlängern lassen.",
          "english": "He had his passport renewed."
        },
        {
          "german": "Ich höre meine Nachbarn jeden Abend streiten.",
          "english": "I hear my neighbours arguing every evening."
        },
        {
          "german": "Lass uns am Wochenende zusammen essen gehen!",
          "english": "Let us go out to eat together at the weekend!"
        }
      ],
      "exercises": [
        {
          "sentence": "Ich ___ mein Fahrrad reparieren. (lassen, ich)",
          "answers": [
            "lasse"
          ],
          "hint": ""
        },
        {
          "sentence": "Er lässt sich die Haare ___. (schneiden)",
          "answers": [
            "schneiden"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir haben die Wohnung streichen ___.",
          "answers": [
            "lassen"
          ],
          "hint": "Perfekt: double infinitive"
        },
        {
          "sentence": "___ uns ins Kino gehen!",
          "answers": [
            "Lass",
            "lass"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich sehe die Kinder im Park ___. (spielen)",
          "answers": [
            "spielen"
          ],
          "hint": ""
        },
        {
          "sentence": "Sie ___ ihr Handy im Büro. (lassen, Präteritum)",
          "answers": [
            "ließ"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Fettnäpfchen in Deutschland",
      "text": "Ein Fettnäpfchen ist ein kleiner kultureller Fehler. Kenji aus Japan erzählt: In meiner ersten Woche in Deutschland wurde ich zum Abendessen eingeladen. Ich kam zwanzig Minuten zu früh, weil ich höflich sein wollte. Die Gastgeberin hat mich zwar reingelassen, aber sie war noch nicht fertig. Später habe ich gelernt: Man kommt pünktlich oder fünf Minuten später. Maria aus Brasilien sagt: Ich habe meine Kollegen zur Begrüßung umarmt. Das fanden sie komisch. In Deutschland gibt man sich die Hand. Und Omar aus Ägypten hat sich gewundert, dass er am Sonntag nicht einmal seinen Rasen mähen darf. Er hat die Nachbarn sofort kommen sehen.",
      "questions": [
        {
          "prompt": "Warum kam Kenji zu früh?",
          "options": [
            "Er wollte höflich sein.",
            "Der Bus war schnell.",
            "Er hatte Hunger."
          ],
          "answer": 0
        },
        {
          "prompt": "Wann soll man zu einer Einladung kommen?",
          "options": [
            "zwanzig Minuten früher",
            "pünktlich oder fünf Minuten später",
            "eine Stunde später"
          ],
          "answer": 1
        },
        {
          "prompt": "Was hat Maria gemacht?",
          "options": [
            "Sie hat ihre Kollegen umarmt.",
            "Sie hat sie geküsst.",
            "Sie hat nicht gegrüßt."
          ],
          "answer": 0
        },
        {
          "prompt": "Was darf man am Sonntag nicht?",
          "options": [
            "ins Café gehen",
            "den Rasen mähen",
            "spazieren gehen"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Andere Länder, andere Sitten",
      "examPart": "Goethe B1 · Lesen Teil 1 (Blogtext)",
      "textType": "Blog",
      "text": "Als ich vor drei Jahren nach Deutschland kam, erlebte ich meinen ersten Kulturschock im Treppenhaus. Ich hörte meine Nachbarin sagen: „Sie sind diese Woche mit dem Putzen dran.“ Ich wusste nicht, dass Mieter das Treppenhaus selbst putzen! Auch die Direktheit der Deutschen überraschte mich. Mein Chef ließ mich am ersten Tag meinen Bericht dreimal korrigieren und sagte ganz offen, was ihm nicht gefiel. Zuerst war ich gekränkt, später verstand ich: Das ist nicht unhöflich, sondern ehrlich. Inzwischen habe ich mich angepasst. Nur eine Gewohnheit lasse ich mir nicht nehmen: Wenn Freunde zu Besuch kommen, koche ich viel zu viel – wie zu Hause.",
      "questions": [
        {
          "prompt": "Die Autorin wusste schon, dass Mieter das Treppenhaus putzen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Der Chef ließ sie den Bericht mehrmals korrigieren.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Sie findet die Direktheit heute unhöflich.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Sie kocht für Gäste immer noch sehr viel.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Schreib über einen Kulturschock oder ein Missverständnis, das du erlebt hast.",
      "points": [
        "Wo und wann war das?",
        "Was ist passiert?",
        "Was hast du daraus gelernt?",
        "Tipps für andere Menschen, die neu in Deutschland (oder in deinem Land) sind"
      ],
      "wordRange": {
        "min": 110,
        "max": 160
      },
      "checklist": [
        {
          "label": "lassen + Infinitiv",
          "pattern": "\\b(lasse|lässt|ließ|lassen|ließen)\\b"
        },
        {
          "label": "Perfekt mit … lassen",
          "pattern": "\\b(habe|hat|haben)\\b[^.]*\\b\\w+en lassen\\b"
        },
        {
          "label": "sehen/hören + Infinitiv",
          "pattern": "\\b(sah|sehe|hörte|höre|gesehen|gehört)\\b"
        },
        {
          "label": "Missverständnis / Kulturschock",
          "pattern": "(missverständnis|kulturschock|fettnäpfchen|fremd)"
        },
        {
          "label": "Tipp",
          "pattern": "(tipp|man sollte|ich empfehle)"
        }
      ],
      "phrases": [
        "Als ich neu in … war, ist mir etwas Lustiges passiert.",
        "Ich hatte nicht gewusst, dass …",
        "Ich habe mich sehr gewundert, dass …",
        "Lass dich nicht …",
        "Mein Tipp: Man sollte …"
      ],
      "modelText": "Als ich neu in München war, ist mir etwas Peinliches passiert. Ich wollte meine Zeugnisse übersetzen lassen und bin ohne Termin zu einem Übersetzungsbüro gegangen. Die Frau hat mich freundlich, aber sehr direkt weggeschickt: „Ohne Termin geht nichts.“ In Saudi-Arabien kann man oft einfach vorbeikommen. Das war mein erster kleiner Kulturschock. Später habe ich die Zeugnisse bei einem anderen Büro übersetzen lassen. Ich habe mich auch gewundert, dass alle Geschäfte am Sonntag geschlossen sind. Am ersten Sonntag sah ich die Leute im Park spazieren gehen und dachte, es ist ein Feiertag! Heute weiß ich: Man lässt sich immer einen Termin geben, und man kauft am Samstag ein. Mein Tipp: Lass dich von der direkten Art nicht stören – die Deutschen meinen es meistens nicht unfreundlich."
    },
    "dialogue": {
      "title": "Beim Friseur",
      "situation": "A customer at the hairdresser's.",
      "lines": [
        {
          "speaker": "Friseurin",
          "german": "Guten Tag! Was {lassen} Sie heute machen?",
          "english": "Hello! What would you like done today?"
        },
        {
          "speaker": "Kunde",
          "german": "Ich möchte mir die Haare {schneiden} lassen. Nur kürzer, bitte.",
          "english": "I would like to have my hair cut. Just shorter, please."
        },
        {
          "speaker": "Friseurin",
          "german": "Soll ich sie auch {waschen}?",
          "english": "Shall I wash it as well?"
        },
        {
          "speaker": "Kunde",
          "german": "Ja, gern. Ich habe Sie im Fenster gesehen und Sie {arbeiten} sehen – sehr professionell!",
          "english": "Yes, please. I saw you through the window, working – very professional!"
        },
        {
          "speaker": "Friseurin",
          "german": "Danke! Kommen Sie oft zu uns?",
          "english": "Thank you! Do you come here often?"
        },
        {
          "speaker": "Kunde",
          "german": "Nein, normalerweise {lasse} ich mir die Haare zu Hause von meinem Bruder schneiden.",
          "english": "No, normally I have my brother cut my hair at home."
        },
        {
          "speaker": "Friseurin",
          "german": "Haha! Dann {lassen} wir ihn heute mal Pause machen.",
          "english": "Haha! Then let us give him a break today."
        },
        {
          "speaker": "Kunde",
          "german": "Genau. Und {lassen} Sie mir bitte die Seiten etwas länger.",
          "english": "Exactly. And please leave the sides a bit longer."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 2 (ein Thema präsentieren)",
      "task": "Präsentiere ein interkulturelles Missverständnis, das du erlebt hast. Benutze lassen und sehen/hören + Infinitiv.",
      "points": [
        "Wo und wann war das?",
        "Was ist passiert?",
        "Warum gab es ein Missverständnis?",
        "Was hast du gelernt?"
      ],
      "phrases": [
        "Ich sah / hörte jemanden … sagen.",
        "Ich ließ mir … erklären.",
        "In meiner Kultur ist es üblich, …",
        "Seitdem …"
      ],
      "modelAnswer": "Bei meiner ersten Einladung zum Abendessen in Deutschland hörte ich die Gastgeberin sagen: „Komm doch um sieben.“ In meiner Kultur ist es üblich, etwas später zu kommen, also klingelte ich um halb acht. Ich sah alle schon am Tisch sitzen und essen! Später ließ ich mir von einer Kollegin erklären, dass Pünktlichkeit bei Einladungen hier sehr wichtig ist. Das Missverständnis war mir sehr peinlich. Seitdem komme ich immer pünktlich und lasse mich nicht mehr überraschen."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Ich ___ mein Auto waschen.",
          "options": [
            "lasse",
            "lässt",
            "lassen"
          ],
          "answer": 0
        },
        {
          "prompt": "Perfekt: „Ich habe den Computer reparieren ___.“",
          "options": [
            "lassen",
            "gelassen",
            "lässt"
          ],
          "answer": 0
        },
        {
          "prompt": "Ich höre den Hund ___.",
          "options": [
            "bellen",
            "zu bellen",
            "gebellt"
          ],
          "answer": 0
        },
        {
          "prompt": "„Lass uns gehen!“ ist …",
          "options": [
            "ein Vorschlag",
            "ein Befehl an eine Person",
            "eine Frage"
          ],
          "answer": 0
        },
        {
          "prompt": "Präteritum von „lassen“ (er):",
          "options": [
            "ließ",
            "lasste",
            "lass"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Ein „Missverständnis“ ist …",
          "options": [
            "wenn man sich falsch versteht",
            "ein Streit",
            "eine Einladung"
          ],
          "answer": 0
        },
        {
          "prompt": "„sich anpassen“ bedeutet …",
          "options": [
            "sich an etwas Neues gewöhnen",
            "sich anziehen",
            "etwas anprobieren"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Woher kommt Omar?",
          "options": [
            "aus Brasilien",
            "aus Japan",
            "aus Ägypten"
          ],
          "answer": 2
        },
        {
          "prompt": "„das Vorurteil“ ist …",
          "options": [
            "eine Meinung ohne echtes Wissen",
            "ein Gerichtsurteil",
            "ein Ratschlag"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie begrüßt man sich im Büro in Deutschland meistens?",
          "options": [
            "mit Handschlag",
            "mit Umarmung",
            "mit Verbeugung"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-11",
    "level": "b11",
    "number": 11,
    "title": "Verträge & Bürokratie",
    "theme": "Versicherungen, Verträge, Kündigungen",
    "grammarTopic": "Nomen-Verb-Verbindungen",
    "cefr": "B1/B2",
    "grammarFocus": "productive",
    "domain": "Ämter und Behörden",
    "examFocus": "Goethe B1 · Schreiben Teil 3 (formelle Nachricht)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Verträge und offizielle Schreiben in den Hauptpunkten verstehen.",
      "Ich kann häufige Nomen-Verb-Verbindungen der Amtssprache verwenden.",
      "Ich kann einen Vertrag schriftlich kündigen."
    ],
    "vocabulary": [
      {
        "word": "der Antrag",
        "forms": "die Anträge",
        "english": "application",
        "example": "Einen Antrag muss man schriftlich stellen."
      },
      {
        "word": "die Kündigung",
        "forms": "die Kündigungen",
        "english": "cancellation, notice",
        "example": "Die Kündigung muss schriftlich erfolgen."
      },
      {
        "word": "die Frist",
        "forms": "die Fristen",
        "english": "deadline",
        "example": "Die Frist endet am 31. März."
      },
      {
        "word": "die Versicherung",
        "forms": "die Versicherungen",
        "english": "insurance",
        "example": "Eine Haftpflichtversicherung ist wichtig."
      },
      {
        "word": "die Haftpflichtversicherung",
        "forms": "die Haftpflichtversicherungen",
        "english": "liability insurance",
        "example": "Die Haftpflichtversicherung zahlt den Schaden."
      },
      {
        "word": "der Bescheid",
        "forms": "die Bescheide",
        "english": "official notice",
        "example": "Ich habe den Bescheid vom Finanzamt bekommen."
      },
      {
        "word": "die Bescheinigung",
        "forms": "die Bescheinigungen",
        "english": "certificate",
        "example": "Ich brauche eine Bescheinigung vom Arbeitgeber."
      },
      {
        "word": "der Widerspruch",
        "forms": "die Widersprüche",
        "english": "objection, appeal",
        "example": "Gegen den Bescheid lege ich Widerspruch ein."
      },
      {
        "word": "kündigen",
        "forms": "kündigt – hat gekündigt",
        "english": "to cancel, give notice",
        "example": "Ich habe meinen Handyvertrag gekündigt."
      },
      {
        "word": "die Steuererklärung",
        "forms": "die Steuererklärungen",
        "english": "tax return",
        "example": "Die Steuererklärung mache ich online."
      },
      {
        "word": "verlängern",
        "forms": "verlängert – hat verlängert",
        "english": "to extend",
        "example": "Der Vertrag verlängert sich automatisch."
      },
      {
        "word": "fristgerecht",
        "forms": "",
        "english": "on time, within the deadline",
        "example": "Bitte zahlen Sie fristgerecht."
      }
    ],
    "grammar": {
      "explanation": "<p>In official and written German, many ideas are expressed with a <b>noun + verb</b> combination instead of a single verb. The verb carries little meaning; the noun carries the content.</p><ul><li>einen Antrag <b>stellen</b> (= beantragen) · eine Entscheidung <b>treffen</b> (= entscheiden) · eine Frage <b>stellen</b> (= fragen)</li><li>Widerspruch <b>einlegen</b> (= widersprechen) · in Kraft <b>treten</b> (= gültig werden) · zur Verfügung <b>stehen</b> (= verfügbar sein)</li><li>Rücksicht <b>nehmen auf</b> · Kritik <b>üben an</b> · in Frage <b>kommen</b> · Bescheid <b>geben/sagen</b> (= informieren)</li></ul><p>Learn them as fixed blocks – they are very common in letters and in the B1 exam.</p>",
      "table": {
        "headers": [
          "Nomen-Verb-Verbindung",
          "Bedeutung (einfaches Verb)"
        ],
        "rows": [
          [
            "einen Antrag stellen",
            "beantragen"
          ],
          [
            "eine Entscheidung treffen",
            "entscheiden"
          ],
          [
            "Widerspruch einlegen",
            "widersprechen"
          ],
          [
            "Bescheid geben",
            "informieren"
          ],
          [
            "zur Verfügung stehen",
            "verfügbar sein"
          ],
          [
            "in Kraft treten",
            "gültig werden"
          ],
          [
            "Rücksicht nehmen auf",
            "beachten, respektieren"
          ],
          [
            "in Frage kommen",
            "möglich sein"
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich möchte einen Antrag auf Elterngeld stellen.",
          "english": "I would like to apply for parental allowance."
        },
        {
          "german": "Gegen diesen Bescheid können Sie innerhalb eines Monats Widerspruch einlegen.",
          "english": "You can lodge an objection to this notice within one month."
        },
        {
          "german": "Bitte geben Sie mir Bescheid, wenn die Unterlagen fertig sind.",
          "english": "Please let me know when the documents are ready."
        },
        {
          "german": "Das neue Gesetz tritt am 1. Januar in Kraft.",
          "english": "The new law comes into force on 1 January."
        },
        {
          "german": "Für Fragen stehe ich Ihnen gern zur Verfügung.",
          "english": "I am happy to answer any questions."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich möchte einen Antrag ___. (beantragen)",
          "answers": [
            "stellen"
          ],
          "hint": ""
        },
        {
          "sentence": "Wir müssen bald eine Entscheidung ___.",
          "answers": [
            "treffen"
          ],
          "hint": ""
        },
        {
          "sentence": "Ich lege gegen den Bescheid Widerspruch ___.",
          "answers": [
            "ein"
          ],
          "hint": ""
        },
        {
          "sentence": "Gib mir bitte ___, wenn du ankommst.",
          "answers": [
            "Bescheid"
          ],
          "hint": ""
        },
        {
          "sentence": "Für Rückfragen stehe ich Ihnen gern zur ___.",
          "answers": [
            "Verfügung"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Gesetz tritt nächstes Jahr in ___.",
          "answers": [
            "Kraft"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Beratung bei der Verbraucherzentrale",
      "text": "Beraterin: Guten Tag, was kann ich für Sie tun? Herr Petrov: Ich habe vor zwei Jahren einen Vertrag mit einem Fitnessstudio abgeschlossen. Jetzt möchte ich kündigen, weil ich umziehe. Aber das Studio sagt, die Frist ist schon vorbei und der Vertrag hat sich um ein Jahr verlängert. Beraterin: Seit März 2022 gilt ein neues Gesetz. Wenn sich ein Vertrag automatisch verlängert, können Sie jeden Monat mit einer Frist von einem Monat kündigen. Herr Petrov: Wirklich? Das wusste ich nicht. Beraterin: Ja. Schicken Sie die Kündigung schriftlich, am besten per Einschreiben. Und bitten Sie um eine Bestätigung. Wenn das Studio nicht reagiert, kann ich Ihnen gern einen Musterbrief zur Verfügung stellen.",
      "questions": [
        {
          "prompt": "Warum möchte Herr Petrov kündigen?",
          "options": [
            "Das Studio ist zu teuer.",
            "Er zieht um.",
            "Er ist krank."
          ],
          "answer": 1
        },
        {
          "prompt": "Was sagt das Fitnessstudio?",
          "options": [
            "Der Vertrag hat sich um ein Jahr verlängert.",
            "Er muss nichts bezahlen.",
            "Er bekommt Geld zurück."
          ],
          "answer": 0
        },
        {
          "prompt": "Wie lange ist die Kündigungsfrist nach dem neuen Gesetz?",
          "options": [
            "eine Woche",
            "ein Monat",
            "drei Monate"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie soll er die Kündigung schicken?",
          "options": [
            "per Telefon",
            "per Einschreiben",
            "per WhatsApp"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Kündigung leicht gemacht?",
      "examPart": "Goethe B1 · Lesen Teil 5 (Hinweise und Regeln)",
      "textType": "Vertragsbedingungen",
      "text": "Sie möchten Ihren Vertrag beenden? Bitte beachten Sie folgende Regeln. Die Kündigung muss schriftlich erfolgen, per Brief oder über das Kündigungsformular auf unserer Webseite. Eine Kündigung per Telefon ist nicht möglich. Die Kündigungsfrist beträgt einen Monat zum Monatsende. Nach Eingang Ihrer Kündigung erhalten Sie innerhalb von fünf Werktagen eine Bestätigung. Erhalten Sie keine Bestätigung, nehmen Sie bitte Kontakt mit unserem Kundenservice auf. Bei einem Umzug ins Ausland haben Sie ein Sonderkündigungsrecht; legen Sie in diesem Fall bitte eine Bescheinigung über die Abmeldung vor. Gegen eine Entscheidung des Unternehmens können Sie innerhalb von vier Wochen Widerspruch einlegen.",
      "questions": [
        {
          "prompt": "Wie kann man kündigen?",
          "options": [
            "nur telefonisch",
            "schriftlich, per Brief oder Formular",
            "persönlich im Geschäft"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie lang ist die Kündigungsfrist?",
          "options": [
            "eine Woche",
            "ein Monat zum Monatsende",
            "drei Monate"
          ],
          "answer": 1
        },
        {
          "prompt": "Was soll man tun, wenn keine Bestätigung kommt?",
          "options": [
            "noch einmal kündigen",
            "den Kundenservice kontaktieren",
            "nichts"
          ],
          "answer": 1
        },
        {
          "prompt": "Was braucht man für eine Sonderkündigung bei Umzug ins Ausland?",
          "options": [
            "eine Abmeldebescheinigung",
            "einen neuen Mietvertrag",
            "ein Flugticket"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Schreib eine formelle Kündigung (Handyvertrag, Fitnessstudio oder Zeitungsabo).",
      "points": [
        "Absender, Empfänger, Datum, Betreff",
        "Welcher Vertrag (Kundennummer)?",
        "Kündigung zum nächstmöglichen Zeitpunkt",
        "Bitte um schriftliche Bestätigung"
      ],
      "wordRange": {
        "min": 70,
        "max": 110
      },
      "checklist": [
        {
          "label": "Betreff mit Kündigung",
          "pattern": "kündigung"
        },
        {
          "label": "Kundennummer / Vertragsnummer",
          "pattern": "(kundennummer|vertragsnummer|mitgliedsnummer)"
        },
        {
          "label": "zum nächstmöglichen Zeitpunkt",
          "pattern": "nächstmöglichen"
        },
        {
          "label": "Nomen-Verb-Verbindung (Bescheid geben / zur Verfügung …)",
          "pattern": "(bescheid|zur verfügung|in kraft|antrag stellen|entscheidung getroffen)"
        },
        {
          "label": "Bestätigung",
          "pattern": "bestätig"
        }
      ],
      "phrases": [
        "Kündigung meines Vertrags, Kundennummer …",
        "Sehr geehrte Damen und Herren,",
        "hiermit kündige ich meinen Vertrag fristgerecht zum nächstmöglichen Zeitpunkt.",
        "Bitte schicken Sie mir eine schriftliche Bestätigung.",
        "Ich habe die Entscheidung getroffen, weil …",
        "Mit freundlichen Grüßen"
      ],
      "modelText": "Ahmed Balabid\nLeopoldstraße 12\n80802 München\n\nFitWelt GmbH\nKundenservice\nMünchen, 4. Dezember 2026\n\nKündigung meiner Mitgliedschaft, Mitgliedsnummer 457812\n\nSehr geehrte Damen und Herren,\n\nhiermit kündige ich meine Mitgliedschaft fristgerecht zum nächstmöglichen Zeitpunkt. Ich habe diese Entscheidung getroffen, weil ich im Februar nach Hamburg umziehe.\n\nBitte schicken Sie mir eine schriftliche Bestätigung der Kündigung mit dem genauen Enddatum. Bitte geben Sie mir auch Bescheid, ob ich meine Mitgliedskarte zurückschicken muss.\n\nMit freundlichen Grüßen\nAhmed Balabid"
    },
    "dialogue": {
      "title": "Am Telefon mit der Versicherung",
      "situation": "A customer reports damage to his insurance company.",
      "lines": [
        {
          "speaker": "Mitarbeiterin",
          "german": "Allianza Versicherung, guten Tag. Wie kann ich Ihnen {helfen}?",
          "english": "Allianza Insurance, good morning. How can I help?"
        },
        {
          "speaker": "Kunde",
          "german": "Ich möchte einen Schaden {melden}. Ich habe das Handy meines Freundes kaputt gemacht.",
          "english": "I would like to report damage. I broke my friend's phone."
        },
        {
          "speaker": "Mitarbeiterin",
          "german": "Haben Sie eine {Haftpflichtversicherung} bei uns?",
          "english": "Do you have liability insurance with us?"
        },
        {
          "speaker": "Kunde",
          "german": "Ja, seit drei Jahren. Kann ich den Antrag online {stellen}?",
          "english": "Yes, for three years. Can I submit the claim online?"
        },
        {
          "speaker": "Mitarbeiterin",
          "german": "Ja. Wir brauchen ein Foto und die {Rechnung} des Handys.",
          "english": "Yes. We need a photo and the invoice for the phone."
        },
        {
          "speaker": "Kunde",
          "german": "Und wann {trifft} die Versicherung eine Entscheidung?",
          "english": "And when will the insurance make a decision?"
        },
        {
          "speaker": "Mitarbeiterin",
          "german": "Innerhalb von zwei Wochen. Wir geben Ihnen per E-Mail {Bescheid}.",
          "english": "Within two weeks. We will let you know by e-mail."
        },
        {
          "speaker": "Kunde",
          "german": "Super. Und wenn Sie ablehnen, kann ich {Widerspruch} einlegen?",
          "english": "Great. And if you refuse, can I lodge an objection?"
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 3 (über ein Thema sprechen)",
      "task": "Du rufst bei deiner Versicherung an, weil du kündigen willst. Benutze Nomen-Verb-Verbindungen.",
      "points": [
        "Grund für den Anruf",
        "Frist und Termin",
        "Welche Unterlagen?",
        "Bitte um Bestätigung"
      ],
      "phrases": [
        "Ich möchte eine Kündigung einreichen.",
        "Ich habe eine Frage zur Frist.",
        "Ich möchte Bescheid geben, dass …",
        "Könnten Sie mir eine Bestätigung zukommen lassen?"
      ],
      "modelAnswer": "Guten Tag, mein Name ist Novak, meine Vertragsnummer ist 4-5-7-1. Ich ziehe nächsten Monat ins Ausland und möchte deshalb meine Haftpflichtversicherung kündigen. Ich habe gelesen, dass ich in diesem Fall ein Sonderkündigungsrecht habe. Können Sie mir bitte Auskunft geben, welche Unterlagen ich einreichen muss? Die Abmeldebescheinigung kann ich Ihnen per E-Mail zur Verfügung stellen. Könnten Sie mir außerdem eine schriftliche Bestätigung der Kündigung schicken? Vielen Dank."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "„beantragen“ = einen Antrag …",
          "options": [
            "stellen",
            "machen",
            "geben"
          ],
          "answer": 0
        },
        {
          "prompt": "Eine Entscheidung …",
          "options": [
            "treffen",
            "stellen",
            "nehmen"
          ],
          "answer": 0
        },
        {
          "prompt": "„informieren“ = Bescheid …",
          "options": [
            "geben",
            "stellen",
            "treffen"
          ],
          "answer": 0
        },
        {
          "prompt": "Das Gesetz tritt morgen in …",
          "options": [
            "Kraft",
            "Frage",
            "Verfügung"
          ],
          "answer": 0
        },
        {
          "prompt": "Auf andere Menschen Rücksicht …",
          "options": [
            "nehmen",
            "stellen",
            "geben"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Eine „Frist“ ist …",
          "options": [
            "ein Termin, bis wann etwas erledigt sein muss",
            "eine Versicherung",
            "eine Strafe"
          ],
          "answer": 0
        },
        {
          "prompt": "„kündigen“ bedeutet …",
          "options": [
            "einen Vertrag beenden",
            "einen Vertrag unterschreiben",
            "einen Vertrag verlängern"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Seit wann gilt das neue Gesetz?",
          "options": [
            "seit März 2022",
            "seit Januar 2020",
            "seit 2025"
          ],
          "answer": 0
        },
        {
          "prompt": "Ein „Bescheid“ kommt meistens von …",
          "options": [
            "einer Behörde",
            "einem Freund",
            "einem Restaurant"
          ],
          "answer": 0
        },
        {
          "prompt": "„Widerspruch einlegen“ heißt …",
          "options": [
            "offiziell nicht einverstanden sein",
            "etwas bezahlen",
            "einen Brief öffnen"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "b11-12",
    "level": "b11",
    "number": 12,
    "title": "Pro und Contra",
    "theme": "Diskutieren & argumentieren",
    "grammarTopic": "obwohl, trotzdem, falls, sodass",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Gesellschaft",
    "examFocus": "Goethe B1 · Schreiben Teil 2 (Meinung im Forum)",
    "checkpoint": true,
    "objectives": [
      "Ich kann in einer Diskussion Argumente dafür und dagegen nennen.",
      "Ich kann Gegensätze und Folgen mit obwohl, trotzdem, falls und sodass ausdrücken.",
      "Ich kann einen begründeten Forumsbeitrag schreiben."
    ],
    "vocabulary": [
      {
        "word": "das Argument",
        "forms": "die Argumente",
        "english": "argument",
        "example": "Das ist ein starkes Argument."
      },
      {
        "word": "der Vorteil",
        "forms": "die Vorteile",
        "english": "advantage",
        "example": "Ein Vorteil ist die Flexibilität."
      },
      {
        "word": "der Nachteil",
        "forms": "die Nachteile",
        "english": "disadvantage",
        "example": "Der größte Nachteil sind die Kosten."
      },
      {
        "word": "überzeugt",
        "forms": "",
        "english": "convinced",
        "example": "Ich bin davon überzeugt, dass …"
      },
      {
        "word": "zustimmen",
        "forms": "stimmt zu – hat zugestimmt",
        "english": "to agree",
        "example": "Da stimme ich Ihnen zu."
      },
      {
        "word": "widersprechen",
        "forms": "widerspricht – hat widersprochen",
        "english": "to contradict",
        "example": "Da muss ich Ihnen widersprechen."
      },
      {
        "word": "der Standpunkt",
        "forms": "die Standpunkte",
        "english": "point of view",
        "example": "Mein Standpunkt ist klar."
      },
      {
        "word": "abwägen",
        "forms": "wägt ab – hat abgewogen",
        "english": "to weigh up",
        "example": "Man muss Vor- und Nachteile abwägen."
      },
      {
        "word": "der Kompromiss",
        "forms": "die Kompromisse",
        "english": "compromise",
        "example": "Wir haben einen Kompromiss gefunden."
      },
      {
        "word": "einerseits … andererseits",
        "forms": "",
        "english": "on the one hand … on the other",
        "example": "Einerseits ist es praktisch, andererseits teuer."
      },
      {
        "word": "die Diskussion",
        "forms": "die Diskussionen",
        "english": "discussion",
        "example": "Die Diskussion war sehr lebhaft."
      },
      {
        "word": "meines Erachtens",
        "forms": "",
        "english": "in my view",
        "example": "Meines Erachtens ist das falsch."
      }
    ],
    "grammar": {
      "explanation": "<p>Key connectors for arguing:</p><ul><li><b>obwohl</b> (although) – Nebensatz, verb at the end: <b>Obwohl</b> es teuer <b>ist</b>, kaufe ich es.</li><li><b>trotzdem</b> (nevertheless) – position 1, verb follows: Es ist teuer. <b>Trotzdem kaufe</b> ich es. Same idea, different structure!</li><li><b>falls</b> (in case, if) – Nebensatz like wenn, but more hypothetical: <b>Falls</b> es regnet, bleiben wir zu Hause.</li><li><b>sodass / so …, dass</b> (so that, as a result) – Nebensatz, shows a consequence: Es regnete stark, <b>sodass</b> das Spiel ausfiel. / Er war <b>so</b> müde, <b>dass</b> er sofort einschlief.</li></ul><p>Don't confuse <b>sodass</b> (consequence) with <b>damit</b> (purpose).</p>",
      "table": {
        "headers": [
          "Konnektor",
          "Typ",
          "Beispiel"
        ],
        "rows": [
          [
            "obwohl",
            "Nebensatz",
            "Obwohl ich krank war, ging ich zur Arbeit."
          ],
          [
            "trotzdem",
            "Position 1",
            "Ich war krank. Trotzdem ging ich zur Arbeit."
          ],
          [
            "falls",
            "Nebensatz",
            "Falls du Zeit hast, ruf mich an."
          ],
          [
            "sodass",
            "Nebensatz (Folge)",
            "Es gab Stau, sodass wir zu spät kamen."
          ],
          [
            "so …, dass",
            "Nebensatz (Folge)",
            "Der Film war so lang, dass ich einschlief."
          ]
        ]
      },
      "examples": [
        {
          "german": "Obwohl das Homeoffice bequem ist, vermisse ich meine Kollegen.",
          "english": "Although working from home is comfortable, I miss my colleagues."
        },
        {
          "german": "Die Mieten steigen. Trotzdem ziehen viele in die Stadt.",
          "english": "Rents are rising. Nevertheless, many people move to the city."
        },
        {
          "german": "Falls Sie Fragen haben, stehe ich gern zur Verfügung.",
          "english": "If you have any questions, I am happy to help."
        },
        {
          "german": "Der Zug hatte Verspätung, sodass ich den Anschluss verpasst habe.",
          "english": "The train was late, so I missed my connection."
        },
        {
          "german": "Die Diskussion war so emotional, dass wir eine Pause machen mussten.",
          "english": "The discussion was so emotional that we had to take a break."
        }
      ],
      "exercises": [
        {
          "sentence": "___ es kalt war, sind wir schwimmen gegangen.",
          "answers": [
            "Obwohl",
            "obwohl"
          ],
          "hint": ""
        },
        {
          "sentence": "Es war kalt. Trotzdem ___ wir schwimmen. (gehen, Präteritum)",
          "answers": [
            "gingen"
          ],
          "hint": ""
        },
        {
          "sentence": "___ du später kommst, schreib mir.",
          "answers": [
            "Falls",
            "falls"
          ],
          "hint": ""
        },
        {
          "sentence": "Er hat viel gelernt, ___ er die Prüfung bestanden hat.",
          "answers": [
            "sodass"
          ],
          "hint": ""
        },
        {
          "sentence": "Das Essen war so scharf, ___ ich weinen musste.",
          "answers": [
            "dass"
          ],
          "hint": ""
        },
        {
          "sentence": "Obwohl er wenig Geld hat, ___ er oft. (reisen)",
          "answers": [
            "reist"
          ],
          "hint": ""
        }
      ]
    },
    "listening": {
      "title": "Radiodiskussion: Sollte Deutschland ein Tempolimit einführen?",
      "text": "Moderatorin: Heute diskutieren wir über ein Tempolimit auf der Autobahn. Herr Krause vom Automobilclub, was ist Ihr Standpunkt? Herr Krause: Ich bin dagegen. Obwohl es auf vielen Strecken schon Limits gibt, ist die freie Fahrt ein Stück Freiheit. Außerdem sind unsere Autobahnen sehr sicher. Moderatorin: Frau Dr. Ozan, Sie sind Verkehrsexpertin. Dr. Ozan: Da muss ich widersprechen. Ein Tempolimit von hundertdreißig würde den CO2-Ausstoß senken und die Zahl der schweren Unfälle reduzieren. Fast alle Länder in Europa haben ein Limit. Trotzdem fahren die Menschen dort nicht weniger Auto. Moderatorin: Gibt es einen Kompromiss? Herr Krause: Vielleicht. Falls das Limit nur bei Regen gelten würde, könnte ich zustimmen.",
      "questions": [
        {
          "prompt": "Was ist Herrn Krauses Standpunkt?",
          "options": [
            "Er ist für ein Tempolimit.",
            "Er ist gegen ein Tempolimit.",
            "Er hat keine Meinung."
          ],
          "answer": 1
        },
        {
          "prompt": "Welches Tempolimit schlägt Dr. Ozan vor?",
          "options": [
            "100 km/h",
            "120 km/h",
            "130 km/h"
          ],
          "answer": 2
        },
        {
          "prompt": "Welches Argument nennt Dr. Ozan?",
          "options": [
            "weniger CO2 und weniger schwere Unfälle",
            "mehr Freiheit",
            "billigeres Benzin"
          ],
          "answer": 0
        },
        {
          "prompt": "Welchem Kompromiss könnte Herr Krause zustimmen?",
          "options": [
            "Limit nur nachts",
            "Limit nur bei Regen",
            "Limit nur in Städten"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Forum: Sollten Handys an Schulen verboten werden?",
      "examPart": "Goethe B1 · Lesen Teil 4 (Meinungen)",
      "textType": "Forum",
      "text": "Frau Albers (Lehrerin): Obwohl ich Technik im Unterricht gut finde, bin ich für ein Handyverbot in den Pausen. Die Kinder spielen sonst nicht mehr miteinander. Herr Okafor (Vater): Mein Sohn fährt jeden Tag eine Stunde mit dem Bus. Falls etwas passiert, muss er mich erreichen können. Ein komplettes Verbot lehne ich deshalb ab. Mia (16): Viele Lehrer sagen, das Handy lenkt ab. Trotzdem benutzen wir es ständig für Vokabeln oder Recherche. Man sollte lernen, vernünftig damit umzugehen, sodass ein Verbot gar nicht nötig ist. Herr Brandt (Schulleiter): Seit wir die Handys im Schrank lassen, gibt es weniger Streit. Die Noten sind allerdings nicht besser geworden.",
      "questions": [
        {
          "prompt": "Frau Albers ist gegen Technik im Unterricht.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Herr Okafor möchte, dass sein Sohn das Handy dabeihat.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Mia findet ein Verbot notwendig.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Laut Herrn Brandt sind die Noten besser geworden.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib einen Diskussionsbeitrag (Forum): „Sollte das Homeoffice für alle Büroangestellten erlaubt sein?“",
      "points": [
        "Einleitung: Thema vorstellen",
        "Argumente dafür",
        "Argumente dagegen",
        "Deine Meinung mit Begründung"
      ],
      "wordRange": {
        "min": 80,
        "max": 160
      },
      "checklist": [
        {
          "label": "obwohl",
          "pattern": "\\bobwohl\\b"
        },
        {
          "label": "trotzdem",
          "pattern": "\\btrotzdem\\b"
        },
        {
          "label": "falls",
          "pattern": "\\bfalls\\b"
        },
        {
          "label": "sodass / so … dass",
          "pattern": "(sodass|so\\s+\\S+,?\\s+dass)"
        },
        {
          "label": "einerseits … andererseits / Vorteil – Nachteil",
          "pattern": "(einerseits|andererseits|vorteil|nachteil)"
        }
      ],
      "phrases": [
        "Das Thema … wird zurzeit viel diskutiert.",
        "Einerseits …, andererseits …",
        "Ein wichtiges Argument dafür ist, dass …",
        "Dagegen spricht, dass …",
        "Obwohl …, bin ich der Meinung, dass …",
        "Meines Erachtens …",
        "Falls …, sollte man …"
      ],
      "modelText": "Das Thema Homeoffice wird seit der Pandemie viel diskutiert. Einerseits spart man Zeit, weil man nicht pendeln muss. Viele Menschen arbeiten zu Hause konzentrierter, sodass sie produktiver sind. Ein weiterer Vorteil ist, dass Familie und Beruf besser zusammenpassen. Andererseits gibt es auch Nachteile: Der Kontakt zu den Kollegen fehlt, und manche Menschen fühlen sich einsam. Außerdem haben nicht alle eine ruhige Wohnung. Obwohl ich selbst gern zu Hause arbeite, bin ich der Meinung, dass ein Recht auf hundert Prozent Homeoffice nicht sinnvoll ist. Teams brauchen persönliche Treffen. Trotzdem sollte jeder mindestens zwei Tage pro Woche zu Hause arbeiten dürfen. Falls eine Firma das nicht erlaubt, verliert sie meines Erachtens gute Mitarbeiter."
    },
    "dialogue": {
      "title": "WG-Diskussion: Ein Hund?",
      "situation": "Flatmates discuss whether to get a dog.",
      "lines": [
        {
          "speaker": "Jule",
          "german": "Ich finde, wir sollten einen Hund adoptieren. {Obwohl} es Arbeit ist, macht es glücklich.",
          "english": "I think we should adopt a dog. Although it is work, it makes you happy."
        },
        {
          "speaker": "Can",
          "german": "Da muss ich {widersprechen}. Wir sind alle den ganzen Tag weg.",
          "english": "I have to disagree there. We are all out all day."
        },
        {
          "speaker": "Jule",
          "german": "Das stimmt. {Trotzdem} könnten wir uns abwechseln.",
          "english": "That is true. Nevertheless we could take turns."
        },
        {
          "speaker": "Can",
          "german": "Und {falls} keiner Zeit hat? Dann ist der Hund allein.",
          "english": "And if nobody has time? Then the dog is alone."
        },
        {
          "speaker": "Jule",
          "german": "Es gibt Hundesitter. Einerseits kostet das Geld, {andererseits} ist es flexibel.",
          "english": "There are dog sitters. On the one hand it costs money, on the other it is flexible."
        },
        {
          "speaker": "Can",
          "german": "Unsere Wohnung ist so klein, {dass} ein großer Hund keinen Platz hat.",
          "english": "Our flat is so small that a big dog has no space."
        },
        {
          "speaker": "Jule",
          "german": "Okay, dann ein kleiner Hund? Das wäre ein {Kompromiss}.",
          "english": "Okay, a small dog then? That would be a compromise."
        },
        {
          "speaker": "Can",
          "german": "Hm. Da könnte ich vielleicht {zustimmen}.",
          "english": "Hmm. I might agree to that."
        }
      ]
    },
    "speaking": {
      "examPart": "Goethe B1 · Sprechen Teil 3 (über ein Thema sprechen)",
      "task": "Diskutiere: Sollte das Homeoffice ein Recht für alle sein? Wäge Pro und Contra ab mit obwohl, trotzdem, falls und sodass.",
      "points": [
        "Vorteile",
        "Nachteile",
        "Was sagst du zu Gegenargumenten?",
        "Dein Fazit"
      ],
      "phrases": [
        "Ein wichtiges Argument dafür ist …",
        "Obwohl …, …",
        "Falls …, …",
        "Ich komme zu dem Schluss, dass …"
      ],
      "modelAnswer": "Ein wichtiges Argument für das Homeoffice ist, dass man Zeit spart, weil man nicht pendeln muss. Viele können sich besser konzentrieren, sodass sie produktiver sind. Obwohl das stimmt, fehlt im Homeoffice oft der Kontakt zu Kollegen. Manche fühlen sich einsam. Trotzdem finde ich, dass man die Wahl haben sollte. Falls ein Job nur vor Ort funktioniert, zum Beispiel im Krankenhaus, ist ein Recht natürlich unmöglich. Ich komme zu dem Schluss, dass eine Mischung aus Büro und Homeoffice am besten ist."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "___ er müde war, hat er weitergearbeitet.",
          "options": [
            "Obwohl",
            "Trotzdem",
            "Falls"
          ],
          "answer": 0
        },
        {
          "prompt": "Er war müde. ___ hat er weitergearbeitet.",
          "options": [
            "Trotzdem",
            "Obwohl",
            "Sodass"
          ],
          "answer": 0
        },
        {
          "prompt": "___ es regnet, nehmen wir den Bus.",
          "options": [
            "Falls",
            "Obwohl",
            "Trotzdem"
          ],
          "answer": 0
        },
        {
          "prompt": "Es schneite viel, ___ die Schule geschlossen wurde.",
          "options": [
            "sodass",
            "damit",
            "obwohl"
          ],
          "answer": 0
        },
        {
          "prompt": "Er sprach so leise, ___ niemand ihn verstand.",
          "options": [
            "dass",
            "sodass so",
            "damit"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "„zustimmen“ – Gegenteil:",
          "options": [
            "widersprechen",
            "abwägen",
            "überzeugen"
          ],
          "answer": 0
        },
        {
          "prompt": "Ein „Kompromiss“ ist …",
          "options": [
            "eine Lösung, bei der beide etwas nachgeben",
            "ein Streit",
            "ein Sieg"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was ist für Herrn Krause die freie Fahrt?",
          "options": [
            "ein Stück Freiheit",
            "gefährlich",
            "unwichtig"
          ],
          "answer": 0
        },
        {
          "prompt": "„meines Erachtens“ bedeutet …",
          "options": [
            "meiner Meinung nach",
            "meines Wissens",
            "sicher"
          ],
          "answer": 0
        },
        {
          "prompt": "„abwägen“ heißt …",
          "options": [
            "Vor- und Nachteile vergleichen",
            "etwas wiegen auf der Waage",
            "ablehnen"
          ],
          "answer": 0
        }
      ]
    }
  }
];
