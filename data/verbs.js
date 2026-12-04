/**
 * Strong, mixed and irregular verbs for A2–B1 (Goethe word lists), with the forms
 * learners need: 3rd person present (only where the stem changes), Präteritum and
 * Perfekt (3rd person singular). Alternatives are separated by " / "; southern
 * German "ist" with stehen/sitzen/liegen/hängen is accepted.
 *
 * Format per line: infinitive | present (er/sie/es) | Präteritum | Perfekt | English | level
 */
const RAW = `
sein | ist | war | ist gewesen | to be | A2
haben | hat | hatte | hat gehabt | to have | A2
werden | wird | wurde | ist geworden | to become | A2
können | kann | konnte | hat gekonnt | can, to be able to | A2
müssen | muss | musste | hat gemusst | must, to have to | A2
dürfen | darf | durfte | hat gedurft | may, to be allowed to | A2
wollen | will | wollte | hat gewollt | to want | A2
sollen |  | sollte | hat gesollt | should, to be supposed to | A2
mögen | mag | mochte | hat gemocht | to like | A2
wissen | weiß | wusste | hat gewusst | to know (a fact) | A2
gehen |  | ging | ist gegangen | to go | A2
kommen |  | kam | ist gekommen | to come | A2
fahren | fährt | fuhr | ist gefahren / hat gefahren | to drive, to travel | A2
fliegen |  | flog | ist geflogen | to fly | A2
laufen | läuft | lief | ist gelaufen | to run, to walk | A2
bleiben |  | blieb | ist geblieben | to stay | A2
steigen |  | stieg | ist gestiegen | to climb, to rise | A2
fallen | fällt | fiel | ist gefallen | to fall | A2
sehen | sieht | sah | hat gesehen | to see | A2
geben | gibt | gab | hat gegeben | to give | A2
nehmen | nimmt | nahm | hat genommen | to take | A2
essen | isst | aß | hat gegessen | to eat | A2
trinken |  | trank | hat getrunken | to drink | A2
sprechen | spricht | sprach | hat gesprochen | to speak | A2
lesen | liest | las | hat gelesen | to read | A2
schreiben |  | schrieb | hat geschrieben | to write | A2
finden |  | fand | hat gefunden | to find | A2
schlafen | schläft | schlief | hat geschlafen | to sleep | A2
helfen | hilft | half | hat geholfen | to help | A2
treffen | trifft | traf | hat getroffen | to meet | A2
tragen | trägt | trug | hat getragen | to carry, to wear | A2
waschen | wäscht | wusch | hat gewaschen | to wash | A2
vergessen | vergisst | vergaß | hat vergessen | to forget | A2
verlieren |  | verlor | hat verloren | to lose | A2
beginnen |  | begann | hat begonnen | to begin | A2
bringen |  | brachte | hat gebracht | to bring | A2
denken |  | dachte | hat gedacht | to think | A2
kennen |  | kannte | hat gekannt | to know (be familiar with) | A2
nennen |  | nannte | hat genannt | to name, to call | A2
rennen |  | rannte | ist gerannt | to run | A2
stehen |  | stand | hat gestanden / ist gestanden | to stand | A2
sitzen |  | saß | hat gesessen / ist gesessen | to sit | A2
liegen |  | lag | hat gelegen / ist gelegen | to lie (be lying) | A2
singen |  | sang | hat gesungen | to sing | A2
schwimmen |  | schwamm | ist geschwommen / hat geschwommen | to swim | A2
heißen |  | hieß | hat geheißen | to be called | A2
rufen |  | rief | hat gerufen | to call | A2
schließen |  | schloss | hat geschlossen | to close | A2
gewinnen |  | gewann | hat gewonnen | to win | A2
verstehen |  | verstand | hat verstanden | to understand | A2
bekommen |  | bekam | hat bekommen | to get, to receive | A2
gefallen | gefällt | gefiel | hat gefallen | to please, to be liked | A2
halten | hält | hielt | hat gehalten | to hold, to stop | A2
lassen | lässt | ließ | hat gelassen | to let, to leave | A2
sterben | stirbt | starb | ist gestorben | to die | A2
ziehen |  | zog | hat gezogen / ist gezogen | to pull, to move | A2
umziehen |  | zog um | ist umgezogen | to move (house) | A2
aufstehen |  | stand auf | ist aufgestanden | to get up | A2
anfangen | fängt an | fing an | hat angefangen | to start | A2
anrufen |  | rief an | hat angerufen | to phone | A2
einladen | lädt ein | lud ein | hat eingeladen | to invite | A2
einsteigen |  | stieg ein | ist eingestiegen | to get in, to board | A2
aussteigen |  | stieg aus | ist ausgestiegen | to get off | A2
umsteigen |  | stieg um | ist umgestiegen | to change (trains) | A2
ankommen |  | kam an | ist angekommen | to arrive | A2
abfahren | fährt ab | fuhr ab | ist abgefahren | to depart | A2
mitnehmen | nimmt mit | nahm mit | hat mitgenommen | to take along | A2
fernsehen | sieht fern | sah fern | hat ferngesehen | to watch TV | A2
aussehen | sieht aus | sah aus | hat ausgesehen | to look (appear) | A2
backen | backt / bäckt | backte | hat gebacken | to bake | A2
braten | brät | briet | hat gebraten | to fry, to roast | A2
schneiden |  | schnitt | hat geschnitten | to cut | A2
bitten |  | bat | hat gebeten | to ask (for) | A2
empfehlen | empfiehlt | empfahl | hat empfohlen | to recommend | A2
brechen | bricht | brach | hat gebrochen | to break | A2
werfen | wirft | warf | hat geworfen | to throw | A2
springen |  | sprang | ist gesprungen | to jump | A2
frieren |  | fror | hat gefroren | to be cold, to freeze | A2
streiten |  | stritt | hat gestritten | to argue | A2
lügen |  | log | hat gelogen | to lie (tell lies) | A2
riechen |  | roch | hat gerochen | to smell | A2
leihen |  | lieh | hat geliehen | to lend, to borrow | A2
teilnehmen | nimmt teil | nahm teil | hat teilgenommen | to take part | A2
stattfinden |  | fand statt | hat stattgefunden | to take place | A2
herunterladen | lädt herunter | lud herunter | hat heruntergeladen | to download | A2
nachdenken |  | dachte nach | hat nachgedacht | to think about, to reflect | A2
anbieten |  | bot an | hat angeboten | to offer | A2
bieten |  | bot | hat geboten | to offer, to provide | B1
verbieten |  | verbot | hat verboten | to forbid | B1
fliehen |  | floh | ist geflohen | to flee | B1
genießen |  | genoss | hat genossen | to enjoy | B1
gießen |  | goss | hat gegossen | to water, to pour | B1
schießen |  | schoss | hat geschossen | to shoot | B1
schieben |  | schob | hat geschoben | to push | B1
verschieben |  | verschob | hat verschoben | to postpone | B1
wiegen |  | wog | hat gewogen | to weigh | B1
binden |  | band | hat gebunden | to tie, to bind | B1
verbinden |  | verband | hat verbunden | to connect | B1
verschwinden |  | verschwand | ist verschwunden | to disappear | B1
zwingen |  | zwang | hat gezwungen | to force | B1
stehlen | stiehlt | stahl | hat gestohlen | to steal | B1
befehlen | befiehlt | befahl | hat befohlen | to command | B1
erschrecken | erschrickt | erschrak | ist erschrocken | to be startled | B1
sich bewerben | bewirbt sich | bewarb sich | hat sich beworben | to apply (for a job) | B1
messen | misst | maß | hat gemessen | to measure | B1
geschehen | geschieht | geschah | ist geschehen | to happen | B1
treten | tritt | trat | ist getreten / hat getreten | to step, to kick | B1
erfahren | erfährt | erfuhr | hat erfahren | to find out, to experience | B1
schlagen | schlägt | schlug | hat geschlagen | to hit, to beat | B1
vorschlagen | schlägt vor | schlug vor | hat vorgeschlagen | to suggest | B1
wachsen | wächst | wuchs | ist gewachsen | to grow | B1
laden | lädt | lud | hat geladen | to load, to charge | B1
stoßen | stößt | stieß | hat gestoßen | to push, to bump | B1
raten | rät | riet | hat geraten | to advise, to guess | B1
verlassen | verlässt | verließ | hat verlassen | to leave | B1
entscheiden |  | entschied | hat entschieden | to decide | B1
scheinen |  | schien | hat geschienen | to shine, to seem | B1
schreien |  | schrie | hat geschrien | to scream | B1
schweigen |  | schwieg | hat geschwiegen | to be silent | B1
beweisen |  | bewies | hat bewiesen | to prove | B1
vermeiden |  | vermied | hat vermieden | to avoid | B1
unterschreiben |  | unterschrieb | hat unterschrieben | to sign | B1
beschreiben |  | beschrieb | hat beschrieben | to describe | B1
gelingen |  | gelang | ist gelungen | to succeed (es gelingt mir) | B1
betragen | beträgt | betrug | hat betragen | to amount to | B1
enthalten | enthält | enthielt | hat enthalten | to contain | B1
erhalten | erhält | erhielt | hat erhalten | to receive | B1
sich unterhalten | unterhält sich | unterhielt sich | hat sich unterhalten | to talk, to chat | B1
verbringen |  | verbrachte | hat verbracht | to spend (time) | B1
bestehen |  | bestand | hat bestanden | to pass (an exam), to consist | B1
entstehen |  | entstand | ist entstanden | to arise, to be created | B1
gelten | gilt | galt | hat gegolten | to be valid, to apply | B1
hängen |  | hing | hat gehangen / ist gehangen | to hang (be hanging) | B1
sinken |  | sank | ist gesunken | to sink, to fall | B1
fließen |  | floss | ist geflossen | to flow | B1
schmelzen | schmilzt | schmolz | ist geschmolzen | to melt | B1
biegen |  | bog | hat gebogen | to bend | B1
annehmen | nimmt an | nahm an | hat angenommen | to accept, to assume | B1
übernehmen | übernimmt | übernahm | hat übernommen | to take over | B1
unternehmen | unternimmt | unternahm | hat unternommen | to undertake | B1
abnehmen | nimmt ab | nahm ab | hat abgenommen | to lose weight, to decrease | B1
abschließen |  | schloss ab | hat abgeschlossen | to complete, to lock | B1
vergleichen |  | verglich | hat verglichen | to compare | B1
erscheinen |  | erschien | ist erschienen | to appear, to be published | B1
besitzen |  | besaß | hat besessen | to own | B1
widersprechen | widerspricht | widersprach | hat widersprochen | to contradict | B1
leiden |  | litt | hat gelitten | to suffer | B1
greifen |  | griff | hat gegriffen | to grab | B1
senden |  | sandte / sendete | hat gesandt / hat gesendet | to send | B1
`;

export const VERBS = RAW.trim().split('\n').map((line) => {
  const [infinitive, present, past, perfect, english, level] = line.split('|').map((part) => part.trim());
  return { infinitive, present, past, perfect, english, level };
});

export const getVerb = (infinitive) => VERBS.find((verb) => verb.infinitive === infinitive) ?? null;
