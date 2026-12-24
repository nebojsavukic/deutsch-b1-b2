/* Dodatni primeri i gramatička objašnjenja uz reči. Novo dodaj NA KRAJ nizova: redni broj je oznaka vežbe u bazi. */

/* ---------- RED REČI: pravila po ključu, pa [ključ, tema, nemački, sr, en, hi, druge tačne varijante] ---------- */
const RL={weil:0,sp:1,ob:2,rel:3,inv:4,zu:5,k2:6,pas:7,nachdem:8,k1:9,je:10,modv:11};
for(const k in RL)RL[k]=ORDER[RL[k]][5];
Object.assign(RL,{
dass:['Posle <b>dass</b> i <b>damit</b> lični glagol ide na <b>kraj</b> rečenice.','After <b>dass</b> and <b>damit</b> the conjugated verb goes to the <b>end</b>.','<b>dass</b> और <b>damit</b> के बाद रूपांतरित क्रिया <b>अंत</b> में जाती है।'],
um:['Cilj radnje: <b>um … zu + infinitiv</b>. „zu + infinitiv“ stoji na kraju.','Purpose: <b>um … zu + infinitive</b>. "zu + infinitive" stands at the end.','उद्देश्य: <b>um … zu + infinitive</b>। "zu + infinitive" अंत में आता है।'],
trotz:['Posle <b>trotzdem</b> odmah ide glagol, pa subjekat: trotzdem <b>sind wir</b> …','After <b>trotzdem</b> comes the verb, then the subject: trotzdem <b>sind wir</b> …','<b>trotzdem</b> के बाद पहले क्रिया, फिर कर्ता: trotzdem <b>sind wir</b> …'],
perf:['Perfekt: <b>haben/sein</b> je na drugom mestu, a <b>Partizip II</b> na kraju.','Perfekt: <b>haben/sein</b> is in second place, the <b>Partizip II</b> at the end.','Perfekt: <b>haben/sein</b> दूसरे स्थान पर, <b>Partizip II</b> अंत में।'],
modal:['Modalni glagol je na drugom mestu, a <b>infinitiv</b> na kraju.','The modal verb is in second place, the <b>infinitive</b> at the end.','Modal क्रिया दूसरे स्थान पर, <b>infinitive</b> अंत में।'],
datakk:['Kad su oba objekta u rečenici, obično prvo ide <b>dativ</b> (kome?), pa <b>akuzativ</b> (šta?).','With two objects, the <b>dative</b> (to whom?) usually comes before the <b>accusative</b> (what?).','दो कर्म हों तो आम तौर पर पहले <b>Dativ</b> (किसको?), फिर <b>Akkusativ</b> (क्या?)।'],
sep:['Kod odvojivih glagola prefiks ide na <b>kraj</b>: ich <b>gebe</b> … <b>zurück</b>.','With separable verbs the prefix goes to the <b>end</b>: ich <b>gebe</b> … <b>zurück</b>.','विभाज्य क्रियाओं में उपसर्ग <b>अंत</b> में जाता है: ich <b>gebe</b> … <b>zurück</b>।']});
const ORDER_TH=ORDER.map(()=>'life');
[
['weil','care','Die Patientin muss liegen bleiben , weil sie Fieber hat','Pacijentkinja mora da ostane u krevetu jer ima temperaturu.','The patient has to stay in bed because she has a fever.','मरीज़ को लेटे रहना है क्योंकि उन्हें बुख़ार है।'],
['weil','life','Ich komme später , weil der Bus Verspätung hat','Doći ću kasnije jer autobus kasni.','I’ll come later because the bus is late.','मैं देर से आऊँगा क्योंकि बस लेट है।'],
['weil','care','Ich rufe den Arzt , weil der Patient starke Schmerzen hat','Zovem lekara jer pacijent ima jake bolove.','I’m calling the doctor because the patient is in severe pain.','मैं डॉक्टर को बुला रहा हूँ क्योंकि मरीज़ को तेज़ दर्द है।'],
['sp','life','Obwohl die Wohnung klein ist , gefällt sie uns sehr','Iako je stan mali, veoma nam se sviđa.','Although the flat is small, we like it a lot.','हालाँकि फ़्लैट छोटा है, हमें बहुत पसंद है।'],
['ob','care','Die Pflegerin fragt , ob der Patient Allergien hat','Medicinska sestra pita da li pacijent ima alergije.','The nurse asks whether the patient has any allergies.','नर्स पूछती है कि मरीज़ को कोई एलर्जी है या नहीं।'],
['ob','life','Er fragt , ob das Zimmer noch frei ist','On pita da li je soba još slobodna.','He asks whether the room is still available.','वह पूछता है कि कमरा अभी ख़ाली है या नहीं।'],
['rel','care','Der Arzt , mit dem ich gesprochen habe , ist sehr freundlich','Lekar sa kojim sam razgovarao veoma je ljubazan.','The doctor I spoke with is very friendly.','जिस डॉक्टर से मैंने बात की, वे बहुत मिलनसार हैं।'],
['rel','life','Das ist die Nachbarin , deren Hund immer bellt','To je komšinica čiji pas stalno laje.','That is the neighbour whose dog is always barking.','यह वह पड़ोसन है जिसका कुत्ता हमेशा भौंकता है।'],
['inv','care','Nach der Operation braucht der Patient viel Ruhe','Posle operacije pacijentu treba mnogo mira.','After the operation the patient needs a lot of rest.','ऑपरेशन के बाद मरीज़ को बहुत आराम चाहिए।'],
['inv','life','Am Wochenende fahren wir mit den Kindern ans Meer','Za vikend idemo sa decom na more.','At the weekend we’re going to the seaside with the children.','सप्ताहांत में हम बच्चों के साथ समुद्र किनारे जा रहे हैं।',['Am Wochenende fahren wir ans Meer mit den Kindern']],
['zu','care','Vergessen Sie nicht , die Hände zu desinfizieren','Ne zaboravite da dezinfikujete ruke.','Don’t forget to disinfect your hands.','हाथ कीटाणुरहित करना न भूलें।'],
['zu','life','Es ist wichtig , jeden Tag ein bisschen zu üben','Važno je vežbati svaki dan po malo.','It is important to practise a little every day.','हर दिन थोड़ा अभ्यास करना ज़रूरी है।'],
['sp','care','Wenn Sie Schmerzen haben , klingeln Sie bitte','Ako imate bolove, molim vas pozvonite.','If you are in pain, please ring the bell.','दर्द हो तो कृपया घंटी बजाएँ।',['Wenn Sie Schmerzen haben , bitte klingeln Sie']],
['sp','life','Wenn das Wetter schön ist , gehen wir schwimmen','Ako vreme bude lepo, idemo na plivanje.','If the weather is nice, we’ll go swimming.','मौसम अच्छा हुआ तो हम तैरने जाएँगे।'],
['pas','care','Der Blutdruck wird dreimal am Tag gemessen','Krvni pritisak se meri tri puta dnevno.','Blood pressure is measured three times a day.','रक्तचाप दिन में तीन बार मापा जाता है।'],
['pas','life','Das Auto wird morgen in der Werkstatt repariert','Auto se sutra popravlja u radionici.','The car is being repaired at the garage tomorrow.','गाड़ी कल वर्कशॉप में ठीक की जाएगी।',['Das Auto wird in der Werkstatt morgen repariert']],
['pas','care','Der Verband muss heute gewechselt werden','Zavoj danas mora da se promeni.','The dressing has to be changed today.','पट्टी आज बदलनी है।'],
['nachdem','life','Nachdem sie eingekauft hatte , kochte sie das Abendessen','Nakon što je obavila kupovinu, skuvala je večeru.','After she had done the shopping, she cooked dinner.','ख़रीदारी करने के बाद उसने रात का खाना बनाया।'],
['nachdem','care','Nachdem die Ärztin ihn untersucht hatte , durfte er nach Hause gehen','Nakon što ga je lekarka pregledala, smeo je da ide kući.','After the doctor had examined him, he was allowed to go home.','डॉक्टर के जाँच करने के बाद उन्हें घर जाने की अनुमति मिली।'],
['k1','care','Der Patient sagt , er habe schlecht geschlafen','Pacijent kaže da je loše spavao.','The patient says he slept badly.','मरीज़ कहते हैं कि वे ठीक से नहीं सोए।'],
['k1','life','Der Vermieter sagt , er wisse nichts davon','Stanodavac kaže da ne zna ništa o tome.','The landlord says he knows nothing about it.','मकान मालिक कहता है कि उसे इसके बारे में कुछ नहीं पता।'],
['je','care','Je mehr Sie trinken , desto besser wirkt das Medikament','Što više pijete, to lek bolje deluje.','The more you drink, the better the medicine works.','आप जितना ज़्यादा पानी पिएँगे, दवा उतना अच्छा असर करेगी।'],
['je','life','Je länger ich hier lebe , desto besser verstehe ich die Leute','Što duže živim ovde, to bolje razumem ljude.','The longer I live here, the better I understand people.','मैं यहाँ जितना ज़्यादा रहता हूँ, लोगों को उतना बेहतर समझता हूँ।'],
['dass','care','Ich schreibe alles auf , damit wir nichts vergessen','Sve zapisujem da ništa ne zaboravimo.','I write everything down so that we don’t forget anything.','मैं सब कुछ लिख लेता हूँ ताकि हम कुछ न भूलें।'],
['dass','life','Er spricht so leise , dass ihn niemand versteht','Govori tako tiho da ga niko ne razume.','He speaks so quietly that nobody understands him.','वह इतना धीरे बोलता है कि कोई उसे समझ नहीं पाता।',['Er spricht so leise , dass niemand ihn versteht']],
['um','care','Sie setzt sich ans Bett , um mit ihm zu sprechen','Seda pored kreveta da bi razgovarala s njim.','She sits down by the bed to talk to him.','वह उससे बात करने के लिए बिस्तर के पास बैठती है।'],
['um','life','Sie spart Geld , um eine Reise zu machen','Štedi novac da bi otišla na putovanje.','She is saving money to go on a trip.','वह यात्रा करने के लिए पैसे बचा रही है।'],
['modal','life','Morgen muss ich früh aufstehen','Sutra moram rano da ustanem.','I have to get up early tomorrow.','कल मुझे जल्दी उठना है।'],
['modal','care','Heute darf Herr Berger wieder aufstehen','Danas gospodin Berger ponovo sme da ustane.','Today Mr Berger is allowed to get up again.','आज श्री बर्गर को फिर से उठने की अनुमति है।'],
['perf','life','Ich habe den Termin leider vergessen','Nažalost sam zaboravio termin.','Unfortunately I forgot the appointment.','अफ़सोस, मैं अपॉइंटमेंट भूल गया।',['Ich habe leider den Termin vergessen']],
['perf','care','Heute Morgen hat Frau Huber gut gegessen','Jutros je gospođa Huber lepo jela.','This morning Ms Huber ate well.','आज सुबह श्रीमती हूबर ने अच्छे से खाया।'],
['trotz','life','Es war spät , trotzdem sind wir noch spazieren gegangen','Bilo je kasno, ali smo ipak još otišli u šetnju.','It was late, but we still went for a walk.','देर हो चुकी थी, फिर भी हम टहलने गए।'],
['trotz','care','Der Dienst war anstrengend , trotzdem hat sie gelächelt','Smena je bila naporna, a ona se ipak smešila.','The shift was exhausting, but she still smiled.','पाली थकाने वाली थी, फिर भी वह मुस्कुराई।'],
['sp','life','Als ich in Wien ankam , kannte ich niemanden','Kad sam stigao u Beč, nisam poznavao nikoga.','When I arrived in Vienna, I didn’t know anyone.','जब मैं वियना पहुँचा, तो किसी को नहीं जानता था।'],
['sp','care','Sobald ich fertig bin , bringe ich Ihnen Wasser','Čim završim, donosim vam vodu.','As soon as I’m done, I’ll bring you some water.','जैसे ही मेरा काम ख़त्म होगा, मैं आपके लिए पानी लाऊँगा।'],
['zu','life','Er ist gegangen , ohne ein Wort zu sagen','Otišao je a da nije rekao ni reč.','He left without saying a word.','वह बिना एक शब्द कहे चला गया।'],
['zu','care','Der Arzt rät ihm , weniger zu rauchen','Lekar mu savetuje da manje puši.','The doctor advises him to smoke less.','डॉक्टर उन्हें कम सिगरेट पीने की सलाह देते हैं।'],
['datakk','life','Der Lehrer erklärt uns die Grammatik','Nastavnik nam objašnjava gramatiku.','The teacher explains the grammar to us.','शिक्षक हमें व्याकरण समझाते हैं।'],
['datakk','care','Die Ärztin verschreibt dem Patienten ein Medikament','Lekarka pacijentu prepisuje lek.','The doctor prescribes the patient a medicine.','डॉक्टर मरीज़ को एक दवा लिखती हैं।'],
['sep','life','Ich gebe dir morgen das Buch zurück','Sutra ti vraćam knjigu.','I’ll give you the book back tomorrow.','मैं कल तुम्हें किताब लौटा दूँगा।',['Ich gebe dir das Buch morgen zurück']],
['sep','care','Die Pflegerin zieht dem Kind die Jacke aus','Medicinska sestra detetu skida jaknu.','The nurse takes the child’s jacket off.','नर्स बच्चे की जैकेट उतारती है।'],
['k2','life','Wenn ich du wäre , würde ich zum Arzt gehen','Da sam na tvom mestu, otišao bih kod lekara.','If I were you, I would go to the doctor.','मैं तुम्हारी जगह होता तो डॉक्टर के पास जाता।'],
['k2','care','Wenn wir mehr Personal hätten , wäre die Arbeit leichter','Da imamo više osoblja, posao bi bio lakši.','If we had more staff, the work would be easier.','अगर हमारे पास ज़्यादा कर्मचारी होते, तो काम आसान होता।'],
['modv','life','Du hättest mich gestern anrufen sollen','Trebalo je da me pozoveš juče.','You should have called me yesterday.','तुम्हें कल मुझे फ़ोन करना चाहिए था।'],
['modv','care','Er hätte die Tabletten früher nehmen müssen','Trebalo je ranije da uzme tablete.','He should have taken the tablets earlier.','उन्हें गोलियाँ पहले लेनी चाहिए थीं।'],
['rel','care','Die Tabletten , die Sie morgens nehmen , liegen hier','Tablete koje uzimate ujutru stoje ovde.','The tablets you take in the morning are here.','जो गोलियाँ आप सुबह लेते हैं, वे यहाँ रखी हैं।'],
['rel','life','Der Zug , auf den wir warten , hat Verspätung','Voz koji čekamo kasni.','The train we are waiting for is late.','जिस ट्रेन का हम इंतज़ार कर रहे हैं, वह लेट है।'],
['weil','care','Er darf nichts essen , weil er morgen operiert wird','Ne sme ništa da jede jer sutra ima operaciju.','He is not allowed to eat because he is being operated on tomorrow.','वे कुछ नहीं खा सकते क्योंकि कल उनका ऑपरेशन है।']
].forEach(([k,th,de,sr,en,hi,alt])=>{ORDER.push([de,sr,en,hi,UI_RULE(k),RL[k],alt]);ORDER_TH.push(th)});
function UI_RULE(k){return {weil:'weil',ob:'ob',nachdem:'nachdem',k1:'Konjunktiv I',k2:'Konjunktiv II',je:'je … desto',dass:'dass / damit',um:'um … zu',trotz:'trotzdem',perf:'Perfekt',datakk:'Dativ + Akkusativ',
 sp:['sporedna rečenica na početku','subordinate clause first','आश्रित उपवाक्य पहले'],rel:ORDER[3][4],inv:ORDER[4][4],zu:ORDER[5][4],pas:ORDER[7][4],modv:ORDER[11][4],
 modal:['modalni glagol','modal verb','modal क्रिया'],sep:['odvojivi glagol','separable verb','विभाज्य क्रिया']}[k]}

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
`helfen|dem Patienten|pomagati pacijentu|help the patient|मरीज़ की मदद करना|helfe hilfst hilft helfen helft helfen|half halfst half halfen halft halfen|geholfen
messen|den Blutdruck|meriti pritisak|measure the blood pressure|रक्तचाप मापना|messe misst misst messen messt messen|maß maßest maß maßen maßt maßen|gemessen
geben|eine Spritze|dati injekciju|give an injection|इंजेक्शन देना|gebe gibst gibt geben gebt geben|gab gabst gab gaben gabt gaben|gegeben
nehmen|ein Medikament|uzeti lek|take a medicine|दवा लेना|nehme nimmst nimmt nehmen nehmt nehmen|nahm nahmst nahm nahmen nahmt nahmen|genommen
pflegen|kranke Menschen|negovati bolesne|care for sick people|बीमार लोगों की देखभाल करना|pflege pflegst pflegt pflegen pflegt pflegen|pflegte pflegtest pflegte pflegten pflegtet pflegten|gepflegt
sprechen|mit dem Arzt|razgovarati sa lekarom|talk to the doctor|डॉक्टर से बात करना|spreche sprichst spricht sprechen sprecht sprechen|sprach sprachst sprach sprachen spracht sprachen|gesprochen
schlafen|sehr lange|dugo spavati|sleep very long|बहुत देर तक सोना|schlafe schläfst schläft schlafen schlaft schlafen|schlief schliefst schlief schliefen schlieft schliefen|geschlafen
verstehen|die Frage|razumeti pitanje|understand the question|सवाल समझना|verstehe verstehst versteht verstehen versteht verstehen|verstand verstandst verstand verstanden verstandet verstanden|verstanden
finden|den Schlüssel|naći ključ|find the key|चाबी ढूँढ लेना|finde findest findet finden findet finden|fand fandst fand fanden fandet fanden|gefunden
trinken|ein Glas Wasser|popiti čašu vode|drink a glass of water|एक गिलास पानी पीना|trinke trinkst trinkt trinken trinkt trinken|trank trankst trank tranken trankt tranken|getrunken
waschen|das Auto|prati auto|wash the car|गाड़ी धोना|wasche wäschst wäscht waschen wascht waschen|wusch wuschst wusch wuschen wuscht wuschen|gewaschen
lernen|Deutsch|učiti nemački|learn German|जर्मन सीखना|lerne lernst lernt lernen lernt lernen|lernte lerntest lernte lernten lerntet lernten|gelernt`.split('\n').forEach(l=>{const [i,c,sr,en,hi,pr,pt,p2]=l.split('|');V.push({i,c,tr:[sr,en,hi],pr:pr.split(' '),pt:pt.split(' '),p2,a:'haben'})});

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
N:['Nominativ: subjekat (ko? šta?)','Nominative: the subject (who? what?)','Nominativ: कर्ता (कौन? क्या?)'],
P:['Nominativ uz glagol sein (šta je to?)','Nominative with the verb sein (what is it?)','sein क्रिया के साथ Nominativ (वह क्या है?)'],
A:['Akuzativ: direktni objekat (koga? šta?)','Accusative: direct object (whom? what?)','Akkusativ: प्रत्यक्ष कर्म (किसको? क्या?)'],
D:['Dativ: indirektni objekat (kome?)','Dative: indirect object (to whom?)','Dativ: अप्रत्यक्ष कर्म (किसको?)'],
G:['Genitiv: pripadnost (čiji? čega?)','Genitive: possession (whose? of what?)','Genitiv: संबंध (किसका?)'],
At:['Akuzativ za vreme, bez predloga (kada? koliko dugo?)','Accusative of time, without a preposition (when? how long?)','समय के लिए Akkusativ, बिना पूर्वसर्ग (कब? कितनी देर?)'],
cn:{N:['Nominativ','Nominative','Nominativ'],A:['Akuzativ','Accusative','Akkusativ'],D:['Dativ','Dative','Dativ'],G:['Genitiv','Genitive','Genitiv']},
after:['posle predloga','after the preposition','पूर्वसर्ग के बाद:'],
wo:['gde?','where?','कहाँ?'],wohin:['kuda?','where to?','किधर?'],wann:['kada?','when?','कब?'],
p:['množina','plural','बहुवचन'],
ndek:['N-deklinacija: imenica dobija nastavak -(e)n','N-declension: the noun takes the ending -(e)n','N-विभक्ति: संज्ञा के अंत में -(e)n'],
praes:['Präsens: sadašnje vreme','Präsens: present tense','Präsens: वर्तमान काल'],
praet:['Präteritum: prošlo vreme u pričanju i pisanju','Präteritum: past tense for stories and writing','Präteritum: कहानी और लेखन का भूतकाल'],
perf:['Perfekt: haben/sein + Partizip II, prošlo vreme','Perfekt: haben/sein + Partizip II, past tense','Perfekt: haben/sein + Partizip II, भूतकाल'],
plusq:['Plusquamperfekt: hatte/war + Partizip II, desilo se pre druge prošle radnje','Plusquamperfekt: hatte/war + Partizip II, happened before another past action','Plusquamperfekt: hatte/war + Partizip II, दूसरी भूतकालीन घटना से पहले'],
fut:['Futur I: werden + infinitiv, buduće vreme ili pretpostavka','Futur I: werden + infinitive, future or assumption','Futur I: werden + infinitive, भविष्य या अनुमान'],
k1:['Konjunktiv I: prenosi se šta je neko rekao','Konjunktiv I: reports what someone said','Konjunktiv I: किसी की कही बात बताना'],
k2:['Konjunktiv II: moguće, nestvarno ili učtivo','Konjunktiv II: possible, unreal or polite','Konjunktiv II: संभव, अवास्तविक या विनम्र'],
k2v:['Konjunktiv II za prošlost: hätte/wäre + Partizip II, nije se stvarno desilo','Past Konjunktiv II: hätte/wäre + Partizip II, did not really happen','भूतकाल का Konjunktiv II: hätte/wäre + Partizip II, असल में नहीं हुआ'],
pas:['Pasiv: werden + Partizip II, važno je šta se radi, a ne ko to radi','Passive: werden + Partizip II, the action matters, not who does it','कर्मवाच्य: werden + Partizip II, काम ज़रूरी है, करने वाला नहीं'],
p2:['Partizip II kao pridev: opisuje stanje','Partizip II as an adjective: describes a state','विशेषण के रूप में Partizip II: अवस्था बताता है'],
inf:['Infinitiv uz pomoćni ili modalni glagol, stoji na kraju','Infinitive with an auxiliary or modal verb, at the end','सहायक या modal क्रिया के साथ infinitive, अंत में'],
zu:['Infinitiv sa „zu“, stoji na kraju','Infinitive with "zu", at the end','"zu" के साथ infinitive, अंत में'],
mod:['modalni glagol','modal verb','modal क्रिया'],
sub:['sporedna rečenica, zato je glagol na kraju','subordinate clause, so the verb is at the end','आश्रित उपवाक्य, इसलिए क्रिया अंत में'],
sep:['odvojivi glagol, prefiks je na kraju','separable verb, the prefix is at the end','विभाज्य क्रिया, उपसर्ग अंत में'],
refl:['povratni glagol (sich)','reflexive verb (sich)','निजवाचक क्रिया (sich)'],
subj:['Veznik: posle njega lični glagol ide na kraj','Conjunction: the conjugated verb goes to the end','संयोजक: इसके बाद रूपांतरित क्रिया अंत में जाती है'],
pd:['Predlog, uvek sa dativom','Preposition, always with the dative','पूर्वसर्ग, हमेशा Dativ के साथ'],
pa:['Predlog, uvek sa akuzativom','Preposition, always with the accusative','पूर्वसर्ग, हमेशा Akkusativ के साथ'],
pg:['Predlog sa genitivom','Preposition with the genitive','Genitiv के साथ पूर्वसर्ग'],
pw:['Predlog: gde? + dativ, kuda? + akuzativ','Preposition: where? + dative, where to? + accusative','पूर्वसर्ग: कहाँ? + Dativ, किधर? + Akkusativ'],
con:['Spojeno:','Contraction:','संधि:']};
const WTAG={als:'subj',obwohl:'subj',weil:'subj',dass:'subj',nachdem:'subj',bevor:'subj',bei:'pd',mit:'pd',von:'pd',durch:'pa','für':'pa',wegen:'pg',innerhalb:'pg',in:'pw',auf:'pw','über':'pw',unter:'pw',
 im:'con in + dem',am:'con an + dem',zum:'con zu + dem',zur:'con zu + der',beim:'con bei + dem',ans:'con an + das',ins:'con in + das',vom:'con von + dem'};
// objašnjenje reči w u rečenici si priče st, na jeziku L (0 sr, 1 en, 2 hi)
function grammar(st,si,w,L){
 const g=NOTES[st]?.[si]?.[w]??WTAG[w];if(!g||g==='-')return'';
 if(g.startsWith('con '))return TAG.con[L]+' '+g.slice(4);
 return g.split(',').map(x=>{
  const m=x.match(/^([NADGP]t?)(p?)(?:@([^:]+))?(?::(\w+))?$/);
  if(!m)return TAG[x][L];
  const [,c,pl,prep,q]=m;
  return(prep?`${TAG.cn[c][L]} ${TAG.after[L]} „${prep}“${q?` (${TAG[q][L]})`:''}`:TAG[c][L])+(pl?', '+TAG.p[L]:'')}).join(' · ')}

/* Prevod osnovnog oblika za imenice koje su u pričama samo u množini ili drugom padežu. */
const LEMMA={Bahnhof:['železnička stanica','train station','रेलवे स्टेशन'],Patient:['pacijent','patient','मरीज़'],Schmerz:['bol','pain','दर्द'],Nachtdienst:['noćna smena','night shift','रात की पाली'],Monat:['mesec (u godini)','month','महीना'],Kollege:['kolega','colleague','सहकर्मी'],'Fähigkeit':['sposobnost','skill, ability','क्षमता'],'Aufstiegsmöglichkeit':['mogućnost napredovanja','promotion opportunity','तरक़्क़ी का अवसर'],Arbeitszeit:['radno vreme','working hours','काम का समय'],Minute:['minut','minute','मिनट'],Marone:['pečeni kesten','roasted chestnut','भुना हुआ चेस्टनट'],Routineaufgabe:['rutinski zadatak','routine task','नियमित काम'],'Straße':['ulica','street','सड़क'],Hand:['ruka, šaka','hand','हाथ'],Sorge:['briga','worry','चिंता'],'Gespräch':['razgovor','conversation','बातचीत'],Geschenk:['poklon','gift','उपहार'],Kind:['dete','child','बच्चा'],Werkzeug:['alat','tool','उपकरण'],Ergebnis:['rezultat','result','नतीजा'],System:['sistem','system','सिस्टम'],Wort:['reč','word','शब्द'],Risiko:['rizik','risk','जोखिम'],Weihnachtsmarkt:['božićni vašar','Christmas market','क्रिसमस बाज़ार'],Bereich:['oblast','area, field','क्षेत्र'],Arbeitsplatz:['radno mesto','job, workplace','नौकरी, कार्यस्थल'],Umstand:['okolnost','circumstance','परिस्थिति'],Fachmann:['stručnjak','expert','विशेषज्ञ'],'E-Mail':['mejl','email','ईमेल'],Besucher:['posetilac','visitor','आगंतुक'],'Befürworter':['pristalica','supporter','समर्थक'],Kritiker:['kritičar','critic','आलोचक'],Fehler:['greška','mistake','ग़लती'],Tag:['dan','day','दिन'],Woche:['nedelja (sedam dana)','week','सप्ताह'],Stelle:['radno mesto','job, position','पद, नौकरी'],Markt:['pijaca, vašar','market','बाज़ार'],Herr:['gospodin','Mr, gentleman','श्रीमान']};
