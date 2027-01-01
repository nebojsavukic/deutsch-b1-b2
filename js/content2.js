/* Tema „Nega i medicina“ i članovi imenica za vežbu der/die/das. Novo dodaj na kraj. */
STORIES.push(
{t:[],lvl:'B1',th:4,s:[
['Um sechs Uhr beginnt auf der Station der Frühdienst, und Amina zieht ihre Dienstkleidung an.'],
['Bevor sie das erste Zimmer betritt, desinfiziert sie sich gründlich die Hände.'],
['Zuerst misst sie bei allen Patienten den Blutdruck, den Puls und die Temperatur.'],
['Herr Berger, der gestern operiert wurde, klagt über starke Schmerzen.'],
['Amina gibt ihm kein Medikament, ohne vorher die diensthabende Ärztin zu fragen.'],
['Nachdem die Ärztin ein Schmerzmittel angeordnet hat, trägt Amina alles in die Dokumentation ein.'],
['Obwohl der Vormittag stressig ist, nimmt sie sich für jeden Patienten ein paar Minuten Zeit.']]},
{t:[],lvl:'B2',th:4,s:[
['Kurz vor dem Ende des Nachtdienstes informiert Pfleger David seine Kollegin über die Patienten.'],
['Frau Novak sei in der Nacht zweimal aufgewacht und habe über Atemnot geklagt.'],
['Ihre Sauerstoffsättigung sei auf 89 Prozent gesunken, weshalb sofort der Arzt verständigt worden sei.'],
['Inzwischen habe sich ihr Zustand stabilisiert, sie müsse jedoch weiterhin engmaschig überwacht werden.'],
['Bei Herrn Wagner muss heute der Verband gewechselt werden, da die Wunde leicht gerötet ist.'],
['Außerdem darf er wegen einer Untersuchung bis zehn Uhr nichts essen.'],
['Die Kollegin notiert alles und fragt nach, damit keine wichtige Information verloren geht.']]},
{t:[],lvl:'B2',th:4,s:[
['Frau Huber, die seit drei Tagen im Krankenhaus liegt, wirkt heute besonders ängstlich.'],
['Pflegerin Sara setzt sich zu ihr ans Bett und fragt, was sie beunruhige.'],
['Die Patientin erzählt, sie habe Angst vor der Operation, die für morgen geplant ist.'],
['Sara hört aufmerksam zu, ohne sie zu unterbrechen, und nimmt ihre Sorgen ernst.'],
['Sie erklärt ihr in einfachen Worten, wie der Tag ablaufen wird und wer sie betreuen wird.'],
['Fragen zu den Risiken könne allerdings nur der Arzt beantworten, der am Nachmittag vorbeikomme.'],
['Am Ende des Gesprächs lächelt Frau Huber und sagt, sie fühle sich jetzt viel ruhiger.']]});
QZ.push(
[['Was macht Amina, bevor sie ein Zimmer betritt?',['Sie desinfiziert sich die Hände','Sie misst den Blutdruck','Sie ruft die Ärztin an'],1],['Was ist gestern mit Herrn Berger passiert?',['Er wurde operiert','Er ist gestürzt','Er wurde entlassen'],3],['Wer ordnet das Schmerzmittel an?',['Die Ärztin','Amina','Herr Berger'],5]],
[['Worüber klagte Frau Novak in der Nacht?',['Über Atemnot','Über Bauchschmerzen','Über Schwindel'],1],['Was muss heute bei Herrn Wagner gemacht werden?',['Der Verband muss gewechselt werden','Er muss operiert werden','Er muss entlassen werden'],4],['Warum darf Herr Wagner bis zehn Uhr nichts essen?',['Wegen einer Untersuchung','Wegen einer Allergie','Wegen seiner Schmerzen'],5]],
[['Wovor hat Frau Huber Angst?',['Vor der Operation','Vor dem Arzt','Vor der Nacht'],2],['Wie verhält sich Sara im Gespräch?',['Sie hört aufmerksam zu','Sie unterbricht die Patientin','Sie ruft sofort den Arzt'],3],['Wer kann Fragen zu den Risiken beantworten?',['Der Arzt','Die Pflegerin','Eine andere Patientin'],5]]);
`um
sechs
beginnt
station
frühdienst
amina
dienstkleidung
bevor
erste
zimmer
betritt
desinfiziert
gründlich
hände
zuerst
misst
allen
patienten
blutdruck
puls
temperatur
herr
herrn
frau
berger
novak
wagner
huber
david
sara
gestern
operiert
klagt
geklagt
starke
schmerzen
gibt
kein
medikament
vorher
diensthabende
ärztin
arzt
fragen
schmerzmittel
angeordnet
trägt
alles
dokumentation
vormittag
stressig
nimmt
jeden
paar
nachtdienstes
informiert
pfleger
pflegerin
nacht
zweimal
aufgewacht
atemnot
sauerstoffsättigung
prozent
gesunken
weshalb
verständigt
worden
zustand
stabilisiert
müsse
weiterhin
engmaschig
überwacht
verband
gewechselt
da
wunde
leicht
gerötet
darf
wegen
untersuchung
zehn
nichts
essen
notiert
fragt
wichtige
information
geht
krankenhaus
liegt
wirkt
besonders
ängstlich
setzt
ans
bett
was
beunruhige
patientin
erzählt
angst
operation
geplant
hört
unterbrechen
sorgen
ernst
erklärt
einfachen
worten
tag
ablaufen
betreuen
risiken
beantworten
nachmittag
vorbeikomme
lächelt
sagt
fühle
jetzt`.split('\n').forEach(w=>DICT[w]=1);

/* Imenice: oblik iz priče = osnovni oblik. Vežba koristi samo imenice koje postoje u rečniku. */
const NOUN={};
const nouns=(art,s)=>s.trim().split(/\s+/).forEach(x=>{const [f,l]=x.split('=');NOUN[(l?f:x).toLowerCase()]=[art,l||x]});
nouns('der',`Herbst Arbeitsvertrag Spaß Anfang bahnhofs=Bahnhof Abend Nachttisch gesprächs= Anruf Feierabend Laptop Januar Vermieter Schaden Techniker Schal Schreibtisch Brief Nachbar Vormittag Markt Brauch Krampus Nikolaus dezember=Dezember Anblick Besucher Punsch Frühdienst Blutdruck Puls patienten=Patient schmerzen=Schmerz Arzt nachtdienstes=Nachtdienst Pfleger Zustand Verband Tag tage=Tag tagen=Tag Nachmittag monaten=Monat befürworter=Befürworter kritiker=Kritiker fehler=Fehler kollegen=Kollege`.replace('gesprächs= ',''));
nouns('die',`Wohnung wochen=Woche Woche Kollegin Stadt Arbeit Nähe Suche Tasche Nachricht Stunde Großmutter stellen=Stelle Stelle Personalleiterin Herausforderung fähigkeiten=Fähigkeit aufstiegsmöglichkeiten=Aufstiegsmöglichkeit Firma arbeitszeiten=Arbeitszeit Schublade Kaffeeküche Heizung Mütze Freundin Mieterberatung Miete Schlange Überraschung minuten=Minute Beamtin Unterschrift Adventszeit stimmung=Stimmung maroni=Marone Intelligenz Medizin Landwirtschaft routineaufgaben=Routineaufgabe Zeit Frage straßen=Straße Maschine Station Dienstkleidung hände=Hand Temperatur Ärztin Dokumentation Pflegerin Nacht Atemnot Sauerstoffsättigung Wunde Untersuchung Information Patientin Angst Operation sorgen=Sorge`);
nouns('das',`Handy Buch Vorstellungsgespräch Projekt gesprächs=Gespräch gespräche=Gespräch Unternehmen Homeoffice Privatleben Büro Österreich= Meldeamt Amt Formular Glück geschenke=Geschenk weihnachtsmärkten= Rathaus Jahr kinder=Kind Ausland Thema bereichen= arbeitsplätze= werkzeuge=Werkzeug ergebnisse=Ergebnis systeme=System Zimmer Medikament Schmerzmittel Prozent Krankenhaus Bett worten=Wort risiken=Risiko`.replace(/\S+= /g,''));
nouns('der','weihnachtsmärkten=Weihnachtsmarkt märkte=Markt bereichen=Bereich arbeitsplätze=Arbeitsplatz umständen=Umstand fachleute=Fachmann');
for(const k in NOUN)if(!DICT[k])delete NOUN[k];
