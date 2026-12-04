/**
 * Line "Beruf" — 10 sessions of German for the job search and the first weeks at work
 * (B1, with B2 elements). Runs parallel to the A2→B1 course and revises its grammar
 * in job situations. Schema: see docs/CONTENT.md. Validate with `npm run validate`.
 */
export default [
  {
    "id": "beruf-1",
    "level": "beruf",
    "number": 1,
    "title": "Stellenanzeigen verstehen",
    "theme": "Jobsuche, Portale & Anforderungen",
    "grammarTopic": "Partizipien als Adjektive in Stellenanzeigen",
    "cefr": "B1/B2",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Beruf · Lesen (Stellenanzeige)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Aufgaben und Anforderungen in einer Stellenanzeige verstehen.",
      "Ich kann Partizipien als Adjektive verstehen und selbst verwenden.",
      "Ich kann prüfen, ob eine Stelle zu meinem Profil passt."
    ],
    "vocabulary": [
      {
        "word": "die Stellenanzeige",
        "forms": "die Stellenanzeigen",
        "english": "job advertisement",
        "example": "Ich habe eine interessante Stellenanzeige gefunden."
      },
      {
        "word": "die Anforderung",
        "forms": "die Anforderungen",
        "english": "requirement",
        "example": "Ich erfülle fast alle Anforderungen."
      },
      {
        "word": "die Aufgabe",
        "forms": "die Aufgaben",
        "english": "task, duty",
        "example": "Zu Ihren Aufgaben gehört die Planung von Projekten."
      },
      {
        "word": "der Berufseinsteiger",
        "forms": "die Berufseinsteiger",
        "english": "career starter",
        "example": "Die Stelle ist auch für Berufseinsteiger geeignet."
      },
      {
        "word": "die Berufserfahrung",
        "forms": "",
        "english": "work experience",
        "example": "Sie haben mindestens zwei Jahre Berufserfahrung."
      },
      {
        "word": "der Abschluss",
        "forms": "die Abschlüsse",
        "english": "degree, qualification",
        "example": "Wir erwarten einen Abschluss in Maschinenbau."
      },
      {
        "word": "die Vollzeit",
        "forms": "",
        "english": "full time",
        "example": "Die Stelle ist in Vollzeit zu besetzen."
      },
      {
        "word": "befristet",
        "forms": "",
        "english": "fixed-term",
        "example": "Der Vertrag ist auf zwei Jahre befristet."
      },
      {
        "word": "unbefristet",
        "forms": "",
        "english": "permanent",
        "example": "Wir bieten einen unbefristeten Arbeitsvertrag."
      },
      {
        "word": "die Kenntnisse",
        "forms": "Pl.",
        "english": "knowledge, skills",
        "example": "Sehr gute Englischkenntnisse sind erforderlich."
      },
      {
        "word": "erforderlich",
        "forms": "",
        "english": "required",
        "example": "Ein Führerschein ist nicht erforderlich."
      },
      {
        "word": "wünschenswert",
        "forms": "",
        "english": "desirable",
        "example": "Erfahrung mit CAD ist wünschenswert."
      }
    ],
    "grammar": {
      "explanation": "<p>Job ads pack a lot of information into the noun phrase. Instead of a relative clause they use a <b>participle as an adjective</b>, with the normal adjective ending:</p><ul><li><b>Partizip I</b> (Infinitiv + d) = active, happening now: ein <b>wachsendes</b> Unternehmen (= das wächst), die <b>folgenden</b> Aufgaben.</li><li><b>Partizip II</b> = passive or finished: ein <b>abgeschlossenes</b> Studium (= das abgeschlossen ist), <b>gesuchte</b> Fachkräfte.</li><li>The participle can carry extra information before it: ein <b>international tätiges</b> Unternehmen, eine <b>im Team geplante</b> Lösung.</li></ul><p>To understand such phrases, turn them back into a relative clause: ein seit 50 Jahren erfolgreiches Unternehmen → ein Unternehmen, das seit 50 Jahren erfolgreich ist.</p>",
      "table": {
        "headers": [
          "Partizip als Adjektiv",
          "Relativsatz",
          "Typ"
        ],
        "rows": [
          [
            "ein wachsendes Team",
            "ein Team, das wächst",
            "Partizip I"
          ],
          [
            "die folgenden Aufgaben",
            "die Aufgaben, die folgen",
            "Partizip I"
          ],
          [
            "ein abgeschlossenes Studium",
            "ein Studium, das abgeschlossen ist",
            "Partizip II"
          ],
          [
            "gesuchte Fachkräfte",
            "Fachkräfte, die gesucht werden",
            "Partizip II"
          ],
          [
            "ein international tätiges Unternehmen",
            "ein Unternehmen, das international tätig ist",
            "Adjektiv mit Ergänzung"
          ]
        ]
      },
      "examples": [
        {
          "german": "Wir sind ein schnell wachsendes Unternehmen in München.",
          "english": "We are a fast-growing company in Munich."
        },
        {
          "german": "Sie haben ein abgeschlossenes Studium der Luft- und Raumfahrttechnik.",
          "english": "You have a completed degree in aerospace engineering."
        },
        {
          "german": "Zu den gesuchten Kenntnissen gehören Python und MATLAB.",
          "english": "The skills we are looking for include Python and MATLAB."
        },
        {
          "german": "Wir bieten ein motiviertes Team und flexible Arbeitszeiten.",
          "english": "We offer a motivated team and flexible working hours."
        },
        {
          "german": "Die ausgeschriebene Stelle ist ab sofort zu besetzen.",
          "english": "The advertised position is to be filled immediately."
        }
      ],
      "exercises": [
        {
          "sentence": "Wir sind ein ___ Unternehmen. (wachsen)",
          "answers": [
            "wachsendes"
          ],
          "hint": "Partizip I + Endung -es"
        },
        {
          "sentence": "Sie haben ein ___ Studium. (abschließen)",
          "answers": [
            "abgeschlossenes"
          ],
          "hint": "Partizip II + -es"
        },
        {
          "sentence": "Wir suchen ___ Ingenieure. (motivieren)",
          "answers": [
            "motivierte"
          ],
          "hint": "Plural ohne Artikel"
        },
        {
          "sentence": "Bitte senden Sie uns Ihre ___ Unterlagen. (vervollständigen)",
          "answers": [
            "vervollständigten",
            "vollständigen"
          ],
          "hint": "Ihre + Plural → -en"
        },
        {
          "sentence": "Die ___ Aufgaben sind spannend. (folgen)",
          "answers": [
            "folgenden"
          ],
          "hint": "die + Plural → -en"
        },
        {
          "sentence": "Das ist eine ___ Stelle. (befristen)",
          "answers": [
            "befristete"
          ],
          "hint": "eine + feminin → -e"
        }
      ]
    },
    "listening": {
      "title": "Beratung bei der Agentur für Arbeit",
      "text": "Guten Tag, Frau Nowak, setzen Sie sich bitte. Sie suchen also eine Stelle als Ingenieurin? Ja, ich habe mein Studium im Sommer abgeschlossen. Ich habe hier drei Anzeigen für Sie ausgedruckt. Die erste Stelle ist bei einem wachsenden Unternehmen in Augsburg. Dort sucht man Berufseinsteiger mit guten Englischkenntnissen. Der Vertrag ist allerdings auf zwei Jahre befristet. Die zweite Stelle ist unbefristet, aber man braucht drei Jahre Berufserfahrung. Die dritte Anzeige kommt von einem kleinen Ingenieurbüro in München. Dort ist Deutsch auf Niveau B1 ausreichend. Ich würde mich zuerst auf die erste und die dritte Stelle bewerben.",
      "questions": [
        {
          "prompt": "Wann hat Frau Nowak ihr Studium abgeschlossen?",
          "options": [
            "im Winter",
            "im Sommer",
            "vor drei Jahren"
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist bei der ersten Stelle ein Nachteil?",
          "options": [
            "Sie ist befristet.",
            "Man braucht viel Erfahrung.",
            "Sie ist in Teilzeit."
          ],
          "answer": 0
        },
        {
          "prompt": "Was braucht man für die zweite Stelle?",
          "options": [
            "Deutsch C1",
            "drei Jahre Berufserfahrung",
            "einen Führerschein"
          ],
          "answer": 1
        },
        {
          "prompt": "Welches Deutschniveau reicht beim Ingenieurbüro?",
          "options": [
            "A2",
            "B1",
            "C1"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Ingenieur/in Strukturanalyse (m/w/d)",
      "examPart": "Beruf · Lesen (Stellenanzeige)",
      "textType": "Stellenanzeige",
      "text": "Wir sind ein international tätiges Unternehmen der Luftfahrtindustrie mit 400 Mitarbeitenden am Standort Bremen. Für unser wachsendes Team suchen wir ab sofort eine Ingenieurin oder einen Ingenieur für Strukturanalyse in Vollzeit. Ihre Aufgaben: Sie berechnen Bauteile aus Metall und Faserverbundwerkstoffen mit der Finite-Elemente-Methode und dokumentieren die Ergebnisse. Sie arbeiten eng mit der Konstruktion zusammen. Ihr Profil: abgeschlossenes Studium im Maschinenbau oder in der Luft- und Raumfahrttechnik, erste Erfahrung mit FEM-Programmen, sehr gute Englischkenntnisse. Gute Deutschkenntnisse sind erforderlich, Programmierkenntnisse in Python sind wünschenswert. Wir bieten einen unbefristeten Vertrag, flexible Arbeitszeiten und Weiterbildung. Bewerbungen bitte nur online.",
      "questions": [
        {
          "prompt": "Das Unternehmen arbeitet nur in Deutschland.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Die Stelle ist in Vollzeit.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Python-Kenntnisse sind eine Bedingung für die Stelle.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Man kann sich auch per Post bewerben.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Was bietet die Firma?",
          "options": [
            "einen befristeten Vertrag",
            "Weiterbildung und flexible Arbeitszeiten",
            "eine Wohnung in Bremen"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Du hast die Anzeige „Ingenieur/in Strukturanalyse“ gelesen. Schreib eine kurze E-Mail an das Unternehmen und frag nach Details zur Stelle.",
      "points": [
        "Wo hast du die Anzeige gesehen?",
        "Stell dich kurz vor.",
        "Frag nach dem Deutschniveau und nach Homeoffice.",
        "Frag nach dem Bewerbungsschluss."
      ],
      "wordRange": {
        "min": 80,
        "max": 130
      },
      "checklist": [
        {
          "label": "Formelle Anrede (Sehr geehrte …)",
          "pattern": "sehr geehrte"
        },
        {
          "label": "Bezug auf die Anzeige",
          "pattern": "anzeige|stellenausschreibung"
        },
        {
          "label": "Partizip als Adjektiv (abgeschlossenes, ausgeschriebene …)",
          "pattern": "\\b(abgeschlossen|ausgeschrieben|gesucht|wachsend|folgend)\\S*"
        },
        {
          "label": "Eine höfliche Frage (Könnten Sie / Ich würde gern wissen)",
          "pattern": "könnten sie|würde gern wissen|möchte gern wissen"
        },
        {
          "label": "Formeller Gruß (Mit freundlichen Grüßen)",
          "pattern": "mit freundlichen grüßen"
        }
      ],
      "phrases": [
        "Sehr geehrte Damen und Herren,",
        "mit großem Interesse habe ich Ihre Anzeige auf … gelesen.",
        "Ich würde gern wissen, ob …",
        "Könnten Sie mir bitte mitteilen, …",
        "Mit freundlichen Grüßen"
      ],
      "modelText": "Sehr geehrte Damen und Herren,\n\nmit großem Interesse habe ich Ihre Anzeige für die ausgeschriebene Stelle als Ingenieurin für Strukturanalyse auf StepStone gelesen. Ich habe ein abgeschlossenes Studium in Luft- und Raumfahrttechnik und Erfahrung mit FEM-Programmen aus meiner Masterarbeit. Bevor ich meine Bewerbung schicke, habe ich zwei Fragen. Ich würde gern wissen, welches Deutschniveau Sie genau erwarten. Zurzeit lerne ich Deutsch auf Niveau B1. Außerdem möchte ich fragen, ob Homeoffice möglich ist. Könnten Sie mir bitte auch mitteilen, bis wann ich mich bewerben kann? Vielen Dank im Voraus für Ihre Antwort.\n\nMit freundlichen Grüßen\nSara Nowak"
    },
    "dialogue": {
      "title": "Passt die Stelle zu mir?",
      "situation": "Two friends discuss a job ad on the phone.",
      "lines": [
        {
          "speaker": "Lina",
          "german": "Schau mal, ich habe eine {interessante} Anzeige gefunden.",
          "english": "Look, I found an interesting ad."
        },
        {
          "speaker": "Tarek",
          "german": "Zeig mal! Ein international {tätiges} Unternehmen in Hamburg.",
          "english": "Show me! An internationally active company in Hamburg."
        },
        {
          "speaker": "Lina",
          "german": "Sie suchen Leute mit {abgeschlossenem} Studium und guten Englischkenntnissen.",
          "english": "They are looking for people with a completed degree and good English."
        },
        {
          "speaker": "Tarek",
          "german": "Das passt doch! Und welche {Anforderungen} gibt es noch?",
          "english": "That fits! And what other requirements are there?"
        },
        {
          "speaker": "Lina",
          "german": "Zwei Jahre {Berufserfahrung} – die habe ich leider nicht.",
          "english": "Two years of work experience – unfortunately I do not have that."
        },
        {
          "speaker": "Tarek",
          "german": "Bewirb dich trotzdem. Viele Firmen sind {flexibel}.",
          "english": "Apply anyway. Many companies are flexible."
        },
        {
          "speaker": "Lina",
          "german": "Stimmt. Ist die Stelle {befristet}?",
          "english": "True. Is the position fixed-term?"
        },
        {
          "speaker": "Tarek",
          "german": "Nein, {unbefristet}, in Vollzeit. Das klingt super!",
          "english": "No, permanent, full time. That sounds great!"
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (über das eigene Profil)",
      "task": "Beschreib eine Stellenanzeige, die zu dir passt. Erkläre, welche Anforderungen du erfüllst und welche noch nicht.",
      "points": [
        "Was für eine Stelle ist es?",
        "Welche Anforderungen erfüllst du?",
        "Was fehlt dir noch?",
        "Warum möchtest du dich trotzdem bewerben?"
      ],
      "phrases": [
        "Die Stelle ist bei einem … Unternehmen.",
        "Ich erfülle die Anforderung …, weil …",
        "Mir fehlt noch …",
        "Trotzdem möchte ich mich bewerben, denn …"
      ],
      "modelAnswer": "Ich habe eine Anzeige für eine Ingenieurstelle bei einem schnell wachsenden Unternehmen in Bremen gefunden. Sie suchen jemanden mit abgeschlossenem Studium im Maschinenbau oder in der Luftfahrttechnik. Diese Anforderung erfülle ich, und ich habe auch Erfahrung mit FEM-Programmen. Mir fehlt aber noch Berufserfahrung, denn ich habe gerade erst mein Studium beendet. Außerdem ist mein Deutsch noch nicht perfekt. Trotzdem möchte ich mich bewerben, weil die Aufgaben genau zu meinem Profil passen."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "ein Unternehmen, das wächst = ein ___ Unternehmen",
          "options": [
            "wachsendes",
            "gewachsenes",
            "wachsende"
          ],
          "answer": 0
        },
        {
          "prompt": "ein Studium, das abgeschlossen ist = ein ___ Studium",
          "options": [
            "abgeschlossenes",
            "abschließendes",
            "abgeschlossene"
          ],
          "answer": 0
        },
        {
          "prompt": "Welche Form passt? „Wir suchen ___ Mitarbeiter.“",
          "options": [
            "engagierte",
            "engagierten",
            "engagiertes"
          ],
          "answer": 0
        },
        {
          "prompt": "„die ausgeschriebene Stelle“ bedeutet …",
          "options": [
            "die Stelle, die ausgeschrieben ist",
            "die Stelle, die schreibt",
            "die Stelle, die man aufgibt"
          ],
          "answer": 0
        },
        {
          "prompt": "Partizip I von „folgen“:",
          "options": [
            "folgend",
            "gefolgt",
            "folgte"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was bedeutet „befristet“?",
          "options": [
            "fixed-term",
            "part-time",
            "well-paid"
          ],
          "answer": 0
        },
        {
          "prompt": "„Python-Kenntnisse sind wünschenswert.“ Das heißt:",
          "options": [
            "Sie sind ein Plus, aber kein Muss.",
            "Man braucht sie unbedingt.",
            "Man darf sie nicht haben."
          ],
          "answer": 0
        },
        {
          "prompt": "Was bedeutet „(m/w/d)“ in einer Anzeige?",
          "options": [
            "männlich, weiblich, divers",
            "Montag, Mittwoch, Donnerstag",
            "Mitarbeiter wird dringend gesucht"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Welche Stelle ist unbefristet?",
          "options": [
            "die erste",
            "die zweite",
            "die dritte"
          ],
          "answer": 1
        },
        {
          "prompt": "Das Gegenteil von „Vollzeit“ ist …",
          "options": [
            "Teilzeit",
            "Freizeit",
            "Halbzeit"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "beruf-2",
    "level": "beruf",
    "number": 2,
    "title": "Mein Lebenslauf",
    "theme": "Werdegang, Kenntnisse & Nominalstil",
    "grammarTopic": "Nominalstil im Lebenslauf: Verb → Nomen",
    "cefr": "B1/B2",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Beruf · Schreiben (Lebenslauf)",
    "checkpoint": false,
    "objectives": [
      "Ich kann meinen Werdegang in einem deutschen Lebenslauf darstellen.",
      "Ich kann Tätigkeiten im Nominalstil formulieren.",
      "Ich kann meine Kenntnisse und Sprachniveaus richtig angeben."
    ],
    "vocabulary": [
      {
        "word": "der Lebenslauf",
        "forms": "die Lebensläufe",
        "english": "CV, résumé",
        "example": "Mein Lebenslauf hat zwei Seiten."
      },
      {
        "word": "der Werdegang",
        "forms": "die Werdegänge",
        "english": "career path",
        "example": "Im Gespräch erzählen Sie kurz Ihren Werdegang."
      },
      {
        "word": "die Tätigkeit",
        "forms": "die Tätigkeiten",
        "english": "activity, job",
        "example": "Beschreiben Sie Ihre Tätigkeiten mit Stichworten."
      },
      {
        "word": "das Praktikum",
        "forms": "die Praktika",
        "english": "internship",
        "example": "Ich habe ein Praktikum bei einem Zulieferer gemacht."
      },
      {
        "word": "die Abschlussarbeit",
        "forms": "die Abschlussarbeiten",
        "english": "thesis",
        "example": "Meine Abschlussarbeit war über Verbundwerkstoffe."
      },
      {
        "word": "die Note",
        "forms": "die Noten",
        "english": "grade",
        "example": "Ich habe das Studium mit der Note 1,7 abgeschlossen."
      },
      {
        "word": "das Zeugnis",
        "forms": "die Zeugnisse",
        "english": "certificate, reference",
        "example": "Bitte legen Sie Ihre Zeugnisse bei."
      },
      {
        "word": "die Muttersprache",
        "forms": "die Muttersprachen",
        "english": "native language",
        "example": "Meine Muttersprache ist Arabisch."
      },
      {
        "word": "verhandlungssicher",
        "forms": "",
        "english": "business fluent",
        "example": "Ich spreche Englisch verhandlungssicher."
      },
      {
        "word": "die Leitung",
        "forms": "die Leitungen",
        "english": "management, leading",
        "example": "Leitung eines Teams von vier Studierenden."
      },
      {
        "word": "die Betreuung",
        "forms": "",
        "english": "supervision, support",
        "example": "Betreuung von Tutorien im Fach Mechanik."
      },
      {
        "word": "lückenlos",
        "forms": "",
        "english": "without gaps",
        "example": "Der Lebenslauf sollte lückenlos sein."
      }
    ],
    "grammar": {
      "explanation": "<p>A German CV lists activities in short noun phrases, not in full sentences. This <b>Nominalstil</b> turns a verb into a noun:</p><ul><li><b>-ung</b> (feminine): leiten → die <b>Leitung</b>, planen → die <b>Planung</b>, entwickeln → die <b>Entwicklung</b>, betreuen → die <b>Betreuung</b></li><li><b>Infinitiv as noun</b> (neuter): das <b>Erstellen</b> von Berichten</li><li>Other forms: analysieren → die <b>Analyse</b>, konstruieren → die <b>Konstruktion</b>, berechnen → die <b>Berechnung</b></li></ul><p>The object of the verb follows with the <b>Genitiv</b> or <b>von + Dativ</b>: Ich habe ein Projekt geleitet → <b>Leitung eines Projekts</b> / Leitung von Projekten.</p>",
      "table": {
        "headers": [
          "Verb (Satz)",
          "Nominalstil (Lebenslauf)"
        ],
        "rows": [
          [
            "Ich habe ein Team geleitet.",
            "Leitung eines Teams"
          ],
          [
            "Ich habe Bauteile berechnet.",
            "Berechnung von Bauteilen"
          ],
          [
            "Ich habe Tutorien betreut.",
            "Betreuung von Tutorien"
          ],
          [
            "Ich habe einen Prüfstand entwickelt.",
            "Entwicklung eines Prüfstands"
          ],
          [
            "Ich habe Daten analysiert.",
            "Analyse von Daten"
          ]
        ]
      },
      "examples": [
        {
          "german": "Berechnung und Auslegung von Bauteilen aus Faserverbund.",
          "english": "Calculation and design of fibre-composite components."
        },
        {
          "german": "Entwicklung eines Python-Skripts zur Auswertung von Messdaten.",
          "english": "Development of a Python script for evaluating measurement data."
        },
        {
          "german": "Betreuung von Studierenden im Fach Technische Mechanik.",
          "english": "Supervision of students in engineering mechanics."
        },
        {
          "german": "Planung und Durchführung von Versuchen im Labor.",
          "english": "Planning and conducting experiments in the lab."
        },
        {
          "german": "Erstellen von technischen Berichten auf Englisch.",
          "english": "Writing technical reports in English."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich habe ein Team geleitet. → ___ eines Teams",
          "answers": [
            "Leitung"
          ],
          "hint": "leiten → -ung"
        },
        {
          "sentence": "Ich habe Daten analysiert. → ___ von Daten",
          "answers": [
            "Analyse"
          ],
          "hint": "analysieren → die …"
        },
        {
          "sentence": "Ich habe Bauteile konstruiert. → ___ von Bauteilen",
          "answers": [
            "Konstruktion"
          ],
          "hint": "konstruieren → die …"
        },
        {
          "sentence": "Ich habe Versuche geplant. → ___ von Versuchen",
          "answers": [
            "Planung"
          ],
          "hint": "planen → -ung"
        },
        {
          "sentence": "Entwicklung ___ Prüfstands (ein, Genitiv)",
          "answers": [
            "eines"
          ],
          "hint": "der Prüfstand → Genitiv"
        },
        {
          "sentence": "Betreuung ___ Praktikanten (die, Plural, Genitiv)",
          "answers": [
            "der"
          ],
          "hint": "Genitiv Plural"
        }
      ]
    },
    "listening": {
      "title": "Tipps für den deutschen Lebenslauf",
      "text": "Willkommen zu unserem Podcast für internationale Fachkräfte. Heute geht es um den deutschen Lebenslauf. Die wichtigste Regel lautet: Er sollte lückenlos und gut strukturiert sein. Beginnen Sie mit der aktuellsten Station und gehen Sie dann zurück. Ein Foto ist in Deutschland nicht mehr Pflicht. Viele Bewerber nehmen trotzdem eins, und das ist in Ordnung. Beschreiben Sie Ihre Tätigkeiten in kurzen Stichpunkten. Schreiben Sie zum Beispiel „Leitung eines Projektteams“ statt „Ich habe ein Team geleitet“. Geben Sie Ihre Sprachkenntnisse mit dem Niveau an. Und unterschreiben Sie den Lebenslauf am Ende mit Ort und Datum.",
      "questions": [
        {
          "prompt": "Womit beginnt der Lebenslauf?",
          "options": [
            "mit der Schulzeit",
            "mit der aktuellsten Station",
            "mit den Hobbys"
          ],
          "answer": 1
        },
        {
          "prompt": "Ist ein Foto Pflicht?",
          "options": [
            "Ja, immer.",
            "Nein, nicht mehr.",
            "Nur bei Ingenieuren."
          ],
          "answer": 1
        },
        {
          "prompt": "Wie soll man Tätigkeiten beschreiben?",
          "options": [
            "in langen Sätzen",
            "in kurzen Stichpunkten",
            "nur auf Englisch"
          ],
          "answer": 1
        },
        {
          "prompt": "Was kommt ans Ende des Lebenslaufs?",
          "options": [
            "Ort, Datum und Unterschrift",
            "das Gehalt",
            "ein Foto"
          ],
          "answer": 0
        }
      ]
    },
    "reading": {
      "title": "Lebenslauf – Ausschnitt",
      "examPart": "Beruf · Lesen (Lebenslauf)",
      "textType": "Lebenslauf",
      "text": "Berufserfahrung: Seit Oktober 2025 wissenschaftliche Hilfskraft am Lehrstuhl für Leichtbau. Aufgaben: Betreuung von Übungen im Fach Festigkeitslehre und Auswertung von Versuchsdaten mit Python. Von März bis August 2024 Praktikum bei einem Zulieferer der Luftfahrtindustrie in Hamburg. Aufgaben: Berechnung von Halterungen mit der Finite-Elemente-Methode und Erstellen von Prüfberichten. Ausbildung: Masterstudium Luft- und Raumfahrttechnik, Abschluss mit der Note 1,8. Abschlussarbeit zum Thema Versagen von Faserverbundstrukturen. Sprachen: Arabisch als Muttersprache, Englisch verhandlungssicher, Deutsch auf Niveau B1. Kenntnisse: ANSYS, Abaqus, CATIA, Python und MATLAB. Ehrenamt: Mentorin für internationale Studierende im Buddy-Programm der Universität.",
      "questions": [
        {
          "prompt": "Die Person arbeitet zurzeit an einer Universität.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Das Praktikum dauerte ein Jahr.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Im Praktikum hat die Person Halterungen berechnet.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Person spricht Deutsch verhandlungssicher.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib den Abschnitt „Berufserfahrung“ für deinen eigenen Lebenslauf: zwei bis drei Stationen mit Zeitraum, Firma oder Institution und Aufgaben im Nominalstil.",
      "points": [
        "Zeitraum und Position",
        "Firma oder Institution, Ort",
        "zwei bis drei Aufgaben im Nominalstil",
        "Sprachen mit Niveau"
      ],
      "wordRange": {
        "min": 45,
        "max": 110
      },
      "checklist": [
        {
          "label": "Zeitangaben (seit / von … bis)",
          "pattern": "\\bseit\\b|\\bvon\\b.*\\bbis\\b"
        },
        {
          "label": "Nomen auf -ung",
          "pattern": "\\S+ung\\b"
        },
        {
          "label": "von + Dativ oder Genitiv nach dem Nomen",
          "pattern": "\\b(von|eines|einer|des|der)\\b"
        },
        {
          "label": "Wort „Aufgaben“ oder „Tätigkeiten“",
          "pattern": "aufgaben|tätigkeiten"
        },
        {
          "label": "Sprachniveau (A2–C2 oder Muttersprache)",
          "pattern": "\\b[ABC][12]\\b|muttersprache"
        }
      ],
      "phrases": [
        "seit … / von … bis …",
        "Aufgaben:",
        "Leitung von …",
        "Entwicklung eines …",
        "Deutsch (B1), Englisch (C1)"
      ],
      "modelText": "Berufserfahrung\nSeit 10/2025 Werkstudentin, Ingenieurbüro Weber, München\nAufgaben: Berechnung von Bauteilen mit FEM, Erstellung von technischen Zeichnungen, Unterstützung des Projektleiters bei der Dokumentation\n\nVon 03/2024 bis 08/2024 Praktikum, AeroParts GmbH, Hamburg\nAufgaben: Planung und Durchführung von Zugversuchen, Auswertung der Messdaten mit Python, Erstellen eines Prüfberichts auf Englisch\n\nSprachen\nArabisch (Muttersprache), Englisch (C1), Deutsch (B1)"
    },
    "dialogue": {
      "title": "Feedback zum Lebenslauf",
      "situation": "A career adviser gives feedback on a CV.",
      "lines": [
        {
          "speaker": "Beraterin",
          "german": "Ihr Lebenslauf ist gut {strukturiert}, aber es gibt eine Lücke.",
          "english": "Your CV is well structured, but there is a gap."
        },
        {
          "speaker": "Amir",
          "german": "Ja, zwischen Bachelor und Master habe ich ein halbes Jahr {gearbeitet}.",
          "english": "Yes, between bachelor and master I worked for half a year."
        },
        {
          "speaker": "Beraterin",
          "german": "Dann schreiben Sie das auch hinein. Der Lebenslauf sollte {lückenlos} sein.",
          "english": "Then write it in. The CV should have no gaps."
        },
        {
          "speaker": "Amir",
          "german": "Und wie beschreibe ich meine {Tätigkeiten}?",
          "english": "And how do I describe my activities?"
        },
        {
          "speaker": "Beraterin",
          "german": "In Stichpunkten, zum Beispiel: {Entwicklung} eines Prüfstands.",
          "english": "In bullet points, for example: development of a test rig."
        },
        {
          "speaker": "Amir",
          "german": "Muss ich meine {Abschlussarbeit} nennen?",
          "english": "Do I have to mention my thesis?"
        },
        {
          "speaker": "Beraterin",
          "german": "Unbedingt, mit Thema und {Note}. Das interessiert technische Firmen.",
          "english": "Definitely, with topic and grade. Technical companies are interested in that."
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (Werdegang vorstellen)",
      "task": "Stell deinen Werdegang in einer Minute vor, wie am Anfang eines Vorstellungsgesprächs.",
      "points": [
        "Ausbildung und Abschluss",
        "wichtigste praktische Erfahrung",
        "besondere Kenntnisse",
        "was du jetzt suchst"
      ],
      "phrases": [
        "Ich habe … an der … studiert.",
        "Während meines Praktikums bei … war ich für … zuständig.",
        "Besonders gut kenne ich mich mit … aus.",
        "Jetzt suche ich eine Stelle, in der …"
      ],
      "modelAnswer": "Ich habe Maschinenbau im Bachelor und Luft- und Raumfahrttechnik im Master studiert. Meine Abschlussarbeit habe ich über das Versagen von Faserverbundstrukturen geschrieben. Während meines Praktikums bei einem Zulieferer in Hamburg war ich für die Berechnung von Halterungen zuständig. Dort habe ich auch Prüfberichte auf Englisch erstellt. Besonders gut kenne ich mich mit FEM-Programmen und Python aus. Jetzt suche ich eine Stelle in der Strukturanalyse, in der ich meine Kenntnisse anwenden und weiter lernen kann."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "leiten → die …",
          "options": [
            "Leitung",
            "Leiter",
            "Leiten"
          ],
          "answer": 0
        },
        {
          "prompt": "Welche Form ist richtig?",
          "options": [
            "Entwicklung eines Prüfstands",
            "Entwicklung einem Prüfstand",
            "Entwicklung ein Prüfstand"
          ],
          "answer": 0
        },
        {
          "prompt": "analysieren → die …",
          "options": [
            "Analyse",
            "Analysierung",
            "Analysung"
          ],
          "answer": 0
        },
        {
          "prompt": "Nominalstil von „Ich habe Studierende betreut.“",
          "options": [
            "Betreuung von Studierenden",
            "Betreuen den Studierenden",
            "Betreute Studierende"
          ],
          "answer": 0
        },
        {
          "prompt": "Das Nomen zu „erstellen“ (Infinitiv als Nomen):",
          "options": [
            "das Erstellen",
            "die Erstellen",
            "der Erstellen"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was heißt „lückenlos“?",
          "options": [
            "ohne Lücken",
            "sehr lang",
            "mit Foto"
          ],
          "answer": 0
        },
        {
          "prompt": "„Englisch verhandlungssicher“ bedeutet ungefähr …",
          "options": [
            "C1/C2",
            "A2",
            "Muttersprache"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wie soll der Lebenslauf geordnet sein?",
          "options": [
            "das Aktuellste zuerst",
            "alphabetisch",
            "nach Hobbys"
          ],
          "answer": 0
        },
        {
          "prompt": "Plural von „das Praktikum“:",
          "options": [
            "die Praktika",
            "die Praktikums",
            "die Praktikumen"
          ],
          "answer": 0
        },
        {
          "prompt": "Was gehört NICHT in einen deutschen Lebenslauf?",
          "options": [
            "das Gehalt beim letzten Job",
            "die Sprachkenntnisse",
            "die Ausbildung"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "beruf-3",
    "level": "beruf",
    "number": 3,
    "title": "Das Anschreiben",
    "theme": "Motivation, Profil & Bewerbung",
    "grammarTopic": "Höflich und überzeugend: Konjunktiv II und Nebensätze im Anschreiben",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Beruf · Schreiben (Anschreiben)",
    "checkpoint": false,
    "objectives": [
      "Ich kann ein Anschreiben mit Einleitung, Hauptteil und Schluss schreiben.",
      "Ich kann meine Motivation und meine Stärken mit Beispielen begründen.",
      "Ich kann höfliche Formulierungen im Konjunktiv II verwenden."
    ],
    "vocabulary": [
      {
        "word": "das Anschreiben",
        "forms": "die Anschreiben",
        "english": "cover letter",
        "example": "Das Anschreiben sollte nicht länger als eine Seite sein."
      },
      {
        "word": "die Bewerbung",
        "forms": "die Bewerbungen",
        "english": "application",
        "example": "Ich schicke meine Bewerbung heute ab."
      },
      {
        "word": "die Motivation",
        "forms": "",
        "english": "motivation",
        "example": "Erklären Sie Ihre Motivation für die Stelle."
      },
      {
        "word": "die Stärke",
        "forms": "die Stärken",
        "english": "strength",
        "example": "Eine meiner Stärken ist analytisches Denken."
      },
      {
        "word": "der Eintrittstermin",
        "forms": "die Eintrittstermine",
        "english": "start date",
        "example": "Mein frühestmöglicher Eintrittstermin ist der 1. März."
      },
      {
        "word": "die Gehaltsvorstellung",
        "forms": "die Gehaltsvorstellungen",
        "english": "salary expectation",
        "example": "Bitte nennen Sie Ihre Gehaltsvorstellung."
      },
      {
        "word": "überzeugen",
        "forms": "überzeugt – hat überzeugt",
        "english": "to convince",
        "example": "Ich möchte Sie von meinen Fähigkeiten überzeugen."
      },
      {
        "word": "sich bewerben um",
        "forms": "bewirbt sich – hat sich beworben",
        "english": "to apply for",
        "example": "Ich bewerbe mich um die Stelle als Ingenieurin."
      },
      {
        "word": "die Anlage",
        "forms": "die Anlagen",
        "english": "attachment, enclosure",
        "example": "In der Anlage finden Sie meinen Lebenslauf."
      },
      {
        "word": "zielorientiert",
        "forms": "",
        "english": "goal-oriented",
        "example": "Ich arbeite strukturiert und zielorientiert."
      },
      {
        "word": "bereichern",
        "forms": "bereichert – hat bereichert",
        "english": "to enrich",
        "example": "Ich würde Ihr Team gern bereichern."
      },
      {
        "word": "das Gespräch",
        "forms": "die Gespräche",
        "english": "conversation, interview",
        "example": "Über eine Einladung zum Gespräch freue ich mich."
      }
    ],
    "grammar": {
      "explanation": "<p>A good cover letter is <b>polite but confident</b>. Two grammar tools help:</p><ul><li><b>Konjunktiv II</b> for polite wishes and offers: Ich <b>würde</b> mich freuen … · Ich <b>könnte</b> sofort beginnen. · Es <b>wäre</b> schön, wenn … Avoid too many: one or two per letter is enough. Never write <i>Ich würde gern behaupten …</i> – say it directly.</li><li><b>Nebensätze</b> to give reasons and examples: Ich bewerbe mich, <b>weil</b> … · <b>Da</b> ich bereits Erfahrung mit FEM habe, … · Ich habe gelernt, <b>wie</b> man … · In meinem Praktikum, <b>in dem</b> ich …</li></ul><p>Typical structure: 1) Stelle und Quelle 2) Motivation 3) Qualifikation mit Beispielen 4) Eintrittstermin, Gehalt 5) Bitte um ein Gespräch.</p>",
      "table": {
        "headers": [
          "Zweck",
          "Formulierung"
        ],
        "rows": [
          [
            "Einleitung",
            "Hiermit bewerbe ich mich um die Stelle als …"
          ],
          [
            "Motivation",
            "Ihre Stelle interessiert mich besonders, weil …"
          ],
          [
            "Qualifikation",
            "Da ich bereits …, kann ich …"
          ],
          [
            "Eintritt",
            "Ich könnte ab dem … bei Ihnen beginnen."
          ],
          [
            "Schluss",
            "Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen."
          ]
        ]
      },
      "examples": [
        {
          "german": "Hiermit bewerbe ich mich um die Stelle als Ingenieurin für Strukturanalyse.",
          "english": "I hereby apply for the position of structural analysis engineer."
        },
        {
          "german": "Ihre Stelle interessiert mich besonders, weil ich gern an Leichtbaustrukturen arbeite.",
          "english": "Your position interests me in particular because I like working on lightweight structures."
        },
        {
          "german": "Da ich bereits mit Abaqus gearbeitet habe, könnte ich mich schnell einarbeiten.",
          "english": "Since I have already worked with Abaqus, I could get up to speed quickly."
        },
        {
          "german": "Ich könnte ab dem 1. Februar bei Ihnen beginnen.",
          "english": "I could start with you from 1 February."
        },
        {
          "german": "Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.",
          "english": "I would be very pleased to be invited to a personal interview."
        }
      ],
      "exercises": [
        {
          "sentence": "Über eine Einladung ___ ich mich sehr freuen. (Konjunktiv II)",
          "answers": [
            "würde"
          ],
          "hint": "werden → …"
        },
        {
          "sentence": "Ich ___ ab März bei Ihnen beginnen. (können, Konjunktiv II)",
          "answers": [
            "könnte"
          ],
          "hint": "können → …"
        },
        {
          "sentence": "Ich bewerbe mich, ___ mich die Aufgaben begeistern. (reason)",
          "answers": [
            "weil",
            "da"
          ],
          "hint": "Grund"
        },
        {
          "sentence": "___ ich bereits Erfahrung habe, kann ich schnell starten. (reason at the start)",
          "answers": [
            "Da",
            "da",
            "Weil",
            "weil"
          ],
          "hint": "Nebensatz vorne"
        },
        {
          "sentence": "Hiermit bewerbe ich mich ___ die Stelle. (Präposition)",
          "answers": [
            "um"
          ],
          "hint": "sich bewerben + …"
        },
        {
          "sentence": "Es ___ schön, wenn wir uns persönlich kennenlernen könnten. (sein, Konjunktiv II)",
          "answers": [
            "wäre"
          ],
          "hint": "sein → …"
        }
      ]
    },
    "listening": {
      "title": "Was Personaler im Anschreiben lesen wollen",
      "text": "Frau Becker, Sie arbeiten seit zwölf Jahren in der Personalabteilung. Was ist Ihnen beim Anschreiben wichtig? Zuerst möchte ich sehen, dass sich jemand mit unserer Firma beschäftigt hat. Viele schicken den gleichen Text an zwanzig Firmen. Das merkt man sofort. Zweitens brauche ich konkrete Beispiele. Der Satz „Ich bin teamfähig“ sagt mir nichts. Besser ist: In meinem Praktikum habe ich mit einem Team aus vier Ländern gearbeitet. Drittens sollte das Anschreiben kurz sein, maximal eine Seite. Und bitte nennen Sie den Eintrittstermin und die Gehaltsvorstellung, wenn wir danach fragen.",
      "questions": [
        {
          "prompt": "Was merkt Frau Becker sofort?",
          "options": [
            "wenn jemand den gleichen Text an viele Firmen schickt",
            "wenn jemand kein Foto hat",
            "wenn der Lebenslauf lang ist"
          ],
          "answer": 0
        },
        {
          "prompt": "Was findet sie schlecht?",
          "options": [
            "konkrete Beispiele",
            "allgemeine Sätze wie „Ich bin teamfähig“",
            "kurze Anschreiben"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie lang soll das Anschreiben sein?",
          "options": [
            "maximal eine Seite",
            "zwei Seiten",
            "ein Absatz"
          ],
          "answer": 0
        },
        {
          "prompt": "Wann soll man die Gehaltsvorstellung nennen?",
          "options": [
            "immer",
            "wenn die Firma danach fragt",
            "nie"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Ein Anschreiben – gut oder schlecht?",
      "examPart": "Beruf · Lesen (Anschreiben)",
      "textType": "Anschreiben",
      "text": "Sehr geehrte Frau Becker, auf der Messe in Friedrichshafen habe ich mit Ihrem Kollegen Herrn Yilmaz gesprochen und von der offenen Stelle als Testingenieur erfahren. Ihre Arbeit an elektrischen Antrieben für kleine Flugzeuge begeistert mich, weil ich mich schon in meiner Masterarbeit mit Vibrationen von Propellern beschäftigt habe. In meinem Praktikum bei einem Motorenhersteller habe ich einen Prüfstand mitentwickelt und Messungen selbstständig ausgewertet. Da ich gern im Team arbeite, habe ich dort auch neue Praktikanten eingearbeitet. Ich könnte ab dem 1. April beginnen. Meine Gehaltsvorstellung liegt bei 52.000 Euro im Jahr. Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.",
      "questions": [
        {
          "prompt": "Wie hat der Bewerber von der Stelle erfahren?",
          "options": [
            "im Internet",
            "auf einer Messe",
            "von der Agentur für Arbeit"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum interessiert ihn die Firma?",
          "options": [
            "wegen des Gehalts",
            "weil er schon über Propeller gearbeitet hat",
            "weil sie in seiner Stadt ist"
          ],
          "answer": 1
        },
        {
          "prompt": "Welches Beispiel zeigt Teamfähigkeit?",
          "options": [
            "Er hat Praktikanten eingearbeitet.",
            "Er war auf einer Messe.",
            "Er hat eine Masterarbeit geschrieben."
          ],
          "answer": 0
        },
        {
          "prompt": "Was nennt er am Ende NICHT?",
          "options": [
            "den Eintrittstermin",
            "die Gehaltsvorstellung",
            "seine Hobbys"
          ],
          "answer": 2
        }
      ]
    },
    "writing": {
      "task": "Schreib ein kurzes Anschreiben für eine Stelle, die dich interessiert (z. B. aus Station 1).",
      "points": [
        "Stelle und wo du sie gefunden hast",
        "deine Motivation",
        "Qualifikation mit einem konkreten Beispiel",
        "Eintrittstermin und Bitte um ein Gespräch"
      ],
      "wordRange": {
        "min": 120,
        "max": 200
      },
      "checklist": [
        {
          "label": "Einleitung: bewerbe ich mich um",
          "pattern": "bewerbe (ich )?mich um"
        },
        {
          "label": "Begründung mit weil oder da",
          "pattern": "\\b(weil|da)\\b"
        },
        {
          "label": "Konkretes Beispiel (In meinem Praktikum / Studium …)",
          "pattern": "in meine[mr] (praktikum|studium|masterarbeit|abschlussarbeit|tätigkeit|stelle|arbeit)"
        },
        {
          "label": "Konjunktiv II (würde, könnte, wäre)",
          "pattern": "\\b(würde|könnte|wäre)\\b"
        },
        {
          "label": "Eintrittstermin",
          "pattern": "ab dem|ab sofort|eintritt"
        },
        {
          "label": "Bitte um ein Gespräch",
          "pattern": "gespräch"
        }
      ],
      "phrases": [
        "Hiermit bewerbe ich mich um die Stelle als …",
        "Ihre Stelle interessiert mich besonders, weil …",
        "In meinem Praktikum bei … habe ich …",
        "Da ich …, könnte ich …",
        "Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen."
      ],
      "modelText": "Sehr geehrte Damen und Herren,\n\nhiermit bewerbe ich mich um die Stelle als Ingenieurin für Strukturanalyse, die ich auf Ihrer Webseite gefunden habe. Ihre Stelle interessiert mich besonders, weil Sie an leichten Strukturen für Flugzeuge arbeiten und ich genau in diesem Bereich meine Zukunft sehe.\n\nIch habe meinen Master in Luft- und Raumfahrttechnik abgeschlossen. In meinem Praktikum bei einem Zulieferer in Hamburg habe ich Halterungen mit FEM berechnet und die Ergebnisse in Prüfberichten auf Englisch dokumentiert. Da ich außerdem gern programmiere, habe ich dort ein Python-Skript zur Auswertung von Messdaten geschrieben. Es hat dem Team viel Zeit gespart.\n\nIch könnte ab dem 1. März bei Ihnen beginnen. Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nSara Nowak"
    },
    "dialogue": {
      "title": "Kannst du mein Anschreiben lesen?",
      "situation": "A learner asks a German colleague to check a cover letter.",
      "lines": [
        {
          "speaker": "Omar",
          "german": "Hast du kurz Zeit? Ich {bewerbe} mich bei Siemens.",
          "english": "Do you have a moment? I am applying to Siemens."
        },
        {
          "speaker": "Julia",
          "german": "Klar. Der erste Satz ist gut. Aber warum {interessiert} dich die Stelle?",
          "english": "Sure. The first sentence is good. But why does the job interest you?"
        },
        {
          "speaker": "Omar",
          "german": "Ich schreibe nur: Ich bin {motiviert}.",
          "english": "I only write: I am motivated."
        },
        {
          "speaker": "Julia",
          "german": "Das ist zu allgemein. Nenn ein {Beispiel} aus deinem Praktikum.",
          "english": "That is too general. Give an example from your internship."
        },
        {
          "speaker": "Omar",
          "german": "Gut. Und am Ende? „Ich {würde} mich über ein Gespräch freuen“?",
          "english": "Okay. And at the end? \"I would be pleased about an interview\"?"
        },
        {
          "speaker": "Julia",
          "german": "Perfekt. Und vergiss den {Eintrittstermin} nicht.",
          "english": "Perfect. And do not forget the start date."
        },
        {
          "speaker": "Omar",
          "german": "Danke! Ohne dich {wäre} der Text viel schlechter.",
          "english": "Thanks! Without you the text would be much worse."
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (Motivation begründen)",
      "task": "Im Gespräch fragt man dich: „Warum haben Sie sich gerade bei uns beworben?“ Antworte überzeugend.",
      "points": [
        "was dich an der Firma interessiert",
        "was du schon über die Firma weißt",
        "welche Erfahrung dazu passt",
        "was du beitragen kannst"
      ],
      "phrases": [
        "Mich interessiert besonders, dass Sie …",
        "Ich habe gelesen, dass …",
        "Da ich bereits …",
        "Ich könnte vor allem bei … helfen."
      ],
      "modelAnswer": "Mich interessiert besonders, dass Sie Leichtbaustrukturen für neue, elektrische Flugzeuge entwickeln. Ich habe auf Ihrer Webseite gelesen, dass Sie gerade einen neuen Prüfstand in Betrieb nehmen. Da ich in meinem Praktikum bereits Versuche geplant und ausgewertet habe, passt das sehr gut zu meiner Erfahrung. Außerdem arbeite ich gern in internationalen Teams. Ich könnte vor allem bei der Berechnung und bei der Automatisierung von Auswertungen mit Python helfen. Deshalb habe ich mich gerade bei Ihnen beworben."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Höflicher Schluss: „Über ein Gespräch ___ ich mich sehr freuen.“",
          "options": [
            "würde",
            "werde",
            "wurde"
          ],
          "answer": 0
        },
        {
          "prompt": "Welche Präposition? „Ich bewerbe mich ___ die Stelle.“",
          "options": [
            "um",
            "für",
            "auf"
          ],
          "answer": 0
        },
        {
          "prompt": "„Da ich Erfahrung ___, kann ich schnell starten.“",
          "options": [
            "habe",
            "hätte",
            "haben"
          ],
          "answer": 0
        },
        {
          "prompt": "Konjunktiv II von „können“ (ich):",
          "options": [
            "könnte",
            "konnte",
            "kann"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Satz ist am besten fürs Anschreiben?",
          "options": [
            "In meinem Praktikum habe ich ein Team von drei Personen geleitet.",
            "Ich bin sehr teamfähig.",
            "Ich würde gern behaupten, dass ich gut bin."
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Wie lang sollte ein Anschreiben sein?",
          "options": [
            "maximal eine Seite",
            "drei Seiten",
            "so lang wie möglich"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist „die Anlage“ in einer Bewerbung?",
          "options": [
            "das, was man mitschickt",
            "die Fabrik",
            "der Brief"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was braucht Frau Becker?",
          "options": [
            "konkrete Beispiele",
            "ein Foto",
            "lange Texte"
          ],
          "answer": 0
        },
        {
          "prompt": "„Eintrittstermin“ bedeutet:",
          "options": [
            "wann man anfangen kann",
            "wann das Gespräch ist",
            "wann man kündigt"
          ],
          "answer": 0
        },
        {
          "prompt": "Welche Anrede ist richtig, wenn man den Namen nicht kennt?",
          "options": [
            "Sehr geehrte Damen und Herren,",
            "Hallo zusammen,",
            "Liebe Firma,"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "beruf-4",
    "level": "beruf",
    "number": 4,
    "title": "Telefonieren und Netzwerken",
    "theme": "Personalabteilung, Messen & Kontakte",
    "grammarTopic": "Höflich nachfragen: indirekte Fragen und Konjunktiv II",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Beruf · Sprechen (Telefonat)",
    "checkpoint": false,
    "objectives": [
      "Ich kann eine Firma anrufen und höflich Informationen erfragen.",
      "Ich kann indirekte Fragen mit ob und W-Wörtern bilden.",
      "Ich kann mich auf einer Messe oder bei einem Treffen kurz vorstellen."
    ],
    "vocabulary": [
      {
        "word": "die Personalabteilung",
        "forms": "die Personalabteilungen",
        "english": "HR department",
        "example": "Ich möchte bitte mit der Personalabteilung sprechen."
      },
      {
        "word": "der Ansprechpartner",
        "forms": "die Ansprechpartner",
        "english": "contact person",
        "example": "Wer ist mein Ansprechpartner für die Bewerbung?"
      },
      {
        "word": "die Durchwahl",
        "forms": "die Durchwahlen",
        "english": "direct extension",
        "example": "Können Sie mir die Durchwahl von Frau Lang geben?"
      },
      {
        "word": "verbinden",
        "forms": "verbindet – hat verbunden",
        "english": "to put through",
        "example": "Einen Moment, ich verbinde Sie."
      },
      {
        "word": "zurückrufen",
        "forms": "ruft zurück – hat zurückgerufen",
        "english": "to call back",
        "example": "Könnten Sie mich bitte zurückrufen?"
      },
      {
        "word": "die Messe",
        "forms": "die Messen",
        "english": "trade fair",
        "example": "Auf der Messe habe ich viele Firmen kennengelernt."
      },
      {
        "word": "die Visitenkarte",
        "forms": "die Visitenkarten",
        "english": "business card",
        "example": "Darf ich Ihnen meine Visitenkarte geben?"
      },
      {
        "word": "das Netzwerk",
        "forms": "die Netzwerke",
        "english": "network",
        "example": "Ein gutes Netzwerk hilft bei der Jobsuche."
      },
      {
        "word": "die Initiativbewerbung",
        "forms": "die Initiativbewerbungen",
        "english": "speculative application",
        "example": "Nehmen Sie auch Initiativbewerbungen an?"
      },
      {
        "word": "erreichen",
        "forms": "erreicht – hat erreicht",
        "english": "to reach (by phone)",
        "example": "Wann kann ich Herrn Weber am besten erreichen?"
      },
      {
        "word": "ausrichten",
        "forms": "richtet aus – hat ausgerichtet",
        "english": "to pass on (a message)",
        "example": "Kann ich ihm etwas ausrichten?"
      },
      {
        "word": "buchstabieren",
        "forms": "buchstabiert – hat buchstabiert",
        "english": "to spell",
        "example": "Können Sie Ihren Namen bitte buchstabieren?"
      }
    ],
    "grammar": {
      "explanation": "<p>On the phone a direct question can sound abrupt. Put it into an <b>indirect question</b> after a polite opener – the verb goes to the <b>end</b>:</p><ul><li>Yes/no question → <b>ob</b>: Ist die Stelle noch frei? → Können Sie mir sagen, <b>ob</b> die Stelle noch frei <b>ist</b>?</li><li>W-question → keep the <b>W-word</b>: Wann endet die Frist? → Ich würde gern wissen, <b>wann</b> die Frist <b>endet</b>.</li></ul><p>Polite openers with <b>Konjunktiv II</b>: Könnten Sie mir sagen, … · Ich würde gern wissen, … · Wäre es möglich, … · Dürfte ich fragen, …? After „Ich würde gern wissen, …“ there is a full stop, not a question mark.</p>",
      "table": {
        "headers": [
          "Direkte Frage",
          "Indirekte Frage"
        ],
        "rows": [
          [
            "Ist die Stelle noch frei?",
            "Könnten Sie mir sagen, ob die Stelle noch frei ist?"
          ],
          [
            "Wann endet die Bewerbungsfrist?",
            "Ich würde gern wissen, wann die Bewerbungsfrist endet."
          ],
          [
            "Wer ist mein Ansprechpartner?",
            "Dürfte ich fragen, wer mein Ansprechpartner ist?"
          ],
          [
            "Nehmen Sie Initiativbewerbungen an?",
            "Wissen Sie, ob Sie Initiativbewerbungen annehmen?"
          ],
          [
            "Wie viele Leute arbeiten im Team?",
            "Könnten Sie mir sagen, wie viele Leute im Team arbeiten?"
          ]
        ]
      },
      "examples": [
        {
          "german": "Könnten Sie mir sagen, ob die Stelle noch frei ist?",
          "english": "Could you tell me whether the position is still open?"
        },
        {
          "german": "Ich würde gern wissen, bis wann ich mich bewerben kann.",
          "english": "I would like to know until when I can apply."
        },
        {
          "german": "Dürfte ich fragen, wer für die Bewerbung zuständig ist?",
          "english": "May I ask who is responsible for the application?"
        },
        {
          "german": "Wäre es möglich, dass Herr Weber mich zurückruft?",
          "english": "Would it be possible for Mr Weber to call me back?"
        },
        {
          "german": "Wissen Sie, ob man auch auf Englisch arbeiten kann?",
          "english": "Do you know whether one can also work in English?"
        }
      ],
      "exercises": [
        {
          "sentence": "Ist die Stelle noch frei? → Können Sie mir sagen, ___ die Stelle noch frei ist?",
          "answers": [
            "ob"
          ],
          "hint": "Ja/Nein-Frage"
        },
        {
          "sentence": "Wann endet die Frist? → Ich würde gern wissen, wann die Frist ___.",
          "answers": [
            "endet"
          ],
          "hint": "Verb am Ende"
        },
        {
          "sentence": "___ Sie mich bitte zurückrufen? (können, höflich)",
          "answers": [
            "Könnten"
          ],
          "hint": "Konjunktiv II"
        },
        {
          "sentence": "Dürfte ich fragen, wer mein Ansprechpartner ___?",
          "answers": [
            "ist"
          ],
          "hint": "Verb am Ende"
        },
        {
          "sentence": "Wissen Sie, ___ viele Leute im Team arbeiten?",
          "answers": [
            "wie"
          ],
          "hint": "W-Wort bleibt"
        },
        {
          "sentence": "Ich würde gern wissen, ob ich auf Englisch arbeiten ___. (können)",
          "answers": [
            "kann"
          ],
          "hint": "Modalverb am Ende"
        }
      ]
    },
    "listening": {
      "title": "Anruf bei der Firma Lumetec",
      "text": "Lumetec, Personalabteilung, mein Name ist Krüger. Guten Tag, hier spricht Daniel Haddad. Ich rufe wegen der Stelle als Entwicklungsingenieur an. Könnten Sie mir sagen, ob die Stelle noch frei ist? Ja, wir suchen noch, aber die Frist endet am Freitag. Ich würde gern wissen, ob gute Englischkenntnisse auch reichen. Im Team sprechen wir meistens Englisch, für Kunden brauchen Sie aber Deutsch. Und wer ist mein Ansprechpartner für Fragen zum Projekt? Das ist Herr Brandt, er ist heute leider im Urlaub. Er ist ab Montag wieder da, ich richte ihm aus, dass er Sie zurückruft. Können Sie Ihren Nachnamen bitte buchstabieren?",
      "questions": [
        {
          "prompt": "Warum ruft Daniel an?",
          "options": [
            "wegen einer Stelle",
            "wegen einer Rechnung",
            "wegen eines Termins beim Arzt"
          ],
          "answer": 0
        },
        {
          "prompt": "Wann endet die Bewerbungsfrist?",
          "options": [
            "am Montag",
            "am Freitag",
            "nächsten Monat"
          ],
          "answer": 1
        },
        {
          "prompt": "Welche Sprache spricht man im Team meistens?",
          "options": [
            "Deutsch",
            "Englisch",
            "Französisch"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum kann Herr Brandt nicht sprechen?",
          "options": [
            "Er ist krank.",
            "Er ist im Urlaub.",
            "Er ist in einer Besprechung."
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "So nutzen Sie Jobmessen richtig",
      "examPart": "Beruf · Lesen (Ratgeber)",
      "textType": "Ratgeber",
      "text": "Auf Jobmessen können Sie Firmen persönlich kennenlernen, ohne vorher eine Bewerbung zu schicken. Bereiten Sie sich trotzdem gut vor: Schauen Sie sich die Liste der Aussteller an und wählen Sie fünf bis zehn Firmen aus. Üben Sie eine kurze Vorstellung von etwa dreißig Sekunden. Sagen Sie, wer Sie sind, was Sie können und was Sie suchen. Stellen Sie konkrete Fragen, zum Beispiel, welche Projekte das Team gerade hat. Fragen nach dem Urlaub oder dem Gehalt passen hier nicht. Nehmen Sie ausgedruckte Lebensläufe mit und notieren Sie die Namen Ihrer Gesprächspartner. Wer sich innerhalb von zwei Tagen mit einer kurzen E-Mail meldet, bleibt im Gedächtnis.",
      "questions": [
        {
          "prompt": "Man muss vor der Messe eine Bewerbung schicken.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Die Vorstellung sollte etwa eine halbe Minute dauern.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Auf der Messe soll man nach dem Gehalt fragen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Nach der Messe soll man sich bald per E-Mail melden.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Du hast auf einer Messe mit Frau Lang von der Firma AeroTec gesprochen. Schreib ihr eine kurze E-Mail danach.",
      "points": [
        "Bedank dich für das Gespräch.",
        "Erinnere sie, wer du bist.",
        "Frag, ob du dich initiativ bewerben kannst.",
        "Frag, wer dein Ansprechpartner ist."
      ],
      "wordRange": {
        "min": 70,
        "max": 120
      },
      "checklist": [
        {
          "label": "Anrede mit Namen (Sehr geehrte Frau Lang)",
          "pattern": "sehr geehrte frau"
        },
        {
          "label": "Dank für das Gespräch",
          "pattern": "vielen dank|herzlichen dank|bedanke mich"
        },
        {
          "label": "Indirekte Frage mit ob",
          "pattern": "\\bob\\b"
        },
        {
          "label": "Indirekte Frage mit W-Wort (wer, wann, wie …)",
          "pattern": "\\b(wer|wann|wie|welche[nmrs]?|was|wo)\\b"
        },
        {
          "label": "Konjunktiv II (könnten, würde, wäre)",
          "pattern": "\\b(könnten|würde|wäre|dürfte)\\b"
        }
      ],
      "phrases": [
        "vielen Dank für das nette Gespräch auf der …",
        "Wir haben über … gesprochen.",
        "Könnten Sie mir sagen, ob …",
        "Ich würde gern wissen, wer …",
        "Mit freundlichen Grüßen"
      ],
      "modelText": "Sehr geehrte Frau Lang,\n\nvielen Dank für das nette Gespräch auf der Messe in Hamburg am Dienstag. Wir haben über Ihre neuen Projekte im Bereich Leichtbau gesprochen, und ich habe Ihnen meinen Lebenslauf gegeben. Ihre Arbeit interessiert mich sehr. Könnten Sie mir sagen, ob ich mich initiativ bei Ihnen bewerben kann? Außerdem würde ich gern wissen, wer in Ihrer Firma mein Ansprechpartner wäre. Ich freue mich auf Ihre Antwort.\n\nMit freundlichen Grüßen\nDaniel Haddad"
    },
    "dialogue": {
      "title": "Kurz vorgestellt auf der Messe",
      "situation": "A job seeker talks to a company representative at a career fair.",
      "lines": [
        {
          "speaker": "Daniel",
          "german": "Guten Tag, darf ich mich kurz {vorstellen}? Mein Name ist Daniel Haddad.",
          "english": "Hello, may I briefly introduce myself? My name is Daniel Haddad."
        },
        {
          "speaker": "Frau Lang",
          "german": "Gern. Was {führt} Sie zu uns?",
          "english": "Of course. What brings you to us?"
        },
        {
          "speaker": "Daniel",
          "german": "Ich bin Ingenieur und {suche} eine Stelle im Bereich Simulation.",
          "english": "I am an engineer and I am looking for a job in simulation."
        },
        {
          "speaker": "Frau Lang",
          "german": "Interessant. Haben Sie schon mit {Abaqus} gearbeitet?",
          "english": "Interesting. Have you already worked with Abaqus?"
        },
        {
          "speaker": "Daniel",
          "german": "Ja, in meiner Masterarbeit. Könnten Sie mir sagen, {ob} Sie gerade Leute suchen?",
          "english": "Yes, in my master thesis. Could you tell me whether you are looking for people right now?"
        },
        {
          "speaker": "Frau Lang",
          "german": "Im Moment nicht, aber {Initiativbewerbungen} lesen wir immer.",
          "english": "Not at the moment, but we always read speculative applications."
        },
        {
          "speaker": "Daniel",
          "german": "Darf ich Ihnen meine {Visitenkarte} geben?",
          "english": "May I give you my business card?"
        },
        {
          "speaker": "Frau Lang",
          "german": "Gern. Und hier ist meine – melden Sie sich {gern} per E-Mail.",
          "english": "Gladly. And here is mine – feel free to get in touch by e-mail."
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (Telefonat)",
      "task": "Ruf bei einer Firma an. Frag höflich, ob eine Stelle noch frei ist, bis wann du dich bewerben kannst und wer dein Ansprechpartner ist.",
      "points": [
        "Begrüßung und Name",
        "Grund für den Anruf",
        "zwei indirekte Fragen",
        "Dank und Verabschiedung"
      ],
      "phrases": [
        "Guten Tag, hier spricht …",
        "Ich rufe wegen … an.",
        "Könnten Sie mir sagen, ob …",
        "Vielen Dank, auf Wiederhören!"
      ],
      "modelAnswer": "Guten Tag, hier spricht Daniel Haddad. Ich rufe wegen der Stelle als Simulationsingenieur an, die ich auf Ihrer Webseite gesehen habe. Könnten Sie mir bitte sagen, ob die Stelle noch frei ist? Ich würde außerdem gern wissen, bis wann ich mich bewerben kann. Und dürfte ich noch fragen, wer mein Ansprechpartner für fachliche Fragen ist? Vielen Dank für die Informationen. Dann schicke ich Ihnen meine Unterlagen diese Woche. Auf Wiederhören!"
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "„Ist die Stelle frei?“ → Können Sie mir sagen, ___",
          "options": [
            "ob die Stelle frei ist?",
            "ist die Stelle frei?",
            "dass die Stelle frei ist?"
          ],
          "answer": 0
        },
        {
          "prompt": "Wo steht das Verb in einer indirekten Frage?",
          "options": [
            "am Ende",
            "an Position 2",
            "am Anfang"
          ],
          "answer": 0
        },
        {
          "prompt": "„Ich würde gern wissen, wann ___.“",
          "options": [
            "die Frist endet",
            "endet die Frist",
            "die Frist ende"
          ],
          "answer": 0
        },
        {
          "prompt": "Höflichste Form:",
          "options": [
            "Könnten Sie mich zurückrufen?",
            "Rufen Sie mich zurück!",
            "Sie rufen mich zurück."
          ],
          "answer": 0
        },
        {
          "prompt": "Welches Wort für eine Ja/Nein-Frage?",
          "options": [
            "ob",
            "dass",
            "wenn"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was ist eine „Initiativbewerbung“?",
          "options": [
            "eine Bewerbung ohne Stellenanzeige",
            "eine Bewerbung für ein Praktikum",
            "eine Bewerbung per Telefon"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie endet ein Telefonat auf Deutsch?",
          "options": [
            "Auf Wiederhören!",
            "Auf Wiedersehen!",
            "Bis gleich!"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Wann ist Herr Brandt wieder da?",
          "options": [
            "ab Montag",
            "am Freitag",
            "morgen"
          ],
          "answer": 0
        },
        {
          "prompt": "„Kann ich ihm etwas ausrichten?“ bedeutet:",
          "options": [
            "Can I give him a message?",
            "Can I call him?",
            "Can I meet him?"
          ],
          "answer": 0
        },
        {
          "prompt": "Was passt NICHT auf eine Jobmesse?",
          "options": [
            "nach Urlaubstagen fragen",
            "nach Projekten fragen",
            "Lebensläufe mitnehmen"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "beruf-5",
    "level": "beruf",
    "number": 5,
    "title": "Vorstellungsgespräch I: Über mich",
    "theme": "Werdegang, Erfahrungen & Ziele",
    "grammarTopic": "Den Werdegang erzählen: Zeitformen und temporale Konnektoren",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Beruf · Sprechen (Vorstellungsgespräch)",
    "checkpoint": false,
    "objectives": [
      "Ich kann im Vorstellungsgespräch meinen Werdegang zusammenhängend erzählen.",
      "Ich kann seit, vor, nachdem, während und als richtig verwenden.",
      "Ich kann typische Einstiegsfragen sicher beantworten."
    ],
    "vocabulary": [
      {
        "word": "das Vorstellungsgespräch",
        "forms": "die Vorstellungsgespräche",
        "english": "job interview",
        "example": "Ich habe nächste Woche ein Vorstellungsgespräch."
      },
      {
        "word": "der Personaler",
        "forms": "die Personaler",
        "english": "HR person, recruiter",
        "example": "Der Personaler hat mir viele Fragen gestellt."
      },
      {
        "word": "der Fachbereich",
        "forms": "die Fachbereiche",
        "english": "department, field",
        "example": "Die Leiterin des Fachbereichs war auch dabei."
      },
      {
        "word": "die Station",
        "forms": "die Stationen",
        "english": "stage (in a career)",
        "example": "Welche Station war für Sie am wichtigsten?"
      },
      {
        "word": "der Schwerpunkt",
        "forms": "die Schwerpunkte",
        "english": "focus, specialisation",
        "example": "Mein Schwerpunkt im Studium war Leichtbau."
      },
      {
        "word": "zuständig sein für",
        "forms": "ist zuständig – war zuständig",
        "english": "to be responsible for",
        "example": "Ich war für die Auswertung der Versuche zuständig."
      },
      {
        "word": "sich einarbeiten",
        "forms": "arbeitet sich ein – hat sich eingearbeitet",
        "english": "to get familiar with",
        "example": "Ich habe mich schnell in das neue Programm eingearbeitet."
      },
      {
        "word": "die Herausforderung",
        "forms": "die Herausforderungen",
        "english": "challenge",
        "example": "Die größte Herausforderung war der enge Zeitplan."
      },
      {
        "word": "der Umzug",
        "forms": "die Umzüge",
        "english": "move (to a new place)",
        "example": "Nach dem Umzug nach Deutschland habe ich Deutsch gelernt."
      },
      {
        "word": "abschließen",
        "forms": "schließt ab – hat abgeschlossen",
        "english": "to complete",
        "example": "Ich habe meinen Master 2025 abgeschlossen."
      },
      {
        "word": "das Ziel",
        "forms": "die Ziele",
        "english": "goal",
        "example": "Mein Ziel ist eine Stelle in der Forschung."
      },
      {
        "word": "langfristig",
        "forms": "",
        "english": "in the long term",
        "example": "Langfristig möchte ich ein Team leiten."
      }
    ],
    "grammar": {
      "explanation": "<p>The classic first question is <i>„Erzählen Sie etwas über sich.“</i> Tell your story in clear time order:</p><ul><li><b>Perfekt</b> is normal in spoken German: Ich <b>habe</b> in Kairo <b>studiert</b>. Use <b>Präteritum</b> for sein, haben and modal verbs: Ich <b>war</b> dort zwei Jahre. Ich <b>musste</b> viel programmieren.</li><li><b>seit</b> + Dativ for things that are still true (with Präsens!): <b>Seit</b> einem Jahr <b>wohne</b> ich in München.</li><li><b>vor</b> + Dativ = ago: <b>Vor</b> zwei Jahren bin ich nach Deutschland gekommen.</li><li><b>als</b> for one event in the past, <b>während</b> for something happening at the same time, <b>nachdem</b> + Plusquamperfekt for the earlier event: <b>Nachdem</b> ich den Master abgeschlossen <b>hatte</b>, habe ich ein Praktikum gemacht.</li></ul>",
      "table": {
        "headers": [
          "Wort",
          "Bedeutung",
          "Beispiel"
        ],
        "rows": [
          [
            "seit + Präsens",
            "since / for (still true)",
            "Seit 2024 lebe ich in München."
          ],
          [
            "vor + Dativ",
            "ago",
            "Vor drei Jahren habe ich angefangen."
          ],
          [
            "als",
            "when (one time, past)",
            "Als ich in Hamburg war, …"
          ],
          [
            "während",
            "while / during",
            "Während meines Studiums habe ich gejobbt."
          ],
          [
            "nachdem + Plusquamperfekt",
            "after",
            "Nachdem ich den Master abgeschlossen hatte, …"
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich habe Maschinenbau in Ankara studiert.",
          "english": "I studied mechanical engineering in Ankara."
        },
        {
          "german": "Vor zwei Jahren bin ich für meinen Master nach München gekommen.",
          "english": "Two years ago I came to Munich for my master."
        },
        {
          "german": "Während meines Studiums habe ich als Tutor gearbeitet.",
          "english": "During my studies I worked as a tutor."
        },
        {
          "german": "Nachdem ich den Master abgeschlossen hatte, habe ich ein Praktikum bei Airbus gemacht.",
          "english": "After I had completed my master, I did an internship at Airbus."
        },
        {
          "german": "Seit einem Jahr lerne ich intensiv Deutsch.",
          "english": "I have been studying German intensively for a year."
        }
      ],
      "exercises": [
        {
          "sentence": "___ einem Jahr wohne ich in München. (still true)",
          "answers": [
            "Seit",
            "seit"
          ],
          "hint": "mit Präsens"
        },
        {
          "sentence": "___ zwei Jahren bin ich nach Deutschland gekommen. (ago)",
          "answers": [
            "Vor",
            "vor"
          ],
          "hint": "+ Dativ"
        },
        {
          "sentence": "___ ich in Hamburg war, habe ich viel gelernt. (one time, past)",
          "answers": [
            "Als",
            "als"
          ],
          "hint": "nicht wenn"
        },
        {
          "sentence": "Nachdem ich den Master abgeschlossen ___, habe ich mich beworben.",
          "answers": [
            "hatte"
          ],
          "hint": "Plusquamperfekt"
        },
        {
          "sentence": "___ meines Studiums habe ich gejobbt. (during)",
          "answers": [
            "Während",
            "während"
          ],
          "hint": "+ Genitiv"
        },
        {
          "sentence": "Ich ___ dort für die Versuche zuständig. (sein, Präteritum)",
          "answers": [
            "war"
          ],
          "hint": "sein → …"
        }
      ]
    },
    "listening": {
      "title": "Erzählen Sie etwas über sich",
      "text": "Frau Chen, erzählen Sie uns doch zuerst etwas über sich. Gern. Ich habe in Shanghai Werkstofftechnik studiert. Während des Studiums habe ich mich besonders für Metalle interessiert. Vor drei Jahren bin ich nach Aachen gekommen und habe dort meinen Master gemacht. Nachdem ich den Master abgeschlossen hatte, habe ich ein Jahr bei einem Autozulieferer gearbeitet. Dort war ich für Werkstoffprüfungen zuständig. Die größte Herausforderung war am Anfang die Sprache. Deshalb besuche ich seit einem Jahr einen Abendkurs und spreche jetzt Deutsch auf Niveau B1. Langfristig möchte ich in der Forschung und Entwicklung arbeiten.",
      "questions": [
        {
          "prompt": "Was hat Frau Chen in Shanghai studiert?",
          "options": [
            "Maschinenbau",
            "Werkstofftechnik",
            "Informatik"
          ],
          "answer": 1
        },
        {
          "prompt": "Wann ist sie nach Aachen gekommen?",
          "options": [
            "vor einem Jahr",
            "vor drei Jahren",
            "nach dem Praktikum"
          ],
          "answer": 1
        },
        {
          "prompt": "Wofür war sie beim Autozulieferer zuständig?",
          "options": [
            "für den Verkauf",
            "für Werkstoffprüfungen",
            "für die Personalabteilung"
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist ihr langfristiges Ziel?",
          "options": [
            "Forschung und Entwicklung",
            "eine eigene Firma",
            "Deutschlehrerin werden"
          ],
          "answer": 0
        }
      ]
    },
    "reading": {
      "title": "Die zehn häufigsten Fragen im Vorstellungsgespräch",
      "examPart": "Beruf · Lesen (Ratgeber)",
      "textType": "Ratgeberartikel",
      "text": "Fast jedes Vorstellungsgespräch beginnt mit der Bitte, etwas über sich zu erzählen. Hier erwarten Personaler keine Lebensgeschichte, sondern eine strukturierte Antwort von etwa zwei Minuten. Erzählen Sie die wichtigsten Stationen in zeitlicher Reihenfolge und zeigen Sie, warum Sie gut zur Stelle passen. Eine weitere häufige Frage lautet: Wo sehen Sie sich in fünf Jahren? Hier möchte man wissen, ob Ihre Ziele zur Firma passen. Antworten Sie ehrlich, aber realistisch. Auch nach Lücken im Lebenslauf wird oft gefragt. Ein Umzug, ein Sprachkurs oder Familienzeit sind gute Gründe, wenn man sie offen erklärt. Wichtig ist, dass Ihre Antworten zum Lebenslauf passen.",
      "questions": [
        {
          "prompt": "Bei „Erzählen Sie etwas über sich“ soll man die ganze Lebensgeschichte erzählen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Die Antwort sollte ungefähr zwei Minuten dauern.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Bei der Frage nach fünf Jahren geht es um die eigenen Ziele.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Lücken im Lebenslauf sollte man lieber verschweigen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Bereite deine Antwort auf „Erzählen Sie etwas über sich“ schriftlich vor, damit du sie im Gespräch frei sprechen kannst.",
      "points": [
        "Studium und Schwerpunkt",
        "wichtigste Erfahrung und wofür du zuständig warst",
        "seit wann du in Deutschland bist und Deutsch lernst",
        "dein Ziel"
      ],
      "wordRange": {
        "min": 80,
        "max": 140
      },
      "checklist": [
        {
          "label": "Perfekt (habe … studiert / bin … gekommen)",
          "pattern": "\\b(habe|bin)\\b[^.]*\\bge\\S+"
        },
        {
          "label": "seit + Zeit",
          "pattern": "\\bseit\\b"
        },
        {
          "label": "vor + Zeit (ago)",
          "pattern": "\\bvor\\s+(einem|einer|zwei|drei|vier|fünf|\\d+)"
        },
        {
          "label": "nachdem oder während",
          "pattern": "\\b(nachdem|während)\\b"
        },
        {
          "label": "zuständig für",
          "pattern": "zuständig"
        },
        {
          "label": "Ziel für die Zukunft",
          "pattern": "ziel|langfristig|möchte"
        }
      ],
      "phrases": [
        "Ich habe … in … studiert.",
        "Mein Schwerpunkt war …",
        "Vor … Jahren bin ich …",
        "Dort war ich für … zuständig.",
        "Langfristig möchte ich …"
      ],
      "modelText": "Ich habe Maschinenbau in Ankara studiert, mein Schwerpunkt war Konstruktion. Vor drei Jahren bin ich für meinen Master in Luft- und Raumfahrttechnik nach München gekommen. Während des Masters habe ich als Tutor für Technische Mechanik gearbeitet. Nachdem ich die Masterarbeit abgeschlossen hatte, habe ich ein Praktikum bei einem Zulieferer gemacht. Dort war ich für die Berechnung von Halterungen zuständig. Seit einem Jahr lerne ich intensiv Deutsch und habe gerade das Niveau B1 erreicht. Langfristig möchte ich als Berechnungsingenieur in der Luftfahrt arbeiten und später ein kleines Team leiten."
    },
    "dialogue": {
      "title": "Die ersten Minuten im Gespräch",
      "situation": "The beginning of a job interview.",
      "lines": [
        {
          "speaker": "Herr Vogel",
          "german": "Schön, dass Sie da sind. Haben Sie uns gut {gefunden}?",
          "english": "Nice that you are here. Did you find us easily?"
        },
        {
          "speaker": "Frau Chen",
          "german": "Ja, danke. Ich bin mit der S-Bahn {gekommen}.",
          "english": "Yes, thanks. I came by S-Bahn."
        },
        {
          "speaker": "Herr Vogel",
          "german": "Dann erzählen Sie doch bitte etwas über {sich}.",
          "english": "Then please tell us something about yourself."
        },
        {
          "speaker": "Frau Chen",
          "german": "Gern. {Vor} drei Jahren bin ich für meinen Master nach Aachen gezogen.",
          "english": "Gladly. Three years ago I moved to Aachen for my master."
        },
        {
          "speaker": "Herr Vogel",
          "german": "Und was haben Sie {nach} dem Studium gemacht?",
          "english": "And what did you do after your studies?"
        },
        {
          "speaker": "Frau Chen",
          "german": "Ich war ein Jahr bei einem Zulieferer und {für} Werkstoffprüfungen zuständig.",
          "english": "I was at a supplier for a year, responsible for materials testing."
        },
        {
          "speaker": "Herr Vogel",
          "german": "Und {seit} wann lernen Sie Deutsch?",
          "english": "And since when have you been learning German?"
        },
        {
          "speaker": "Frau Chen",
          "german": "Intensiv seit einem Jahr. Ich habe gerade die B1-Prüfung {bestanden}.",
          "english": "Intensively for a year. I have just passed the B1 exam."
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (Vorstellungsgespräch)",
      "task": "Antworte auf die Frage „Erzählen Sie etwas über sich“ in etwa zwei Minuten.",
      "points": [
        "Studium und Schwerpunkt",
        "wichtigste Erfahrung",
        "Deutschland und Deutsch",
        "Ziel und warum diese Stelle"
      ],
      "phrases": [
        "Ich habe … studiert, mein Schwerpunkt war …",
        "Nachdem ich … hatte, …",
        "Seit … lebe ich in …",
        "Deshalb passt diese Stelle gut zu mir."
      ],
      "modelAnswer": "Gern. Ich habe Maschinenbau studiert, mein Schwerpunkt war Konstruktion. Vor drei Jahren bin ich für meinen Master nach München gekommen. Während des Studiums habe ich als Tutor gearbeitet und viel über das Erklären von technischen Themen gelernt. Nachdem ich die Masterarbeit abgeschlossen hatte, habe ich ein Praktikum bei einem Zulieferer gemacht. Dort war ich für Berechnungen mit FEM zuständig. Seit einem Jahr lerne ich intensiv Deutsch. Langfristig möchte ich in der Entwicklung arbeiten, und deshalb passt diese Stelle sehr gut zu mir."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "„___ einem Jahr lebe ich in München.“",
          "options": [
            "Seit",
            "Vor",
            "Als"
          ],
          "answer": 0
        },
        {
          "prompt": "„___ drei Jahren habe ich angefangen.“ (ago)",
          "options": [
            "Vor",
            "Seit",
            "Nach"
          ],
          "answer": 0
        },
        {
          "prompt": "„Nachdem ich den Master abgeschlossen ___, …“",
          "options": [
            "hatte",
            "habe",
            "hätte"
          ],
          "answer": 0
        },
        {
          "prompt": "„___ ich in Hamburg wohnte, …“ (one time, past)",
          "options": [
            "Als",
            "Wenn",
            "Wann"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Satz ist richtig?",
          "options": [
            "Seit 2024 wohne ich in München.",
            "Seit 2024 habe ich in München gewohnt.",
            "Vor 2024 wohne ich in München."
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Wie lange sollte die Antwort auf „Erzählen Sie etwas über sich“ sein?",
          "options": [
            "etwa zwei Minuten",
            "zehn Minuten",
            "ein Satz"
          ],
          "answer": 0
        },
        {
          "prompt": "„zuständig sein für“ bedeutet:",
          "options": [
            "responsible for",
            "interested in",
            "afraid of"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was war Frau Chens größte Herausforderung?",
          "options": [
            "die Sprache",
            "das Studium",
            "der Umzug"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist ein guter Grund für eine Lücke im Lebenslauf?",
          "options": [
            "ein Sprachkurs nach dem Umzug",
            "keine Lust",
            "Man sagt besser nichts."
          ],
          "answer": 0
        },
        {
          "prompt": "„langfristig“ bedeutet:",
          "options": [
            "in the long term",
            "slowly",
            "for a long time already"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "beruf-6",
    "level": "beruf",
    "number": 6,
    "title": "Vorstellungsgespräch II: Stärken und Fragen",
    "theme": "Stärken, Schwächen, Gehalt & eigene Fragen",
    "grammarTopic": "Argumentieren: weil, obwohl, trotzdem, deshalb und zum Beispiel",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Beruf · Sprechen (Vorstellungsgespräch)",
    "checkpoint": false,
    "objectives": [
      "Ich kann Stärken mit konkreten Beispielen belegen.",
      "Ich kann über eine Schwäche ehrlich und positiv sprechen.",
      "Ich kann eigene Fragen stellen und über Gehalt sprechen."
    ],
    "vocabulary": [
      {
        "word": "die Schwäche",
        "forms": "die Schwächen",
        "english": "weakness",
        "example": "Eine Schwäche von mir ist Ungeduld."
      },
      {
        "word": "belastbar",
        "forms": "",
        "english": "able to work under pressure",
        "example": "Ich bin auch bei engen Terminen belastbar."
      },
      {
        "word": "zuverlässig",
        "forms": "",
        "english": "reliable",
        "example": "Meine Kollegen sagen, dass ich sehr zuverlässig bin."
      },
      {
        "word": "die Teamfähigkeit",
        "forms": "",
        "english": "ability to work in a team",
        "example": "Teamfähigkeit ist in Projekten sehr wichtig."
      },
      {
        "word": "das Beispiel",
        "forms": "die Beispiele",
        "english": "example",
        "example": "Können Sie ein Beispiel nennen?"
      },
      {
        "word": "das Gehalt",
        "forms": "die Gehälter",
        "english": "salary",
        "example": "Das Gehalt hängt von der Erfahrung ab."
      },
      {
        "word": "brutto",
        "forms": "",
        "english": "gross",
        "example": "Ich stelle mir 55.000 Euro brutto im Jahr vor."
      },
      {
        "word": "die Probezeit",
        "forms": "die Probezeiten",
        "english": "probation period",
        "example": "Die Probezeit dauert sechs Monate."
      },
      {
        "word": "die Einarbeitung",
        "forms": "",
        "english": "onboarding, training period",
        "example": "Wie sieht die Einarbeitung bei Ihnen aus?"
      },
      {
        "word": "die Weiterbildung",
        "forms": "die Weiterbildungen",
        "english": "further training",
        "example": "Gibt es Möglichkeiten zur Weiterbildung?"
      },
      {
        "word": "verbessern",
        "forms": "verbessert – hat verbessert",
        "english": "to improve",
        "example": "Ich arbeite daran, meine Präsentationen zu verbessern."
      },
      {
        "word": "sich vorstellen",
        "forms": "stellt sich vor – hat sich vorgestellt",
        "english": "to imagine (+Dat.)",
        "example": "Ich kann mir gut vorstellen, im Team zu arbeiten."
      }
    ],
    "grammar": {
      "explanation": "<p>Interview answers convince when they have a <b>claim + reason + example</b>. Connectors give your answer a clear structure:</p><ul><li><b>weil / da</b> (verb at the end) give a reason: Ich bin belastbar, <b>weil</b> ich gelernt habe, Prioritäten zu setzen.</li><li><b>obwohl</b> (verb at the end) and <b>trotzdem</b> (verb at position 2) show a contrast – ideal for weaknesses: <b>Obwohl</b> ich manchmal ungeduldig bin, … · Ich bin manchmal ungeduldig. <b>Trotzdem</b> bleibe ich freundlich.</li><li><b>deshalb</b> (verb at position 2) gives a consequence: Ich präsentiere nicht gern. <b>Deshalb</b> habe ich einen Kurs besucht.</li><li><b>zum Beispiel</b> introduces the proof: <b>Zum Beispiel</b> habe ich …</li></ul>",
      "table": {
        "headers": [
          "Konnektor",
          "Wortstellung",
          "Beispiel"
        ],
        "rows": [
          [
            "weil / da",
            "Verb am Ende",
            "…, weil ich gern analysiere."
          ],
          [
            "obwohl",
            "Verb am Ende",
            "Obwohl der Termin knapp war, …"
          ],
          [
            "trotzdem",
            "Verb auf Position 2",
            "Trotzdem haben wir es geschafft."
          ],
          [
            "deshalb",
            "Verb auf Position 2",
            "Deshalb habe ich einen Kurs gemacht."
          ],
          [
            "zum Beispiel",
            "Verb auf Position 2",
            "Zum Beispiel habe ich …"
          ]
        ]
      },
      "examples": [
        {
          "german": "Ich bin belastbar. Zum Beispiel habe ich meine Masterarbeit neben einem Job geschrieben.",
          "english": "I can work under pressure. For example, I wrote my thesis alongside a job."
        },
        {
          "german": "Obwohl der Zeitplan sehr eng war, haben wir den Prüfstand rechtzeitig fertig gebaut.",
          "english": "Although the schedule was very tight, we finished the test rig on time."
        },
        {
          "german": "Ich präsentiere nicht so gern vor großen Gruppen. Deshalb habe ich einen Rhetorikkurs besucht.",
          "english": "I do not like presenting to large groups. That is why I took a rhetoric course."
        },
        {
          "german": "Mein Deutsch ist noch nicht perfekt. Trotzdem kann ich Fachgespräche gut führen.",
          "english": "My German is not perfect yet. Nevertheless I can hold technical conversations well."
        },
        {
          "german": "Ich stelle mir ein Gehalt von 55.000 Euro brutto im Jahr vor.",
          "english": "I am thinking of a salary of 55,000 euros gross per year."
        }
      ],
      "exercises": [
        {
          "sentence": "Ich bin zuverlässig, ___ ich meine Termine immer einhalte. (reason)",
          "answers": [
            "weil",
            "da"
          ],
          "hint": "Verb am Ende"
        },
        {
          "sentence": "___ der Termin knapp war, haben wir es geschafft. (although)",
          "answers": [
            "Obwohl",
            "obwohl"
          ],
          "hint": "Nebensatz"
        },
        {
          "sentence": "Der Termin war knapp. ___ haben wir es geschafft.",
          "answers": [
            "Trotzdem",
            "trotzdem"
          ],
          "hint": "Position 1, Verb danach"
        },
        {
          "sentence": "Ich spreche nicht gern vor Gruppen. Deshalb ___ ich einen Kurs besucht. (haben)",
          "answers": [
            "habe"
          ],
          "hint": "Verb auf Position 2"
        },
        {
          "sentence": "___ Beispiel habe ich ein Projektteam geleitet.",
          "answers": [
            "Zum",
            "zum"
          ],
          "hint": "zu + dem"
        },
        {
          "sentence": "Ich ___ mir ein Gehalt von 55.000 Euro vor. (vorstellen)",
          "answers": [
            "stelle"
          ],
          "hint": "trennbares Verb"
        }
      ]
    },
    "listening": {
      "title": "Die Frage nach den Schwächen",
      "text": "Herr Petrov, was ist Ihre größte Schwäche? Ehrlich gesagt präsentiere ich nicht so gern vor großen Gruppen. Deshalb habe ich letztes Jahr einen Kurs an der Volkshochschule gemacht. Seitdem habe ich mehrmals Ergebnisse vor unserem Team vorgestellt. Und was sind Ihre Stärken? Ich arbeite sehr genau und bin belastbar. Zum Beispiel habe ich meine Masterarbeit neben einem Job in der Werkstatt geschrieben. Obwohl das anstrengend war, habe ich pünktlich abgegeben. Haben Sie noch Fragen an uns? Ja, wie sieht die Einarbeitung aus, und gibt es Möglichkeiten zur Weiterbildung? Das sind gute Fragen, dazu erzähle ich Ihnen gleich mehr.",
      "questions": [
        {
          "prompt": "Was ist Herrn Petrovs Schwäche?",
          "options": [
            "Er ist unpünktlich.",
            "Er präsentiert nicht gern vor großen Gruppen.",
            "Er arbeitet nicht genau."
          ],
          "answer": 1
        },
        {
          "prompt": "Was hat er dagegen getan?",
          "options": [
            "einen Kurs gemacht",
            "nichts",
            "den Job gewechselt"
          ],
          "answer": 0
        },
        {
          "prompt": "Welches Beispiel nennt er für seine Belastbarkeit?",
          "options": [
            "Masterarbeit neben einem Job",
            "viele Überstunden",
            "ein Projekt im Ausland"
          ],
          "answer": 0
        },
        {
          "prompt": "Wonach fragt er am Ende?",
          "options": [
            "nach dem Urlaub",
            "nach Einarbeitung und Weiterbildung",
            "nach dem Firmenwagen"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Wie viel kann ich verlangen?",
      "examPart": "Beruf · Lesen (Ratgeber)",
      "textType": "Zeitungsartikel",
      "text": "Die Frage nach der Gehaltsvorstellung macht vielen Bewerbern Angst. Dabei kann man sich gut vorbereiten. Informieren Sie sich vorher über typische Gehälter in Ihrer Branche und Region, zum Beispiel über Gehaltsrechner oder Tarifverträge. Berufseinsteiger in der Industrie bekommen oft mehr als in kleinen Ingenieurbüros. Nennen Sie im Gespräch eine konkrete Zahl, und zwar das Bruttojahresgehalt, nicht den Monatslohn. Eine kleine Spanne ist in Ordnung, sie sollte aber nicht zu groß sein. Begründen Sie Ihre Vorstellung mit Ihrer Qualifikation, nicht mit Ihren privaten Kosten. Und denken Sie daran: Auch Weiterbildung, Homeoffice oder ein Jobticket können Teil der Verhandlung sein.",
      "questions": [
        {
          "prompt": "Man soll sich vorher über typische Gehälter informieren.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Man soll das Monatsgehalt netto nennen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Man soll das Gehalt mit seinen privaten Kosten begründen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Auch Homeoffice kann Teil der Verhandlung sein.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Bereite dich schriftlich auf drei Fragen vor: Ihre Stärken? Ihre Schwäche? Ihre Gehaltsvorstellung? Schreib zu jeder Frage drei bis vier Sätze.",
      "points": [
        "eine Stärke mit Beispiel",
        "eine Schwäche und was du dagegen tust",
        "Gehaltsvorstellung mit Begründung",
        "eine eigene Frage an die Firma"
      ],
      "wordRange": {
        "min": 90,
        "max": 160
      },
      "checklist": [
        {
          "label": "zum Beispiel",
          "pattern": "zum beispiel"
        },
        {
          "label": "weil oder da",
          "pattern": "\\b(weil|da)\\b"
        },
        {
          "label": "obwohl oder trotzdem",
          "pattern": "\\b(obwohl|trotzdem)\\b"
        },
        {
          "label": "deshalb",
          "pattern": "\\bdeshalb\\b"
        },
        {
          "label": "Gehalt brutto oder pro Jahr",
          "pattern": "brutto|im jahr|pro jahr|jahresgehalt"
        },
        {
          "label": "Eine eigene Frage (?)",
          "pattern": "\\?"
        }
      ],
      "phrases": [
        "Eine meiner Stärken ist …",
        "Zum Beispiel habe ich …",
        "Ich bin manchmal … Deshalb …",
        "Ich stelle mir … Euro brutto im Jahr vor, weil …",
        "Ich hätte noch eine Frage: …"
      ],
      "modelText": "Stärken: Eine meiner Stärken ist, dass ich sehr genau arbeite. Zum Beispiel habe ich in meinem Praktikum einen Fehler in einer Berechnung gefunden, den vorher niemand bemerkt hatte.\n\nSchwäche: Ich präsentiere nicht so gern vor großen Gruppen. Deshalb habe ich einen Rhetorikkurs besucht. Obwohl ich immer noch etwas nervös bin, stelle ich heute regelmäßig Ergebnisse im Team vor.\n\nGehalt: Ich stelle mir ein Gehalt von 54.000 Euro brutto im Jahr vor, weil ich einen Master und ein Jahr Praxiserfahrung habe. Für mich sind aber auch Weiterbildungen wichtig.\n\nMeine Frage: Wie sieht die Einarbeitung in den ersten Monaten aus?"
    },
    "dialogue": {
      "title": "Und Ihre Gehaltsvorstellung?",
      "situation": "Salary negotiation at the end of an interview.",
      "lines": [
        {
          "speaker": "Frau Roth",
          "german": "Kommen wir zum {Gehalt}. Was stellen Sie sich vor?",
          "english": "Let us talk about salary. What do you have in mind?"
        },
        {
          "speaker": "Herr Petrov",
          "german": "Ich stelle mir 55.000 Euro {brutto} im Jahr vor.",
          "english": "I am thinking of 55,000 euros gross per year."
        },
        {
          "speaker": "Frau Roth",
          "german": "Das ist etwas mehr, als wir für {Berufseinsteiger} geplant haben.",
          "english": "That is a bit more than we planned for career starters."
        },
        {
          "speaker": "Herr Petrov",
          "german": "Ich verstehe. {Trotzdem} bringe ich schon ein Jahr Praxis mit.",
          "english": "I understand. Nevertheless I already bring one year of practice."
        },
        {
          "speaker": "Frau Roth",
          "german": "Das stimmt. Nach der {Probezeit} könnten wir das Gehalt anpassen.",
          "english": "That is true. After the probation period we could adjust the salary."
        },
        {
          "speaker": "Herr Petrov",
          "german": "Das klingt fair. Gibt es auch Möglichkeiten zur {Weiterbildung}?",
          "english": "That sounds fair. Are there also opportunities for further training?"
        },
        {
          "speaker": "Frau Roth",
          "german": "Ja, jeder hat fünf Tage pro Jahr für Kurse, {zum} Beispiel Deutschkurse.",
          "english": "Yes, everyone has five days per year for courses, for example German courses."
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (Vorstellungsgespräch)",
      "task": "Beantworte die Fragen „Was sind Ihre Stärken und Schwächen?“ – jeweils mit Beispiel.",
      "points": [
        "eine Stärke",
        "ein Beispiel dafür",
        "eine Schwäche",
        "was du dagegen tust"
      ],
      "phrases": [
        "Eine meiner Stärken ist …",
        "Zum Beispiel …",
        "Ehrlich gesagt …",
        "Deshalb … / Obwohl …, …"
      ],
      "modelAnswer": "Eine meiner Stärken ist, dass ich sehr strukturiert arbeite. Zum Beispiel habe ich in meinem Praktikum die Auswertung der Versuche mit einem Python-Skript automatisiert. Dadurch hat das Team jede Woche mehrere Stunden gespart. Ehrlich gesagt bin ich manchmal zu perfektionistisch und brauche dann zu lange für Details. Deshalb plane ich jetzt am Anfang, wie viel Zeit ich für eine Aufgabe habe. Obwohl mir das nicht immer leichtfällt, werde ich dabei immer besser."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "„Der Termin war knapp. ___ haben wir es geschafft.“",
          "options": [
            "Trotzdem",
            "Obwohl",
            "Weil"
          ],
          "answer": 0
        },
        {
          "prompt": "„___ der Termin knapp war, haben wir es geschafft.“",
          "options": [
            "Obwohl",
            "Trotzdem",
            "Deshalb"
          ],
          "answer": 0
        },
        {
          "prompt": "Richtige Wortstellung nach „deshalb“:",
          "options": [
            "Deshalb habe ich einen Kurs besucht.",
            "Deshalb ich habe einen Kurs besucht.",
            "Deshalb ich einen Kurs besucht habe."
          ],
          "answer": 0
        },
        {
          "prompt": "„Ich bin zuverlässig, weil ich meine Termine immer ___.“",
          "options": [
            "einhalte",
            "halte ein",
            "einhalten"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Konnektor zeigt eine Folge?",
          "options": [
            "deshalb",
            "obwohl",
            "weil"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was bedeutet „belastbar“?",
          "options": [
            "able to work under pressure",
            "loadable",
            "boring"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie nennt man das Gehalt im Gespräch?",
          "options": [
            "brutto pro Jahr",
            "netto pro Monat",
            "pro Stunde"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Was hat Herr Petrov gegen seine Schwäche getan?",
          "options": [
            "einen Kurs besucht",
            "ein Buch gelesen",
            "nichts"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist die „Probezeit“?",
          "options": [
            "die ersten Monate, in denen man leichter kündigen kann",
            "die Zeit im Labor",
            "eine Prüfung"
          ],
          "answer": 0
        },
        {
          "prompt": "Eine gute eigene Frage im Gespräch ist:",
          "options": [
            "Wie sieht die Einarbeitung aus?",
            "Wie viele Urlaubstage habe ich im ersten Monat?",
            "Muss ich pünktlich sein?"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "beruf-7",
    "level": "beruf",
    "number": 7,
    "title": "Der Arbeitsvertrag",
    "theme": "Vertrag, Probezeit, Rechte & Pflichten",
    "grammarTopic": "Vertragssprache: Passiv, sein + zu und Nomen-Verb-Verbindungen",
    "cefr": "B1/B2",
    "grammarFocus": "receptive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Beruf · Lesen (Vertrag)",
    "checkpoint": false,
    "objectives": [
      "Ich kann die wichtigsten Punkte eines Arbeitsvertrags verstehen.",
      "Ich erkenne Passiv, sein + zu und Nomen-Verb-Verbindungen in Vertragstexten.",
      "Ich kann Fragen zum Vertrag stellen, bevor ich unterschreibe."
    ],
    "vocabulary": [
      {
        "word": "der Arbeitsvertrag",
        "forms": "die Arbeitsverträge",
        "english": "employment contract",
        "example": "Ich habe den Arbeitsvertrag genau gelesen."
      },
      {
        "word": "die Kündigungsfrist",
        "forms": "die Kündigungsfristen",
        "english": "notice period",
        "example": "Die Kündigungsfrist beträgt drei Monate."
      },
      {
        "word": "die Arbeitszeit",
        "forms": "die Arbeitszeiten",
        "english": "working hours",
        "example": "Die regelmäßige Arbeitszeit beträgt 40 Stunden pro Woche."
      },
      {
        "word": "der Urlaubsanspruch",
        "forms": "die Urlaubsansprüche",
        "english": "holiday entitlement",
        "example": "Der Urlaubsanspruch beträgt 30 Tage im Jahr."
      },
      {
        "word": "die Vergütung",
        "forms": "die Vergütungen",
        "english": "pay, remuneration",
        "example": "Die Vergütung wird am Monatsende gezahlt."
      },
      {
        "word": "die Überstunde",
        "forms": "die Überstunden",
        "english": "overtime hour",
        "example": "Überstunden werden mit Freizeit ausgeglichen."
      },
      {
        "word": "die Verschwiegenheit",
        "forms": "",
        "english": "confidentiality",
        "example": "Der Mitarbeiter verpflichtet sich zur Verschwiegenheit."
      },
      {
        "word": "der Tarifvertrag",
        "forms": "die Tarifverträge",
        "english": "collective agreement",
        "example": "Das Gehalt richtet sich nach dem Tarifvertrag."
      },
      {
        "word": "in Kraft treten",
        "forms": "tritt in Kraft – ist in Kraft getreten",
        "english": "to come into force",
        "example": "Der Vertrag tritt am 1. April in Kraft."
      },
      {
        "word": "unterschreiben",
        "forms": "unterschreibt – hat unterschrieben",
        "english": "to sign",
        "example": "Bitte unterschreiben Sie beide Exemplare."
      },
      {
        "word": "die Nebentätigkeit",
        "forms": "die Nebentätigkeiten",
        "english": "side job",
        "example": "Eine Nebentätigkeit ist vorher anzuzeigen."
      },
      {
        "word": "kündigen",
        "forms": "kündigt – hat gekündigt",
        "english": "to give notice, to terminate",
        "example": "In der Probezeit kann man mit zwei Wochen Frist kündigen."
      }
    ],
    "grammar": {
      "explanation": "<p>Contracts use a formal, impersonal style. You do not have to write like this, but you must <b>understand</b> it before you sign:</p><ul><li><b>Passiv</b>: Die Vergütung <b>wird</b> am Monatsende <b>gezahlt</b>. (= Die Firma zahlt …) · Überstunden <b>werden</b> mit Freizeit <b>ausgeglichen</b>.</li><li><b>sein + zu + Infinitiv</b> = must / can be done: Eine Nebentätigkeit <b>ist</b> vorher <b>anzuzeigen</b>. (= muss gemeldet werden) · Der Urlaub <b>ist</b> rechtzeitig <b>zu beantragen</b>.</li><li><b>Nomen-Verb-Verbindungen</b>: in Kraft treten (gelten), Anspruch haben auf (dürfen bekommen), zur Verfügung stellen (geben), in Anspruch nehmen (nutzen), eine Frist einhalten.</li></ul><p>Tip: Translate each sentence into simple German with „Die Firma …“ or „Ich muss …“.</p>",
      "table": {
        "headers": [
          "Vertragssprache",
          "Einfaches Deutsch"
        ],
        "rows": [
          [
            "Die Vergütung wird monatlich gezahlt.",
            "Die Firma zahlt jeden Monat."
          ],
          [
            "Eine Nebentätigkeit ist anzuzeigen.",
            "Ich muss einen Nebenjob melden."
          ],
          [
            "Der Vertrag tritt am 1. 4. in Kraft.",
            "Der Vertrag gilt ab dem 1. April."
          ],
          [
            "Der Arbeitnehmer hat Anspruch auf 30 Urlaubstage.",
            "Ich bekomme 30 Tage Urlaub."
          ],
          [
            "Ein Laptop wird zur Verfügung gestellt.",
            "Ich bekomme einen Laptop."
          ]
        ]
      },
      "examples": [
        {
          "german": "Die ersten sechs Monate gelten als Probezeit.",
          "english": "The first six months count as a probation period."
        },
        {
          "german": "Überstunden werden mit Freizeit ausgeglichen.",
          "english": "Overtime is compensated with time off."
        },
        {
          "german": "Urlaub ist rechtzeitig schriftlich zu beantragen.",
          "english": "Holiday must be requested in writing in good time."
        },
        {
          "german": "Der Mitarbeiter hat Anspruch auf 30 Urlaubstage im Jahr.",
          "english": "The employee is entitled to 30 days of holiday per year."
        },
        {
          "german": "Ein Firmenlaptop wird dem Mitarbeiter zur Verfügung gestellt.",
          "english": "A company laptop is provided to the employee."
        }
      ],
      "exercises": [
        {
          "sentence": "Die Vergütung ___ am Monatsende gezahlt. (Passiv)",
          "answers": [
            "wird"
          ],
          "hint": "werden + Partizip II"
        },
        {
          "sentence": "Eine Nebentätigkeit ist vorher ___. (anzeigen, sein + zu)",
          "answers": [
            "anzuzeigen"
          ],
          "hint": "trennbar: an-zu-zeigen"
        },
        {
          "sentence": "Der Vertrag tritt am 1. April in ___.",
          "answers": [
            "Kraft"
          ],
          "hint": "in … treten"
        },
        {
          "sentence": "Ich habe ___ auf 30 Urlaubstage.",
          "answers": [
            "Anspruch"
          ],
          "hint": "Anspruch haben auf"
        },
        {
          "sentence": "Ein Laptop wird zur ___ gestellt.",
          "answers": [
            "Verfügung"
          ],
          "hint": "zur … stellen"
        },
        {
          "sentence": "Überstunden ___ mit Freizeit ausgeglichen. (Passiv, Plural)",
          "answers": [
            "werden"
          ],
          "hint": "Plural"
        }
      ]
    },
    "listening": {
      "title": "Fragen vor der Unterschrift",
      "text": "Frau Weber, ich habe den Vertrag gelesen und habe noch ein paar Fragen. Natürlich, fragen Sie gern. Die Probezeit dauert sechs Monate, richtig? Ja, in dieser Zeit beträgt die Kündigungsfrist zwei Wochen. Danach gilt eine Frist von drei Monaten. Im Vertrag steht, dass Überstunden mit dem Gehalt abgegolten sind. Was bedeutet das genau? Das heißt, dass bis zu zehn Überstunden im Monat nicht extra bezahlt werden. Alles darüber können Sie mit Freizeit ausgleichen. Und darf ich nebenbei unterrichten? Eine Nebentätigkeit ist bei uns vorher anzuzeigen, aber Unterrichten ist normalerweise kein Problem.",
      "questions": [
        {
          "prompt": "Wie lange ist die Kündigungsfrist in der Probezeit?",
          "options": [
            "zwei Wochen",
            "ein Monat",
            "drei Monate"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie viele Überstunden pro Monat werden nicht extra bezahlt?",
          "options": [
            "keine",
            "bis zu zehn",
            "zwanzig"
          ],
          "answer": 1
        },
        {
          "prompt": "Was passiert mit weiteren Überstunden?",
          "options": [
            "Man kann sie mit Freizeit ausgleichen.",
            "Sie verfallen.",
            "Sie werden doppelt bezahlt."
          ],
          "answer": 0
        },
        {
          "prompt": "Was muss man bei einer Nebentätigkeit tun?",
          "options": [
            "sie vorher melden",
            "nichts",
            "kündigen"
          ],
          "answer": 0
        }
      ]
    },
    "reading": {
      "title": "Arbeitsvertrag – Auszug",
      "examPart": "Beruf · Lesen (Vertrag)",
      "textType": "Vertrag",
      "text": "Paragraf 1: Der Arbeitnehmer wird ab dem 1. April als Ingenieur im Bereich Strukturanalyse eingestellt. Die ersten sechs Monate gelten als Probezeit. Paragraf 2: Die regelmäßige wöchentliche Arbeitszeit beträgt 40 Stunden. Es gilt Gleitzeit mit einer Kernzeit von 10 bis 15 Uhr. Paragraf 3: Das Bruttojahresgehalt beträgt 56.000 Euro und wird in zwölf Monatsraten gezahlt. Paragraf 4: Der Arbeitnehmer hat Anspruch auf 30 Arbeitstage Urlaub im Kalenderjahr. Paragraf 5: Nach der Probezeit beträgt die Kündigungsfrist drei Monate zum Monatsende. Paragraf 6: Nebentätigkeiten sind dem Arbeitgeber vorher schriftlich anzuzeigen.",
      "questions": [
        {
          "prompt": "Der Vertrag beginnt am 1. April.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Man muss jeden Tag von 8 bis 17 Uhr im Büro sein.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Das Gehalt wird in zwölf Raten gezahlt.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Einen Nebenjob muss man nicht melden.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Du hast einen Arbeitsvertrag bekommen, aber zwei Punkte sind unklar. Schreib eine E-Mail an die Personalabteilung.",
      "points": [
        "Dank für das Angebot",
        "Frage zu den Überstunden",
        "Frage zum Homeoffice oder zur Arbeitszeit",
        "wann du den Vertrag unterschrieben zurückschickst"
      ],
      "wordRange": {
        "min": 80,
        "max": 140
      },
      "checklist": [
        {
          "label": "Formelle Anrede",
          "pattern": "sehr geehrte"
        },
        {
          "label": "Dank für das Angebot",
          "pattern": "vielen dank|herzlichen dank"
        },
        {
          "label": "Bezug auf den Vertrag (Paragraf / im Vertrag)",
          "pattern": "paragraf|§|im vertrag|arbeitsvertrag"
        },
        {
          "label": "Indirekte Frage (ob / wie / wann …)",
          "pattern": "\\b(ob|wie|wann|welche[nmrs]?)\\b"
        },
        {
          "label": "Wort „unterschreiben“",
          "pattern": "unterschr"
        }
      ],
      "phrases": [
        "vielen Dank für Ihr Angebot und den Arbeitsvertrag.",
        "Zu Paragraf … habe ich eine Frage: …",
        "Könnten Sie mir erklären, wie …",
        "Ich würde gern wissen, ob …",
        "Den unterschriebenen Vertrag schicke ich Ihnen bis … zurück."
      ],
      "modelText": "Sehr geehrte Frau Weber,\n\nvielen Dank für Ihr Angebot und den Arbeitsvertrag. Ich freue mich sehr auf die neue Stelle. Bevor ich unterschreibe, habe ich noch zwei Fragen. Im Vertrag steht, dass Überstunden mit dem Gehalt abgegolten sind. Könnten Sie mir erklären, wie viele Überstunden damit gemeint sind? Außerdem würde ich gern wissen, ob Homeoffice an einem Tag pro Woche möglich ist, weil davon im Vertrag nichts steht. Den unterschriebenen Vertrag schicke ich Ihnen bis Freitag zurück.\n\nMit freundlichen Grüßen\nDaniel Haddad"
    },
    "dialogue": {
      "title": "Den Vertrag verstehen",
      "situation": "A new employee asks a friend about contract terms.",
      "lines": [
        {
          "speaker": "Mira",
          "german": "Hier steht: „Nebentätigkeiten sind {anzuzeigen}.“ Was heißt das?",
          "english": "It says here: \"Side jobs must be reported.\" What does that mean?"
        },
        {
          "speaker": "Jonas",
          "german": "Du {musst} der Firma sagen, wenn du einen Nebenjob hast.",
          "english": "You have to tell the company if you have a side job."
        },
        {
          "speaker": "Mira",
          "german": "Und „Der Vertrag tritt am 1. April in {Kraft}“?",
          "english": "And \"The contract comes into force on 1 April\"?"
        },
        {
          "speaker": "Jonas",
          "german": "Ab dem 1. April {gilt} der Vertrag.",
          "english": "The contract is valid from 1 April."
        },
        {
          "speaker": "Mira",
          "german": "Okay. Wie lang ist die {Probezeit}?",
          "english": "Okay. How long is the probation period?"
        },
        {
          "speaker": "Jonas",
          "german": "Sechs Monate. Danach ist die {Kündigungsfrist} drei Monate.",
          "english": "Six months. After that the notice period is three months."
        },
        {
          "speaker": "Mira",
          "german": "Gut, dann kann ich ihn {unterschreiben}.",
          "english": "Good, then I can sign it."
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (Fragen klären)",
      "task": "Erkläre einer Freundin die wichtigsten Punkte deines Arbeitsvertrags in einfachem Deutsch.",
      "points": [
        "Beginn und Probezeit",
        "Arbeitszeit und Urlaub",
        "Gehalt",
        "Kündigungsfrist"
      ],
      "phrases": [
        "Der Vertrag gilt ab …",
        "In der Probezeit …",
        "Ich arbeite … Stunden pro Woche und habe … Tage Urlaub.",
        "Wenn ich kündigen möchte, …"
      ],
      "modelAnswer": "Mein neuer Vertrag gilt ab dem 1. April. Die ersten sechs Monate sind Probezeit, in dieser Zeit können beide Seiten mit zwei Wochen Frist kündigen. Ich arbeite 40 Stunden pro Woche mit Gleitzeit, nur zwischen zehn und drei muss ich im Büro sein. Ich habe 30 Tage Urlaub im Jahr. Das Gehalt ist 56.000 Euro brutto im Jahr. Nach der Probezeit beträgt die Kündigungsfrist drei Monate. Wenn ich einen Nebenjob möchte, muss ich das vorher melden."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "„Die Vergütung wird monatlich gezahlt.“ heißt:",
          "options": [
            "Die Firma zahlt jeden Monat.",
            "Ich zahle jeden Monat.",
            "Man zahlt einmal im Jahr."
          ],
          "answer": 0
        },
        {
          "prompt": "„Urlaub ist schriftlich zu beantragen.“ heißt:",
          "options": [
            "Man muss Urlaub schriftlich beantragen.",
            "Man darf keinen Urlaub nehmen.",
            "Urlaub ist schon beantragt."
          ],
          "answer": 0
        },
        {
          "prompt": "„Der Vertrag tritt in Kraft“ bedeutet:",
          "options": [
            "Der Vertrag beginnt zu gelten.",
            "Der Vertrag endet.",
            "Der Vertrag wird geändert."
          ],
          "answer": 0
        },
        {
          "prompt": "Passiv Präsens: „Überstunden ___ ausgeglichen.“",
          "options": [
            "werden",
            "wurden",
            "sind"
          ],
          "answer": 0
        },
        {
          "prompt": "„zur Verfügung stellen“ bedeutet:",
          "options": [
            "geben",
            "nehmen",
            "verbieten"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was ist die „Kündigungsfrist“?",
          "options": [
            "die Zeit zwischen Kündigung und Ende",
            "die Probezeit",
            "der Urlaub"
          ],
          "answer": 0
        },
        {
          "prompt": "Was bedeutet „Gleitzeit“?",
          "options": [
            "flexible Arbeitszeit",
            "Teilzeit",
            "Nachtarbeit"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Darf die Person nebenbei unterrichten?",
          "options": [
            "Ja, wenn sie es vorher meldet.",
            "Nein, nie.",
            "Nur in der Probezeit."
          ],
          "answer": 0
        },
        {
          "prompt": "Wie viele Urlaubstage stehen im Vertrag (Lesetext)?",
          "options": [
            "30",
            "24",
            "20"
          ],
          "answer": 0
        },
        {
          "prompt": "Was macht man am besten VOR der Unterschrift?",
          "options": [
            "unklare Punkte klären",
            "sofort unterschreiben",
            "den Vertrag wegwerfen"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "beruf-8",
    "level": "beruf",
    "number": 8,
    "title": "Die erste Woche im Team",
    "theme": "Kollegen, Duzen & Siezen, Smalltalk",
    "grammarTopic": "Register im Büro: du oder Sie, Modalpartikeln und höfliche Bitten",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Beruf · Sprechen (Smalltalk und Bitten)",
    "checkpoint": false,
    "objectives": [
      "Ich kann mich im Team vorstellen und Smalltalk führen.",
      "Ich kann entscheiden, wann ich du oder Sie sage.",
      "Ich kann Kollegen höflich um Hilfe bitten."
    ],
    "vocabulary": [
      {
        "word": "der Kollege",
        "forms": "die Kollegen",
        "english": "colleague (m)",
        "example": "Mein Kollege hat mir das Labor gezeigt."
      },
      {
        "word": "die Kollegin",
        "forms": "die Kolleginnen",
        "english": "colleague (f)",
        "example": "Meine Kollegin sitzt im Büro nebenan."
      },
      {
        "word": "die Führungskraft",
        "forms": "die Führungskräfte",
        "english": "manager, supervisor",
        "example": "Die Führungskraft stellt mich dem Team vor."
      },
      {
        "word": "die Kantine",
        "forms": "die Kantinen",
        "english": "canteen",
        "example": "Gehen wir zusammen in die Kantine?"
      },
      {
        "word": "die Besprechung",
        "forms": "die Besprechungen",
        "english": "meeting",
        "example": "Die Besprechung beginnt um neun Uhr."
      },
      {
        "word": "duzen",
        "forms": "duzt – hat geduzt",
        "english": "to say du",
        "example": "Im Team duzen sich alle."
      },
      {
        "word": "siezen",
        "forms": "siezt – hat gesiezt",
        "english": "to say Sie",
        "example": "Den Geschäftsführer siezen wir."
      },
      {
        "word": "der Zugang",
        "forms": "die Zugänge",
        "english": "access",
        "example": "Ich habe noch keinen Zugang zum Server."
      },
      {
        "word": "die Einarbeitung",
        "forms": "",
        "english": "onboarding",
        "example": "Meine Einarbeitung dauert drei Wochen."
      },
      {
        "word": "der Ausweis",
        "forms": "die Ausweise",
        "english": "ID card, badge",
        "example": "Mit dem Ausweis komme ich ins Gebäude."
      },
      {
        "word": "sich auskennen",
        "forms": "kennt sich aus – hat sich ausgekannt",
        "english": "to know one’s way around",
        "example": "Ich kenne mich hier noch nicht aus."
      },
      {
        "word": "Bescheid sagen",
        "forms": "sagt Bescheid – hat Bescheid gesagt",
        "english": "to let someone know",
        "example": "Sag einfach Bescheid, wenn du Hilfe brauchst."
      }
    ],
    "grammar": {
      "explanation": "<p><b>du or Sie?</b> In many tech teams colleagues say <b>du</b>, but not everywhere. Rule of thumb: start with <b>Sie</b>, and switch when someone offers: <i>„Wir duzen uns hier alle. Ich bin Jan.“</i> The more senior person or the older person usually offers the du. Customers and top management: usually Sie.</p><p><b>Modalpartikeln</b> make requests sound friendly, not like orders:</p><ul><li><b>mal</b> – makes a request casual: Kannst du <b>mal</b> schauen?</li><li><b>bitte</b> + <b>kurz</b> – small request: Könnten Sie mir <b>bitte kurz</b> helfen?</li><li><b>doch</b> – friendly suggestion: Komm <b>doch</b> mit in die Kantine!</li><li><b>eigentlich</b> – polite question: Wer ist <b>eigentlich</b> für den Drucker zuständig?</li></ul>",
      "table": {
        "headers": [
          "Situation",
          "du (Team)",
          "Sie (formell)"
        ],
        "rows": [
          [
            "um Hilfe bitten",
            "Kannst du mir mal helfen?",
            "Könnten Sie mir bitte kurz helfen?"
          ],
          [
            "einladen",
            "Komm doch mit!",
            "Möchten Sie mitkommen?"
          ],
          [
            "nachfragen",
            "Wer macht das eigentlich?",
            "Wer ist dafür eigentlich zuständig?"
          ],
          [
            "sich bedanken",
            "Danke dir!",
            "Vielen Dank, das ist sehr nett von Ihnen."
          ],
          [
            "Bescheid geben",
            "Sag einfach Bescheid.",
            "Geben Sie mir bitte Bescheid."
          ]
        ]
      },
      "examples": [
        {
          "german": "Hallo, ich bin neu hier. Ich heiße Amira und arbeite in der Berechnung.",
          "english": "Hello, I am new here. My name is Amira and I work in calculation."
        },
        {
          "german": "Wir duzen uns hier alle, ich bin Jan.",
          "english": "We all say du here, I am Jan."
        },
        {
          "german": "Kannst du mir mal zeigen, wo der Drucker steht?",
          "english": "Could you show me where the printer is?"
        },
        {
          "german": "Komm doch heute mit in die Kantine!",
          "english": "Why not come to the canteen with us today!"
        },
        {
          "german": "Wer ist eigentlich für die Zugänge zuständig?",
          "english": "Who is actually responsible for the access rights?"
        }
      ],
      "exercises": [
        {
          "sentence": "Kannst du mir ___ helfen? (casual request)",
          "answers": [
            "mal"
          ],
          "hint": "kleines Wort"
        },
        {
          "sentence": "Komm ___ mit in die Kantine! (friendly suggestion)",
          "answers": [
            "doch"
          ],
          "hint": "Vorschlag"
        },
        {
          "sentence": "___ Sie mir bitte kurz helfen? (können, höflich)",
          "answers": [
            "Könnten"
          ],
          "hint": "Konjunktiv II"
        },
        {
          "sentence": "Wer ist ___ für den Drucker zuständig? (polite question)",
          "answers": [
            "eigentlich"
          ],
          "hint": "by the way"
        },
        {
          "sentence": "Wir ___ uns hier alle. (du sagen)",
          "answers": [
            "duzen"
          ],
          "hint": "Verb"
        },
        {
          "sentence": "Sag einfach ___, wenn du Hilfe brauchst.",
          "answers": [
            "Bescheid"
          ],
          "hint": "let me know"
        }
      ]
    },
    "listening": {
      "title": "Der erste Tag",
      "text": "Guten Morgen, Sie müssen Frau Saleh sein. Herzlich willkommen bei uns! Ich bin Jan Berger, ich leite das Team. Wir duzen uns hier übrigens alle, ich bin Jan. Gern, ich bin Amira. Komm, ich zeige dir zuerst dein Büro. Deinen Ausweis bekommst du am Empfang. Den Zugang zum Server richtet unsere IT heute Nachmittag ein. In der ersten Woche hast du jeden Tag eine Stunde Einarbeitung mit Sabine. Um zwölf gehen wir meistens zusammen in die Kantine. Komm doch einfach mit. Und wenn du Fragen hast, sag einfach Bescheid.",
      "questions": [
        {
          "prompt": "Wer ist Jan Berger?",
          "options": [
            "der Teamleiter",
            "ein Praktikant",
            "der Pförtner"
          ],
          "answer": 0
        },
        {
          "prompt": "Wo bekommt Amira ihren Ausweis?",
          "options": [
            "am Empfang",
            "von der IT",
            "in der Kantine"
          ],
          "answer": 0
        },
        {
          "prompt": "Wann bekommt sie den Zugang zum Server?",
          "options": [
            "morgen früh",
            "heute Nachmittag",
            "nächste Woche"
          ],
          "answer": 1
        },
        {
          "prompt": "Wann geht das Team meistens in die Kantine?",
          "options": [
            "um elf",
            "um zwölf",
            "um eins"
          ],
          "answer": 1
        }
      ]
    },
    "reading": {
      "title": "Willkommen im Team!",
      "examPart": "Beruf · Lesen (Informationen am Arbeitsplatz)",
      "textType": "Interne E-Mail",
      "text": "Hallo zusammen, ab Montag verstärkt Amira Saleh unser Team in der Strukturberechnung. Amira hat in Kairo und München studiert und bringt Erfahrung mit Faserverbundwerkstoffen mit. In den ersten zwei Wochen sitzt sie bei Sabine im Raum 2.14, danach zieht sie in das Großraumbüro im dritten Stock. Bitte nehmt euch am Anfang etwas Zeit für ihre Fragen. Am Mittwoch um 15 Uhr gibt es zur Begrüßung Kaffee und Kuchen in der Teeküche. Amira spricht Deutsch und Englisch. In Besprechungen sprechen wir wie immer Deutsch, technische Dokumente schreiben wir auf Englisch. Viele Grüße, Jan",
      "questions": [
        {
          "prompt": "Amira arbeitet ab Montag in der Strukturberechnung.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Amira sitzt von Anfang an im Großraumbüro.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Am Mittwoch gibt es eine Begrüßung mit Kaffee und Kuchen.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Technische Dokumente schreibt das Team auf Deutsch.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib nach deiner ersten Woche eine kurze Nachricht an dein Team im Chat: Bedank dich und stell eine Frage.",
      "points": [
        "Dank für den freundlichen Empfang",
        "was dir besonders gefallen hat",
        "eine Bitte oder Frage an das Team",
        "ein Vorschlag (z. B. Mittagessen)"
      ],
      "wordRange": {
        "min": 50,
        "max": 100
      },
      "checklist": [
        {
          "label": "Anrede an alle (Hallo zusammen / Liebes Team)",
          "pattern": "hallo zusammen|liebes team|hallo ihr|hi zusammen"
        },
        {
          "label": "Dank",
          "pattern": "danke|vielen dank"
        },
        {
          "label": "Modalpartikel (mal, doch, eigentlich)",
          "pattern": "\\b(mal|doch|eigentlich)\\b"
        },
        {
          "label": "du-/ihr-Form (euch, ihr, dir, du)",
          "pattern": "\\b(euch|ihr|dir|du|euer|eure)\\b"
        },
        {
          "label": "Frage (?)",
          "pattern": "\\?"
        }
      ],
      "phrases": [
        "Hallo zusammen,",
        "vielen Dank für den netten Empfang!",
        "Besonders gefallen hat mir …",
        "Kann mir jemand mal zeigen, wie …?",
        "Wollen wir nächste Woche doch mal zusammen …?"
      ],
      "modelText": "Hallo zusammen,\n\nvielen Dank für den netten Empfang in meiner ersten Woche! Besonders gefallen hat mir, dass ihr euch so viel Zeit für meine Fragen genommen habt. Ich habe noch eine Bitte: Kann mir jemand mal zeigen, wie man im Prüflabor Messungen bucht? Und wer ist eigentlich für die Lizenzen der Software zuständig? Wollen wir nächste Woche doch mal zusammen Mittag essen? Ich lade euch zu Kaffee ein.\n\nViele Grüße\nAmira"
    },
    "dialogue": {
      "title": "Smalltalk in der Kantine",
      "situation": "Lunch with new colleagues on the first day.",
      "lines": [
        {
          "speaker": "Sabine",
          "german": "Und, wie war dein {erster} Vormittag?",
          "english": "So, how was your first morning?"
        },
        {
          "speaker": "Amira",
          "german": "Gut, danke! Ich kenne mich nur noch nicht so gut {aus}.",
          "english": "Good, thanks! I just do not know my way around yet."
        },
        {
          "speaker": "Sabine",
          "german": "Das ist normal. Sag einfach {Bescheid}, wenn du etwas brauchst.",
          "english": "That is normal. Just let me know if you need anything."
        },
        {
          "speaker": "Amira",
          "german": "Danke. Wer ist {eigentlich} für die Zugänge zuständig?",
          "english": "Thanks. Who is actually responsible for access rights?"
        },
        {
          "speaker": "Sabine",
          "german": "Die IT im Erdgeschoss. Ich kann dich nachher {mal} hinbringen.",
          "english": "IT on the ground floor. I can take you there later."
        },
        {
          "speaker": "Amira",
          "german": "Super. Und {siezen} wir den Abteilungsleiter?",
          "english": "Great. And do we say Sie to the head of department?"
        },
        {
          "speaker": "Sabine",
          "german": "Ja, Herrn Köhler {siezen} alle. Aber er ist sehr nett.",
          "english": "Yes, everyone says Sie to Mr Köhler. But he is very nice."
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (sich im Team vorstellen)",
      "task": "Stell dich am ersten Tag im Team-Meeting vor (ca. eine Minute) und bitte um Hilfe bei einer Sache.",
      "points": [
        "Name und Aufgabe im Team",
        "woher du kommst und was du vorher gemacht hast",
        "etwas Persönliches (Hobby, Stadt)",
        "eine freundliche Bitte"
      ],
      "phrases": [
        "Hallo zusammen, ich bin …",
        "Ab heute arbeite ich in …",
        "Vorher war ich …",
        "Wenn jemand mal Zeit hat, …"
      ],
      "modelAnswer": "Hallo zusammen, ich bin Amira und ab heute arbeite ich bei euch in der Strukturberechnung. Ich habe in Kairo und München studiert und vorher ein Jahr bei einem Zulieferer in Hamburg gearbeitet. Dort habe ich vor allem Bauteile aus Faserverbund berechnet. In meiner Freizeit gehe ich gern wandern, deshalb gefällt mir München mit den Bergen so gut. Ich kenne mich hier natürlich noch nicht aus. Wenn jemand mal Zeit hat, würde ich mich freuen, wenn er mir das Prüflabor zeigt. Danke für den netten Empfang!"
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Freundliche Bitte unter Kollegen:",
          "options": [
            "Kannst du mir mal helfen?",
            "Hilf mir!",
            "Sie helfen mir."
          ],
          "answer": 0
        },
        {
          "prompt": "„Komm ___ mit!“ (freundlicher Vorschlag)",
          "options": [
            "doch",
            "denn",
            "ja"
          ],
          "answer": 0
        },
        {
          "prompt": "Wer bietet normalerweise das Du an?",
          "options": [
            "die ältere oder ranghöhere Person",
            "die jüngere Person",
            "immer die neue Person"
          ],
          "answer": 0
        },
        {
          "prompt": "Höfliche Sie-Form:",
          "options": [
            "Könnten Sie mir bitte kurz helfen?",
            "Kannst du mal helfen?",
            "Hilf mal!"
          ],
          "answer": 0
        },
        {
          "prompt": "„Sag einfach Bescheid“ bedeutet:",
          "options": [
            "Just let me know.",
            "Say it simply.",
            "Be quiet."
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Im Hörtext: Wer ist für die Einarbeitung zuständig?",
          "options": [
            "Sabine",
            "Jan",
            "die IT"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Lesetext: In welcher Sprache sind die Besprechungen?",
          "options": [
            "Deutsch",
            "Englisch",
            "Arabisch"
          ],
          "answer": 0
        },
        {
          "prompt": "„sich auskennen“ bedeutet:",
          "options": [
            "to know one’s way around",
            "to get dressed",
            "to recognise someone"
          ],
          "answer": 0
        },
        {
          "prompt": "Wo isst man mittags in vielen Firmen?",
          "options": [
            "in der Kantine",
            "im Labor",
            "am Empfang"
          ],
          "answer": 0
        },
        {
          "prompt": "Den Geschäftsführer spricht man meistens an mit …",
          "options": [
            "Sie",
            "du",
            "ihr"
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "beruf-9",
    "level": "beruf",
    "number": 9,
    "title": "Technik im Beruf",
    "theme": "Bauteile, Prüfungen & technische Berichte",
    "grammarTopic": "Prozesse beschreiben: Passiv mit Modalverben und Partizipien",
    "cefr": "B1/B2",
    "grammarFocus": "productive",
    "domain": "Technik",
    "examFocus": "Beruf · Schreiben (technischer Bericht)",
    "checkpoint": false,
    "objectives": [
      "Ich kann einen technischen Ablauf (Berechnung, Prüfung) beschreiben.",
      "Ich kann Passiv mit Modalverben und Partizipien in Berichten verwenden.",
      "Ich kann Ergebnisse und Abweichungen sachlich darstellen."
    ],
    "vocabulary": [
      {
        "word": "das Bauteil",
        "forms": "die Bauteile",
        "english": "component, part",
        "example": "Das Bauteil wird aus Aluminium gefertigt."
      },
      {
        "word": "die Belastung",
        "forms": "die Belastungen",
        "english": "load",
        "example": "Das Bauteil muss diese Belastung aushalten."
      },
      {
        "word": "der Prüfstand",
        "forms": "die Prüfstände",
        "english": "test rig",
        "example": "Der Versuch wird am Prüfstand durchgeführt."
      },
      {
        "word": "die Zeichnung",
        "forms": "die Zeichnungen",
        "english": "technical drawing",
        "example": "Die Maße stehen in der Zeichnung."
      },
      {
        "word": "der Werkstoff",
        "forms": "die Werkstoffe",
        "english": "material",
        "example": "Welcher Werkstoff eignet sich am besten?"
      },
      {
        "word": "die Festigkeit",
        "forms": "",
        "english": "strength (of a material)",
        "example": "Die Festigkeit von Titan ist sehr hoch."
      },
      {
        "word": "die Abweichung",
        "forms": "die Abweichungen",
        "english": "deviation",
        "example": "Die Abweichung liegt innerhalb der Toleranz."
      },
      {
        "word": "die Toleranz",
        "forms": "die Toleranzen",
        "english": "tolerance",
        "example": "Die Toleranz beträgt plus minus ein Zehntel Millimeter."
      },
      {
        "word": "das Lastenheft",
        "forms": "die Lastenhefte",
        "english": "requirements specification",
        "example": "Im Lastenheft stehen alle Anforderungen des Kunden."
      },
      {
        "word": "auslegen",
        "forms": "legt aus – hat ausgelegt",
        "english": "to design, to dimension",
        "example": "Die Halterung wurde für 500 Newton ausgelegt."
      },
      {
        "word": "nachweisen",
        "forms": "weist nach – hat nachgewiesen",
        "english": "to prove, to verify",
        "example": "Die Festigkeit muss rechnerisch nachgewiesen werden."
      },
      {
        "word": "versagen",
        "forms": "versagt – hat versagt",
        "english": "to fail",
        "example": "Bei 800 Newton hat die Probe versagt."
      }
    ],
    "grammar": {
      "explanation": "<p>Technical German focuses on the <b>process</b>, not the person. The tools:</p><ul><li><b>Passiv Präsens</b>: Die Probe <b>wird</b> eingespannt. · <b>Präteritum</b> for finished tests: Die Probe <b>wurde</b> bis zum Bruch belastet.</li><li><b>Passiv mit Modalverb</b> = requirement or possibility: Die Festigkeit <b>muss nachgewiesen werden</b>. · Das Bauteil <b>kann</b> aus Aluminium <b>gefertigt werden</b>. (Modalverb on position 2, at the end: Partizip II + werden)</li><li><b>Partizipien als Adjektive</b> keep reports short: die <b>gemessene</b> Kraft, die <b>zulässige</b> Spannung, das <b>geprüfte</b> Bauteil, die <b>wirkende</b> Last.</li><li><b>Zahlen und Einheiten</b>: 500 Newton, 2 Millimeter, Faktor 1,5 – Komma statt Punkt bei Dezimalzahlen.</li></ul>",
      "table": {
        "headers": [
          "Aktiv",
          "Passiv / Bericht"
        ],
        "rows": [
          [
            "Wir prüfen die Halterung.",
            "Die Halterung wird geprüft."
          ],
          [
            "Wir haben die Probe bis zum Bruch belastet.",
            "Die Probe wurde bis zum Bruch belastet."
          ],
          [
            "Wir müssen die Festigkeit nachweisen.",
            "Die Festigkeit muss nachgewiesen werden."
          ],
          [
            "Man kann das Bauteil aus Aluminium fertigen.",
            "Das Bauteil kann aus Aluminium gefertigt werden."
          ],
          [
            "die Kraft, die wir gemessen haben",
            "die gemessene Kraft"
          ]
        ]
      },
      "examples": [
        {
          "german": "Die Halterung wird mit der Finite-Elemente-Methode berechnet.",
          "english": "The bracket is calculated using the finite element method."
        },
        {
          "german": "Die Probe wurde am Prüfstand bis zum Bruch belastet.",
          "english": "The specimen was loaded to failure on the test rig."
        },
        {
          "german": "Die Festigkeit muss für den doppelten Lastfall nachgewiesen werden.",
          "english": "The strength must be verified for double the load case."
        },
        {
          "german": "Die gemessene Kraft lag zehn Prozent über dem berechneten Wert.",
          "english": "The measured force was ten percent above the calculated value."
        },
        {
          "german": "Die Abweichung kann durch Fertigungstoleranzen erklärt werden.",
          "english": "The deviation can be explained by manufacturing tolerances."
        }
      ],
      "exercises": [
        {
          "sentence": "Die Halterung ___ mit FEM berechnet. (Passiv Präsens)",
          "answers": [
            "wird"
          ],
          "hint": "werden"
        },
        {
          "sentence": "Die Probe ___ bis zum Bruch belastet. (Passiv Präteritum)",
          "answers": [
            "wurde"
          ],
          "hint": "werden → …"
        },
        {
          "sentence": "Die Festigkeit muss nachgewiesen ___.",
          "answers": [
            "werden"
          ],
          "hint": "Modalverb + Partizip II + …"
        },
        {
          "sentence": "Das Bauteil kann aus Titan ___ werden. (fertigen)",
          "answers": [
            "gefertigt"
          ],
          "hint": "Partizip II"
        },
        {
          "sentence": "Die ___ Kraft war höher als erwartet. (messen)",
          "answers": [
            "gemessene"
          ],
          "hint": "die + Partizip II + -e"
        },
        {
          "sentence": "Die Abweichung liegt innerhalb der ___. (tolerance)",
          "answers": [
            "Toleranz"
          ],
          "hint": "die …"
        }
      ]
    },
    "listening": {
      "title": "Besprechung zum Bruchversuch",
      "text": "Kurzer Stand zum Bruchversuch an der neuen Halterung. Die Probe wurde gestern am Prüfstand eingespannt und schrittweise belastet. Laut Berechnung sollte sie bis 900 Newton halten. Tatsächlich hat sie erst bei 1000 Newton versagt. Die gemessene Kraft liegt also gut zehn Prozent über dem berechneten Wert. Das ist für uns ein gutes Ergebnis. Allerdings ist der Riss an einer anderen Stelle entstanden als erwartet. Deshalb muss das Modell noch einmal überprüft werden. Bis Freitag schreibe ich den Prüfbericht. Danach sollten wir entscheiden, ob die Wandstärke reduziert werden kann.",
      "questions": [
        {
          "prompt": "Bis zu welcher Kraft sollte die Probe laut Berechnung halten?",
          "options": [
            "500 Newton",
            "900 Newton",
            "1000 Newton"
          ],
          "answer": 1
        },
        {
          "prompt": "Wann hat die Probe versagt?",
          "options": [
            "bei 900 Newton",
            "bei 1000 Newton",
            "gar nicht"
          ],
          "answer": 1
        },
        {
          "prompt": "Was war überraschend?",
          "options": [
            "die Stelle des Risses",
            "der Werkstoff",
            "die Temperatur"
          ],
          "answer": 0
        },
        {
          "prompt": "Was soll danach entschieden werden?",
          "options": [
            "ob die Wandstärke reduziert werden kann",
            "ob man einen neuen Prüfstand kauft",
            "wer den Bericht schreibt"
          ],
          "answer": 0
        }
      ]
    },
    "reading": {
      "title": "Prüfbericht – Zusammenfassung",
      "examPart": "Beruf · Lesen (technischer Bericht)",
      "textType": "Prüfbericht",
      "text": "Ziel des Versuchs war der Nachweis der statischen Festigkeit einer Halterung aus Aluminium für die Kabinenverkleidung. Die Halterung wurde nach dem Lastenheft für eine Last von 500 Newton ausgelegt, mit einem Sicherheitsfaktor von 1,5. Insgesamt wurden drei Proben geprüft. Die Proben wurden in einer Vorrichtung eingespannt und kraftgesteuert bis zum Bruch belastet. Alle drei Proben haben die geforderte Last von 750 Newton ohne bleibende Verformung ertragen. Die mittlere Bruchlast lag bei 1010 Newton. Die gemessenen Dehnungen stimmen gut mit der Simulation überein; die größte Abweichung beträgt acht Prozent. Die Festigkeit gilt damit als nachgewiesen.",
      "questions": [
        {
          "prompt": "Wie viele Proben wurden geprüft?",
          "options": [
            "eine",
            "drei",
            "fünf"
          ],
          "answer": 1
        },
        {
          "prompt": "Welche Last mussten die Proben mindestens ertragen?",
          "options": [
            "500 Newton",
            "750 Newton",
            "1010 Newton"
          ],
          "answer": 1
        },
        {
          "prompt": "Wie groß war die größte Abweichung zur Simulation?",
          "options": [
            "1,5 Prozent",
            "acht Prozent",
            "zehn Prozent"
          ],
          "answer": 1
        },
        {
          "prompt": "Was ist das Ergebnis?",
          "options": [
            "Die Festigkeit ist nachgewiesen.",
            "Die Halterung muss neu konstruiert werden.",
            "Der Versuch muss wiederholt werden."
          ],
          "answer": 0
        }
      ]
    },
    "writing": {
      "task": "Schreib eine kurze Zusammenfassung für einen Prüfbericht oder eine Berechnung aus deinem Fachgebiet (Ziel, Vorgehen, Ergebnis).",
      "points": [
        "Ziel der Untersuchung",
        "Vorgehen (Passiv)",
        "Ergebnis mit Zahlen",
        "Bewertung und nächster Schritt"
      ],
      "wordRange": {
        "min": 80,
        "max": 140
      },
      "checklist": [
        {
          "label": "Ziel",
          "pattern": "ziel"
        },
        {
          "label": "Passiv (wird / wurde / wurden + Partizip II)",
          "pattern": "\\b(wird|wurde|wurden|werden)\\b"
        },
        {
          "label": "Passiv mit Modalverb (muss/kann … werden)",
          "pattern": "\\b(muss|müssen|kann|können|soll|sollte|sollten)\\b[^.]*\\bwerden\\b"
        },
        {
          "label": "Zahl mit Einheit",
          "pattern": "\\d+\\s*(newton|n|mm|millimeter|prozent|%|mpa|kn|grad)"
        },
        {
          "label": "Partizip als Adjektiv (gemessene, berechnete …)",
          "pattern": "\\b(gemessen|berechnet|geprüft|gefordert|zulässig)e[nmrs]?\\b"
        }
      ],
      "phrases": [
        "Ziel der Untersuchung war …",
        "Das Bauteil wurde … berechnet / geprüft.",
        "Die gemessene … lag bei …",
        "Die Abweichung beträgt …",
        "Im nächsten Schritt muss … werden."
      ],
      "modelText": "Ziel der Untersuchung war die Auslegung einer Halterung aus Aluminium für eine Last von 500 Newton. Das Bauteil wurde zuerst mit der Finite-Elemente-Methode berechnet. Anschließend wurden zwei Proben am Prüfstand bis zum Bruch belastet. Die gemessene Bruchlast lag bei 980 Newton und damit etwa sechs Prozent über dem berechneten Wert. Die berechnete Spannung an der kritischen Stelle bleibt unter der zulässigen Spannung. Die Festigkeit ist damit nachgewiesen. Im nächsten Schritt muss geprüft werden, ob die Wandstärke um 0,5 mm reduziert werden kann, um Gewicht zu sparen."
    },
    "dialogue": {
      "title": "Abstimmung mit der Konstruktion",
      "situation": "An analysis engineer and a design engineer discuss a part.",
      "lines": [
        {
          "speaker": "Lukas",
          "german": "Hast du die neue {Zeichnung} schon gesehen?",
          "english": "Have you already seen the new drawing?"
        },
        {
          "speaker": "Amira",
          "german": "Ja. Die Halterung wurde für 500 Newton {ausgelegt}, richtig?",
          "english": "Yes. The bracket was designed for 500 newtons, right?"
        },
        {
          "speaker": "Lukas",
          "german": "Genau. Kann die Wandstärke noch {reduziert} werden?",
          "english": "Exactly. Can the wall thickness still be reduced?"
        },
        {
          "speaker": "Amira",
          "german": "Vielleicht. Aber erst muss die Festigkeit {nachgewiesen} werden.",
          "english": "Maybe. But first the strength must be verified."
        },
        {
          "speaker": "Lukas",
          "german": "Und welcher {Werkstoff} ist im Moment geplant?",
          "english": "And which material is currently planned?"
        },
        {
          "speaker": "Amira",
          "german": "Aluminium. Die {gemessenen} Werte aus dem Versuch sehen gut aus.",
          "english": "Aluminium. The measured values from the test look good."
        },
        {
          "speaker": "Lukas",
          "german": "Super. Liegt die Abweichung innerhalb der {Toleranz}?",
          "english": "Great. Is the deviation within the tolerance?"
        },
        {
          "speaker": "Amira",
          "german": "Ja, sie beträgt nur acht {Prozent}.",
          "english": "Yes, it is only eight percent."
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (Fachgespräch)",
      "task": "Erkläre im Vorstellungsgespräch ein technisches Projekt aus deinem Studium oder Praktikum: Was wurde gemacht und was war das Ergebnis?",
      "points": [
        "Ziel des Projekts",
        "Vorgehen (Passiv oder ich-Form)",
        "Ergebnis",
        "was du gelernt hast"
      ],
      "phrases": [
        "In meinem Projekt ging es um …",
        "Zuerst wurde … berechnet, danach …",
        "Das Ergebnis war, dass …",
        "Dabei habe ich gelernt, …"
      ],
      "modelAnswer": "In meiner Masterarbeit ging es um das Versagen von Bauteilen aus Faserverbund unter Druck. Zuerst wurden verschiedene Lagenaufbauten mit FEM simuliert. Danach wurden sechs Proben im Labor geprüft, und die gemessenen Werte wurden mit der Simulation verglichen. Das Ergebnis war, dass das Modell die Bruchlast mit einer Abweichung von etwa zehn Prozent vorhersagen konnte. Dabei habe ich gelernt, wie wichtig gute Randbedingungen im Modell sind und wie man Versuche sorgfältig plant."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "Passiv: „Wir prüfen das Bauteil.“ →",
          "options": [
            "Das Bauteil wird geprüft.",
            "Das Bauteil prüft.",
            "Das Bauteil hat geprüft."
          ],
          "answer": 0
        },
        {
          "prompt": "„Die Festigkeit muss nachgewiesen ___.“",
          "options": [
            "werden",
            "worden",
            "wird"
          ],
          "answer": 0
        },
        {
          "prompt": "Passiv Präteritum: „Die Probe ___ belastet.“",
          "options": [
            "wurde",
            "wird",
            "war"
          ],
          "answer": 0
        },
        {
          "prompt": "„die Kraft, die gemessen wurde“ =",
          "options": [
            "die gemessene Kraft",
            "die messende Kraft",
            "die gemessen Kraft"
          ],
          "answer": 0
        },
        {
          "prompt": "Wie schreibt man eineinhalb als Dezimalzahl auf Deutsch?",
          "options": [
            "1,5",
            "1.5",
            "1;5"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was ist ein „Prüfstand“?",
          "options": [
            "test rig",
            "test result",
            "test person"
          ],
          "answer": 0
        },
        {
          "prompt": "Was steht im „Lastenheft“?",
          "options": [
            "die Anforderungen des Kunden",
            "die Gehälter",
            "die Urlaubstage"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Hörtext: Warum muss das Modell überprüft werden?",
          "options": [
            "Der Riss war an einer anderen Stelle.",
            "Die Probe hat zu früh versagt.",
            "Der Prüfstand war kaputt."
          ],
          "answer": 0
        },
        {
          "prompt": "„versagen“ bedeutet bei einem Bauteil:",
          "options": [
            "to fail",
            "to refuse",
            "to be delivered"
          ],
          "answer": 0
        },
        {
          "prompt": "Welcher Satz passt in einen Bericht?",
          "options": [
            "Die Probe wurde bis zum Bruch belastet.",
            "Ich habe die Probe kaputt gemacht.",
            "Die Probe ist super."
          ],
          "answer": 0
        }
      ]
    }
  },
  {
    "id": "beruf-10",
    "level": "beruf",
    "number": 10,
    "title": "Meetings und Projekt-E-Mails",
    "theme": "Besprechungen, Termine & Status-Updates",
    "grammarTopic": "Im Projekt kommunizieren: falls, sodass, damit und Terminangaben",
    "cefr": "B1",
    "grammarFocus": "productive",
    "domain": "Arbeit und Beruf",
    "examFocus": "Beruf · Schreiben (Projekt-E-Mail)",
    "checkpoint": true,
    "objectives": [
      "Ich kann in einer Besprechung den Stand meiner Arbeit berichten.",
      "Ich kann Termine vorschlagen, verschieben und bestätigen.",
      "Ich kann eine klare Projekt-E-Mail mit Bedingungen und Zielen schreiben."
    ],
    "vocabulary": [
      {
        "word": "der Termin",
        "forms": "die Termine",
        "english": "appointment, deadline",
        "example": "Der Termin für die Abgabe ist Freitag."
      },
      {
        "word": "die Frist",
        "forms": "die Fristen",
        "english": "deadline",
        "example": "Wir schaffen die Frist nur mit Überstunden."
      },
      {
        "word": "der Stand",
        "forms": "",
        "english": "status, current state",
        "example": "Kannst du kurz den aktuellen Stand berichten?"
      },
      {
        "word": "die Tagesordnung",
        "forms": "die Tagesordnungen",
        "english": "agenda",
        "example": "Auf der Tagesordnung stehen drei Punkte."
      },
      {
        "word": "das Protokoll",
        "forms": "die Protokolle",
        "english": "minutes",
        "example": "Wer schreibt heute das Protokoll?"
      },
      {
        "word": "verschieben",
        "forms": "verschiebt – hat verschoben",
        "english": "to postpone, to move",
        "example": "Können wir das Meeting auf Donnerstag verschieben?"
      },
      {
        "word": "abstimmen",
        "forms": "stimmt ab – hat abgestimmt",
        "english": "to coordinate",
        "example": "Das stimme ich noch mit der Konstruktion ab."
      },
      {
        "word": "die Verzögerung",
        "forms": "die Verzögerungen",
        "english": "delay",
        "example": "Es gibt eine Verzögerung bei der Lieferung."
      },
      {
        "word": "der Meilenstein",
        "forms": "die Meilensteine",
        "english": "milestone",
        "example": "Der nächste Meilenstein ist der Prototyp im Mai."
      },
      {
        "word": "zuständig",
        "forms": "",
        "english": "responsible",
        "example": "Wer ist für die Bestellung zuständig?"
      },
      {
        "word": "die Rückmeldung",
        "forms": "die Rückmeldungen",
        "english": "feedback, reply",
        "example": "Ich brauche bis Mittwoch eine Rückmeldung."
      },
      {
        "word": "erledigen",
        "forms": "erledigt – hat erledigt",
        "english": "to get done",
        "example": "Die Berechnung ist schon erledigt."
      }
    ],
    "grammar": {
      "explanation": "<p>Project communication needs clear <b>conditions, goals and results</b>:</p><ul><li><b>falls</b> (= wenn, for a possible case; verb at the end): <b>Falls</b> die Teile nicht rechtzeitig kommen, verschieben wir den Versuch.</li><li><b>damit</b> (goal, different subjects) / <b>um … zu</b> (same subject): Ich schicke dir die Daten heute, <b>damit</b> du morgen anfangen kannst.</li><li><b>sodass</b> (result; verb at the end): Die Lieferung kam zu spät, <b>sodass</b> wir den Termin verschieben mussten.</li><li><b>Termine</b>: am Montag, um 10 Uhr, bis Freitag (deadline), ab nächster Woche, in KW 12 (Kalenderwoche), Anfang/Mitte/Ende Mai.</li></ul><p>A short status update has three parts: <b>erledigt</b> – <b>offen</b> – <b>Problem / nächster Schritt</b>.</p>",
      "table": {
        "headers": [
          "Konnektor",
          "Funktion",
          "Beispiel"
        ],
        "rows": [
          [
            "falls",
            "Bedingung",
            "Falls du Fragen hast, ruf mich an."
          ],
          [
            "damit",
            "Ziel (andere Person)",
            "Ich schicke es heute, damit du anfangen kannst."
          ],
          [
            "um … zu",
            "Ziel (gleiche Person)",
            "Ich bleibe länger, um den Bericht fertig zu machen."
          ],
          [
            "sodass",
            "Folge",
            "Die Teile kamen spät, sodass wir verschieben mussten."
          ],
          [
            "bis",
            "Frist",
            "Bitte gib mir bis Mittwoch Rückmeldung."
          ]
        ]
      },
      "examples": [
        {
          "german": "Falls die Teile bis Montag nicht da sind, verschieben wir den Versuch.",
          "english": "If the parts are not here by Monday, we will postpone the test."
        },
        {
          "german": "Ich schicke dir die Messdaten heute, damit du morgen mit der Auswertung beginnen kannst.",
          "english": "I will send you the data today so that you can start the evaluation tomorrow."
        },
        {
          "german": "Die Lieferung hatte eine Woche Verzögerung, sodass wir den Meilenstein verschieben müssen.",
          "english": "The delivery was a week late, so we have to move the milestone."
        },
        {
          "german": "Erledigt ist die Berechnung, offen ist noch der Bericht.",
          "english": "The calculation is done, the report is still open."
        },
        {
          "german": "Könnten wir das Meeting auf Donnerstag um 14 Uhr verschieben?",
          "english": "Could we move the meeting to Thursday at 2 pm?"
        }
      ],
      "exercises": [
        {
          "sentence": "___ du Fragen hast, ruf mich einfach an. (condition)",
          "answers": [
            "Falls",
            "falls",
            "Wenn",
            "wenn"
          ],
          "hint": "possible case"
        },
        {
          "sentence": "Ich schicke dir die Daten, ___ du anfangen kannst. (goal, other person)",
          "answers": [
            "damit"
          ],
          "hint": "nicht um … zu"
        },
        {
          "sentence": "Ich bleibe heute länger, ___ den Bericht fertig zu machen.",
          "answers": [
            "um"
          ],
          "hint": "um … zu"
        },
        {
          "sentence": "Die Teile kamen zu spät, ___ wir den Termin verschieben mussten. (result)",
          "answers": [
            "sodass",
            "so dass"
          ],
          "hint": "Folge"
        },
        {
          "sentence": "Bitte gib mir ___ Mittwoch Rückmeldung. (deadline)",
          "answers": [
            "bis"
          ],
          "hint": "Frist"
        },
        {
          "sentence": "Können wir das Meeting auf Donnerstag ___? (move)",
          "answers": [
            "verschieben"
          ],
          "hint": "Termin ändern"
        }
      ]
    },
    "listening": {
      "title": "Wöchentliche Projektbesprechung",
      "text": "Guten Morgen zusammen, wir haben heute drei Punkte auf der Tagesordnung. Amira, kannst du bitte kurz den Stand der Berechnung berichten? Gern. Die Berechnung der Halterung ist erledigt, die Festigkeit ist nachgewiesen. Offen ist noch der Bericht, den schicke ich bis Freitag. Leider gibt es ein Problem mit dem Prüfstand. Die neuen Sensoren kommen erst in KW 14, sodass wir den Versuch um eine Woche verschieben müssen. Falls der Lieferant noch später liefert, sprechen wir mit dem Kunden. Danke, Amira. Lukas, stimmst du dich bitte mit dem Einkauf ab, damit wir bis Mittwoch eine Rückmeldung haben?",
      "questions": [
        {
          "prompt": "Was ist bei Amira schon erledigt?",
          "options": [
            "der Bericht",
            "die Berechnung",
            "der Versuch"
          ],
          "answer": 1
        },
        {
          "prompt": "Bis wann schickt sie den Bericht?",
          "options": [
            "bis Mittwoch",
            "bis Freitag",
            "in KW 14"
          ],
          "answer": 1
        },
        {
          "prompt": "Warum wird der Versuch verschoben?",
          "options": [
            "Die Sensoren kommen später.",
            "Amira ist krank.",
            "Der Kunde will es so."
          ],
          "answer": 0
        },
        {
          "prompt": "Was soll Lukas tun?",
          "options": [
            "sich mit dem Einkauf abstimmen",
            "den Bericht schreiben",
            "den Kunden anrufen"
          ],
          "answer": 0
        }
      ]
    },
    "reading": {
      "title": "Protokoll der Projektbesprechung",
      "examPart": "Beruf · Lesen (Protokoll)",
      "textType": "Protokoll",
      "text": "Teilnehmende: Jan Berger, Amira Saleh, Lukas Brandt, Sabine Ott. Punkt 1, Berechnung: Die Festigkeit der Halterung ist nachgewiesen. Den Bericht verschickt Amira bis Freitag an den Kunden. Punkt 2, Versuch: Die Sensoren werden erst in Kalenderwoche 14 geliefert. Der Versuch wird deshalb um eine Woche verschoben. Lukas klärt mit dem Einkauf bis Mittwoch, ob eine schnellere Lieferung möglich ist. Punkt 3, Sonstiges: Sabine ist ab Montag zwei Wochen im Urlaub. Ihre Aufgaben im Labor übernimmt in dieser Zeit Lukas. Das nächste Meeting findet wegen des Feiertags am Dienstag statt, nicht am Montag. Protokoll: Sabine Ott.",
      "questions": [
        {
          "prompt": "Amira schickt den Bericht bis Freitag an den Kunden.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Die Sensoren kommen in Kalenderwoche 12.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        },
        {
          "prompt": "Lukas übernimmt Sabines Aufgaben im Labor.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 0
        },
        {
          "prompt": "Das nächste Meeting ist wie immer am Montag.",
          "options": [
            "Richtig",
            "Falsch"
          ],
          "answer": 1
        }
      ]
    },
    "writing": {
      "task": "Schreib eine Status-E-Mail an dein Projektteam: Was ist erledigt, was ist offen, welches Problem gibt es, und was schlägst du vor?",
      "points": [
        "Was ist erledigt?",
        "Was ist noch offen und bis wann?",
        "ein Problem und die Folge (sodass)",
        "ein Vorschlag mit falls oder damit"
      ],
      "wordRange": {
        "min": 90,
        "max": 150
      },
      "checklist": [
        {
          "label": "Anrede an das Team",
          "pattern": "hallo zusammen|liebes team|liebe kolleg"
        },
        {
          "label": "erledigt / offen",
          "pattern": "erledigt|abgeschlossen|fertig"
        },
        {
          "label": "Frist mit bis",
          "pattern": "\\bbis\\b"
        },
        {
          "label": "sodass",
          "pattern": "\\bso ?dass\\b"
        },
        {
          "label": "falls oder damit",
          "pattern": "\\b(falls|damit)\\b"
        },
        {
          "label": "Bitte um Rückmeldung",
          "pattern": "rückmeldung|melde|gebt mir bescheid|gebt bescheid"
        }
      ],
      "phrases": [
        "Hallo zusammen, hier ein kurzer Stand zu …",
        "Erledigt ist …",
        "Offen ist noch …, das schicke ich bis …",
        "Leider …, sodass …",
        "Falls …, schlage ich vor, …"
      ],
      "modelText": "Hallo zusammen,\n\nhier ein kurzer Stand zur Halterung für die Kabine. Erledigt ist die Berechnung, die Festigkeit ist nachgewiesen. Offen ist noch der Bericht, den schicke ich euch bis Freitag. Leider kommen die neuen Sensoren erst in KW 14, sodass wir den Versuch um eine Woche verschieben müssen. Falls der Lieferant noch später liefert, schlage ich vor, die alten Sensoren aus dem Labor zu verwenden. Ich habe sie gestern geprüft, sie funktionieren noch. Bitte gebt mir bis Mittwoch eine Rückmeldung, damit ich den Prüfstand rechtzeitig reservieren kann.\n\nViele Grüße\nAmira"
    },
    "dialogue": {
      "title": "Ein Meeting verschieben",
      "situation": "Two colleagues reschedule a meeting.",
      "lines": [
        {
          "speaker": "Lukas",
          "german": "Amira, hast du kurz Zeit? Es geht um das {Meeting} am Montag.",
          "english": "Amira, do you have a moment? It is about the meeting on Monday."
        },
        {
          "speaker": "Amira",
          "german": "Klar. Gibt es ein {Problem}?",
          "english": "Sure. Is there a problem?"
        },
        {
          "speaker": "Lukas",
          "german": "Montag ist ein Feiertag. Können wir es auf Dienstag {verschieben}?",
          "english": "Monday is a public holiday. Can we move it to Tuesday?"
        },
        {
          "speaker": "Amira",
          "german": "Ja, aber erst ab zehn, {falls} das geht.",
          "english": "Yes, but only from ten, if that works."
        },
        {
          "speaker": "Lukas",
          "german": "Zehn Uhr passt. Ich schicke eine neue Einladung, {damit} alle Bescheid wissen.",
          "english": "Ten o’clock works. I will send a new invitation so that everyone knows."
        },
        {
          "speaker": "Amira",
          "german": "Super. Wer schreibt diesmal das {Protokoll}?",
          "english": "Great. Who is writing the minutes this time?"
        },
        {
          "speaker": "Lukas",
          "german": "Ich. Und bring bitte den {Stand} vom Versuch mit.",
          "english": "Me. And please bring the status of the test."
        }
      ]
    },
    "speaking": {
      "examPart": "Beruf · Sprechen (Status im Meeting)",
      "task": "Berichte im wöchentlichen Meeting den Stand deiner Arbeit (ca. eine Minute).",
      "points": [
        "was erledigt ist",
        "was offen ist und bis wann",
        "ein Problem und seine Folge",
        "wobei du Hilfe brauchst"
      ],
      "phrases": [
        "Kurz zum Stand: …",
        "Erledigt ist …",
        "Offen ist noch …, das mache ich bis …",
        "Leider …, sodass …",
        "Dafür bräuchte ich Unterstützung von …"
      ],
      "modelAnswer": "Kurz zum Stand bei mir: Erledigt ist die Berechnung der neuen Halterung, die Festigkeit ist nachgewiesen. Offen ist noch der Prüfbericht, den schicke ich bis Freitag an den Kunden. Leider kommen die Sensoren für den Versuch erst in Kalenderwoche 14, sodass wir den Versuch um eine Woche verschieben müssen. Falls die Lieferung noch später kommt, könnten wir die alten Sensoren aus dem Labor nehmen. Dafür bräuchte ich aber Unterstützung von Lukas, damit wir sie rechtzeitig kalibrieren."
    },
    "quizzes": {
      "grammar": [
        {
          "prompt": "„___ du Fragen hast, ruf mich an.“",
          "options": [
            "Falls",
            "Damit",
            "Sodass"
          ],
          "answer": 0
        },
        {
          "prompt": "„Ich schicke dir die Daten, ___ du anfangen kannst.“",
          "options": [
            "damit",
            "um",
            "sodass"
          ],
          "answer": 0
        },
        {
          "prompt": "„Die Teile kamen spät, ___ wir verschieben mussten.“",
          "options": [
            "sodass",
            "damit",
            "falls"
          ],
          "answer": 0
        },
        {
          "prompt": "„Ich bleibe länger, ___ den Bericht fertig zu machen.“",
          "options": [
            "um",
            "damit",
            "falls"
          ],
          "answer": 0
        },
        {
          "prompt": "Frist: „Bitte antworte ___ Mittwoch.“",
          "options": [
            "bis",
            "seit",
            "vor"
          ],
          "answer": 0
        }
      ],
      "mixed": [
        {
          "prompt": "Was ist ein „Protokoll“ im Meeting?",
          "options": [
            "die schriftlichen Ergebnisse",
            "die Einladung",
            "der Raum"
          ],
          "answer": 0
        },
        {
          "prompt": "„KW 14“ bedeutet:",
          "options": [
            "Kalenderwoche 14",
            "Kilowatt 14",
            "Kapitel 14"
          ],
          "answer": 0
        },
        {
          "prompt": "Im Lesetext: Warum ist das Meeting am Dienstag?",
          "options": [
            "wegen eines Feiertags",
            "wegen Urlaub",
            "wegen der Sensoren"
          ],
          "answer": 0
        },
        {
          "prompt": "Was ist ein „Meilenstein“ im Projekt?",
          "options": [
            "ein wichtiges Zwischenziel",
            "ein Stein am Weg",
            "ein Fehler"
          ],
          "answer": 0
        },
        {
          "prompt": "Status-Update: Was gehört NICHT hinein?",
          "options": [
            "private Urlaubsfotos",
            "was erledigt ist",
            "was offen ist"
          ],
          "answer": 0
        }
      ]
    }
  }
];
