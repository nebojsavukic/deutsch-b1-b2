/* Dodatni primeri i gramatička objašnjenja uz reči. Novo dodaj NA KRAJ nizova: redni broj je oznaka vežbe u bazi. */

/* ---------- RED REČI: pravila po ključu, pa [ključ, tema, nemački, , , , druge tačne varijante] ---------- */
const RL={weil:0,sp:1,ob:2,rel:3,inv:4,zu:5,k2:6,pas:7,nachdem:8,k1:9,je:10,modv:11};
for(const k in RL)RL[k]=ORDER[RL[k]][5];
Object.assign(RL,{
dass:[],
um:[],
trotz:[],
perf:[],
modal:[],
datakk:[],
sep:[]});
/* Nazivi pravila sa prevodom (ostali su isti u svim jezicima). */
const OL={sp:[],modal:[],sep:[],rel:ORDER[3][4],inv:ORDER[4][4],zu:ORDER[5][4],pas:ORDER[7][4],modv:ORDER[11][4]};
const ORDER_TH=ORDER.map(()=>'life');
[
['weil','care','Die Patientin muss liegen bleiben , weil sie Fieber hat'],
['weil','life','Ich komme später , weil der Bus Verspätung hat'],
['weil','care','Ich rufe den Arzt , weil der Patient starke Schmerzen hat'],
['sp','life','Obwohl die Wohnung klein ist , gefällt sie uns sehr'],
['ob','care','Die Pflegerin fragt , ob der Patient Allergien hat'],
['ob','life','Er fragt , ob das Zimmer noch frei ist'],
['rel','care','Der Arzt , mit dem ich gesprochen habe , ist sehr freundlich'],
['rel','life','Das ist die Nachbarin , deren Hund immer bellt'],
['inv','care','Nach der Operation braucht der Patient viel Ruhe'],
['inv','life','Am Wochenende fahren wir mit den Kindern ans Meer',,,,['Am Wochenende fahren wir ans Meer mit den Kindern']],
['zu','care','Vergessen Sie nicht , die Hände zu desinfizieren'],
['zu','life','Es ist wichtig , jeden Tag ein bisschen zu üben'],
['sp','care','Wenn Sie Schmerzen haben , klingeln Sie bitte',,,,['Wenn Sie Schmerzen haben , bitte klingeln Sie']],
['sp','life','Wenn das Wetter schön ist , gehen wir schwimmen'],
['pas','care','Der Blutdruck wird dreimal am Tag gemessen'],
['pas','life','Das Auto wird morgen in der Werkstatt repariert',,,,['Das Auto wird in der Werkstatt morgen repariert']],
['pas','care','Der Verband muss heute gewechselt werden'],
['nachdem','life','Nachdem sie eingekauft hatte , kochte sie das Abendessen'],
['nachdem','care','Nachdem die Ärztin ihn untersucht hatte , durfte er nach Hause gehen'],
['k1','care','Der Patient sagt , er habe schlecht geschlafen'],
['k1','life','Der Vermieter sagt , er wisse nichts davon'],
['je','care','Je mehr Sie trinken , desto besser wirkt das Medikament'],
['je','life','Je länger ich hier lebe , desto besser verstehe ich die Leute'],
['dass','care','Ich schreibe alles auf , damit wir nichts vergessen'],
['dass','life','Er spricht so leise , dass ihn niemand versteht',,,,['Er spricht so leise , dass niemand ihn versteht']],
['um','care','Sie setzt sich ans Bett , um mit ihm zu sprechen'],
['um','life','Sie spart Geld , um eine Reise zu machen'],
['modal','life','Morgen muss ich früh aufstehen'],
['modal','care','Heute darf Herr Berger wieder aufstehen'],
['perf','life','Ich habe den Termin leider vergessen',,,,['Ich habe leider den Termin vergessen']],
['perf','care','Heute Morgen hat Frau Huber gut gegessen'],
['trotz','life','Es war spät , trotzdem sind wir noch spazieren gegangen'],
['trotz','care','Der Dienst war anstrengend , trotzdem hat sie gelächelt'],
['sp','life','Als ich in Wien ankam , kannte ich niemanden'],
['sp','care','Sobald ich fertig bin , bringe ich Ihnen Wasser'],
['zu','life','Er ist gegangen , ohne ein Wort zu sagen'],
['zu','care','Der Arzt rät ihm , weniger zu rauchen'],
['datakk','life','Der Lehrer erklärt uns die Grammatik'],
['datakk','care','Die Ärztin verschreibt dem Patienten ein Medikament'],
['sep','life','Ich gebe dir morgen das Buch zurück',,,,['Ich gebe dir das Buch morgen zurück']],
['sep','care','Die Pflegerin zieht dem Kind die Jacke aus'],
['k2','life','Wenn ich du wäre , würde ich zum Arzt gehen'],
['k2','care','Wenn wir mehr Personal hätten , wäre die Arbeit leichter'],
['modv','life','Du hättest mich gestern anrufen sollen'],
['modv','care','Er hätte die Tabletten früher nehmen müssen'],
['rel','care','Die Tabletten , die Sie morgens nehmen , liegen hier'],
['rel','life','Der Zug , auf den wir warten , hat Verspätung'],
['weil','care','Er darf nichts essen , weil er morgen operiert wird']
].forEach(([k,th,de,,,,alt])=>{ORDER.push([de,,,,UI_RULE(k),RL[k],alt]);ORDER_TH.push(th)});
function UI_RULE(k){return {...OL,weil:'weil',ob:'ob',nachdem:'nachdem',k1:'Konjunktiv I',k2:'Konjunktiv II',je:'je … desto',dass:'dass / damit',um:'um … zu',trotz:'trotzdem',perf:'Perfekt',datakk:'Dativ + Akkusativ',}[k]}

/* ---------- GRAMATIKA: još pitanja po temi, prvi odgovor je tačan ---------- */
`Ich weiß nicht, ___ er heute kommt.|ob|dass|weil
Er bleibt zu Hause, ___ er krank ist.|weil|denn|deshalb
Sie sagt, dass sie morgen ___.|arbeiten muss|muss arbeiten|arbeiten müssen
___ es regnet, gehen wir spazieren.|Obwohl|Trotzdem|Aber
Immer ___ ich nervös bin, trinke ich Tee.|wenn|als|ob
Ich hoffe, ___ die Operation gut verläuft.|dass|ob|weil

Das ist der Arzt, ___ mich operiert hat.|der|den|dem
Die Tabletten, ___ ich nehme, sind stark.|die|denen|deren
Das ist die Kollegin, mit ___ ich arbeite.|der|die|dem
Das Kind, ___ Mutter Ärztin ist, heißt Leo.|dessen|deren|das
Der Film, ___ wir gesehen haben, war lang.|den|der|dem
Die Leute, ___ wir geholfen haben, waren dankbar.|denen|die|deren

Der Patient ___ gerade operiert.|wird|hat|will
Das Formular muss noch ausgefüllt ___.|werden|worden|wurde
Die Wohnung ist schon verkauft ___.|worden|geworden|wurde
Im Krankenhaus ___ nicht geraucht werden.|darf|hat|ist
Die Medikamente ___ gestern geliefert.|wurden|haben|werden
Er wurde von ___ Ärztin untersucht.|der|die|den

Wenn ich Zeit ___, käme ich mit.|hätte|habe|hatte
An deiner Stelle ___ ich zum Arzt gehen.|würde|werde|wurde
___ Sie mir bitte helfen?|Könnten|Konnten|Gekonnt
Wenn er früher gekommen ___, hätte er sie getroffen.|wäre|hätte|würde
Ich ___ gern mehr Geld.|hätte|wäre|würde
Wenn du mehr schlafen ___, wärst du nicht so müde.|würdest|wirst|wurdest

Nachdem sie ___, rief sie an.|angekommen war|angekommen ist|ankommt
Ich war müde, weil ich schlecht geschlafen ___.|hatte|war|wurde
Bevor er nach Wien zog, ___ er in Graz gewohnt.|hatte|war|wurde
Der Patient ___ schon eingeschlafen, als ich kam.|war|hatte|wurde
Sie hatte den Brief schon ___, als er anrief.|geschrieben|schreiben|schrieb
Nachdem wir ___, gingen wir schlafen.|ferngesehen hatten|ferngesehen waren|fernsehen

In zwei Jahren ___ sie die Ausbildung abgeschlossen haben.|wird|hat|ist
Er wird den Termin vergessen ___.|haben|sein|werden
Bis morgen werden wir alles ___ haben.|vorbereitet|vorbereiten|vorbereiteten
Der Zug wird schon abgefahren ___.|sein|haben|werden
Du ___ wohl zu viel gearbeitet haben.|wirst|bist|hast
Bis zum Abend werden die Gäste angekommen ___.|sein|haben|worden

Der ___ Patient schläft.|alte|alter|alten
Sie trägt eine ___ Jacke.|warme|warmen|warmer
Ich helfe dem ___ Mann.|alten|alte|alter
Wir trinken ___ Kaffee.|heißen|heißer|heiße
Mit ___ Grüßen|freundlichen|freundliche|freundlicher
Das ist ein ___ Arzt.|guter|gute|guten

Der Patient klagt ___ Schmerzen.|über|für|an
Wir freuen uns ___ das Wochenende.|auf|an|für
Sie kümmert sich ___ die Patienten.|um|für|auf
Er hat Angst ___ der Operation.|vor|von|für
Ich denke oft ___ meine Familie.|an|auf|von
___ wartest du? – Auf den Bus.|Worauf|Wofür|Woran

Ich habe vergessen, dich ___.|anzurufen|zu anrufen|anrufen
___ fernzusehen, lernt sie Deutsch.|Statt|Um|Damit
Er geht zum Arzt, ___ sich untersuchen zu lassen.|um|damit|dass
Es ist schön, hier ___.|zu sein|sein|zu bin
Ich lasse die Tür offen, ___ du hereinkommen kannst.|damit|um|ohne
Du brauchst nicht ___ kommen.|zu|um|für

Sie ist ___ klug als auch fleißig.|sowohl|weder|entweder
Er trinkt weder Kaffee ___ Tee.|noch|oder|und
Wir fahren ___ heute oder morgen.|entweder|weder|sowohl
Das Essen ist nicht nur billig, ___ auch gesund.|sondern|aber|oder
Die Arbeit ist ___ schwer, aber interessant.|zwar|weder|je
___ mehr ich lese, desto mehr verstehe ich.|Je|Desto|Als

Trotz ___ Regens gehen wir hinaus.|des|der|den
Während ___ Operation schläft der Patient.|der|die|das
Die Tasche ___ Frau ist schwarz.|der|die|das
Innerhalb ___ Woche bekommen Sie eine Antwort.|einer|eine|eines
Das ist das Zimmer ___ Patienten Berger.|des|der|das
Statt ___ Briefes schickte er eine E-Mail.|eines|einer|einen

Der Patient liegt ___ Bett.|im|ins|in den
Ich gehe ___ Apotheke.|in die|in der|im
Stell die Flasche auf ___ Tisch!|den|dem|der
Die Lampe hängt über ___ Tisch.|dem|den|das
Er setzt sich neben ___ Frau.|die|der|den
Das Auto steht vor ___ Haus.|dem|das|den

Ich helfe dem ___.|Patienten|Patient|Patients
Der ___ heißt Thomas.|Junge|Jungen|Jungens
Das ist die Meinung des ___.|Experten|Experte|Experts
Wir fragen den ___.|Nachbarn|Nachbar|Nachbars
Fragen Sie bitte ___ Berger.|Herrn|Herr|Herren
Ich habe einen ___ kennengelernt.|Studenten|Student|Students

Sie sagt, sie ___ keine Zeit.|habe|haben|gehabt
Der Arzt meint, das ___ nicht gefährlich.|sei|seien|sein
Er behauptet, er ___ nichts davon.|wisse|weißt|wissen
Die Patientin sagt, sie ___ nicht schlafen.|könne|könnt|gekonnt
Sie fragte, ob er mitkommen ___.|wolle|wollen|willst
Er sagte, er ___ gestern angekommen.|sei|seid|habe

Als Kind ___ ich nicht schwimmen.|konnte|konntest|gekonnt
Wir haben lange warten ___.|müssen|gemusst|mussten
Er ___ nach der Operation nichts essen.|durfte|durftest|gedurft
Sie ___ Ärztin werden, aber sie wurde Lehrerin.|wollte|will|gewollt
Ich habe das nicht ___.|gewollt|wollen|wollte
Du ___ doch gestern anrufen!|solltest|sollst|gesollt

Das ___ Wasser ist heiß.|kochende|gekochten|kochen
Der gestern ___ Patient schläft.|operierte|operierende|operieren
Er fand die ___ Schlüssel.|verlorenen|verlierenden|verloren
Die ___ Zahl der Patienten ist ein Problem.|steigende|gestiegenen|steigen
Bitte bringen Sie das ___ Formular mit.|ausgefüllte|ausfüllende|ausgefüllt
Sie beruhigt den ___ Jungen.|weinenden|geweinten|weinende`.split('\n\n').forEach((b,i)=>b.split('\n').forEach(l=>{const [q,...o]=l.split('|');GR[i].q.push([q,o])}));

/* ---------- JOŠ GLAGOLA ---------- */
`helfen|dem Patienten|helfe hilfst hilft helfen helft helfen|half halfst half halfen halft halfen|geholfen
messen|den Blutdruck|messe misst misst messen messt messen|maß maßest maß maßen maßt maßen|gemessen
geben|eine Spritze|gebe gibst gibt geben gebt geben|gab gabst gab gaben gabt gaben|gegeben
nehmen|ein Medikament|nehme nimmst nimmt nehmen nehmt nehmen|nahm nahmst nahm nahmen nahmt nahmen|genommen
pflegen|kranke Menschen|pflege pflegst pflegt pflegen pflegt pflegen|pflegte pflegtest pflegte pflegten pflegtet pflegten|gepflegt
sprechen|mit dem Arzt|spreche sprichst spricht sprechen sprecht sprechen|sprach sprachst sprach sprachen spracht sprachen|gesprochen
schlafen|sehr lange|schlafe schläfst schläft schlafen schlaft schlafen|schlief schliefst schlief schliefen schlieft schliefen|geschlafen
verstehen|die Frage|verstehe verstehst versteht verstehen versteht verstehen|verstand verstandst verstand verstanden verstandet verstanden|verstanden
finden|den Schlüssel|finde findest findet finden findet finden|fand fandst fand fanden fandet fanden|gefunden
trinken|ein Glas Wasser|trinke trinkst trinkt trinken trinkt trinken|trank trankst trank tranken trankt tranken|getrunken
waschen|das Auto|wasche wäschst wäscht waschen wascht waschen|wusch wuschst wusch wuschen wuscht wuschen|gewaschen
lernen|Deutsch|lerne lernst lernt lernen lernt lernen|lernte lerntest lernte lernten lerntet lernten|gelernt`.split('\n').forEach(l=>{const [i,c,pr,pt,p2]=l.split('|');V.push({i,c,tr:[],pr:pr.split(' '),pt:pt.split(' '),p2,a:'haben'})});

/* ---------- GRAMATIKA UZ REČ U PRIČI ----------
   N A D G = padež, p = množina, P = imenski deo predikata, At = vreme bez predloga; @in = posle predloga; :wo :wohin :wann = na koje pitanje.
   Glagoli: vreme i način, plus sub (glagol na kraju), sep (odvojivi), refl (povratni), mod (modalni). "-" gasi opšte objašnjenje. */
nouns('das','Ende');nouns('die','Uhr Frau mails=E-Mail');nouns('der','Herr herrn=Herr');
const NOTES=`lena=N herbst=At wien=D@nach zog=praet,sub kannte=praet niemanden=A
hatte=plusq arbeitsvertrag=A wohnung=A gefunden=plusq
wochen=Dp@in:wann wohnte=praet kollegin=D@bei stadt=A@über erzählte=praet,sub
arbeit=N war=praet,sub machte=praet anfang=D@von spaß=A
monaten=Dp@nach wurde=praet,pas wohnung=N nähe=D@in:wo bahnhofs=G angeboten=pas
hätte=k2v gewusst=k2v suche=N sein=inf würde=k2,sub angefangen=k2v
fühlt=praes,refl wien=D@in:wo hause=D@zu möchte=mod

woche=At hat=perf marko=N vorgenommen=perf,refl abend=At handy=A@auf verzichten=zu
griff=praet tasche=A@in:wohin dachte=praet,sub hätte=k2v nachricht=A bekommen=k2v
stunde=D@nach bemerkte=praet geworden=plusq war=plusq,sub
las=praet buch=A monaten=Dp@seit nachttisch=D@auf:wo lag=praet,sub
besuchte=praet großmutter=A schreiben=zu
abend=N dauerte=praet,sub vermisste=praet handy=A
plant=praes woche=At abend=A handy=N ausgeschaltet=p2 bleibt=praes,sub

ana=N als=- stellen=Ap@auf beworben=plusq,refl hatte=plusq,sub wurde=praet,pas vorstellungsgespräch=D@zu eingeladen=pas
personalleiterin=N fragte=praet stelle=A aufgeben=inf wolle=k1,mod,sub
ana=N antwortete=praet suche=k1 herausforderung=A fähigkeiten=Ap einsetzen=inf könne=k1,mod,sub
wurde=praet,pas gebeten=pas projekt=A beschreiben=zu abgeschlossen=plusq hatte=plusq,sub
war=praet,sub sprach=praet
ende=D@an:wann gesprächs=G erkundigte=praet,refl aufstiegsmöglichkeiten=Dp@nach unternehmen=D@in:wo
tage=At erhielt=praet anruf=A habe=k1 entschieden=k1,refl

firma=N homeoffice=A eingeführt=perf hat=perf,sub arbeitet=praes stefan=N tage=At woche=A@pro hause=D@von
fiel=praet arbeit=A privatleben=A trennen=zu
saß=praet laptop=D@an:wo beantwortete=praet mails=Ap hätten=k2v warten=k2v können=k2v,mod
hat=perf arbeitszeiten=Ap gesetzt=perf,refl hält=praes,refl,sub
feierabend=D@nach wird=praes,pas laptop=N zugeklappt=pas schublade=A@in:wohin gelegt=pas
vermisst=praes gespräche=Ap kollegen=Dp@mit kaffeeküche=D@in:wo
wäre=k2v gegangen=k2v hätte=k2v anfang=D@von tage=At büro=D@in:wo verbracht=k2v

januar=D@in:wann heizung=N ausfiel=praet,sub rief=praet,sep mira=N vermieter=A
versprach=praet schaden=N woche=G@innerhalb behoben=pas werde=k1,pas,sub
vergingen=praet wochen=Np techniker=N vorbeikam=praet,sub
war=praet wohnung=N mira=N mütze=D@mit schal=D@mit schreibtisch=D@an:wo saß=praet,sub
anraten=A@auf freundin=G wandte=praet,refl mieterberatung=A@an
erfuhr=praet umständen=Dp@unter sei=k1,sub miete=A mindern=zu
hatte=plusq vermieter=D brief=A geschickt=plusq wurde=praet,pas heizung=N repariert=pas

österreich=D@in:wo umzieht=praes,sub muss=praes,mod tagen=Dp@von meldeamt=D@bei anmelden=inf
jonas=N hatte=plusq vergessen=plusq nachbar=N machte=praet,sub
morgen=D@an:wann stand=praet amt=D@vor:wo öffnete=praet,sub
schlange=N war=praet befürchtete=praet,sub vormittag=At warten=inf müssen=zu,mod
überraschung=D@zu wurde=praet,pas minuten=Dp@nach aufgerufen=pas
beamtin=N prüfte=praet ausgefüllte=p2 formular=A stellte=praet,sep unterschrift=N fehlte=praet,sub
glück=D@zu durfte=praet,mod unterschreiben=inf hätte=k2v kommen=k2v müssen=k2v,mod

adventszeit=A wien=D@in:wo verbringt=praes,sub wird=fut stimmung=D@von bleiben=fut
weihnachtsmärkten=Dp@auf:wo werden=praes,pas punsch=N maroni=Np geschenke=Np verkauft=pas
markt=N befindet=praes,refl rathaus=D@vor:wo jahr=At besucher=Np erwartet=pas werden=praes,pas,sub
einheimische=Np bevorzugen=praes märkte=Ap sind=praes,sub
brauch=P ist=praes krampus=N dezember=D@an:wann straßen=Ap@durch zieht=praes,sub
nikolaus=N kinder=Ap beschenkt=praes,sub soll=praes,mod krampus=N erschrecken=inf
besucher=Ap@für ausland=D@aus ist=praes anblick=N vergessen=praes,sub

intelligenz=N ist=praes thema=P fachleute=Ap@für
wird=praes,pas bereichen=Dp@in:wo eingesetzt=pas medizin=D@von landwirtschaft=D@zu
befürworter=Np betonen=praes routineaufgaben=Ap übernehmen=inf zeit=A sparen=inf könne=k1,mod,sub
kritiker=Np warnen=praes arbeitsplätze=Np gehen=inf könnten=k2,mod,sub
stellt=praes,refl frage=N fehler=Ap@für ist=praes,sub maschine=D@von gemacht=pas werden=praes,pas,sub
steht=praes werkzeuge=Ap nutzen=inf ergebnisse=Ap überprüfen=inf sollte=k2,mod,sub
verstehen=praes,sub systeme=Np funktionieren=praes,sub können=praes,mod umgehen=inf

beginnt=praes station=D@auf:wo frühdienst=N amina=N zieht=praes,sep dienstkleidung=A
zimmer=A betritt=praes,sub desinfiziert=praes,refl hände=Ap
misst=praes patienten=Dp@bei blutdruck=A puls=A temperatur=A
herr=N berger=N operiert=pas wurde=praet,pas,sub klagt=praes schmerzen=Ap@über
amina=N gibt=praes medikament=A ärztin=A fragen=zu
ärztin=N schmerzmittel=A angeordnet=perf hat=perf,sub trägt=praes,sep amina=N dokumentation=A@in:wohin
vormittag=N ist=praes,sub nimmt=praes,refl patienten=A@für,ndek minuten=Ap zeit=A

ende=D@vor:wann nachtdienstes=G informiert=praes pfleger=N david=N kollegin=A patienten=Ap@über
frau=N novak=N sei=k1 nacht=D@in:wann aufgewacht=k1 habe=k1 atemnot=A@über geklagt=k1
sauerstoffsättigung=N sei=k1 gesunken=k1 arzt=N verständigt=pas worden=pas
habe=k1 zustand=N stabilisiert=k1,refl müsse=k1,mod überwacht=pas werden=pas
herrn=D@bei,ndek wagner=D@bei muss=praes,mod verband=N gewechselt=pas werden=pas wunde=N ist=praes,sub
darf=praes,mod untersuchung=G@wegen essen=inf
kollegin=N notiert=praes fragt=praes,sep damit=subj information=N geht=praes,sub

frau=N huber=N tagen=Dp@seit krankenhaus=D@in:wo liegt=praes,sub wirkt=praes
pflegerin=N sara=N setzt=praes,refl bett=A@an:wohin fragt=praes beunruhige=k1,sub
patientin=N erzählt=praes habe=k1 angst=A operation=D@vor geplant=p2 ist=praes,sub
sara=N hört=praes,sep unterbrechen=zu nimmt=praes sorgen=Ap
erklärt=praes worten=Dp@in tag=N ablaufen=fut wird=fut,sub betreuen=fut
fragen=Ap risiken=Dp@zu könne=k1,mod arzt=N beantworten=inf nachmittag=D@an:wann vorbeikomme=k1,sub
ende=D@an:wann gesprächs=G lächelt=praes frau=N huber=N sagt=praes fühle=k1,refl`.split('\n\n').map(s=>s.split('\n').map(l=>Object.fromEntries(l.split(' ').map(x=>{const i=x.indexOf('=');return[x.slice(0,i),x.slice(i+1)]}))));
const TAG={
N:[],
P:[],
A:[],
D:[],
G:[],
At:[],
cn:{N:[],A:[],D:[],G:[]},
after:[],
wo:[],wohin:[],wann:[],
p:[],
ndek:[],
praes:[],
praet:[],
perf:[],
plusq:[],
fut:[],
k1:[],
k2:[],
k2v:[],
pas:[],
p2:[],
inf:[],
zu:[],
mod:[],
sub:[],
sep:[],
refl:[],
subj:[],
pd:[],
pa:[],
pg:[],
pw:[],
con:[]};
const WTAG={als:'subj',obwohl:'subj',weil:'subj',dass:'subj',nachdem:'subj',bevor:'subj',bei:'pd',mit:'pd',von:'pd',durch:'pa','für':'pa',wegen:'pg',innerhalb:'pg',in:'pw',auf:'pw','über':'pw',unter:'pw',
 im:'con in + dem',am:'con an + dem',zum:'con zu + dem',zur:'con zu + der',beim:'con bei + dem',ans:'con an + das',ins:'con in + das',vom:'con von + dem'};
// objašnjenje reči w u rečenici si priče st
function grammar(st,si,w){const L=0;
 const g=NOTES[st]?.[si]?.[w]??WTAG[w];if(!g||g==='-')return'';
 if(g.startsWith('con '))return TAG.con[L]+' '+g.slice(4);
 return g.split(',').map(x=>{
  const m=x.match(/^([NADGP]t?)(p?)(?:@([^:]+))?(?::(\w+))?$/);
  if(!m)return TAG[x][L];
  const [,c,pl,prep,q]=m;
  return(prep?`${TAG.cn[c][L]} ${TAG.after[L]} „${prep}“${q?` (${TAG[q][L]})`:''}`:TAG[c][L])+(pl?', '+TAG.p[L]:'')}).join(' · ')}

/* Prevod osnovnog oblika za imenice koje su u pričama samo u množini ili drugom padežu. */
const LEMMA={Bahnhof:[],Patient:[],Schmerz:[],Nachtdienst:[],Monat:[],Kollege:[],'Fähigkeit':[],'Aufstiegsmöglichkeit':[],Arbeitszeit:[],Minute:[],Marone:[],Routineaufgabe:[],'Straße':[],Hand:[],Sorge:[],'Gespräch':[],Geschenk:[],Kind:[],Werkzeug:[],Ergebnis:[],System:[],Wort:[],Risiko:[],Weihnachtsmarkt:[],Bereich:[],Arbeitsplatz:[],Umstand:[],Fachmann:[],'E-Mail':[],Besucher:[],'Befürworter':[],Kritiker:[],Fehler:[],Tag:[],Woche:[],Stelle:[],Markt:[],Herr:[]};
