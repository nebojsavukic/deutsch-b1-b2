/* Sadržaj na nemačkom: rečnik, priče, vežbe i gramatika. Prevodi su u js/lang/.
   Nove priče, rečenice i teme dodaj NA KRAJ niza: redni broj je oznaka vežbe u bazi. */

/* ---------- REČNIK: reč|srpski|english|hindi ---------- */
const GL=`als
lena
letzten
herbst
nach
wien
zog
kannte
sie
dort
niemanden
hatte
zwar
einen
arbeitsvertrag
aber
noch
keine
wohnung
gefunden
in
den
ersten
wochen
wohnte
bei
einer
kollegin
die
ihr
viel
über
stadt
erzählte
obwohl
arbeit
anstrengend
war
machte
spaß
von
anfang
an
zwei
monaten
wurde
endlich
eine
kleine
der
nähe
des
bahnhofs
angeboten
hätte
damals
gewusst
wie
schwierig
suche
sein
würde
früher
damit
angefangen
heute
fühlt
sich
zu
hause
und
möchte
nicht
mehr
zurück
letzte
woche
hat
marko
vorgenommen
ganzen
abend
auf
handy
verzichten
anfangs
griff
er
ständig
tasche
weil
dachte
nachricht
bekommen
stunde
bemerkte
dass
ruhiger
geworden
las
ein
buch
das
schon
seit
seinem
nachttisch
lag
außerdem
besuchte
seine
großmutter
statt
nur
kurz
schreiben
je
länger
dauerte
desto
weniger
vermisste
seitdem
plant
jede
dem
ausgeschaltet
bleibt
nachdem
ana
zwanzig
stellen
beworben
einem
vorstellungsgespräch
eingeladen
personalleiterin
fragte
warum
ihre
bisherige
stelle
aufgeben
wolle
antwortete
herausforderung
fähigkeiten
besser
einsetzen
könne
gebeten
schwieriges
projekt
beschreiben
erfolgreich
abgeschlossen
nervös
sprach
ruhig
überzeugend
am
ende
gesprächs
erkundigte
aufstiegsmöglichkeiten
im
unternehmen
drei
tage
später
erhielt
anruf
man
habe
für
entschieden
firma
homeoffice
eingeführt
arbeitet
stefan
pro
aus
fiel
es
ihm
schwer
privatleben
voneinander
trennen
oft
saß
spätabends
laptop
beantwortete
e
mails
eigentlich
bis
morgen
hätten
warten
können
inzwischen
feste
arbeitszeiten
gesetzt
konsequent
hält
feierabend
wird
zugeklappt
schublade
gelegt
trotzdem
vermisst
manchmal
gespräche
mit
kollegen
kaffeeküche
wäre
gegangen
büro
verbracht
januar
heizung
ausfiel
rief
mira
sofort
ihren
vermieter
versprach
schaden
innerhalb
behoben
werde
doch
vergingen
ohne
techniker
vorbeikam
so
kalt
mütze
schal
schreibtisch
anraten
freundin
wandte
mieterberatung
erfuhr
unter
diesen
umständen
berechtigt
sei
miete
mindern
kaum
entsprechenden
brief
geschickt
repariert
wer
österreich
umzieht
muss
tagen
beim
meldeamt
anmelden
jonas
völlig
vergessen
ihn
nachbar
zufällig
darauf
aufmerksam
nächsten
stand
um
halb
acht
vor
amt
erst
uhr
öffnete
schlange
bereits
lang
befürchtete
vormittag
müssen
seiner
überraschung
jedoch
minuten
aufgerufen
beamtin
prüfte
ausgefüllte
formular
stellte
fest
unterschrift
fehlte
zum
glück
durfte
unterschreiben
sonst
einmal
kommen
adventszeit
verbringt
festlichen
stimmung
unberührt
bleiben
zahlreichen
weihnachtsmärkten
werden
punsch
maroni
handgemachte
geschenke
verkauft
bekannteste
markt
befindet
rathaus
wo
jedes
jahr
hunderttausende
besucher
erwartet
viele
einheimische
bevorzugen
allerdings
kleineren
märkte
überlaufen
sind
typisch
österreichischer
brauch
ist
krampus
fünften
dezember
durch
straßen
zieht
während
nikolaus
brave
kinder
beschenkt
soll
unartigen
erschrecken
ausland
dieser
anblick
überraschend
nie
wieder
künstliche
intelligenz
längst
thema
fachleute
vielen
bereichen
eingesetzt
medizin
zur
landwirtschaft
befürworter
betonen
lästige
routineaufgaben
übernehmen
zeit
sparen
kritiker
hingegen
warnen
davor
zahlreiche
arbeitsplätze
verloren
gehen
könnten
stellt
frage
fehler
verantwortlich
maschine
gemacht
steht
jedenfalls
neuen
werkzeuge
kritisch
nutzen
ergebnisse
überprüfen
sollte
wir
verstehen
diese
systeme
funktionieren
bewusster
ihnen
umgehen`;
const DICT={};GL.split('\n').forEach(w=>DICT[w]=1);

/* ---------- PRIČE ---------- */
const STORIES=[
{t:[],lvl:'B1',th:0,s:[
['Als Lena letzten Herbst nach Wien zog, kannte sie dort niemanden.'],
['Sie hatte zwar einen Arbeitsvertrag, aber noch keine Wohnung gefunden.'],
['In den ersten Wochen wohnte sie bei einer Kollegin, die ihr viel über die Stadt erzählte.'],
['Obwohl die Arbeit anstrengend war, machte sie ihr von Anfang an Spaß.'],
['Nach zwei Monaten wurde ihr endlich eine kleine Wohnung in der Nähe des Bahnhofs angeboten.'],
['Hätte sie damals gewusst, wie schwierig die Suche sein würde, hätte sie früher damit angefangen.'],
['Heute fühlt sie sich in Wien zu Hause und möchte nicht mehr zurück.']]},
{t:[],lvl:'B2',th:3,s:[
['Letzte Woche hat sich Marko vorgenommen, einen ganzen Abend auf sein Handy zu verzichten.'],
['Anfangs griff er ständig in die Tasche, weil er dachte, er hätte eine Nachricht bekommen.'],
['Nach einer Stunde bemerkte er, dass er ruhiger geworden war.'],
['Er las ein Buch, das schon seit Monaten auf seinem Nachttisch lag.'],
['Außerdem besuchte er seine Großmutter, statt ihr nur kurz zu schreiben.'],
['Je länger der Abend dauerte, desto weniger vermisste er sein Handy.'],
['Seitdem plant er jede Woche einen Abend, an dem das Handy ausgeschaltet bleibt.']]},
{"t": [], "lvl": "B2", "th": 0, "s": [["Nachdem Ana sich auf mehr als zwanzig Stellen beworben hatte, wurde sie endlich zu einem Vorstellungsgespräch eingeladen."], ["Die Personalleiterin fragte sie, warum sie ihre bisherige Stelle aufgeben wolle."], ["Ana antwortete, sie suche eine Herausforderung, bei der sie ihre Fähigkeiten besser einsetzen könne."], ["Außerdem wurde sie gebeten, ein schwieriges Projekt zu beschreiben, das sie erfolgreich abgeschlossen hatte."], ["Obwohl sie nervös war, sprach sie ruhig und überzeugend."], ["Am Ende des Gesprächs erkundigte sie sich nach den Aufstiegsmöglichkeiten im Unternehmen."], ["Drei Tage später erhielt sie einen Anruf: Man habe sich für sie entschieden."]]},
{"t": [], "lvl": "B2", "th": 0, "s": [["Seit seine Firma das Homeoffice eingeführt hat, arbeitet Stefan drei Tage pro Woche von zu Hause aus."], ["Anfangs fiel es ihm schwer, Arbeit und Privatleben voneinander zu trennen."], ["Oft saß er noch spätabends am Laptop und beantwortete E-Mails, die eigentlich bis morgen hätten warten können."], ["Inzwischen hat er sich feste Arbeitszeiten gesetzt, an die er sich konsequent hält."], ["Nach Feierabend wird der Laptop zugeklappt und in eine Schublade gelegt."], ["Trotzdem vermisst er manchmal die Gespräche mit den Kollegen in der Kaffeeküche."], ["Wäre es nach ihm gegangen, hätte er von Anfang an zwei Tage im Büro verbracht."]]},
{"t": [], "lvl": "B2", "th": 1, "s": [["Als im Januar die Heizung ausfiel, rief Mira sofort ihren Vermieter an."], ["Er versprach, dass der Schaden innerhalb einer Woche behoben werde."], ["Doch es vergingen drei Wochen, ohne dass ein Techniker vorbeikam."], ["Inzwischen war die Wohnung so kalt, dass Mira mit Mütze und Schal am Schreibtisch saß."], ["Auf Anraten einer Freundin wandte sie sich an die Mieterberatung."], ["Dort erfuhr sie, dass sie unter diesen Umständen berechtigt sei, die Miete zu mindern."], ["Kaum hatte sie dem Vermieter einen entsprechenden Brief geschickt, wurde die Heizung repariert."]]},
{"t": [], "lvl": "B2", "th": 1, "s": [["Wer in Österreich umzieht, muss sich innerhalb von drei Tagen beim Meldeamt anmelden."], ["Jonas hatte das völlig vergessen, bis ihn ein Nachbar zufällig darauf aufmerksam machte."], ["Am nächsten Morgen stand er schon um halb acht vor dem Amt, das erst um acht Uhr öffnete."], ["Die Schlange war bereits so lang, dass er befürchtete, den ganzen Vormittag warten zu müssen."], ["Zu seiner Überraschung wurde er jedoch nach zwanzig Minuten aufgerufen."], ["Die Beamtin prüfte das ausgefüllte Formular und stellte fest, dass seine Unterschrift fehlte."], ["Zum Glück durfte er sofort unterschreiben, sonst hätte er noch einmal kommen müssen."]]},
{"t": [], "lvl": "B2", "th": 2, "s": [["Wer die Adventszeit in Wien verbringt, wird von der festlichen Stimmung kaum unberührt bleiben."], ["Auf zahlreichen Weihnachtsmärkten werden Punsch, Maroni und handgemachte Geschenke verkauft."], ["Der bekannteste Markt befindet sich vor dem Rathaus, wo jedes Jahr Hunderttausende Besucher erwartet werden."], ["Viele Einheimische bevorzugen allerdings die kleineren Märkte, die weniger überlaufen sind."], ["Ein typisch österreichischer Brauch ist der Krampus, der am fünften Dezember durch die Straßen zieht."], ["Während der Nikolaus brave Kinder beschenkt, soll der Krampus die unartigen erschrecken."], ["Für Besucher aus dem Ausland ist dieser Anblick oft so überraschend, dass sie ihn nie wieder vergessen."]]},
{"t": [], "lvl": "B2", "th": 3, "s": [["Künstliche Intelligenz ist längst nicht mehr nur ein Thema für Fachleute."], ["Sie wird inzwischen in vielen Bereichen eingesetzt, von der Medizin bis zur Landwirtschaft."], ["Befürworter betonen, dass sie lästige Routineaufgaben übernehmen und so Zeit sparen könne."], ["Kritiker hingegen warnen davor, dass zahlreiche Arbeitsplätze verloren gehen könnten."], ["Außerdem stellt sich die Frage, wer für Fehler verantwortlich ist, die von einer Maschine gemacht werden."], ["Fest steht jedenfalls, dass man die neuen Werkzeuge kritisch nutzen und ihre Ergebnisse überprüfen sollte."], ["Je besser wir verstehen, wie diese Systeme funktionieren, desto bewusster können wir mit ihnen umgehen."]]}
];

/* ---------- KVIZ POSLE PRIČE: [pitanje, [tačan, netačan, netačan], broj rečenice] ---------- */
const QZ=[[["Wen kannte Lena am Anfang in Wien?", ["Niemanden", "Ihre Kollegin", "Viele Leute"], 0], ["Wo wohnte Lena in den ersten Wochen?", ["Bei einer Kollegin", "In einem Hotel", "In ihrer eigenen Wohnung"], 2], ["Wo lag die Wohnung, die ihr angeboten wurde?", ["In der Nähe des Bahnhofs", "Im Stadtzentrum", "Außerhalb von Wien"], 4]], [["Worauf wollte Marko einen Abend lang verzichten?", ["Auf sein Handy", "Auf den Fernseher", "Auf das Abendessen"], 0], ["Warum griff er anfangs ständig in die Tasche?", ["Er dachte, er hätte eine Nachricht bekommen", "Er suchte seinen Schlüssel", "Er wollte seine Großmutter anrufen"], 1], ["Was macht Marko seitdem?", ["Er plant jede Woche einen Abend ohne Handy", "Er hat sein Handy verkauft", "Er liest jeden Tag ein Buch"], 6]], [["Bei wie vielen Stellen hatte sich Ana beworben?", ["Bei mehr als zwanzig", "Bei zwei", "Bei genau zehn"], 0], ["Warum will Ana die Stelle wechseln?", ["Sie sucht eine neue Herausforderung", "Sie verdient zu wenig", "Sie zieht in eine andere Stadt"], 2], ["Wonach erkundigte sich Ana am Ende?", ["Nach den Aufstiegsmöglichkeiten", "Nach dem Gehalt", "Nach dem Urlaub"], 5]], [["Wie viele Tage pro Woche arbeitet Stefan zu Hause?", ["Drei", "Fünf", "Zwei"], 0], ["Was fiel ihm anfangs schwer?", ["Arbeit und Privatleben zu trennen", "Den Laptop zu bedienen", "Früh aufzustehen"], 1], ["Was vermisst er manchmal?", ["Die Gespräche mit den Kollegen", "Den langen Arbeitsweg", "Seinen alten Chef"], 5]], [["Was ist im Januar ausgefallen?", ["Die Heizung", "Das Licht", "Die Waschmaschine"], 0], ["Wie lange wartete Mira vergeblich auf einen Techniker?", ["Drei Wochen", "Einen Tag", "Eine Woche"], 2], ["Was erfuhr sie bei der Mieterberatung?", ["Dass sie die Miete mindern darf", "Dass sie ausziehen muss", "Dass der Vermieter nichts tun muss"], 5]], [["Innerhalb welcher Frist muss man sich in Österreich anmelden?", ["Innerhalb von drei Tagen", "Innerhalb eines Monats", "Innerhalb einer Woche"], 0], ["Wann öffnete das Amt?", ["Um acht Uhr", "Um halb acht", "Um neun Uhr"], 2], ["Was fehlte auf dem Formular?", ["Seine Unterschrift", "Ein Foto", "Die Adresse"], 5]], [["Wo befindet sich der bekannteste Weihnachtsmarkt?", ["Vor dem Rathaus", "Am Bahnhof", "Im Prater"], 2], ["Warum bevorzugen viele Einheimische die kleineren Märkte?", ["Sie sind weniger überlaufen", "Sie sind billiger", "Sie sind länger geöffnet"], 3], ["Was soll der Krampus tun?", ["Die unartigen Kinder erschrecken", "Geschenke verteilen", "Punsch verkaufen"], 5]], [["Wo wird künstliche Intelligenz eingesetzt?", ["Von der Medizin bis zur Landwirtschaft", "Nur in der Forschung", "Nur in Computerspielen"], 1], ["Wovor warnen die Kritiker?", ["Vor dem Verlust von Arbeitsplätzen", "Vor zu hohen Kosten", "Vor schlechtem Internet"], 3], ["Was sollte man mit den Ergebnissen tun?", ["Sie überprüfen", "Sie sofort löschen", "Sie ohne Kontrolle übernehmen"], 5]]];

/* ---------- RED REČI: [nemački, prevod, , , oznaka, pravilo[prevod]] ---------- */
const ORDER=[
['Ich bleibe heute zu Hause , weil ich krank bin',,,,'weil',
 []],
['Obwohl es regnet , gehen wir spazieren',,,,'obwohl',
 []],
['Ich weiß nicht , ob er morgen kommen kann',,,,'ob',
 []],
['Das ist der Mann , dem ich gestern geholfen habe',,,,[],
 []],
['Gestern habe ich meiner Schwester ein Buch geschenkt',,,,[],
 []],
['Er hat vergessen , die Tür abzuschließen',,,,[],
 []],
['Wenn ich mehr Zeit hätte , würde ich öfter reisen',,,,'Konjunktiv II',
 []],
['Die Brücke wird seit zwei Jahren repariert',,,,[],
 []],
['Nachdem wir gegessen hatten , sind wir ins Kino gegangen',,,,'nachdem',
 []],
['Sie behauptet , dass sie den Brief nie bekommen habe',,,,'Konjunktiv I',
 []],
['Je mehr man übt , desto besser spricht man',,,,'je … desto',
 []],
['Ich hätte gestern früher ins Bett gehen sollen',,,,[],
 []]
];

/* ---------- GLAGOLI ---------- */
const PERS=['ich','du','er','wir','ihr','sie'];
const PERSL=[[],[],[],[],[],[]];
const AUX={
 sein:{pr:['bin','bist','ist','sind','seid','sind'],pt:['war','warst','war','waren','wart','waren'],k2:['wäre','wärst','wäre','wären','wärt','wären']},
 haben:{pr:['habe','hast','hat','haben','habt','haben'],pt:['hatte','hattest','hatte','hatten','hattet','hatten'],k2:['hätte','hättest','hätte','hätten','hättet','hätten']},
 werden:{pr:['werde','wirst','wird','werden','werdet','werden']},
 wurde:['würde','würdest','würde','würden','würdet','würden']};
const V=[
 {i:'gehen',c:'nach Hause',tr:[],pr:['gehe','gehst','geht','gehen','geht','gehen'],pt:['ging','gingst','ging','gingen','gingt','gingen'],p2:'gegangen',a:'sein'},
 {i:'fahren',c:'nach Wien',tr:[],pr:['fahre','fährst','fährt','fahren','fahrt','fahren'],pt:['fuhr','fuhrst','fuhr','fuhren','fuhrt','fuhren'],p2:'gefahren',a:'sein'},
 {i:'kommen',c:'pünktlich',tr:[],pr:['komme','kommst','kommt','kommen','kommt','kommen'],pt:['kam','kamst','kam','kamen','kamt','kamen'],p2:'gekommen',a:'sein'},
 {i:'bleiben',c:'zu Hause',tr:[],pr:['bleibe','bleibst','bleibt','bleiben','bleibt','bleiben'],pt:['blieb','bliebst','blieb','blieben','bliebt','blieben'],p2:'geblieben',a:'sein'},
 {i:'machen',c:'die Hausaufgaben',tr:[],pr:['mache','machst','macht','machen','macht','machen'],pt:['machte','machtest','machte','machten','machtet','machten'],p2:'gemacht',a:'haben'},
 {i:'kaufen',c:'ein Auto',tr:[],pr:['kaufe','kaufst','kauft','kaufen','kauft','kaufen'],pt:['kaufte','kauftest','kaufte','kauften','kauftet','kauften'],p2:'gekauft',a:'haben'},
 {i:'arbeiten',c:'im Büro',tr:[],pr:['arbeite','arbeitest','arbeitet','arbeiten','arbeitet','arbeiten'],pt:['arbeitete','arbeitetest','arbeitete','arbeiteten','arbeitetet','arbeiteten'],p2:'gearbeitet',a:'haben'},
 {i:'sehen',c:'den Film',tr:[],pr:['sehe','siehst','sieht','sehen','seht','sehen'],pt:['sah','sahst','sah','sahen','saht','sahen'],p2:'gesehen',a:'haben'},
 {i:'schreiben',c:'einen Brief',tr:[],pr:['schreibe','schreibst','schreibt','schreiben','schreibt','schreiben'],pt:['schrieb','schriebst','schrieb','schrieben','schriebt','schrieben'],p2:'geschrieben',a:'haben'},
 {i:'lesen',c:'das Buch',tr:[],pr:['lese','liest','liest','lesen','lest','lesen'],pt:['las','last','las','lasen','last','lasen'],p2:'gelesen',a:'haben'},
 {i:'essen',c:'eine Pizza',tr:[],pr:['esse','isst','isst','essen','esst','essen'],pt:['aß','aßest','aß','aßen','aßt','aßen'],p2:'gegessen',a:'haben'},
 {i:'sein',c:'müde',tr:[],pr:AUX.sein.pr,pt:AUX.sein.pt,p2:'gewesen',a:'sein',k2:AUX.sein.k2},
 {i:'haben',c:'keine Zeit',tr:[],pr:AUX.haben.pr,pt:AUX.haben.pt,p2:'gehabt',a:'haben',k2:AUX.haben.k2},
 {i:'werden',c:'Arzt',tr:[],pr:AUX.werden.pr,pt:['wurde','wurdest','wurde','wurden','wurdet','wurden'],p2:'geworden',a:'sein'}
];
const TENSES=[
 {k:'praes',n:'Präsens',d:[],x:55,irr:0,r:[]},
 {k:'praet',n:'Präteritum',d:[],x:30,irr:0,r:[]},
 {k:'perf',n:'Perfekt',d:[],x:36,irr:0,r:[]},
 {k:'plusq',n:'Plusquamperfekt',d:[],x:10,irr:0,r:[]},
 {k:'fut1',n:'Futur I',d:[],x:78,irr:0,r:[]},
 {k:'fut2',n:'Futur II',d:[],x:92,irr:0,r:[]},
 {k:'k2',n:'Konjunktiv II',d:[],x:55,irr:1,r:[]},
 {k:'k2v',n:'Konjunktiv II Vergangenheit',d:[],x:30,irr:1,r:[]}
];
function form(v,p,t){
 const ax=AUX[v.a];
 switch(t){
  case'praes':return[v.pr[p]];
  case'praet':return[v.pt[p]];
  case'perf':return[ax.pr[p],v.p2];
  case'plusq':return[ax.pt[p],v.p2];
  case'fut1':return[AUX.werden.pr[p],v.i];
  case'fut2':return[AUX.werden.pr[p],v.p2,v.a];
  case'k2':return v.k2?[v.k2[p]]:[AUX.wurde[p],v.i];
  case'k2v':return[ax.k2[p],v.p2];
 }}
const cap=s=>s[0].toUpperCase()+s.slice(1);
function sentence(v,p,t){const f=form(v,p,t);return{fin:f[0],rest:f.slice(1),txt:`${cap(PERS[p])} ${f[0]} ${v.c}${f.length>1?' '+f.slice(1).join(' '):''}.`}}

/* ---------- GRAMATIKA: t/r = [prevod], e = [nemački,[prevod]] ---------- */
const GR=[
{t:[],l:'B1',
 r:[],
 e:[['Ich weiß, dass du müde bist.',[]],['Als ich klein war, wohnten wir in Graz.',[]]],
 q:[['Ich lerne Deutsch, weil ich in Wien ___.',['arbeiten möchte','möchte arbeiten','arbeiten will ich']],['___ ich ein Kind war, spielte ich Fußball.',['Als','Wenn','Ob']]]},
{t:[],l:'B1',
 r:[],
 e:[['Der Mann, den ich kenne, ist Arzt.',[]],['Die Frau, deren Auto kaputt ist, wartet.',[]]],
 q:[['Der Kollege, ___ ich geholfen habe, ist nett.',['dem','den','der']],['Die Frau, ___ Sohn hier arbeitet, ist Lehrerin.',['deren','dessen','die']]]},
{t:[],l:'B1',
 r:[],
 e:[['Das Haus wurde 1990 gebaut.',[]],['Das Auto muss repariert werden.',[]]],
 q:[['Das Haus ___ 1990 gebaut.',['wurde','hat','war']],['Der Brief ist gestern geschrieben ___.',['worden','geworden','werden']]]},
{t:[],l:'B1',
 r:[],
 e:[['Wenn ich Zeit hätte, würde ich reisen.',[]],['Ich wäre gekommen, aber ich war krank.',[]]],
 q:[['Wenn ich reich ___, würde ich reisen.',['wäre','bin','war']],['Ich ___ dir geholfen, wenn ich Zeit gehabt hätte.',['hätte','würde','habe']]]},
{t:[],l:'B1',
 r:[],
 e:[['Nachdem er gegessen hatte, ging er schlafen.',[]]],
 q:[['Nachdem er ___, ging er schlafen.',['gegessen hatte','gegessen hat','aß']],['Als wir ankamen, ___ der Zug schon abgefahren.',['war','hatte','ist']]]},
{t:[],l:'B2',
 r:[],
 e:[['Bis morgen werde ich das Buch gelesen haben.',[]],['Er wird den Bus verpasst haben.',[]]],
 q:[['Bis Freitag ___ ich die Arbeit beendet haben.',['werde','wurde','würde']],['Sie wird schon nach Hause gegangen ___.',['sein','haben','werden']]]},
{t:[],l:'B1',
 r:[],
 e:[['Ich habe einen guten Freund.',[]],['Das ist ein schnelles Auto.',[]]],
 q:[['Ich habe einen ___ Freund.',['guten','guter','gute']],['Das ist ein ___ Auto.',['schnelles','schnelle','schnellen']]]},
{t:[],l:'B1',
 r:[],
 e:[['Ich warte auf den Bus.',[]],['Woran denkst du? – Daran!',[]]],
 q:[['Ich warte ___ den Bus.',['auf','für','an']],['Ich interessiere mich ___ Musik.',['für','an','über']]]},
{t:[],l:'B1',
 r:[],
 e:[['Ich lerne Deutsch, um in Wien zu arbeiten.',[]],['Er ging, ohne ein Wort zu sagen.',[]]],
 q:[['Ich lerne Deutsch, ___ in Österreich zu arbeiten.',['um','damit','für']],['Er ging, ohne ein Wort ___.',['zu sagen','sagen','zu gesagt']]]},
{t:[],l:'B2',
 r:[],
 e:[['Ich spreche weder Englisch noch Französisch.',[]],['Je früher, desto besser.',[]]],
 q:[['Ich spreche ___ Englisch noch Französisch.',['weder','entweder','sowohl']],['Je früher du kommst, ___ besser.',['desto','als','so']]]},
{t:[],l:'B2',
 r:[],
 e:[['Wegen des Regens blieben wir zu Hause.',[]],['Trotz der Kälte ging er joggen.',[]]],
 q:[['___ des Regens blieben wir zu Hause.',['Wegen','Trotz','Mit']],['Das ist das Auto ___ Vaters.',['meines','meinem','meinen']]]},
{t:[],l:'B1',
 r:[],
 e:[['Ich lege das Buch auf den Tisch.',[]],['Das Buch liegt auf dem Tisch.',[]]],
 q:[['Ich lege das Buch auf ___ Tisch.',['den','dem','der']],['Das Bild hängt an ___ Wand.',['der','die','den']]]},
{t:[],l:'B2',
 r:[],
 e:[['Ich spreche mit dem Kunden.',[]]],
 q:[['Ich spreche mit dem ___.',['Kunden','Kunde','Kundes']],['Kennst du ___ Schmidt?',['Herrn','Herr','Herren']]]},
{t:[],l:'B2',
 r:[],
 e:[['Er sagt, er sei krank.',[]],['Sie meinte, sie habe keine Zeit.',[]]],
 q:[['Er sagt, er ___ krank.',['sei','wäre gewesen','ist geworden']],['Der Minister erklärte, er ___ nichts gewusst.',['habe','hat','hätte']]]},
{t:[],l:'B1',
 r:[],
 e:[['Ich musste gestern lange arbeiten.',[]],['Ich hätte früher gehen sollen.',[]]],
 q:[['Ich ___ gestern lange arbeiten.',['musste','muss','müsste']],['Er hat nicht kommen ___.',['können','gekonnt','kann']]]},
{t:[],l:'B2',
 r:[],
 e:[['Das weinende Kind sucht seine Mutter.',[]],['Ich esse ein gekochtes Ei.',[]]],
 q:[['Das ___ Kind schläft nicht.',['weinende','geweinte','weinen']],['Die ___ Briefe liegen auf dem Tisch.',['geschriebenen','schreibenden','geschrieben']]]}
];
