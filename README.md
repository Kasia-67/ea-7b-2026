# Amazing English – platforma do nauki angielskiego

Strony działają bez instalacji: wystarczy otworzyć plik w przeglądarce.

| Plik | Co to jest |
|---|---|
| `index.html` | Strona główna platformy (otwiera się pod samym adresem strony) |
| `gramatyka.html` | Tematy gramatyczne według poziomów A1–C2 (zapamiętuje wybrany poziom) |
| `present-simple.html` | Wzór pełnego tematu: od budowy (A1) po zaawansowane użycia (C2), quiz na każdym poziomie i ściąga |
| `to-be.html`, `past-simple.html`, `strona-bierna.html`… (27 plików) | Pełne tematy w tym samym układzie: poziomy, quizy i ściąga |
| `zadania-czasy-terazniejsze.html` | Zadania maturalne w formie: podobne znaczenie, przekształcenia, tłumaczenie |
| `teksty-z-lukami.html` | Cztery teksty z lukami (A1–B2), wyjaśnienie każdej odpowiedzi |
| `simple-czy-continuous.html` | Ćwiczenie: 12 zdań, wybór i wpisywanie formy |
| `bledy.html` | Najczęstsze błędy Polaków: karty błędów, fałszywi przyjaciele, wymowa i quiz |
| `slowka.html` | Aplikacja „Słówka” – fiszki, powtórki i wymowa |
| `start.html` | Przekierowanie na stronę główną (dla starych zakładek) |
| `assets/style.css` | Wspólny wygląd stron platformy (Słówka mają własny) |
| `assets/logo.svg`, `assets/logo-ciemne-tlo.svg`, `assets/favicon.svg` | Logo w nagłówku (jasne i ciemne tło) i ikona w karcie przeglądarki |
| `assets/flaga-uk.svg`, `assets/flaga-us.svg` | Flagi w przełączniku wymowy (Słówka) |
| `assets/quiz.js` | Wspólny quiz: pytania z wyborem i z wpisywaniem |
| `assets/luki.js` | Teksty z lukami: opis zapisu luk jest na początku pliku |
| `assets/glos.js` | Wybór angielskiego (i polskiego) głosu do wymowy |
| `assets/czytaj.js` | Czytanie lekcji na głos: polskie wyjaśnienia polskim głosem, przykłady angielskim |
| `assets/wiecej.js` | Rozwijane „Więcej” w lekcjach i przycisk „Rozwiń wszystkie” |
| `assets/fiszki.js` | Karty-fiszki: karta z atrybutem data-tlum po kliknięciu pokazuje polskie tłumaczenie |
| `assets/menu.js` | Zamykanie rozwijanego menu „Częste błędy” |
| `assets/dzwiek.js` | Dzwonek po prawidłowej odpowiedzi (Słówka i quizy) |
| `assets/gramatyka-dane.js` | Lista tematów gramatycznych – tu dopisuje się nowe tematy |

## Jak dodać nowy temat gramatyczny

1. Skopiuj `present-simple.html` pod nową nazwą, np. `past-simple.html`, i zmień treść oraz pytania quizu.
2. W `assets/gramatyka-dane.js` dopisz przy tym temacie `strona: "past-simple.html"`.
   Kafelek na stronie Gramatyka zmieni się z „Wkrótce” w link.
