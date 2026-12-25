// Lista tematów gramatycznych według poziomów CEFR.
// Aby dodać temat: dopisz obiekt { en, pl }. Gdy temat ma już własną
// stronę, dodaj pole strona: "nazwa-pliku.html" – kafelek stanie się linkiem.
window.GRAMATYKA = [
  {
    kod: "A1", nazwa: "Początkujący",
    opis: "Podstawy: mówienie o sobie, codzienności i tym, co dzieje się teraz.",
    tematy: [
      { en: "Czasownik „to be”", pl: "am / is / are – przedstawianie się, opis ludzi i rzeczy.", strona: "to-be.html#a1" },
      { en: "Present Simple", pl: "Nawyki, fakty, rutyna. Cały temat: od budowy do użyć na C2.", strona: "present-simple.html" },
      { en: "Present Continuous", pl: "Czynności dziejące się teraz i plany: I am working.", strona: "present-continuous.html" },
      { en: "Present Simple czy Continuous?", pl: "Ćwiczenie: 12 zdań z wyborem i wpisywaniem.", strona: "simple-czy-continuous.html" },
      { en: "Teksty z lukami: czasy teraźniejsze", pl: "Cztery teksty od A1 do B2: Present Simple, Continuous i oba czasy razem.", strona: "teksty-z-lukami.html" },
      { en: "There is / there are", pl: "Mówienie, co gdzie się znajduje.", strona: "there-is.html#a1" },
      { en: "Can / can't", pl: "Umiejętności i pozwolenie.", strona: "can-could.html#a1" },
      { en: "Rzeczowniki policzalne i niepoliczalne", pl: "some / any, a lot of, much / many – wstęp.", strona: "rzeczowniki-ilosc.html#a1" },
      { en: "Zaimki i przymiotniki dzierżawcze", pl: "my, your, his… oraz dopełniacz ’s.", strona: "zaimki.html#a1" },
      { en: "Przyimki czasu i miejsca", pl: "in / on / at – najważniejsze użycia.", strona: "przyimki.html#a1" }
    ]
  },
  {
    kod: "A2", nazwa: "Podstawowy",
    opis: "Opowiadanie o przeszłości, planach i porównywanie.",
    tematy: [
      { en: "Past Simple", pl: "Czasowniki regularne i nieregularne, pytania z did.", strona: "past-simple.html#a2" },
      { en: "Past Continuous", pl: "Tło wydarzeń: I was cooking when…", strona: "past-continuous.html#a2" },
      { en: "Be going to", pl: "Plany i przewidywania na podstawie faktów.", strona: "przyszlosc.html#a2" },
      { en: "Will – przyszłość", pl: "Decyzje spontaniczne, obietnice, przewidywania.", strona: "przyszlosc.html#a2" },
      { en: "Stopniowanie przymiotników", pl: "bigger, the biggest, more interesting.", strona: "porownania.html#a2" },
      { en: "Present Perfect – wprowadzenie", pl: "ever / never, just / already / yet.", strona: "present-perfect.html#a2" },
      { en: "Must / have to / should", pl: "Obowiązek, konieczność i rada.", strona: "czasowniki-modalne.html#a2" },
      { en: "Przysłówki częstotliwości", pl: "always, usually, never – i ich miejsce w zdaniu.", strona: "przyslowki.html#a2" },
      { en: "Used to", pl: "Kiedyś tak było, teraz już nie: I used to play.", strona: "used-to-would.html#a2" }
    ]
  },
  {
    kod: "B1", nazwa: "Średni",
    opis: "Swobodniejsze opowiadanie, hipotezy i relacjonowanie.",
    tematy: [
      { en: "Zadania: czasy teraźniejsze", pl: "Podobne znaczenie, przekształcenia i tłumaczenie fragmentów.", strona: "zadania-czasy-terazniejsze.html" },
      { en: "Present Perfect vs Past Simple", pl: "Kiedy „byłem” to have been, a kiedy was.", strona: "present-perfect.html#b1" },
      { en: "Present Perfect Continuous", pl: "I have been waiting for an hour.", strona: "present-perfect.html#b2" },
      { en: "Past Perfect", pl: "Co wydarzyło się wcześniej w przeszłości.", strona: "past-perfect.html#b1" },
      { en: "1. i 2. okres warunkowy", pl: "If it rains… / If I had more time…", strona: "okresy-warunkowe.html#a2" },
      { en: "Strona bierna – podstawy", pl: "is made, was built, has been sold.", strona: "strona-bierna.html#a2" },
      { en: "Mowa zależna – podstawy", pl: "She said (that) she was tired.", strona: "mowa-zalezna.html#b1" },
      { en: "Used to – stany, pytania, Past Simple", pl: "Dawne nawyki i stany, didn't use to, used to czy Past Simple.", strona: "used-to-would.html#b1" },
      { en: "Gerund czy bezokolicznik", pl: "enjoy doing vs decide to do.", strona: "gerund-bezokolicznik.html#a2" }
    ]
  },
  {
    kod: "B2", nazwa: "Średnio zaawansowany",
    opis: "Precyzja, niuanse i złożone zdania.",
    tematy: [
      { en: "3. okres warunkowy i mieszane", pl: "If I had known, I would have…", strona: "okresy-warunkowe.html#b2" },
      { en: "Future Continuous i Future Perfect", pl: "This time tomorrow… / By 2030 I will have…", strona: "przyszlosc.html#b2" },
      { en: "Strona bierna – zaawansowana", pl: "It is said that…, have something done.", strona: "strona-bierna.html#b2" },
      { en: "Mowa zależna – pytania i polecenia", pl: "He asked if…, She told me to…", strona: "mowa-zalezna.html#b1" },
      { en: "Czasowniki modalne – dedukcja", pl: "must have, can't have, might have.", strona: "czasowniki-modalne.html#b2" },
      { en: "Wish / if only", pl: "Żal i życzenia dotyczące teraźniejszości i przeszłości.", strona: "wish-if-only.html#b1" },
      { en: "Zdania względne", pl: "who / which / whose – defining i non-defining.", strona: "zdania-wzgledne.html#a2" },
      { en: "Would i be / get used to", pl: "Wspomnienia z would, przyzwyczajenie: I'm used to getting up early.", strona: "used-to-would.html#b2" }
    ]
  },
  {
    kod: "C1", nazwa: "Zaawansowany",
    opis: "Styl, emfaza i konstrukcje formalne.",
    tematy: [
      { en: "Inwersja", pl: "Never have I seen…, Not only… but also…", strona: "inwersja-emfaza.html#c1" },
      { en: "Cleft sentences", pl: "What I need is…, It was Tom who…", strona: "inwersja-emfaza.html#c1" },
      { en: "Tryb łączący", pl: "It's essential that he be…, I suggest (that) she go…", strona: "tryb-laczacy.html#c1" },
      { en: "Zaawansowane czasowniki modalne", pl: "needn't have vs didn't need to, be bound to.", strona: "czasowniki-modalne.html#c1" },
      { en: "Konstrukcje z bezokolicznikiem", pl: "He is thought to have left.", strona: "gerund-bezokolicznik.html#c1" },
      { en: "Okresy warunkowe z inwersją", pl: "Were it not for…, Had I known…", strona: "okresy-warunkowe.html#c1" }
    ]
  },
  {
    kod: "C2", nazwa: "Biegły",
    opis: "Pełna kontrola nad stylem i rejestrem.",
    tematy: [
      { en: "Participle clauses", pl: "Having finished the report, she left.", strona: "imieslowy.html#c1" },
      { en: "Elipsa i substytucja", pl: "I hope so / I'd like to / So do I.", strona: "elipsa.html#b1" },
      { en: "Be to / were to", pl: "You are to report at 9. / If he were to resign…", strona: "przyszlosc.html#c1" },
      { en: "Czasy dla grzeczności i dystansu", pl: "I was wondering if…, I'd have thought…", strona: "grzecznosc-dystans.html#c1" },
      { en: "Szyk i emfaza w stylu formalnym", pl: "Przesuwanie części zdania dla efektu.", strona: "inwersja-emfaza.html#c2" }
    ]
  }
];
