// Lista tematów gramatycznych według poziomów CEFR.
// Aby dodać temat: dopisz obiekt { en, pl }. Gdy temat ma już własną
// stronę, dodaj pole strona: "nazwa-pliku.html" – kafelek stanie się linkiem.
window.GRAMATYKA = [
  {
    kod: "A1", nazwa: "Początkujący",
    opis: "Podstawy: mówienie o sobie, codzienności i tym, co dzieje się teraz.",
    tematy: [
      { en: "Czasownik „to be”", pl: "am / is / are – przedstawianie się, opis ludzi i rzeczy." },
      { en: "Present Simple", pl: "Nawyki, fakty, rutyna. Cały temat: od budowy do użyć na C2.", strona: "present-simple.html" },
      { en: "Present Continuous", pl: "Czynności dziejące się teraz i plany: I am working.", strona: "present-continuous.html" },
      { en: "Present Simple czy Continuous?", pl: "Ćwiczenie: 12 zdań z wyborem i wpisywaniem.", strona: "simple-czy-continuous.html" },
      { en: "There is / there are", pl: "Mówienie, co gdzie się znajduje." },
      { en: "Can / can't", pl: "Umiejętności i pozwolenie." },
      { en: "Rzeczowniki policzalne i niepoliczalne", pl: "some / any, a lot of, much / many – wstęp." },
      { en: "Zaimki i przymiotniki dzierżawcze", pl: "my, your, his… oraz dopełniacz ’s." },
      { en: "Przyimki czasu i miejsca", pl: "in / on / at – najważniejsze użycia." }
    ]
  },
  {
    kod: "A2", nazwa: "Podstawowy",
    opis: "Opowiadanie o przeszłości, planach i porównywanie.",
    tematy: [
      { en: "Past Simple", pl: "Czasowniki regularne i nieregularne, pytania z did." },
      { en: "Past Continuous", pl: "Tło wydarzeń: I was cooking when…" },
      { en: "Be going to", pl: "Plany i przewidywania na podstawie faktów." },
      { en: "Will – przyszłość", pl: "Decyzje spontaniczne, obietnice, przewidywania." },
      { en: "Stopniowanie przymiotników", pl: "bigger, the biggest, more interesting." },
      { en: "Present Perfect – wprowadzenie", pl: "ever / never, just / already / yet." },
      { en: "Must / have to / should", pl: "Obowiązek, konieczność i rada." },
      { en: "Przysłówki częstotliwości", pl: "always, usually, never – i ich miejsce w zdaniu." }
    ]
  },
  {
    kod: "B1", nazwa: "Średni",
    opis: "Swobodniejsze opowiadanie, hipotezy i relacjonowanie.",
    tematy: [
      { en: "Present Perfect vs Past Simple", pl: "Kiedy „byłem” to have been, a kiedy was." },
      { en: "Present Perfect Continuous", pl: "I have been waiting for an hour." },
      { en: "Past Perfect", pl: "Co wydarzyło się wcześniej w przeszłości." },
      { en: "1. i 2. okres warunkowy", pl: "If it rains… / If I had more time…" },
      { en: "Strona bierna – podstawy", pl: "is made, was built, has been sold." },
      { en: "Mowa zależna – podstawy", pl: "She said (that) she was tired." },
      { en: "Used to / would", pl: "Dawne nawyki i stany." },
      { en: "Gerund czy bezokolicznik", pl: "enjoy doing vs decide to do." }
    ]
  },
  {
    kod: "B2", nazwa: "Średnio zaawansowany",
    opis: "Precyzja, niuanse i złożone zdania.",
    tematy: [
      { en: "3. okres warunkowy i mieszane", pl: "If I had known, I would have…" },
      { en: "Future Continuous i Future Perfect", pl: "This time tomorrow… / By 2030 I will have…" },
      { en: "Strona bierna – zaawansowana", pl: "It is said that…, have something done." },
      { en: "Mowa zależna – pytania i polecenia", pl: "He asked if…, She told me to…" },
      { en: "Czasowniki modalne – dedukcja", pl: "must have, can't have, might have." },
      { en: "Wish / if only", pl: "Żal i życzenia dotyczące teraźniejszości i przeszłości." },
      { en: "Zdania względne", pl: "who / which / whose – defining i non-defining." }
    ]
  },
  {
    kod: "C1", nazwa: "Zaawansowany",
    opis: "Styl, emfaza i konstrukcje formalne.",
    tematy: [
      { en: "Inwersja", pl: "Never have I seen…, Not only… but also…" },
      { en: "Cleft sentences", pl: "What I need is…, It was Tom who…" },
      { en: "Tryb łączący", pl: "It's essential that he be…, I suggest (that) she go…" },
      { en: "Zaawansowane czasowniki modalne", pl: "needn't have vs didn't need to, be bound to." },
      { en: "Konstrukcje z bezokolicznikiem", pl: "He is thought to have left." },
      { en: "Okresy warunkowe z inwersją", pl: "Were it not for…, Had I known…" }
    ]
  },
  {
    kod: "C2", nazwa: "Biegły",
    opis: "Pełna kontrola nad stylem i rejestrem.",
    tematy: [
      { en: "Participle clauses", pl: "Having finished the report, she left." },
      { en: "Elipsa i substytucja", pl: "I hope so / I'd like to / So do I." },
      { en: "Be to / were to", pl: "You are to report at 9. / If he were to resign…" },
      { en: "Czasy dla grzeczności i dystansu", pl: "I was wondering if…, I'd have thought…" },
      { en: "Szyk i emfaza w stylu formalnym", pl: "Przesuwanie części zdania dla efektu." }
    ]
  }
];
