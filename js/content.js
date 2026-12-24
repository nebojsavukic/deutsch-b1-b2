/* Sadržaj: tekstovi, rečnik, priče, vežbe i gramatika.
   Nove priče, rečenice i teme dodaj NA KRAJ niza: redni broj je oznaka vežbe u bazi. */
/* ---------- TEKSTOVI INTERFEJSA: [srpski, english, hindi] ---------- */
const UI={
sub:['Čitaj, slaži rečenice, gradi vremena, savladaj gramatiku','Read, build sentences, form tenses, master grammar','पढ़ें, वाक्य बनाएँ, काल बनाएँ, व्याकरण सीखें'],
pts:['bodova','points','अंक'],streak:['dana zaredom','day streak','लगातार दिन'],mywordsN:['mojih reči','my words','मेरे शब्द'],
lang:['Jezik:','Language:','भाषा:'],
tRead:['Čitanje','Reading','पढ़ना'],tOrder:['Red reči','Word order','शब्द क्रम'],tTense:['Vremena','Tenses','काल'],tGram:['Gramatika','Grammar','व्याकरण'],
rH:['Čitaj i klikni na reč','Read and tap a word','पढ़ें और किसी शब्द पर टैप करें'],
rP:['Klikni na bilo koju reč za prevod. Dugme „rečenica“ prevodi celu rečenicu, a „slušaj“ je čita naglas.','Tap any word to see its translation. "sentence" translates the whole sentence and "listen" reads it aloud.','किसी भी शब्द पर टैप करके उसका अनुवाद देखें। "वाक्य" पूरे वाक्य का अनुवाद दिखाता है और "सुनें" उसे ज़ोर से पढ़ता है।'],
sentB:['rečenica','sentence','वाक्य'],listen:['slušaj','listen','सुनें'],Listen:['Slušaj','Listen','सुनें'],
showTr:['Prikaži sve prevode','Show all translations','सभी अनुवाद दिखाएँ'],hideTr:['Sakrij prevode','Hide translations','अनुवाद छिपाएँ'],
readAll:['Slušaj celu priču','Listen to the whole story','पूरी कहानी सुनें'],
done:['Pročitao sam (+20)','I read it (+20)','मैंने पढ़ लिया (+20)'],already:['Već pročitano ✓','Already read ✓','पहले ही पढ़ लिया ✓'],bravo:['Bravo! +20','Well done! +20','शाबाश! +20'],
myW:['Moje reči','My words','मेरे शब्द'],noSaved:['Klikni na reč, pa na „Sačuvaj“, i pojaviće se ovde.','Tap a word, then "Save", and it will appear here.','किसी शब्द पर टैप करें, फिर "सहेजें" दबाएँ, और वह यहाँ दिखेगा।'],
save:['Sačuvaj','Save','सहेजें'],saved:['Sačuvano','Saved','सहेजा गया'],close:['Zatvori','Close','बंद करें'],del:['Obriši','Delete','हटाएँ'],
noDict:['(ove reči nema u rečniku, pogledaj prevod rečenice)','(this word is not in the dictionary, see the sentence translation)','(यह शब्द शब्दकोश में नहीं है, वाक्य का अनुवाद देखें)'],
oH:['Složi rečenicu','Build the sentence','वाक्य बनाएँ'],
oP:['Klikni na reči redom. Pogrešna reč se zatrese i vrati nazad. Ostaju samo tačne.','Tap the words in order. A wrong word shakes and goes back. Only correct words stay.','शब्दों को सही क्रम में टैप करें। गलत शब्द हिलकर वापस चला जाता है। सिर्फ़ सही शब्द रहते हैं।'],
skip:['Preskoči','Skip','छोड़ें'],next:['Sledeća rečenica','Next sentence','अगला वाक्य'],rule:['Pravilo:','Rule:','नियम:'],
wrongW:['Ta reč ne ide ovde. Pokušaj ponovo.','That word doesn\u2019t go here. Try again.','यह शब्द यहाँ नहीं आता। फिर से कोशिश करें।'],
perfect:['Savršeno, bez greške!','Perfect, no mistakes!','बिल्कुल सही, कोई गलती नहीं!'],correct:['Tačno!','Correct!','सही!'],mistakes:['grešaka','mistakes','गलतियाँ'],
tH:['Gradi vremena','Build tenses','काल बनाएँ'],
tP:['Istraži kako se pravi svako vreme, pa u vežbi sam složi glagol.','Explore how each tense is formed, then build the verb yourself in the exercise.','देखें कि हर काल कैसे बनता है, फिर अभ्यास में ख़ुद क्रिया बनाएँ।'],
verb:['Glagol','Verb','क्रिया'],person:['Osoba','Person','पुरुष'],
tlPre:['pre prošlosti','before the past','भूत से पहले'],tlPast:['prošlost','past','भूतकाल'],tlNow:['sada','now','अभी'],tlFut:['budućnost','future','भविष्य'],
ex:['Vežba','Exercise','अभ्यास'],newT:['Novi zadatak','New task','नया अभ्यास'],pers:['osoba','person','पुरुष'],tense:['vreme','tense','काल'],
firstFin:['Prvo ide lični (konjugovani) glagol. Pokušaj ponovo.','The conjugated verb comes first. Try again.','पहले रूपांतरित (conjugated) क्रिया आती है। फिर से कोशिश करें।'],
wrongForm:['Nije taj oblik. Pogledaj pravilo i probaj ponovo.','Not that form. Check the rule and try again.','यह रूप सही नहीं है। नियम देखें और फिर से कोशिश करें।'],
gH:['Gramatika B1–B2','Grammar B1–B2','व्याकरण B1–B2'],
gP:['Izaberi temu, pročitaj kratko pravilo i proveri se u kvizu.','Pick a topic, read the short rule and test yourself in the quiz.','एक विषय चुनें, छोटा नियम पढ़ें और क्विज़ में ख़ुद को जाँचें।'],
quiz:['Kviz','Quiz','क्विज़'],all:['Sve teme','All topics','सभी विषय'],sQuiz:['Proveri da li si razumeo priču','Check that you understood the story','जाँचें कि आपने कहानी समझी या नहीं'],hintS:['Nije tačno. Pogledaj označenu rečenicu u priči.','Not quite. Look at the highlighted sentence in the story.','सही नहीं है। कहानी में चिह्नित वाक्य देखें।'],quizDone:['Sve tačno! ✓','All correct! ✓','सब सही! ✓'],
TH:[['Posao i karijera','Work and career','काम और करियर'],['Svakodnevni život','Everyday life','रोज़मर्रा की ज़िंदगी'],['Putovanja i kultura','Travel and culture','यात्रा और संस्कृति'],['Društvo i tehnologija','Society and technology','समाज और तकनीक']],topicDone:['Tema završena! ✓','Topic complete! ✓','विषय पूरा हुआ! ✓']
};

/* ---------- REČNIK: reč|srpski|english|hindi ---------- */
const GL=`als|kada; kao|when; as|जब
lena|Lena (ime)|Lena (name)|लेना (नाम)
letzten|prošle|last|पिछली
herbst|jesen|autumn|शरद ऋतु
nach|u, ka; posle|to; after|की ओर; के बाद
wien|Beč|Vienna|वियना
zog|preselila se (ziehen)|moved (ziehen)|चली गई (ziehen)
kannte|poznavala je (kennen)|knew (kennen)|जानती थी (kennen)
sie|ona; oni; nju|she; they; her|वह; वे
dort|tamo|there|वहाँ
niemanden|nikoga|nobody|किसी को नहीं
hatte|imala je (haben)|had (haben)|था / थी (haben)
zwar|doduše|admittedly|हालाँकि
einen|jedan (akuzativ)|a, one|एक
arbeitsvertrag|ugovor o radu|employment contract|नौकरी का अनुबंध
aber|ali|but|लेकिन
noch|još|still, yet|अभी तक
keine|nijedan, nema|no, none|कोई नहीं
wohnung|stan|flat, apartment|घर, फ़्लैट
gefunden|pronašla (finden)|found (finden)|पाया (finden)
in|u|in|में
den|(član: akuzativ m. r. / dativ mn.)|the|(आर्टिकल)
ersten|prvim|first|पहले
wochen|nedelje|weeks|हफ़्ते
wohnte|živela je (wohnen)|lived, stayed (wohnen)|रहती थी (wohnen)
bei|kod|at, with|के यहाँ
einer|jednoj (dativ); jednog|a, one|एक
kollegin|koleginica|colleague (female)|सहकर्मी (महिला)
die|(član ž. r. / mn.); koja|the; who, which|(आर्टिकल); जो
ihr|njoj; njen; vi|her; to her; you (pl.)|उसे; उसका; तुम लोग
viel|mnogo|a lot|बहुत
über|o; preko|about; over|के बारे में
stadt|grad|city|शहर
erzählte|pričala je (erzählen)|told (erzählen)|बताया (erzählen)
obwohl|iako|although|हालाँकि
arbeit|posao, rad|work|काम
anstrengend|naporan|exhausting|थकाने वाला
war|bio / bila je (sein)|was (sein)|था / थी (sein)
machte|pravila je (machen)|made, did (machen)|किया (machen)
spaß|zabava (Spaß machen = biti zabavno)|fun (Spaß machen = to be fun)|मज़ा
von|od|from, of|से
anfang|početak|beginning|शुरुआत
an|na; od|at, on|पर
zwei|dva|two|दो
monaten|meseci|months|महीने
wurde|postao je; (pasiv)|became; was (passive)|हुआ; (कर्मवाच्य)
endlich|konačno|finally|आख़िरकार
eine|jedna|a, one|एक
kleine|mala|small|छोटा
der|(član m. r.; dativ/genitiv ž. r.)|the|(आर्टिकल)
nähe|blizina (in der Nähe = u blizini)|proximity (in der Nähe = near)|निकटता (in der Nähe = पास में)
des|(član, genitiv)|of the|का
bahnhofs|železničke stanice|of the train station|रेलवे स्टेशन का
angeboten|ponuđen (anbieten)|offered (anbieten)|पेशकश की गई (anbieten)
hätte|imao bi; da je (Konjunktiv II od haben)|would have (Konj. II)|होता (Konj. II)
damals|tada|back then|तब
gewusst|znala (wissen)|known (wissen)|जाना (wissen)
wie|kako, koliko|how|कैसे, कितना
schwierig|težak|difficult|मुश्किल
suche|potraga; traži (Konj. I od suchen)|search; is looking for (suchen)|खोज; ढूँढ रही है (suchen)
sein|biti; njegov|to be; his|होना; उसका
würde|bi (Konjunktiv II od werden)|would|(होता) — Konj. II
früher|ranije|earlier|पहले
damit|time, s tim|with it|उसके साथ
angefangen|počela (anfangen)|started (anfangen)|शुरू किया (anfangen)
heute|danas|today|आज
fühlt|oseća (fühlen)|feels (fühlen)|महसूस करती है (fühlen)
sich|se|herself, himself|ख़ुद को
zu|kod; za; (uz infinitiv)|to; at|को; के लिए
hause|kuća (zu Hause = kod kuće)|home (zu Hause = at home)|घर (zu Hause = घर पर)
und|i|and|और
möchte|želi|would like|चाहती है
nicht|ne|not|नहीं
mehr|više|more; anymore|और; अब
zurück|nazad|back|वापस
letzte|prošle|last|पिछले
woche|nedelja|week|हफ़्ता
hat|ima; (pomoćni glagol)|has; (auxiliary)|है (सहायक क्रिया)
marko|Marko (ime)|Marko (name)|मार्को (नाम)
vorgenommen|odlučio, naumio (sich vornehmen)|resolved (sich vornehmen)|तय किया (sich vornehmen)
ganzen|ceo|whole|पूरी
abend|veče|evening|शाम
auf|na|on|पर
handy|mobilni telefon|mobile phone|मोबाइल फ़ोन
verzichten|odreći se (auf + akuzativ)|to do without|छोड़ देना
anfangs|u početku|at first|शुरू में
griff|posegnuo je (greifen)|reached (greifen)|हाथ डाला (greifen)
er|on|he|वह
ständig|stalno|constantly|लगातार
tasche|džep; torba|pocket; bag|जेब; थैला
weil|jer|because|क्योंकि
dachte|mislio je (denken)|thought (denken)|सोचा (denken)
nachricht|poruka; vest|message; news|संदेश
bekommen|dobio (bekommen)|received (bekommen)|मिला (bekommen)
stunde|sat (vreme)|hour|घंटा
bemerkte|primetio je (bemerken)|noticed (bemerken)|ग़ौर किया (bemerken)
dass|da|that|कि
ruhiger|mirniji|calmer|अधिक शांत
geworden|postao (werden)|become (werden)|हो गया (werden)
las|čitao je (lesen)|read (lesen)|पढ़ा (lesen)
ein|jedan, neki|a, one|एक
buch|knjiga|book|किताब
das|(član sr. r.); koje|the; which|(आर्टिकल); जो
schon|već|already|पहले से
seit|od, već (vreme)|since, for|से (समय)
seinem|njegovom|his|उसकी
nachttisch|noćni stočić|bedside table|साइड टेबल
lag|ležala je (liegen)|lay (liegen)|पड़ी थी (liegen)
außerdem|osim toga|besides|इसके अलावा
besuchte|posetio je (besuchen)|visited (besuchen)|मिलने गया (besuchen)
seine|svoju, njegovu|his|अपनी, उसकी
großmutter|baka|grandmother|दादी / नानी
statt|umesto|instead of|के बजाय
nur|samo|only|सिर्फ़
kurz|kratko|briefly|थोड़ा, संक्षेप में
schreiben|pisati|to write|लिखना
je|što (je … desto)|the (the more …)|जितना
länger|duže|longer|ज़्यादा लंबा
dauerte|trajalo je (dauern)|lasted (dauern)|चली (dauern)
desto|to (je … desto)|the (… the less)|उतना
weniger|manje|less|कम
vermisste|nedostajao mu je (vermissen)|missed (vermissen)|कमी महसूस की (vermissen)
seitdem|od tada|since then|तब से
plant|planira (planen)|plans (planen)|योजना बनाता है (planen)
jede|svake|every|हर
dem|(član, dativ)|the|(आर्टिकल)
ausgeschaltet|isključen (ausschalten)|switched off (ausschalten)|बंद (ausschalten)
bleibt|ostaje (bleiben)|stays (bleiben)|रहता है (bleiben)
nachdem|nakon što|after|के बाद
ana|Ana (ime)|Ana (name)|आना (नाम)
zwanzig|dvadeset|twenty|बीस
stellen|radna mesta (die Stelle)|jobs, positions|नौकरियाँ
beworben|prijavila se (sich bewerben)|applied (sich bewerben)|आवेदन किया (sich bewerben)
einem|jednom (dativ)|a, one|एक
vorstellungsgespräch|razgovor za posao|job interview|नौकरी का इंटरव्यू
eingeladen|pozvana (einladen)|invited (einladen)|बुलाया गया (einladen)
personalleiterin|šefica kadrovske službe|HR manager (female)|एचआर मैनेजर (महिला)
fragte|pitala je (fragen)|asked (fragen)|पूछा (fragen)
warum|zašto|why|क्यों
ihre|njen, njihov; svoj|her, their|उसकी, उनकी; अपनी
bisherige|dosadašnji|previous, current|अब तक की
stelle|radno mesto|job, position|नौकरी, पद
aufgeben|napustiti, odustati|to give up|छोड़ देना
wolle|želi (Konjunktiv I od wollen)|wants (Konj. I)|चाहती है (Konj. I)
antwortete|odgovorila je (antworten)|answered (antworten)|जवाब दिया (antworten)
herausforderung|izazov|challenge|चुनौती
fähigkeiten|sposobnosti|skills, abilities|क्षमताएँ
besser|bolje|better|बेहतर
einsetzen|primeniti, iskoristiti|to use, to apply|उपयोग करना
könne|može (Konjunktiv I od können)|can (Konj. I)|सकती है (Konj. I)
gebeten|zamoljena (bitten)|asked (bitten)|कहा गया (bitten)
schwieriges|težak|difficult|कठिन
projekt|projekat|project|प्रोजेक्ट
beschreiben|opisati|to describe|वर्णन करना
erfolgreich|uspešno|successfully|सफलतापूर्वक
abgeschlossen|završila (abschließen)|completed (abschließen)|पूरा किया (abschließen)
nervös|nervozna|nervous|घबराई हुई
sprach|govorila je (sprechen)|spoke (sprechen)|बोली (sprechen)
ruhig|mirno|calmly|शांति से
überzeugend|ubedljivo|convincingly|विश्वास के साथ
am|na, u (an dem)|at the, on the|पर
ende|kraj|end|अंत
gesprächs|razgovora|of the conversation|बातचीत का
erkundigte|raspitala se (sich erkundigen)|enquired (sich erkundigen)|पूछताछ की (sich erkundigen)
aufstiegsmöglichkeiten|mogućnosti napredovanja|promotion opportunities|तरक़्क़ी के अवसर
im|u (in dem)|in the|में
unternehmen|preduzeće, firma|company|कंपनी
drei|tri|three|तीन
tage|dani|days|दिन
später|kasnije|later|बाद में
erhielt|dobila je (erhalten)|received (erhalten)|मिला (erhalten)
anruf|telefonski poziv|phone call|फ़ोन कॉल
man|(bezlično: neko, ljudi)|one, they (impersonal)|कोई, लोग
habe|ima (Konjunktiv I od haben)|has (Konj. I)|है (Konj. I)
für|za|for|के लिए
entschieden|odlučili (entscheiden)|decided (entscheiden)|तय किया (entscheiden)
firma|firma|company|कंपनी
homeoffice|rad od kuće|working from home|घर से काम
eingeführt|uvela (einführen)|introduced (einführen)|शुरू किया (einführen)
arbeitet|radi (arbeiten)|works (arbeiten)|काम करता है (arbeiten)
stefan|Stefan (ime)|Stefan (name)|स्टेफ़ान (नाम)
pro|po, na|per|प्रति
aus|iz; (von … aus = od)|from, out of|से
fiel|bilo je (es fiel schwer = bilo je teško)|fell (es fiel schwer = it was hard)|लगा (es fiel schwer = मुश्किल लगा)
es|to, ono|it|यह
ihm|njemu|him, to him|उसे
schwer|teško|hard, difficult|मुश्किल
privatleben|privatni život|private life|निजी ज़िंदगी
voneinander|jedno od drugog|from each other|एक-दूसरे से
trennen|odvojiti|to separate|अलग करना
oft|često|often|अक्सर
saß|sedeo je (sitzen)|sat (sitzen)|बैठा था (sitzen)
spätabends|kasno uveče|late in the evening|देर रात
laptop|laptop|laptop|लैपटॉप
beantwortete|odgovarao je na (beantworten)|answered (beantworten)|जवाब दिया (beantworten)
e|(deo reči E-Mail)|(part of e-mail)|(ई-मेल का भाग)
mails|mejlovi|emails|ईमेल
eigentlich|zapravo|actually|असल में
bis|do|until|तक
morgen|sutra; jutro (der Morgen)|tomorrow; morning|कल; सुबह
hätten|bi (Konjunktiv II od haben)|would have|होते (Konj. II)
warten|čekati|to wait|इंतज़ार करना
können|moći|can, to be able to|सकना
inzwischen|u međuvremenu|meanwhile, by now|इस बीच, अब तक
feste|stalne, čvrste|fixed|तय
arbeitszeiten|radno vreme|working hours|काम के घंटे
gesetzt|postavio (setzen)|set (setzen)|तय किए (setzen)
konsequent|dosledno|consistently|लगातार, पूरी तरह
hält|drži se (sich halten an)|sticks to (sich halten an)|पालन करता है (sich halten an)
feierabend|kraj radnog dana|end of the working day|काम के बाद का समय
wird|postaje; (pasiv); (budućnost)|becomes; is (passive); will|होता है; (कर्मवाच्य); (भविष्य)
zugeklappt|zatvoren, sklopljen (zuklappen)|closed (zuklappen)|बंद किया (zuklappen)
schublade|fioka|drawer|दराज़
gelegt|stavljen (legen)|put, placed (legen)|रखा गया (legen)
trotzdem|ipak|still, nevertheless|फिर भी
vermisst|nedostaje mu (vermissen)|misses (vermissen)|याद आती है (vermissen)
manchmal|ponekad|sometimes|कभी-कभी
gespräche|razgovori|conversations|बातचीत
mit|sa|with|के साथ
kollegen|kolege|colleagues|सहकर्मी
kaffeeküche|kuhinjica na poslu|office kitchen|ऑफ़िस की रसोई
wäre|bio bi (Konjunktiv II od sein)|would be|होता (Konj. II)
gegangen|išlo (gehen; nach ihm gehen = biti po njegovom)|gone (gehen; nach ihm gehen = up to him)|गया (gehen)
büro|kancelarija|office|दफ़्तर
verbracht|proveo (verbringen)|spent (verbringen)|बिताया (verbringen)
januar|januar|January|जनवरी
heizung|grejanje|heating|हीटिंग
ausfiel|pokvarilo se, prestalo da radi (ausfallen)|broke down (ausfallen)|ख़राब हो गई (ausfallen)
rief|zvala je (anrufen)|called (anrufen)|फ़ोन किया (anrufen)
mira|Mira (ime)|Mira (name)|मीरा (नाम)
sofort|odmah|immediately|तुरंत
ihren|svog, njenog|her|अपने
vermieter|stanodavac|landlord|मकान-मालिक
versprach|obećao je (versprechen)|promised (versprechen)|वादा किया (versprechen)
schaden|šteta, kvar|damage|नुक़सान, ख़राबी
innerhalb|u roku od, unutar|within|के अंदर
behoben|otklonjen (beheben)|repaired, fixed (beheben)|ठीक किया गया (beheben)
werde|biće (Konjunktiv I od werden)|will be (Konj. I)|होगा (Konj. I)
doch|ali, ipak|but, however|लेकिन
vergingen|prošle su (vergehen)|passed (vergehen)|बीत गए (vergehen)
ohne|bez|without|बिना
techniker|serviser, tehničar|technician|मिस्त्री
vorbeikam|svratio (vorbeikommen)|came by (vorbeikommen)|आया (vorbeikommen)
so|tako, toliko|so|इतना
kalt|hladno|cold|ठंडा
mütze|kapa|hat|टोपी
schal|šal|scarf|मफ़लर
schreibtisch|radni sto|desk|मेज़
anraten|savet (auf Anraten = po savetu)|advice (auf Anraten = on the advice)|सलाह
freundin|prijateljica|friend (female)|सहेली
wandte|obratila se (sich wenden an)|turned to (sich wenden an)|संपर्क किया (sich wenden an)
mieterberatung|savetovalište za stanare|tenants’ advice centre|किरायेदार सलाह केंद्र
erfuhr|saznala je (erfahren)|learned, found out (erfahren)|पता चला (erfahren)
unter|pod|under|के तहत, नीचे
diesen|ovim|these|इन
umständen|okolnostima|circumstances|हालात
berechtigt|ovlašćen, ima pravo|entitled|अधिकार है
sei|je (Konjunktiv I od sein)|is (Konj. I)|है (Konj. I)
miete|kirija|rent|किराया
mindern|smanjiti|to reduce|कम करना
kaum|jedva, tek što|hardly, no sooner|मुश्किल से, जैसे ही
entsprechenden|odgovarajući|corresponding, appropriate|संबंधित
brief|pismo|letter|पत्र
geschickt|poslala (schicken)|sent (schicken)|भेजा (schicken)
repariert|popravljen (reparieren)|repaired (reparieren)|ठीक किया गया (reparieren)
wer|ko|who|कौन, जो
österreich|Austrija|Austria|ऑस्ट्रिया
umzieht|seli se (umziehen)|moves house (umziehen)|घर बदलता है (umziehen)
muss|mora (müssen)|must (müssen)|होगा (müssen)
tagen|dana (dativ mn.)|days|दिन
beim|kod, u (bei dem)|at the|पर, में
meldeamt|služba za prijavu boravka|registration office|पंजीकरण कार्यालय
anmelden|prijaviti se|to register|पंजीकरण कराना
jonas|Jonas (ime)|Jonas (name)|योनास (नाम)
völlig|potpuno|completely|बिल्कुल
vergessen|zaboravio; zaboraviti|forgotten; to forget|भूल गया; भूलना
ihn|njega|him|उसे
nachbar|sused|neighbour|पड़ोसी
zufällig|slučajno|by chance|संयोग से
darauf|na to|to it, on it|उस पर
aufmerksam|pažljiv (aufmerksam machen = skrenuti pažnju)|attentive (aufmerksam machen = to point out)|ध्यान (aufmerksam machen = ध्यान दिलाना)
nächsten|sledećeg|next|अगली
stand|stajao je (stehen)|stood (stehen)|खड़ा था (stehen)
um|u (vreme)|at (time)|बजे
halb|pola (halb acht = pola osam)|half (halb acht = half past seven)|आधा (halb acht = साढ़े सात)
acht|osam|eight|आठ
vor|ispred; pre|in front of; before|के सामने; पहले
amt|služba, kancelarija|office, authority|सरकारी दफ़्तर
erst|tek|only, not until|ही, तभी
uhr|sat (acht Uhr = osam sati)|o’clock|बजे
öffnete|otvarala se (öffnen)|opened (öffnen)|खुलता था (öffnen)
schlange|red (ljudi); zmija|queue; snake|लाइन; साँप
bereits|već|already|पहले से
lang|dugačak|long|लंबी
befürchtete|plašio se (befürchten)|feared (befürchten)|डर था (befürchten)
vormittag|prepodne|morning|सुबह (दोपहर से पहले)
müssen|morati|to have to|पड़ना
seiner|njegovom|his|उसकी
überraschung|iznenađenje|surprise|हैरानी
jedoch|ipak, međutim|however|लेकिन
minuten|minuta|minutes|मिनट
aufgerufen|prozvan (aufrufen)|called (aufrufen)|पुकारा गया (aufrufen)
beamtin|službenica|official (female)|अधिकारी (महिला)
prüfte|pregledala je (prüfen)|checked (prüfen)|जाँचा (prüfen)
ausgefüllte|popunjen|completed, filled in|भरा हुआ
formular|formular|form|फ़ॉर्म
stellte|utvrdila (feststellen)|noticed (feststellen)|पाया (feststellen)
fest|(feststellen = utvrditi); čvrsto|(feststellen = to notice); firm|(feststellen = पाना); पक्का
unterschrift|potpis|signature|हस्ताक्षर
fehlte|nedostajao je (fehlen)|was missing (fehlen)|नहीं था (fehlen)
zum|na, za (zu dem)|to the|को
glück|sreća (zum Glück = srećom)|luck (zum Glück = luckily)|क़िस्मत (zum Glück = सौभाग्य से)
durfte|smeo je (dürfen)|was allowed (dürfen)|अनुमति थी (dürfen)
unterschreiben|potpisati|to sign|हस्ताक्षर करना
sonst|inače|otherwise|वरना
einmal|jednom (noch einmal = ponovo)|once (noch einmal = again)|एक बार (noch einmal = दोबारा)
kommen|doći|to come|आना
adventszeit|vreme Adventa (pred Božić)|Advent season|एडवेंट का समय
verbringt|provodi (verbringen)|spends (verbringen)|बिताता है (verbringen)
festlichen|svečanoj, prazničnoj|festive|त्योहार वाला
stimmung|atmosfera, raspoloženje|atmosphere, mood|माहौल
unberührt|netaknut, ravnodušan|untouched|अछूता
bleiben|ostati|to stay, remain|रहना
zahlreichen|brojnim|numerous|कई
weihnachtsmärkten|božićnim vašarima|Christmas markets|क्रिसमस बाज़ार
werden|postati; (pasiv); (budućnost)|to become; (passive); will|बनना; (कर्मवाच्य); (भविष्य)
punsch|punč|punch (hot drink)|पंच (गरम पेय)
maroni|pečeni kesteni|roasted chestnuts|भुने हुए चेस्टनट
handgemachte|ručno rađeni|handmade|हाथ से बने
geschenke|pokloni|gifts|उपहार
verkauft|prodaju se (verkaufen)|sold (verkaufen)|बेचे जाते हैं (verkaufen)
bekannteste|najpoznatiji|best-known|सबसे मशहूर
markt|pijaca, vašar|market|बाज़ार
befindet|nalazi se (sich befinden)|is located (sich befinden)|स्थित है (sich befinden)
rathaus|gradska kuća|city hall|टाउन हॉल
wo|gde|where|जहाँ
jedes|svake|every|हर
jahr|godina|year|साल
hunderttausende|stotine hiljada|hundreds of thousands|लाखों
besucher|posetioci|visitors|आगंतुक
erwartet|očekuju se (erwarten)|expected (erwarten)|उम्मीद की जाती है (erwarten)
viele|mnogi|many|कई
einheimische|meštani|locals|स्थानीय लोग
bevorzugen|više vole, preferiraju|prefer|पसंद करते हैं
allerdings|međutim, ipak|however|हालाँकि
kleineren|manje|smaller|छोटे
märkte|vašari, pijace|markets|बाज़ार
überlaufen|prepun (ljudi)|overcrowded|भीड़ भरा
sind|su (sein)|are (sein)|हैं (sein)
typisch|tipično|typically|ख़ास तौर पर
österreichischer|austrijski|Austrian|ऑस्ट्रियाई
brauch|običaj|custom|परंपरा
ist|je (sein)|is (sein)|है (sein)
krampus|Krampus (lik iz austrijske tradicije)|Krampus (figure from Austrian tradition)|क्रैम्पस (ऑस्ट्रियाई परंपरा का पात्र)
fünften|petog|fifth|पाँचवें
dezember|decembar|December|दिसंबर
durch|kroz|through|से होकर
straßen|ulice|streets|सड़कें
zieht|prolazi, ide (ziehen)|moves, roams (ziehen)|घूमता है (ziehen)
während|dok; tokom|while; during|जबकि; दौरान
nikolaus|Sveti Nikola|St Nicholas|संत निकोलस
brave|dobre, poslušne|well-behaved|अच्छे
kinder|deca|children|बच्चे
beschenkt|daruje (beschenken)|gives presents to (beschenken)|उपहार देता है (beschenken)
soll|treba da (sollen)|is supposed to (sollen)|चाहिए (sollen)
unartigen|nestašne|naughty|शरारती
erschrecken|uplašiti|to frighten|डराना
ausland|inostranstvo|abroad|विदेश
dieser|ovaj|this|यह
anblick|prizor|sight|नज़ारा
überraschend|iznenađujuće|surprising|चौंकाने वाला
nie|nikada|never|कभी नहीं
wieder|ponovo|again|फिर से
künstliche|veštačka|artificial|कृत्रिम
intelligenz|inteligencija|intelligence|बुद्धिमत्ता
längst|odavno|long since|लंबे समय से
thema|tema|topic|विषय
fachleute|stručnjaci|experts|विशेषज्ञ
vielen|mnogim|many|कई
bereichen|oblastima|areas, fields|क्षेत्र
eingesetzt|korišćen, primenjen (einsetzen)|used, deployed (einsetzen)|उपयोग किया जाता है (einsetzen)
medizin|medicina|medicine|चिकित्सा
zur|do, ka (zu der)|to the|तक
landwirtschaft|poljoprivreda|agriculture|खेती
befürworter|pristalice|supporters|समर्थक
betonen|ističu (betonen)|stress, emphasise|ज़ोर देते हैं
lästige|dosadne, naporne|tedious, annoying|उबाऊ
routineaufgaben|rutinski zadaci|routine tasks|नियमित काम
übernehmen|preuzeti|to take over|संभालना
zeit|vreme|time|समय
sparen|uštedeti|to save|बचाना
kritiker|kritičari|critics|आलोचक
hingegen|s druge strane, međutim|on the other hand|वहीं, जबकि
warnen|upozoravaju (warnen)|warn|चेतावनी देते हैं
davor|od toga|against it|उससे
zahlreiche|brojna|numerous|कई
arbeitsplätze|radna mesta|jobs|नौकरियाँ
verloren|izgubljen (verlieren)|lost (verlieren)|खोया हुआ (verlieren)
gehen|ići (verloren gehen = izgubiti se)|to go (verloren gehen = to be lost)|जाना (verloren gehen = खो जाना)
könnten|mogli bi (Konjunktiv II od können)|could|सकते (Konj. II)
stellt|postavlja (sich stellen)|arises (sich stellen)|उठता है (sich stellen)
frage|pitanje|question|सवाल
fehler|greške|mistakes|गलतियाँ
verantwortlich|odgovoran|responsible|ज़िम्मेदार
maschine|mašina|machine|मशीन
gemacht|napravljen (machen)|made (machen)|की गई (machen)
steht|stoji (fest steht = sigurno je)|stands (fest steht = it is certain)|है (fest steht = तय है)
jedenfalls|u svakom slučaju|in any case|हर हाल में
neuen|nove|new|नए
werkzeuge|alati|tools|उपकरण
kritisch|kritički|critically|सोच-समझकर
nutzen|koristiti|to use|उपयोग करना
ergebnisse|rezultati|results|नतीजे
überprüfen|proveriti|to check|जाँचना
sollte|trebalo bi (sollen)|should|चाहिए
wir|mi|we|हम
verstehen|razumemo|understand|समझते हैं
diese|ove, ovi|these|ये
systeme|sistemi|systems|सिस्टम
funktionieren|funkcionišu|work, function|काम करते हैं
bewusster|svesnije|more consciously|ज़्यादा समझदारी से
ihnen|njima|them|उन
umgehen|postupati, ophoditi se (mit)|to deal with|बरताव करना, उपयोग करना`;
const DICT={};GL.split('\n').forEach(l=>{const [w,sr,en,hi]=l.split('|');DICT[w]={sr,en,hi}});

/* ---------- PRIČE ---------- */
const STORIES=[
{t:['Novi posao u Beču','A new job in Vienna','वियना में नई नौकरी'],lvl:'B1',th:0,s:[
['Als Lena letzten Herbst nach Wien zog, kannte sie dort niemanden.','Kada se Lena prošle jeseni preselila u Beč, tamo nije poznavala nikoga.','When Lena moved to Vienna last autumn, she didn\u2019t know anyone there.','जब लेना पिछली शरद ऋतु में वियना गई, तो वह वहाँ किसी को नहीं जानती थी।'],
['Sie hatte zwar einen Arbeitsvertrag, aber noch keine Wohnung gefunden.','Doduše, imala je ugovor o radu, ali još nije bila pronašla stan.','She did have an employment contract, but she hadn\u2019t found a flat yet.','उसके पास नौकरी का अनुबंध तो था, लेकिन उसे अभी तक कोई घर नहीं मिला था।'],
['In den ersten Wochen wohnte sie bei einer Kollegin, die ihr viel über die Stadt erzählte.','Prvih nedelja živela je kod koleginice koja joj je mnogo pričala o gradu.','In the first weeks she stayed with a colleague who told her a lot about the city.','पहले कुछ हफ़्तों में वह एक सहकर्मी के यहाँ रही, जिसने उसे शहर के बारे में बहुत कुछ बताया।'],
['Obwohl die Arbeit anstrengend war, machte sie ihr von Anfang an Spaß.','Iako je posao bio naporan, od početka joj je bio zabavan.','Although the work was exhausting, she enjoyed it from the start.','हालाँकि काम थकाने वाला था, फिर भी उसे शुरू से ही उसमें मज़ा आया।'],
['Nach zwei Monaten wurde ihr endlich eine kleine Wohnung in der Nähe des Bahnhofs angeboten.','Posle dva meseca konačno joj je ponuđen mali stan u blizini železničke stanice.','After two months she was finally offered a small flat near the train station.','दो महीने बाद आख़िरकार उसे रेलवे स्टेशन के पास एक छोटा घर देने की पेशकश की गई।'],
['Hätte sie damals gewusst, wie schwierig die Suche sein würde, hätte sie früher damit angefangen.','Da je tada znala koliko će potraga biti teška, počela bi ranije.','Had she known back then how difficult the search would be, she would have started earlier.','अगर उसे तब पता होता कि खोज कितनी मुश्किल होगी, तो वह पहले ही शुरू कर देती।'],
['Heute fühlt sie sich in Wien zu Hause und möchte nicht mehr zurück.','Danas se u Beču oseća kao kod kuće i ne želi više da se vrati.','Today she feels at home in Vienna and doesn\u2019t want to go back anymore.','आज वह वियना में घर जैसा महसूस करती है और अब वापस नहीं जाना चाहती।']]},
{t:['Jedno veče bez telefona','An evening without a phone','फ़ोन के बिना एक शाम'],lvl:'B2',th:3,s:[
['Letzte Woche hat sich Marko vorgenommen, einen ganzen Abend auf sein Handy zu verzichten.','Prošle nedelje Marko je odlučio da se celo veče odrekne mobilnog telefona.','Last week Marko resolved to do without his phone for an entire evening.','पिछले हफ़्ते मार्को ने तय किया कि वह पूरी शाम अपने मोबाइल के बिना रहेगा।'],
['Anfangs griff er ständig in die Tasche, weil er dachte, er hätte eine Nachricht bekommen.','U početku je stalno posezao u džep jer je mislio da je dobio poruku.','At first he kept reaching into his pocket because he thought he had received a message.','शुरू में वह बार-बार जेब में हाथ डालता रहा, क्योंकि उसे लगा कि उसे कोई संदेश आया है।'],
['Nach einer Stunde bemerkte er, dass er ruhiger geworden war.','Posle sat vremena primetio je da je postao mirniji.','After an hour he noticed that he had become calmer.','एक घंटे बाद उसने ग़ौर किया कि वह शांत हो गया था।'],
['Er las ein Buch, das schon seit Monaten auf seinem Nachttisch lag.','Čitao je knjigu koja je već mesecima stajala na njegovom noćnom stočiću.','He read a book that had been lying on his bedside table for months.','उसने एक किताब पढ़ी, जो महीनों से उसकी साइड टेबल पर पड़ी थी।'],
['Außerdem besuchte er seine Großmutter, statt ihr nur kurz zu schreiben.','Osim toga, posetio je baku, umesto da joj samo kratko napiše poruku.','He also visited his grandmother instead of just sending her a short message.','इसके अलावा, वह अपनी दादी से मिलने गया, बजाय इसके कि उन्हें बस एक छोटा संदेश लिख दे।'],
['Je länger der Abend dauerte, desto weniger vermisste er sein Handy.','Što je veče duže trajalo, to mu je telefon manje nedostajao.','The longer the evening went on, the less he missed his phone.','शाम जितनी लंबी होती गई, उसे अपने मोबाइल की कमी उतनी ही कम महसूस हुई।'],
['Seitdem plant er jede Woche einen Abend, an dem das Handy ausgeschaltet bleibt.','Od tada svake nedelje planira jedno veče kada telefon ostaje isključen.','Since then he plans one evening every week when the phone stays switched off.','तब से वह हर हफ़्ते एक शाम तय करता है, जब मोबाइल बंद रहता है।']]},
{"t": ["Razgovor za posao", "The job interview", "नौकरी का इंटरव्यू"], "lvl": "B2", "th": 0, "s": [["Nachdem Ana sich auf mehr als zwanzig Stellen beworben hatte, wurde sie endlich zu einem Vorstellungsgespräch eingeladen.", "Nakon što se prijavila na više od dvadeset radnih mesta, Ana je konačno pozvana na razgovor za posao.", "After Ana had applied for more than twenty jobs, she was finally invited to an interview.", "बीस से ज़्यादा नौकरियों के लिए आवेदन करने के बाद, आख़िरकार आना को इंटरव्यू के लिए बुलाया गया।"], ["Die Personalleiterin fragte sie, warum sie ihre bisherige Stelle aufgeben wolle.", "Šefica kadrovske službe pitala ju je zašto želi da napusti dosadašnji posao.", "The HR manager asked her why she wanted to give up her current position.", "एचआर मैनेजर ने उससे पूछा कि वह अपनी मौजूदा नौकरी क्यों छोड़ना चाहती है।"], ["Ana antwortete, sie suche eine Herausforderung, bei der sie ihre Fähigkeiten besser einsetzen könne.", "Ana je odgovorila da traži izazov u kojem bi bolje mogla da iskoristi svoje sposobnosti.", "Ana answered that she was looking for a challenge in which she could make better use of her skills.", "आना ने जवाब दिया कि वह एक ऐसी चुनौती ढूँढ रही है, जिसमें वह अपनी क्षमताओं का बेहतर उपयोग कर सके।"], ["Außerdem wurde sie gebeten, ein schwieriges Projekt zu beschreiben, das sie erfolgreich abgeschlossen hatte.", "Osim toga, zamoljena je da opiše jedan težak projekat koji je uspešno završila.", "She was also asked to describe a difficult project that she had completed successfully.", "इसके अलावा, उससे एक कठिन प्रोजेक्ट के बारे में बताने को कहा गया, जिसे उसने सफलतापूर्वक पूरा किया था।"], ["Obwohl sie nervös war, sprach sie ruhig und überzeugend.", "Iako je bila nervozna, govorila je mirno i ubedljivo.", "Although she was nervous, she spoke calmly and convincingly.", "हालाँकि वह घबराई हुई थी, फिर भी उसने शांति और विश्वास के साथ बात की।"], ["Am Ende des Gesprächs erkundigte sie sich nach den Aufstiegsmöglichkeiten im Unternehmen.", "Na kraju razgovora raspitala se o mogućnostima napredovanja u firmi.", "At the end of the interview she asked about opportunities for promotion in the company.", "बातचीत के अंत में उसने कंपनी में तरक़्क़ी के अवसरों के बारे में पूछा।"], ["Drei Tage später erhielt sie einen Anruf: Man habe sich für sie entschieden.", "Tri dana kasnije dobila je poziv: odlučili su se za nju.", "Three days later she got a call: they had chosen her.", "तीन दिन बाद उसे फ़ोन आया: उन्होंने उसे चुन लिया था।"]]},
{"t": ["Između kuhinje i sastanka", "Between kitchen and meeting", "रसोई और मीटिंग के बीच"], "lvl": "B2", "th": 0, "s": [["Seit seine Firma das Homeoffice eingeführt hat, arbeitet Stefan drei Tage pro Woche von zu Hause aus.", "Otkako je njegova firma uvela rad od kuće, Stefan radi od kuće tri dana nedeljno.", "Since his company introduced working from home, Stefan has worked from home three days a week.", "जब से उसकी कंपनी ने घर से काम शुरू किया है, स्टेफ़ान हफ़्ते में तीन दिन घर से काम करता है।"], ["Anfangs fiel es ihm schwer, Arbeit und Privatleben voneinander zu trennen.", "U početku mu je bilo teško da odvoji posao od privatnog života.", "At first he found it hard to separate work and private life.", "शुरू में उसे काम और निजी ज़िंदगी को अलग रखना मुश्किल लगा।"], ["Oft saß er noch spätabends am Laptop und beantwortete E-Mails, die eigentlich bis morgen hätten warten können.", "Često je do kasno uveče sedeo za laptopom i odgovarao na mejlove koji su zapravo mogli da sačekaju do sutra.", "He often sat at his laptop late in the evening answering emails that could actually have waited until the next day.", "वह अक्सर देर रात तक लैपटॉप पर बैठकर ऐसे ईमेल का जवाब देता था, जो असल में अगले दिन तक रुक सकते थे।"], ["Inzwischen hat er sich feste Arbeitszeiten gesetzt, an die er sich konsequent hält.", "U međuvremenu je sebi odredio stalno radno vreme kojeg se dosledno drži.", "In the meantime he has set himself fixed working hours, which he sticks to consistently.", "अब उसने अपने लिए काम के तय घंटे बना लिए हैं, जिनका वह पूरी तरह पालन करता है।"], ["Nach Feierabend wird der Laptop zugeklappt und in eine Schublade gelegt.", "Posle radnog vremena laptop se zatvara i stavlja u fioku.", "After work, the laptop is closed and put away in a drawer.", "काम ख़त्म होने के बाद लैपटॉप बंद करके दराज़ में रख दिया जाता है।"], ["Trotzdem vermisst er manchmal die Gespräche mit den Kollegen in der Kaffeeküche.", "Ipak mu ponekad nedostaju razgovori sa kolegama u kuhinjici.", "Still, he sometimes misses the chats with his colleagues in the office kitchen.", "फिर भी, कभी-कभी उसे ऑफ़िस की रसोई में सहकर्मियों से होने वाली बातचीत की याद आती है।"], ["Wäre es nach ihm gegangen, hätte er von Anfang an zwei Tage im Büro verbracht.", "Da je bilo po njegovom, od početka bi dva dana provodio u kancelariji.", "If it had been up to him, he would have spent two days in the office from the start.", "अगर उसकी चलती, तो वह शुरू से ही दो दिन दफ़्तर में बिताता।"]]},
{"t": ["Problem sa stanodavcem", "Trouble with the landlord", "मकान-मालिक से परेशानी"], "lvl": "B2", "th": 1, "s": [["Als im Januar die Heizung ausfiel, rief Mira sofort ihren Vermieter an.", "Kada se u januaru pokvarilo grejanje, Mira je odmah pozvala stanodavca.", "When the heating broke down in January, Mira immediately called her landlord.", "जनवरी में जब हीटिंग ख़राब हो गई, तो मीरा ने तुरंत अपने मकान-मालिक को फ़ोन किया।"], ["Er versprach, dass der Schaden innerhalb einer Woche behoben werde.", "Obećao je da će kvar biti otklonjen u roku od nedelju dana.", "He promised that the damage would be repaired within a week.", "उसने वादा किया कि ख़राबी एक हफ़्ते के अंदर ठीक कर दी जाएगी।"], ["Doch es vergingen drei Wochen, ohne dass ein Techniker vorbeikam.", "Ali prošle su tri nedelje, a nijedan serviser nije došao.", "But three weeks went by without a technician coming round.", "लेकिन तीन हफ़्ते बीत गए और कोई मिस्त्री नहीं आया।"], ["Inzwischen war die Wohnung so kalt, dass Mira mit Mütze und Schal am Schreibtisch saß.", "U međuvremenu je stan bio toliko hladan da je Mira sedela za stolom sa kapom i šalom.", "By then the flat was so cold that Mira sat at her desk wearing a hat and scarf.", "तब तक घर इतना ठंडा हो गया था कि मीरा टोपी और मफ़लर पहनकर अपनी मेज़ पर बैठती थी।"], ["Auf Anraten einer Freundin wandte sie sich an die Mieterberatung.", "Po savetu prijateljice obratila se savetovalištu za stanare.", "On a friend’s advice, she turned to the tenants’ advice centre.", "एक सहेली की सलाह पर उसने किरायेदारों के सलाह केंद्र से संपर्क किया।"], ["Dort erfuhr sie, dass sie unter diesen Umständen berechtigt sei, die Miete zu mindern.", "Tamo je saznala da u tim okolnostima ima pravo da smanji kiriju.", "There she learned that under these circumstances she was entitled to reduce the rent.", "वहाँ उसे पता चला कि इन हालात में उसे किराया कम करने का अधिकार है।"], ["Kaum hatte sie dem Vermieter einen entsprechenden Brief geschickt, wurde die Heizung repariert.", "Tek što je stanodavcu poslala odgovarajuće pismo, grejanje je popravljeno.", "No sooner had she sent the landlord a letter to that effect than the heating was repaired.", "जैसे ही उसने मकान-मालिक को इस बारे में पत्र भेजा, हीटिंग ठीक कर दी गई।"]]},
{"t": ["Jedan dan u opštini", "A day at the registry office", "पंजीकरण दफ़्तर में एक दिन"], "lvl": "B2", "th": 1, "s": [["Wer in Österreich umzieht, muss sich innerhalb von drei Tagen beim Meldeamt anmelden.", "Ko se u Austriji preseli, mora u roku od tri dana da prijavi boravak u nadležnoj službi.", "Anyone who moves house in Austria must register at the registration office within three days.", "ऑस्ट्रिया में जो भी घर बदलता है, उसे तीन दिन के अंदर पंजीकरण कार्यालय में अपना पता दर्ज कराना होता है।"], ["Jonas hatte das völlig vergessen, bis ihn ein Nachbar zufällig darauf aufmerksam machte.", "Jonas je to potpuno zaboravio, dok ga sused slučajno nije podsetio na to.", "Jonas had completely forgotten about it until a neighbour happened to point it out to him.", "योनास यह बिल्कुल भूल गया था, जब तक कि एक पड़ोसी ने संयोग से उसका ध्यान इस ओर नहीं दिलाया।"], ["Am nächsten Morgen stand er schon um halb acht vor dem Amt, das erst um acht Uhr öffnete.", "Sledećeg jutra već je u pola osam stajao ispred službe, koja se otvarala tek u osam.", "The next morning he was already standing outside the office at half past seven, although it only opened at eight.", "अगली सुबह वह साढ़े सात बजे ही दफ़्तर के बाहर खड़ा था, जो आठ बजे ही खुलता था।"], ["Die Schlange war bereits so lang, dass er befürchtete, den ganzen Vormittag warten zu müssen.", "Red je već bio toliko dugačak da se plašio da će morati da čeka celo prepodne.", "The queue was already so long that he feared he would have to wait all morning.", "लाइन पहले से इतनी लंबी थी कि उसे डर था कि उसे पूरी सुबह इंतज़ार करना पड़ेगा।"], ["Zu seiner Überraschung wurde er jedoch nach zwanzig Minuten aufgerufen.", "Na njegovo iznenađenje, ipak su ga prozvali posle dvadeset minuta.", "To his surprise, however, he was called after twenty minutes.", "लेकिन उसे हैरानी हुई जब बीस मिनट बाद ही उसका नाम पुकारा गया।"], ["Die Beamtin prüfte das ausgefüllte Formular und stellte fest, dass seine Unterschrift fehlte.", "Službenica je pregledala popunjen formular i utvrdila da nedostaje njegov potpis.", "The official checked the completed form and noticed that his signature was missing.", "अधिकारी ने भरा हुआ फ़ॉर्म जाँचा और पाया कि उस पर उसके हस्ताक्षर नहीं थे।"], ["Zum Glück durfte er sofort unterschreiben, sonst hätte er noch einmal kommen müssen.", "Srećom, smeo je odmah da potpiše, inače bi morao ponovo da dođe.", "Luckily he was allowed to sign straight away, otherwise he would have had to come back.", "सौभाग्य से उसे तुरंत हस्ताक्षर करने दिया गया, वरना उसे दोबारा आना पड़ता।"]]},
{"t": ["Advent u Beču", "Advent in Vienna", "वियना में एडवेंट"], "lvl": "B2", "th": 2, "s": [["Wer die Adventszeit in Wien verbringt, wird von der festlichen Stimmung kaum unberührt bleiben.", "Ko provede vreme Adventa u Beču, teško da će ostati ravnodušan prema prazničnoj atmosferi.", "Anyone who spends Advent in Vienna will hardly remain untouched by the festive atmosphere.", "जो भी वियना में एडवेंट का समय बिताता है, वह त्योहार के माहौल से शायद ही अछूता रहेगा।"], ["Auf zahlreichen Weihnachtsmärkten werden Punsch, Maroni und handgemachte Geschenke verkauft.", "Na brojnim božićnim vašarima prodaju se punč, pečeni kesteni i ručno rađeni pokloni.", "Punch, roasted chestnuts and handmade gifts are sold at numerous Christmas markets.", "कई क्रिसमस बाज़ारों में पंच, भुने हुए चेस्टनट और हाथ से बने उपहार बेचे जाते हैं।"], ["Der bekannteste Markt befindet sich vor dem Rathaus, wo jedes Jahr Hunderttausende Besucher erwartet werden.", "Najpoznatiji vašar nalazi se ispred Gradske kuće, gde se svake godine očekuju stotine hiljada posetilaca.", "The best-known market is in front of the City Hall, where hundreds of thousands of visitors are expected every year.", "सबसे मशहूर बाज़ार टाउन हॉल के सामने है, जहाँ हर साल लाखों आगंतुकों के आने की उम्मीद की जाती है।"], ["Viele Einheimische bevorzugen allerdings die kleineren Märkte, die weniger überlaufen sind.", "Mnogi meštani ipak više vole manje vašare, koji nisu toliko prepuni.", "Many locals, however, prefer the smaller markets, which are less crowded.", "हालाँकि कई स्थानीय लोग छोटे बाज़ार पसंद करते हैं, जहाँ भीड़ कम होती है।"], ["Ein typisch österreichischer Brauch ist der Krampus, der am fünften Dezember durch die Straßen zieht.", "Tipičan austrijski običaj je Krampus, koji 5. decembra prolazi ulicama.", "A typically Austrian custom is the Krampus, who roams the streets on the fifth of December.", "एक ख़ास ऑस्ट्रियाई परंपरा क्रैम्पस है, जो पाँच दिसंबर को सड़कों पर घूमता है।"], ["Während der Nikolaus brave Kinder beschenkt, soll der Krampus die unartigen erschrecken.", "Dok Sveti Nikola daruje dobru decu, Krampus treba da uplaši nestašnu.", "While St Nicholas gives presents to well-behaved children, the Krampus is supposed to frighten the naughty ones.", "जहाँ संत निकोलस अच्छे बच्चों को उपहार देते हैं, वहीं क्रैम्पस का काम शरारती बच्चों को डराना है।"], ["Für Besucher aus dem Ausland ist dieser Anblick oft so überraschend, dass sie ihn nie wieder vergessen.", "Za posetioce iz inostranstva ovaj prizor je često toliko iznenađujući da ga nikada ne zaborave.", "For visitors from abroad this sight is often so surprising that they never forget it.", "विदेश से आए लोगों के लिए यह नज़ारा अक्सर इतना चौंकाने वाला होता है कि वे इसे कभी नहीं भूलते।"]]},
{"t": ["Veštačka inteligencija u svakodnevici", "Artificial intelligence in everyday life", "रोज़मर्रा की ज़िंदगी में कृत्रिम बुद्धिमत्ता"], "lvl": "B2", "th": 3, "s": [["Künstliche Intelligenz ist längst nicht mehr nur ein Thema für Fachleute.", "Veštačka inteligencija odavno više nije tema samo za stručnjake.", "Artificial intelligence has long stopped being a topic only for experts.", "कृत्रिम बुद्धिमत्ता अब लंबे समय से सिर्फ़ विशेषज्ञों का विषय नहीं रही।"], ["Sie wird inzwischen in vielen Bereichen eingesetzt, von der Medizin bis zur Landwirtschaft.", "Danas se koristi u mnogim oblastima, od medicine do poljoprivrede.", "It is now used in many areas, from medicine to agriculture.", "अब इसका उपयोग कई क्षेत्रों में होता है, चिकित्सा से लेकर खेती तक।"], ["Befürworter betonen, dass sie lästige Routineaufgaben übernehmen und so Zeit sparen könne.", "Pristalice ističu da može da preuzme dosadne rutinske zadatke i tako uštedi vreme.", "Supporters stress that it can take over tedious routine tasks and so save time.", "समर्थक ज़ोर देते हैं कि यह उबाऊ रोज़मर्रा के काम संभाल सकती है और इस तरह समय बचा सकती है।"], ["Kritiker hingegen warnen davor, dass zahlreiche Arbeitsplätze verloren gehen könnten.", "Kritičari, s druge strane, upozoravaju da bi mnoga radna mesta mogla da nestanu.", "Critics, on the other hand, warn that numerous jobs could be lost.", "वहीं आलोचक चेतावनी देते हैं कि कई नौकरियाँ ख़त्म हो सकती हैं।"], ["Außerdem stellt sich die Frage, wer für Fehler verantwortlich ist, die von einer Maschine gemacht werden.", "Osim toga, postavlja se pitanje ko je odgovoran za greške koje napravi mašina.", "There is also the question of who is responsible for mistakes made by a machine.", "इसके अलावा यह सवाल उठता है कि मशीन द्वारा की गई गलतियों के लिए कौन ज़िम्मेदार है।"], ["Fest steht jedenfalls, dass man die neuen Werkzeuge kritisch nutzen und ihre Ergebnisse überprüfen sollte.", "U svakom slučaju, jasno je da nove alate treba koristiti kritički i proveravati njihove rezultate.", "What is certain, in any case, is that the new tools should be used critically and their results checked.", "इतना तो तय है कि नए उपकरणों का उपयोग सोच-समझकर करना चाहिए और उनके नतीजों की जाँच करनी चाहिए।"], ["Je besser wir verstehen, wie diese Systeme funktionieren, desto bewusster können wir mit ihnen umgehen.", "Što bolje razumemo kako ti sistemi funkcionišu, to svesnije možemo da ih koristimo.", "The better we understand how these systems work, the more consciously we can deal with them.", "हम जितना बेहतर समझेंगे कि ये सिस्टम कैसे काम करते हैं, उतनी ही समझदारी से हम उनका उपयोग कर पाएँगे।"]]}
];

/* ---------- KVIZ POSLE PRIČE: [pitanje, [tačan, netačan, netačan], broj rečenice] ---------- */
const QZ=[[["Wen kannte Lena am Anfang in Wien?", ["Niemanden", "Ihre Kollegin", "Viele Leute"], 0], ["Wo wohnte Lena in den ersten Wochen?", ["Bei einer Kollegin", "In einem Hotel", "In ihrer eigenen Wohnung"], 2], ["Wo lag die Wohnung, die ihr angeboten wurde?", ["In der Nähe des Bahnhofs", "Im Stadtzentrum", "Außerhalb von Wien"], 4]], [["Worauf wollte Marko einen Abend lang verzichten?", ["Auf sein Handy", "Auf den Fernseher", "Auf das Abendessen"], 0], ["Warum griff er anfangs ständig in die Tasche?", ["Er dachte, er hätte eine Nachricht bekommen", "Er suchte seinen Schlüssel", "Er wollte seine Großmutter anrufen"], 1], ["Was macht Marko seitdem?", ["Er plant jede Woche einen Abend ohne Handy", "Er hat sein Handy verkauft", "Er liest jeden Tag ein Buch"], 6]], [["Bei wie vielen Stellen hatte sich Ana beworben?", ["Bei mehr als zwanzig", "Bei zwei", "Bei genau zehn"], 0], ["Warum will Ana die Stelle wechseln?", ["Sie sucht eine neue Herausforderung", "Sie verdient zu wenig", "Sie zieht in eine andere Stadt"], 2], ["Wonach erkundigte sich Ana am Ende?", ["Nach den Aufstiegsmöglichkeiten", "Nach dem Gehalt", "Nach dem Urlaub"], 5]], [["Wie viele Tage pro Woche arbeitet Stefan zu Hause?", ["Drei", "Fünf", "Zwei"], 0], ["Was fiel ihm anfangs schwer?", ["Arbeit und Privatleben zu trennen", "Den Laptop zu bedienen", "Früh aufzustehen"], 1], ["Was vermisst er manchmal?", ["Die Gespräche mit den Kollegen", "Den langen Arbeitsweg", "Seinen alten Chef"], 5]], [["Was ist im Januar ausgefallen?", ["Die Heizung", "Das Licht", "Die Waschmaschine"], 0], ["Wie lange wartete Mira vergeblich auf einen Techniker?", ["Drei Wochen", "Einen Tag", "Eine Woche"], 2], ["Was erfuhr sie bei der Mieterberatung?", ["Dass sie die Miete mindern darf", "Dass sie ausziehen muss", "Dass der Vermieter nichts tun muss"], 5]], [["Innerhalb welcher Frist muss man sich in Österreich anmelden?", ["Innerhalb von drei Tagen", "Innerhalb eines Monats", "Innerhalb einer Woche"], 0], ["Wann öffnete das Amt?", ["Um acht Uhr", "Um halb acht", "Um neun Uhr"], 2], ["Was fehlte auf dem Formular?", ["Seine Unterschrift", "Ein Foto", "Die Adresse"], 5]], [["Wo befindet sich der bekannteste Weihnachtsmarkt?", ["Vor dem Rathaus", "Am Bahnhof", "Im Prater"], 2], ["Warum bevorzugen viele Einheimische die kleineren Märkte?", ["Sie sind weniger überlaufen", "Sie sind billiger", "Sie sind länger geöffnet"], 3], ["Was soll der Krampus tun?", ["Die unartigen Kinder erschrecken", "Geschenke verteilen", "Punsch verkaufen"], 5]], [["Wo wird künstliche Intelligenz eingesetzt?", ["Von der Medizin bis zur Landwirtschaft", "Nur in der Forschung", "Nur in Computerspielen"], 1], ["Wovor warnen die Kritiker?", ["Vor dem Verlust von Arbeitsplätzen", "Vor zu hohen Kosten", "Vor schlechtem Internet"], 3], ["Was sollte man mit den Ergebnissen tun?", ["Sie überprüfen", "Sie sofort löschen", "Sie ohne Kontrolle übernehmen"], 5]]];

/* ---------- RED REČI: [nemački, sr, en, hi, oznaka, pravilo[sr,en,hi]] ---------- */
const ORDER=[
['Ich bleibe heute zu Hause , weil ich krank bin','Danas ostajem kod kuće jer sam bolestan.','I\u2019m staying home today because I\u2019m sick.','मैं आज घर पर रहूँगा क्योंकि मैं बीमार हूँ।','weil',
 ['Posle <b>weil</b> (jer) glagol ide na <b>kraj</b> rečenice: … weil ich krank <b>bin</b>.','After <b>weil</b> (because) the verb goes to the <b>end</b>: … weil ich krank <b>bin</b>.','<b>weil</b> (क्योंकि) के बाद क्रिया वाक्य के <b>अंत</b> में जाती है: … weil ich krank <b>bin</b>।']],
['Obwohl es regnet , gehen wir spazieren','Iako pada kiša, idemo u šetnju.','Although it is raining, we are going for a walk.','हालाँकि बारिश हो रही है, फिर भी हम टहलने जा रहे हैं।','obwohl',
 ['Kad rečenica počinje sporednom rečenicom, glavni glagol dolazi <b>odmah posle zareza</b>: …, <b>gehen</b> wir.','When a sentence starts with a subordinate clause, the main verb comes <b>right after the comma</b>: …, <b>gehen</b> wir.','जब वाक्य आश्रित उपवाक्य से शुरू होता है, तो मुख्य क्रिया <b>अल्पविराम के ठीक बाद</b> आती है: …, <b>gehen</b> wir।']],
['Ich weiß nicht , ob er morgen kommen kann','Ne znam da li on sutra može da dođe.','I don\u2019t know whether he can come tomorrow.','मुझे नहीं पता कि वह कल आ सकता है या नहीं।','ob',
 ['Posle <b>ob</b> (da li) modalni glagol ide sasvim na kraj, posle infinitiva: kommen <b>kann</b>.','After <b>ob</b> (whether) the modal verb goes at the very end, after the infinitive: kommen <b>kann</b>.','<b>ob</b> (कि … या नहीं) के बाद modal क्रिया बिल्कुल अंत में, infinitive के बाद आती है: kommen <b>kann</b>।']],
['Das ist der Mann , dem ich gestern geholfen habe','To je čovek kojem sam juče pomogao.','That is the man whom I helped yesterday.','यह वही आदमी है जिसकी मैंने कल मदद की थी।',['relativna rečenica','relative clause','संबंधवाचक उपवाक्य'],
 ['<b>helfen</b> traži dativ, zato <b>dem</b>. U relativnoj rečenici glagol ide na kraj: geholfen <b>habe</b>.','<b>helfen</b> takes the dative, so <b>dem</b>. In a relative clause the verb goes to the end: geholfen <b>habe</b>.','<b>helfen</b> के साथ dative आता है, इसलिए <b>dem</b>। संबंधवाचक उपवाक्य में क्रिया अंत में जाती है: geholfen <b>habe</b>।']],
['Gestern habe ich meiner Schwester ein Buch geschenkt','Juče sam sestri poklonio knjigu.','Yesterday I gave my sister a book.','कल मैंने अपनी बहन को एक किताब उपहार में दी।',['inverzija','inversion','उलटा क्रम'],
 ['Glagol je uvek na <b>2. mestu</b>. Ako rečenica počne sa „Gestern“, subjekat ide posle glagola. Dativ (osoba) pre akuzativa (stvar).','The verb is always in <b>2nd position</b>. If the sentence starts with "Gestern", the subject comes after the verb. Dative (person) before accusative (thing).','क्रिया हमेशा <b>दूसरे स्थान</b> पर होती है। अगर वाक्य "Gestern" से शुरू हो, तो कर्ता क्रिया के बाद आता है। Dative (व्यक्ति) accusative (वस्तु) से पहले आता है।']],
['Er hat vergessen , die Tür abzuschließen','Zaboravio je da zaključa vrata.','He forgot to lock the door.','वह दरवाज़ा बंद करना भूल गया।',['zu + infinitiv','zu + infinitive','zu + infinitive'],
 ['Kod glagola koji se rastavljaju, <b>zu</b> ide u sredinu: ab<b>zu</b>schließen.','With separable verbs, <b>zu</b> goes in the middle: ab<b>zu</b>schließen.','अलग होने वाली क्रियाओं में <b>zu</b> बीच में आता है: ab<b>zu</b>schließen।']],
['Wenn ich mehr Zeit hätte , würde ich öfter reisen','Kad bih imao više vremena, češće bih putovao.','If I had more time, I would travel more often.','अगर मेरे पास ज़्यादा समय होता, तो मैं अक्सर यात्रा करता।','Konjunktiv II',
 ['Nestvarni uslov: <b>wenn … hätte</b>, a zatim <b>würde + infinitiv</b> na kraju.','Unreal condition: <b>wenn … hätte</b>, then <b>würde + infinitive</b> at the end.','अवास्तविक शर्त: <b>wenn … hätte</b>, फिर अंत में <b>würde + infinitive</b>।']],
['Die Brücke wird seit zwei Jahren repariert','Most se popravlja već dve godine.','The bridge has been under repair for two years.','पुल की मरम्मत दो साल से हो रही है।',['pasiv','passive','कर्मवाच्य'],
 ['Pasiv = <b>werden + Partizip II</b>. Particip ide na kraj: wird … <b>repariert</b>.','Passive = <b>werden + Partizip II</b>. The participle goes to the end: wird … <b>repariert</b>.','कर्मवाच्य = <b>werden + Partizip II</b>। Partizip अंत में जाता है: wird … <b>repariert</b>।']],
['Nachdem wir gegessen hatten , sind wir ins Kino gegangen','Nakon što smo jeli, otišli smo u bioskop.','After we had eaten, we went to the cinema.','खाना खाने के बाद हम सिनेमा गए।','nachdem',
 ['Posle <b>nachdem</b> ide pluskvamperfekat (<b>hatten</b>), jer se to desilo pre drugog prošlog događaja.','After <b>nachdem</b> use the past perfect (<b>hatten</b>), because it happened before the other past event.','<b>nachdem</b> के बाद पूर्ण भूतकाल (<b>hatten</b>) आता है, क्योंकि यह दूसरी भूतकालीन घटना से पहले हुआ।']],
['Sie behauptet , dass sie den Brief nie bekommen habe','Ona tvrdi da pismo nikada nije dobila.','She claims that she never received the letter.','वह दावा करती है कि उसे वह पत्र कभी नहीं मिला।','Konjunktiv I',
 ['U indirektnom govoru (tuđe reči) koristi se Konjunktiv I: <b>habe</b> umesto „hat“.','In reported speech (someone else\u2019s words) use Konjunktiv I: <b>habe</b> instead of "hat".','अप्रत्यक्ष कथन (किसी और की बात) में Konjunktiv I आता है: "hat" की जगह <b>habe</b>।']],
['Je mehr man übt , desto besser spricht man','Što više vežbaš, to bolje govoriš.','The more you practise, the better you speak.','जितना ज़्यादा आप अभ्यास करते हैं, उतना ही बेहतर बोलते हैं।','je … desto',
 ['Posle <b>je</b> glagol na kraj (übt). Posle <b>desto + pridev</b> odmah glagol (spricht).','After <b>je</b> the verb goes to the end (übt). After <b>desto + adjective</b> the verb comes right away (spricht).','<b>je</b> के बाद क्रिया अंत में (übt)। <b>desto + विशेषण</b> के बाद तुरंत क्रिया (spricht)।']],
['Ich hätte gestern früher ins Bett gehen sollen','Trebalo je da juče ranije odem na spavanje.','I should have gone to bed earlier yesterday.','मुझे कल जल्दी सो जाना चाहिए था।',['modalni u prošlosti','modal in the past','भूतकाल में modal'],
 ['Modalni glagol u prošlom Konjunktivu: <b>hätte + infinitiv + infinitiv modalnog</b>: gehen <b>sollen</b>.','Modal verb in the past subjunctive: <b>hätte + infinitive + modal infinitive</b>: gehen <b>sollen</b>.','भूत Konjunktiv में modal क्रिया: <b>hätte + infinitive + modal का infinitive</b>: gehen <b>sollen</b>।']]
];

/* ---------- GLAGOLI ---------- */
const PERS=['ich','du','er','wir','ihr','sie'];
const PERSL=[['ich (ja)','ich (I)','ich (मैं)'],['du (ti)','du (you)','du (तुम)'],['er (on)','er (he)','er (वह)'],['wir (mi)','wir (we)','wir (हम)'],['ihr (vi)','ihr (you all)','ihr (तुम सब)'],['sie (oni)','sie (they)','sie (वे)']];
const AUX={
 sein:{pr:['bin','bist','ist','sind','seid','sind'],pt:['war','warst','war','waren','wart','waren'],k2:['wäre','wärst','wäre','wären','wärt','wären']},
 haben:{pr:['habe','hast','hat','haben','habt','haben'],pt:['hatte','hattest','hatte','hatten','hattet','hatten'],k2:['hätte','hättest','hätte','hätten','hättet','hätten']},
 werden:{pr:['werde','wirst','wird','werden','werdet','werden']},
 wurde:['würde','würdest','würde','würden','würdet','würden']};
const V=[
 {i:'gehen',c:'nach Hause',tr:['ići kući','go home','घर जाना'],pr:['gehe','gehst','geht','gehen','geht','gehen'],pt:['ging','gingst','ging','gingen','gingt','gingen'],p2:'gegangen',a:'sein'},
 {i:'fahren',c:'nach Wien',tr:['putovati u Beč','travel to Vienna','वियना जाना'],pr:['fahre','fährst','fährt','fahren','fahrt','fahren'],pt:['fuhr','fuhrst','fuhr','fuhren','fuhrt','fuhren'],p2:'gefahren',a:'sein'},
 {i:'kommen',c:'pünktlich',tr:['doći na vreme','come on time','समय पर आना'],pr:['komme','kommst','kommt','kommen','kommt','kommen'],pt:['kam','kamst','kam','kamen','kamt','kamen'],p2:'gekommen',a:'sein'},
 {i:'bleiben',c:'zu Hause',tr:['ostati kod kuće','stay at home','घर पर रहना'],pr:['bleibe','bleibst','bleibt','bleiben','bleibt','bleiben'],pt:['blieb','bliebst','blieb','blieben','bliebt','blieben'],p2:'geblieben',a:'sein'},
 {i:'machen',c:'die Hausaufgaben',tr:['raditi domaći','do the homework','गृहकार्य करना'],pr:['mache','machst','macht','machen','macht','machen'],pt:['machte','machtest','machte','machten','machtet','machten'],p2:'gemacht',a:'haben'},
 {i:'kaufen',c:'ein Auto',tr:['kupiti auto','buy a car','कार ख़रीदना'],pr:['kaufe','kaufst','kauft','kaufen','kauft','kaufen'],pt:['kaufte','kauftest','kaufte','kauften','kauftet','kauften'],p2:'gekauft',a:'haben'},
 {i:'arbeiten',c:'im Büro',tr:['raditi u kancelariji','work in the office','दफ़्तर में काम करना'],pr:['arbeite','arbeitest','arbeitet','arbeiten','arbeitet','arbeiten'],pt:['arbeitete','arbeitetest','arbeitete','arbeiteten','arbeitetet','arbeiteten'],p2:'gearbeitet',a:'haben'},
 {i:'sehen',c:'den Film',tr:['gledati film','see the film','फ़िल्म देखना'],pr:['sehe','siehst','sieht','sehen','seht','sehen'],pt:['sah','sahst','sah','sahen','saht','sahen'],p2:'gesehen',a:'haben'},
 {i:'schreiben',c:'einen Brief',tr:['pisati pismo','write a letter','पत्र लिखना'],pr:['schreibe','schreibst','schreibt','schreiben','schreibt','schreiben'],pt:['schrieb','schriebst','schrieb','schrieben','schriebt','schrieben'],p2:'geschrieben',a:'haben'},
 {i:'lesen',c:'das Buch',tr:['čitati knjigu','read the book','किताब पढ़ना'],pr:['lese','liest','liest','lesen','lest','lesen'],pt:['las','last','las','lasen','last','lasen'],p2:'gelesen',a:'haben'},
 {i:'essen',c:'eine Pizza',tr:['jesti picu','eat a pizza','पिज़्ज़ा खाना'],pr:['esse','isst','isst','essen','esst','essen'],pt:['aß','aßest','aß','aßen','aßt','aßen'],p2:'gegessen',a:'haben'},
 {i:'sein',c:'müde',tr:['biti umoran','be tired','थका होना'],pr:AUX.sein.pr,pt:AUX.sein.pt,p2:'gewesen',a:'sein',k2:AUX.sein.k2},
 {i:'haben',c:'keine Zeit',tr:['nemati vremena','have no time','समय न होना'],pr:AUX.haben.pr,pt:AUX.haben.pt,p2:'gehabt',a:'haben',k2:AUX.haben.k2},
 {i:'werden',c:'Arzt',tr:['postati lekar','become a doctor','डॉक्टर बनना'],pr:AUX.werden.pr,pt:['wurde','wurdest','wurde','wurden','wurdet','wurden'],p2:'geworden',a:'sein'}
];
const TENSES=[
 {k:'praes',n:'Präsens',d:['sadašnje','present','वर्तमान'],x:55,irr:0,r:['<b>Sadašnje vreme.</b> Za ono što se dešava sada, za navike i često za blisku budućnost. Gradi se samo od glagola u ličnom obliku.','<b>Present tense.</b> For what happens now, habits, and often the near future. Formed with just the conjugated verb.','<b>वर्तमान काल।</b> अभी होने वाली बातों, आदतों और अक्सर निकट भविष्य के लिए। सिर्फ़ रूपांतरित क्रिया से बनता है।']},
 {k:'praet',n:'Präteritum',d:['prošlo (pisano)','past (written)','भूतकाल (लिखित)'],x:30,irr:0,r:['<b>Prošlo vreme u pisanju</b>: priče, knjige, novine. U govoru se koristi uglavnom za sein, haben i modalne glagole.','<b>Past tense in writing</b>: stories, books, news. In speech it is mostly used for sein, haben and modal verbs.','<b>लिखित भूतकाल</b>: कहानियाँ, किताबें, समाचार। बोलचाल में मुख्यतः sein, haben और modal क्रियाओं के लिए।']},
 {k:'perf',n:'Perfekt',d:['prošlo (govor)','past (spoken)','भूतकाल (बोलचाल)'],x:36,irr:0,r:['<b>Prošlo vreme u govoru.</b> haben/sein + Partizip II na kraju. <b>sein</b> se koristi za kretanje i promenu stanja (gehen, fahren, kommen, werden) i za sein i bleiben.','<b>Past tense in speech.</b> haben/sein + Partizip II at the end. <b>sein</b> is used for movement and change of state (gehen, fahren, kommen, werden), and for sein and bleiben.','<b>बोलचाल का भूतकाल।</b> haben/sein + अंत में Partizip II। गति और अवस्था-परिवर्तन (gehen, fahren, kommen, werden) तथा sein और bleiben के लिए <b>sein</b> आता है।']},
 {k:'plusq',n:'Plusquamperfekt',d:['pre prošlosti','past perfect','पूर्ण भूतकाल'],x:10,irr:0,r:['<b>„Pre prošlosti“</b>: nešto se desilo pre drugog prošlog događaja. hatte/war + Partizip II. Često ide sa <b>nachdem</b>.','<b>"Before the past"</b>: something happened before another past event. hatte/war + Partizip II. Often with <b>nachdem</b>.','<b>"भूतकाल से पहले"</b>: कोई काम किसी दूसरी भूतकालीन घटना से पहले हुआ। hatte/war + Partizip II। अक्सर <b>nachdem</b> के साथ।']},
 {k:'fut1',n:'Futur I',d:['buduće','future','भविष्य'],x:78,irr:0,r:['<b>Buduće vreme</b>: plan, obećanje ili pretpostavka. werden + infinitiv na kraju.','<b>Future</b>: a plan, a promise or an assumption. werden + infinitive at the end.','<b>भविष्य काल</b>: योजना, वादा या अनुमान। werden + अंत में infinitive।']},
 {k:'fut2',n:'Futur II',d:['buduće svršeno','future perfect','पूर्ण भविष्य'],x:92,irr:0,r:['<b>Biće završeno</b> do nekog trenutka u budućnosti (ili pretpostavka o prošlosti). werden + Partizip II + haben/sein.','<b>Will be finished</b> by a point in the future (or an assumption about the past). werden + Partizip II + haben/sein.','भविष्य के किसी समय तक <b>पूरा हो चुका होगा</b> (या भूतकाल के बारे में अनुमान)। werden + Partizip II + haben/sein।']},
 {k:'k2',n:'Konjunktiv II',d:['kondicional','conditional','संभावनार्थ'],x:55,irr:1,r:['<b>Nestvarno, želje, ljubazne molbe</b>: „bih išao“. würde + infinitiv. Kod sein i haben: <b>wäre</b> i <b>hätte</b>.','<b>Unreal situations, wishes, polite requests</b>: "I would go". würde + infinitive. For sein and haben: <b>wäre</b> and <b>hätte</b>.','<b>अवास्तविक स्थिति, इच्छाएँ, विनम्र अनुरोध</b>: "मैं जाता"। würde + infinitive। sein और haben के लिए: <b>wäre</b> और <b>hätte</b>।']},
 {k:'k2v',n:'Konjunktiv II Vergangenheit',d:['prošli kondicional','past conditional','भूत संभावनार्थ'],x:30,irr:1,r:['<b>Moglo je, ali nije se desilo</b>: „bio bih otišao“. hätte/wäre + Partizip II.','<b>It could have happened, but it didn\u2019t</b>: "I would have gone". hätte/wäre + Partizip II.','<b>हो सकता था, पर हुआ नहीं</b>: "मैं गया होता"। hätte/wäre + Partizip II।']}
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

/* ---------- GRAMATIKA: t/r = [sr,en,hi], e = [nemački,[sr,en,hi]] ---------- */
const GR=[
{t:['Sporedne rečenice','Subordinate clauses','आश्रित उपवाक्य'],l:'B1',
 r:['Posle veznika <b>weil, dass, obwohl, wenn, als, ob</b> lični glagol ide na <b>kraj</b>. <b>als</b> = jednom u prošlosti; <b>wenn</b> = uvek kada / ako.','After <b>weil, dass, obwohl, wenn, als, ob</b> the conjugated verb goes to the <b>end</b>. <b>als</b> = once in the past; <b>wenn</b> = whenever / if.','<b>weil, dass, obwohl, wenn, als, ob</b> के बाद रूपांतरित क्रिया <b>अंत</b> में जाती है। <b>als</b> = भूतकाल में एक बार; <b>wenn</b> = जब भी / अगर।'],
 e:[['Ich weiß, dass du müde bist.',['Znam da si umoran.','I know that you are tired.','मुझे पता है कि तुम थके हुए हो।']],['Als ich klein war, wohnten wir in Graz.',['Kada sam bio mali, živeli smo u Gracu.','When I was little, we lived in Graz.','जब मैं छोटा था, हम ग्राज़ में रहते थे।']]],
 q:[['Ich lerne Deutsch, weil ich in Wien ___.',['arbeiten möchte','möchte arbeiten','arbeiten will ich']],['___ ich ein Kind war, spielte ich Fußball.',['Als','Wenn','Ob']]]},
{t:['Relativne rečenice','Relative clauses','संबंधवाचक उपवाक्य'],l:'B1',
 r:['Relativna zamenica (<b>der, die, das, den, dem, deren, dessen</b>) zavisi od roda imenice i od padeža u svojoj rečenici. Glagol na kraj.','The relative pronoun (<b>der, die, das, den, dem, deren, dessen</b>) depends on the noun\u2019s gender and on its case in its own clause. Verb at the end.','संबंधवाचक सर्वनाम (<b>der, die, das, den, dem, deren, dessen</b>) संज्ञा के लिंग और अपने उपवाक्य में उसके कारक पर निर्भर करता है। क्रिया अंत में।'],
 e:[['Der Mann, den ich kenne, ist Arzt.',['Čovek kojeg poznajem je lekar.','The man I know is a doctor.','जिस आदमी को मैं जानता हूँ, वह डॉक्टर है।']],['Die Frau, deren Auto kaputt ist, wartet.',['Žena čiji je auto pokvaren čeka.','The woman whose car is broken is waiting.','जिस महिला की कार ख़राब है, वह इंतज़ार कर रही है।']]],
 q:[['Der Kollege, ___ ich geholfen habe, ist nett.',['dem','den','der']],['Die Frau, ___ Sohn hier arbeitet, ist Lehrerin.',['deren','dessen','die']]]},
{t:['Pasiv','Passive voice','कर्मवाच्य'],l:'B1',
 r:['Pasiv = <b>werden + Partizip II</b>. Prošlo: <b>wurde</b> + P II. Perfekt: <b>ist … worden</b>. Sa modalnim: <b>muss … repariert werden</b>.','Passive = <b>werden + Partizip II</b>. Past: <b>wurde</b> + P II. Perfect: <b>ist … worden</b>. With a modal: <b>muss … repariert werden</b>.','कर्मवाच्य = <b>werden + Partizip II</b>। भूतकाल: <b>wurde</b> + P II। Perfekt: <b>ist … worden</b>। modal के साथ: <b>muss … repariert werden</b>।'],
 e:[['Das Haus wurde 1990 gebaut.',['Kuća je sagrađena 1990.','The house was built in 1990.','यह घर 1990 में बनाया गया था।']],['Das Auto muss repariert werden.',['Auto mora da se popravi.','The car has to be repaired.','कार की मरम्मत करनी होगी।']]],
 q:[['Das Haus ___ 1990 gebaut.',['wurde','hat','war']],['Der Brief ist gestern geschrieben ___.',['worden','geworden','werden']]]},
{t:['Konjunktiv II','Konjunktiv II (conditional)','Konjunktiv II (संभावनार्थ)'],l:'B1',
 r:['Za želje, savete i nestvarne situacije: <b>würde + infinitiv</b>, ili <b>wäre, hätte, könnte, müsste</b>. Prošli: <b>hätte/wäre + Partizip II</b>.','For wishes, advice and unreal situations: <b>würde + infinitive</b>, or <b>wäre, hätte, könnte, müsste</b>. Past: <b>hätte/wäre + Partizip II</b>.','इच्छाओं, सलाह और अवास्तविक स्थितियों के लिए: <b>würde + infinitive</b>, या <b>wäre, hätte, könnte, müsste</b>। भूतकाल: <b>hätte/wäre + Partizip II</b>।'],
 e:[['Wenn ich Zeit hätte, würde ich reisen.',['Kad bih imao vremena, putovao bih.','If I had time, I would travel.','अगर मेरे पास समय होता, तो मैं यात्रा करता।']],['Ich wäre gekommen, aber ich war krank.',['Došao bih, ali sam bio bolestan.','I would have come, but I was ill.','मैं आ जाता, लेकिन मैं बीमार था।']]],
 q:[['Wenn ich reich ___, würde ich reisen.',['wäre','bin','war']],['Ich ___ dir geholfen, wenn ich Zeit gehabt hätte.',['hätte','würde','habe']]]},
{t:['Pluskvamperfekat','Past perfect','पूर्ण भूतकाल'],l:'B1',
 r:['<b>hatte/war + Partizip II</b>. Za radnju koja se desila pre druge prošle radnje. Tipično sa <b>nachdem</b>.','<b>hatte/war + Partizip II</b>. For an action that happened before another past action. Typically with <b>nachdem</b>.','<b>hatte/war + Partizip II</b>। ऐसे काम के लिए जो किसी दूसरे भूतकालीन काम से पहले हुआ। आमतौर पर <b>nachdem</b> के साथ।'],
 e:[['Nachdem er gegessen hatte, ging er schlafen.',['Nakon što je jeo, otišao je na spavanje.','After he had eaten, he went to bed.','खाना खा लेने के बाद वह सोने चला गया।']]],
 q:[['Nachdem er ___, ging er schlafen.',['gegessen hatte','gegessen hat','aß']],['Als wir ankamen, ___ der Zug schon abgefahren.',['war','hatte','ist']]]},
{t:['Futur II','Future perfect','पूर्ण भविष्य'],l:'B2',
 r:['<b>werden + Partizip II + haben/sein</b>. Nešto će biti završeno do nekog trenutka, ili pretpostavka o prošlosti.','<b>werden + Partizip II + haben/sein</b>. Something will be finished by a certain time, or an assumption about the past.','<b>werden + Partizip II + haben/sein</b>। कोई काम किसी समय तक पूरा हो चुका होगा, या भूतकाल के बारे में अनुमान।'],
 e:[['Bis morgen werde ich das Buch gelesen haben.',['Do sutra ću pročitati knjigu.','By tomorrow I will have read the book.','कल तक मैं किताब पढ़ चुका होऊँगा।']],['Er wird den Bus verpasst haben.',['Mora da je propustio autobus.','He must have missed the bus.','उसकी बस छूट गई होगी।']]],
 q:[['Bis Freitag ___ ich die Arbeit beendet haben.',['werde','wurde','würde']],['Sie wird schon nach Hause gegangen ___.',['sein','haben','werden']]]},
{t:['Deklinacija prideva','Adjective endings','विशेषण के अंत'],l:'B1',
 r:['Nastavak zavisi od člana. Posle <b>der/die/das</b>: uglavnom -e/-en. Posle <b>ein</b>: pridev pokazuje rod (guter, gutes). Bez člana: nastavak kao kod određenog člana (guter Wein).','The ending depends on the article. After <b>der/die/das</b>: mostly -e/-en. After <b>ein</b>: the adjective shows the gender (guter, gutes). Without an article: endings like the definite article (guter Wein).','अंत (ending) आर्टिकल पर निर्भर करता है। <b>der/die/das</b> के बाद: ज़्यादातर -e/-en। <b>ein</b> के बाद: विशेषण लिंग दिखाता है (guter, gutes)। बिना आर्टिकल: निश्चित आर्टिकल जैसे अंत (guter Wein)।'],
 e:[['Ich habe einen guten Freund.',['Imam dobrog prijatelja.','I have a good friend.','मेरा एक अच्छा दोस्त है।']],['Das ist ein schnelles Auto.',['To je brz auto.','That is a fast car.','यह एक तेज़ कार है।']]],
 q:[['Ich habe einen ___ Freund.',['guten','guter','gute']],['Das ist ein ___ Auto.',['schnelles','schnelle','schnellen']]]},
{t:['Glagoli sa predlozima','Verbs with prepositions','पूर्वसर्ग वाली क्रियाएँ'],l:'B1',
 r:['Mnogi glagoli imaju stalni predlog: <b>warten auf</b>, <b>sich interessieren für</b>, <b>denken an</b>, <b>sich freuen auf/über</b>. Pitanje: <b>wo(r)+predlog</b>, odgovor: <b>da(r)+predlog</b>.','Many verbs have a fixed preposition: <b>warten auf</b>, <b>sich interessieren für</b>, <b>denken an</b>, <b>sich freuen auf/über</b>. Question: <b>wo(r)+preposition</b>, answer: <b>da(r)+preposition</b>.','कई क्रियाओं के साथ एक तय पूर्वसर्ग आता है: <b>warten auf</b>, <b>sich interessieren für</b>, <b>denken an</b>, <b>sich freuen auf/über</b>। प्रश्न: <b>wo(r)+पूर्वसर्ग</b>, उत्तर: <b>da(r)+पूर्वसर्ग</b>।'],
 e:[['Ich warte auf den Bus.',['Čekam autobus.','I am waiting for the bus.','मैं बस का इंतज़ार कर रहा हूँ।']],['Woran denkst du? – Daran!',['Na šta misliš? – Na to!','What are you thinking about? – About that!','तुम किस बारे में सोच रहे हो? – उसी के बारे में!']]],
 q:[['Ich warte ___ den Bus.',['auf','für','an']],['Ich interessiere mich ___ Musik.',['für','an','über']]]},
{t:['zu + infinitiv, um … zu','zu + infinitive, um … zu','zu + infinitive, um … zu'],l:'B1',
 r:['Posle mnogih glagola ide <b>zu + infinitiv</b> (vergessen, versuchen, anfangen). Cilj: <b>um … zu</b>. Umesto: <b>statt … zu</b>. Bez: <b>ohne … zu</b>.','Many verbs are followed by <b>zu + infinitive</b> (vergessen, versuchen, anfangen). Purpose: <b>um … zu</b>. Instead of: <b>statt … zu</b>. Without: <b>ohne … zu</b>.','कई क्रियाओं के बाद <b>zu + infinitive</b> आता है (vergessen, versuchen, anfangen)। उद्देश्य: <b>um … zu</b>। के बजाय: <b>statt … zu</b>। बिना: <b>ohne … zu</b>।'],
 e:[['Ich lerne Deutsch, um in Wien zu arbeiten.',['Učim nemački da bih radio u Beču.','I am learning German in order to work in Vienna.','मैं वियना में काम करने के लिए जर्मन सीख रहा हूँ।']],['Er ging, ohne ein Wort zu sagen.',['Otišao je bez reči.','He left without saying a word.','वह एक शब्द कहे बिना चला गया।']]],
 q:[['Ich lerne Deutsch, ___ in Österreich zu arbeiten.',['um','damit','für']],['Er ging, ohne ein Wort ___.',['zu sagen','sagen','zu gesagt']]]},
{t:['Dvodelni veznici','Two-part conjunctions','दो-भाग वाले संयोजक'],l:'B2',
 r:['<b>sowohl … als auch</b> (i … i), <b>weder … noch</b> (ni … ni), <b>entweder … oder</b> (ili … ili), <b>nicht nur … sondern auch</b>, <b>zwar … aber</b>, <b>je … desto</b>.','<b>sowohl … als auch</b> (both … and), <b>weder … noch</b> (neither … nor), <b>entweder … oder</b> (either … or), <b>nicht nur … sondern auch</b>, <b>zwar … aber</b>, <b>je … desto</b>.','<b>sowohl … als auch</b> (… और … दोनों), <b>weder … noch</b> (न … न), <b>entweder … oder</b> (या तो … या), <b>nicht nur … sondern auch</b>, <b>zwar … aber</b>, <b>je … desto</b>।'],
 e:[['Ich spreche weder Englisch noch Französisch.',['Ne govorim ni engleski ni francuski.','I speak neither English nor French.','मैं न अंग्रेज़ी बोलता हूँ, न फ़्रेंच।']],['Je früher, desto besser.',['Što ranije, to bolje.','The sooner, the better.','जितना जल्दी, उतना अच्छा।']]],
 q:[['Ich spreche ___ Englisch noch Französisch.',['weder','entweder','sowohl']],['Je früher du kommst, ___ besser.',['desto','als','so']]]},
{t:['Genitiv i predlozi','Genitive and prepositions','संबंधकारक और पूर्वसर्ग'],l:'B2',
 r:['Genitiv pokazuje pripadnost: <b>das Auto meines Vaters</b>. Predlozi sa genitivom: <b>wegen, trotz, während, statt, innerhalb, außerhalb</b>.','The genitive shows possession: <b>das Auto meines Vaters</b>. Prepositions with the genitive: <b>wegen, trotz, während, statt, innerhalb, außerhalb</b>.','Genitiv स्वामित्व दिखाता है: <b>das Auto meines Vaters</b>। Genitiv वाले पूर्वसर्ग: <b>wegen, trotz, während, statt, innerhalb, außerhalb</b>।'],
 e:[['Wegen des Regens blieben wir zu Hause.',['Zbog kiše ostali smo kod kuće.','Because of the rain we stayed at home.','बारिश की वजह से हम घर पर रहे।']],['Trotz der Kälte ging er joggen.',['Uprkos hladnoći otišao je na trčanje.','Despite the cold he went jogging.','ठंड के बावजूद वह जॉगिंग करने गया।']]],
 q:[['___ des Regens blieben wir zu Hause.',['Wegen','Trotz','Mit']],['Das ist das Auto ___ Vaters.',['meines','meinem','meinen']]]},
{t:['Promenljivi predlozi','Two-way prepositions','दो-तरफ़ा पूर्वसर्ग'],l:'B1',
 r:['<b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>: <b>Wohin?</b> (kretanje) → akuzativ, <b>Wo?</b> (mesto) → dativ.','<b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>: <b>Wohin?</b> (movement) → accusative, <b>Wo?</b> (location) → dative.','<b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>: <b>Wohin?</b> (गति) → accusative, <b>Wo?</b> (स्थान) → dative।'],
 e:[['Ich lege das Buch auf den Tisch.',['Stavljam knjigu na sto.','I put the book on the table.','मैं किताब मेज़ पर रखता हूँ।']],['Das Buch liegt auf dem Tisch.',['Knjiga leži na stolu.','The book is lying on the table.','किताब मेज़ पर रखी है।']]],
 q:[['Ich lege das Buch auf ___ Tisch.',['den','dem','der']],['Das Bild hängt an ___ Wand.',['der','die','den']]]},
{t:['N-deklinacija','N-declension','N-विभक्ति'],l:'B2',
 r:['Neke muške imenice dobijaju <b>-(e)n</b> u svim padežima osim nominativa: <b>der Kunde → den Kunden</b>, <b>der Student → dem Studenten</b>, <b>Herr → Herrn</b>.','Some masculine nouns add <b>-(e)n</b> in every case except the nominative: <b>der Kunde → den Kunden</b>, <b>der Student → dem Studenten</b>, <b>Herr → Herrn</b>.','कुछ पुल्लिंग संज्ञाएँ nominative को छोड़कर हर कारक में <b>-(e)n</b> लेती हैं: <b>der Kunde → den Kunden</b>, <b>der Student → dem Studenten</b>, <b>Herr → Herrn</b>।'],
 e:[['Ich spreche mit dem Kunden.',['Razgovaram sa klijentom.','I am talking to the customer.','मैं ग्राहक से बात कर रहा हूँ।']]],
 q:[['Ich spreche mit dem ___.',['Kunden','Kunde','Kundes']],['Kennst du ___ Schmidt?',['Herrn','Herr','Herren']]]},
{t:['Indirektni govor','Reported speech','अप्रत्यक्ष कथन'],l:'B2',
 r:['Kada prenosimo tuđe reči (novine, izveštaji): <b>Konjunktiv I</b>: er <b>sei</b>, er <b>habe</b>, er <b>komme</b>. Kad je isti kao indikativ, koristi se Konjunktiv II.','When reporting someone else\u2019s words (news, reports): <b>Konjunktiv I</b>: er <b>sei</b>, er <b>habe</b>, er <b>komme</b>. If it looks the same as the indicative, use Konjunktiv II.','किसी और की बात बताते समय (समाचार, रिपोर्ट): <b>Konjunktiv I</b>: er <b>sei</b>, er <b>habe</b>, er <b>komme</b>। अगर रूप सामान्य वर्तमान जैसा ही हो, तो Konjunktiv II आता है।'],
 e:[['Er sagt, er sei krank.',['Kaže da je bolestan.','He says he is ill.','वह कहता है कि वह बीमार है।']],['Sie meinte, sie habe keine Zeit.',['Rekla je da nema vremena.','She said she had no time.','उसने कहा कि उसके पास समय नहीं है।']]],
 q:[['Er sagt, er ___ krank.',['sei','wäre gewesen','ist geworden']],['Der Minister erklärte, er ___ nichts gewusst.',['habe','hat','hätte']]]},
{t:['Modalni glagoli u prošlosti','Modal verbs in the past','भूतकाल में modal क्रियाएँ'],l:'B1',
 r:['Präteritum: <b>musste, konnte, wollte, durfte, sollte</b> (bez umlauta!). Perfekt sa dva infinitiva: <b>hat arbeiten müssen</b>.','Präteritum: <b>musste, konnte, wollte, durfte, sollte</b> (no umlaut!). Perfekt with two infinitives: <b>hat arbeiten müssen</b>.','Präteritum: <b>musste, konnte, wollte, durfte, sollte</b> (umlaut नहीं!)। दो infinitive के साथ Perfekt: <b>hat arbeiten müssen</b>।'],
 e:[['Ich musste gestern lange arbeiten.',['Juče sam morao dugo da radim.','Yesterday I had to work late.','कल मुझे देर तक काम करना पड़ा।']],['Ich hätte früher gehen sollen.',['Trebalo je da odem ranije.','I should have left earlier.','मुझे पहले चले जाना चाहिए था।']]],
 q:[['Ich ___ gestern lange arbeiten.',['musste','muss','müsste']],['Er hat nicht kommen ___.',['können','gekonnt','kann']]]},
{t:['Particip kao pridev','Participles as adjectives','विशेषण के रूप में कृदंत'],l:'B2',
 r:['<b>Partizip I</b> (infinitiv + d) = radnja traje: <b>das weinende Kind</b>. <b>Partizip II</b> = radnja završena: <b>das gekochte Ei</b>. Dobijaju nastavke kao pridevi.','<b>Partizip I</b> (infinitive + d) = ongoing action: <b>das weinende Kind</b>. <b>Partizip II</b> = finished action: <b>das gekochte Ei</b>. They take adjective endings.','<b>Partizip I</b> (infinitive + d) = चल रहा काम: <b>das weinende Kind</b>। <b>Partizip II</b> = पूरा हुआ काम: <b>das gekochte Ei</b>। इन पर विशेषण जैसे अंत लगते हैं।'],
 e:[['Das weinende Kind sucht seine Mutter.',['Dete koje plače traži mamu.','The crying child is looking for its mother.','रोता हुआ बच्चा अपनी माँ को ढूँढ रहा है।']],['Ich esse ein gekochtes Ei.',['Jedem kuvano jaje.','I am eating a boiled egg.','मैं उबला हुआ अंडा खा रहा हूँ।']]],
 q:[['Das ___ Kind schläft nicht.',['weinende','geweinte','weinen']],['Die ___ Briefe liegen auf dem Tisch.',['geschriebenen','schreibenden','geschrieben']]]}
];
