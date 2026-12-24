# Deutsch B1–B2

Aplikacija za učenje nemačkog (priče, red reči, vremena, gramatika) na srpskom, engleskom i hindiju, sa nalozima i rang listom. Instalira se iz pregledača na telefon ili računar.

Adresa: https://nebojsavukic.github.io/deutsch-b1-b2/

## Kako je napravljeno

- Stranica je običan HTML, CSS i JavaScript, bez pravljenja (build). GitHub Pages objavljuje granu `main`.
- Baza i nalozi su na Supabase-u: `supabase/migrations` i funkcija `supabase/functions/account`.
- Bodove računa samo baza (`submit_attempts`). Aplikacija šalje oznaku vežbe i broj grešaka.
- Ključ u `js/api.js` je javan. Tajnih ključeva u repozitorijumu nema.

## Dodavanje sadržaja

1. Novu priču, rečenicu ili temu dodaj na kraj u `js/content2.js`, a sliku kao `img/sN.webp`. Redni broj je oznaka vežbe u bazi.
2. Pokreni `node tools/items.js` i izvrši dobijeni SQL u bazi.

## Pokretanje na računaru

`python3 -m http.server 8099`, pa otvori http://localhost:8099
