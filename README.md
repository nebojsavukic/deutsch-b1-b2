# Deutsch B1–B2

Aplikacija za učenje nemačkog (priče, red reči, vremena, gramatika) na srpskom, engleskom i hindiju, sa nalozima i rang listom. Instalira se iz pregledača na telefon ili računar.

Adresa: https://nebojsavukic.github.io/deutsch-b1-b2/

## Kako je napravljeno

- Stranica je običan HTML, CSS i JavaScript, bez pravljenja (build). GitHub Pages objavljuje granu `main`.
- Baza i nalozi su na Supabase-u: `supabase/migrations` i funkcija `supabase/functions/account`.
- Bodove računa samo baza (`submit_attempts`). Aplikacija šalje oznaku vežbe i broj grešaka.
- Ključ u `js/api.js` je javan. Tajnih ključeva u repozitorijumu nema.
- Admin vidi samo ukupan broj korisnika po danu i nedelji (`admin_totals`). O pojedincu se beleži samo dan kada je otvorio aplikaciju.
- `0005_admin_totals.sql` se izvršava pre objavljivanja stranice, a `0006_no_personal_tracking.sql` posle.

## Pretplata

`js/pay.js`: cene, ekran za izbor (mesečno ili godišnje) i šta je besplatno (prva tema svakog nivoa i zanimanja). Dok je `PAY.on` false, sve je otvoreno. Probni prikaz: dodaj `?pretplata=proba` na adresu, a `?pretplata=ne` ga isključuje. Naplata i pravo zaključavanje u bazi još nisu povezani.

## Kratki krugovi

`js/round.js` sastavlja krug od 8 zadataka iz postojećeg sadržaja, za izabrani nivo i zanimanje (`LVLS`, `JOBS`; bez oznake 1 stoji „uskoro“). Izbor se čuva na uređaju. Izbor zanimanja važi svuda: teme, priče, rečenice, glagoli i reči idu samo iz njega, a uz „Samo osnova“ samo opšti nemački (`job` u temama, `JOBTH`, `ORDER_TH`, `JOBV`, `JOBQ`).

Nivo A1 je u `js/a1.js`, `js/a1b.js` i `js/a1c.js`, a A2 u `js/a2.js` i `js/a2b.js`, B1 u `js/b1.js`, B2 u `js/b2.js`, a C1 u `js/c1.js` (uz B1 i B2 u krug ulaze i priče i vežbe iz `js/content*.js`), tema po tema. U tim fajlovima je samo nemački; svi prevodi su u `js/lang/<jezik>.js`, istim redom, a telefon preuzima samo izabrani jezik. Novi jezik: nov fajl i red u `LANGL` (`js/lang.js`); `node tools/check.js` javlja šta nedostaje. Nove vežbe koje nose bodove moraju u bazu PRE objavljivanja stranice.

## Dodavanje sadržaja

1. Novu priču dodaj na kraj u `js/content2.js` (sliku kao `img/sN.webp`), a nove rečenice, teme, glagole i gramatička objašnjenja (`NOTES`) u `js/content3.js`. Redni broj je oznaka vežbe u bazi, zato ništa ne umeći u sredinu. Pre svakog objavljivanja pokreni `node tools/release.js`.
2. Pokreni `node tools/items.js` i izvrši dobijeni SQL u bazi.

## Pokretanje na računaru

`python3 -m http.server 8099`, pa otvori http://localhost:8099
