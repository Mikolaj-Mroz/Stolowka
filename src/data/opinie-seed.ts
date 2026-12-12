import { Ocena } from "@/types";

/**
 * Seedowane opinie "od innych graczy" — ładowane przy pierwszym uruchomieniu,
 * żeby ranking i rozkład ocen miały sens.
 */
export const seedOpinie: Ocena[] = [
  // Kotlet schabowy (1)
  { id: "s01", danieId: 1, gwiazdki: 5, tagi: ["duża porcja", "chrupiący"], komentarz: "Najlepszy kotlet na uczelni!", autor: "RycerzZiela", data: "2026-12-08" },
  { id: "s02", danieId: 1, gwiazdki: 4, tagi: ["duża porcja"], komentarz: "Solidny, ale panierce mogłoby być mniej.", autor: "MagaOgnia", data: "2026-12-09" },
  { id: "s03", danieId: 1, gwiazdki: 5, tagi: ["ciepłe", "duża porcja"], komentarz: "", autor: "Zwiadowca", data: "2026-12-10" },

  // Zupa pomidorowa (2)
  { id: "s04", danieId: 2, gwiazdki: 4, tagi: ["ciepłe"], komentarz: "Klasyk. Śmietana robi robotę.", autor: "Alchemik", data: "2026-12-07" },
  { id: "s05", danieId: 2, gwiazdki: 3, tagi: [], komentarz: "OK, ale makaron za dużo.", autor: "ŁowcaSmoków", data: "2026-12-09" },

  // Rosół (3)
  { id: "s06", danieId: 3, gwiazdki: 5, tagi: ["ciepłe", "domowy smak"], komentarz: "Jak u babci. Polecam każdemu.", autor: "Paladyn", data: "2026-12-08" },
  { id: "s07", danieId: 3, gwiazdki: 4, tagi: ["ciepłe"], komentarz: "", autor: "Szaman", data: "2026-12-10" },

  // Krem z brokułu (4)
  { id: "s08", danieId: 4, gwiazdki: 4, tagi: ["lekkie"], komentarz: "Bardzo dobre, aksamitne.", autor: "Druid", data: "2026-12-09" },

  // Barszcz (5)
  { id: "s09", danieId: 5, gwiazdki: 5, tagi: ["ciepłe", "tradycyjne"], komentarz: "Uszka idealnie ugotowane!", autor: "Wojownik", data: "2026-12-08" },
  { id: "s10", danieId: 5, gwiazdki: 4, tagi: ["ciepłe"], komentarz: "", autor: "Łucznik", data: "2026-12-10" },

  // Pierogi ruskie (6)
  { id: "s11", danieId: 6, gwiazdki: 5, tagi: ["duża porcja", "domowy smak"], komentarz: "10 sztuk to nie za mało!", autor: "Kowal", data: "2026-12-07" },
  { id: "s12", danieId: 6, gwiazdki: 5, tagi: ["ciepłe"], komentarz: "", autor: "Złodziej", data: "2026-12-09" },
  { id: "s13", danieId: 6, gwiazdki: 4, tagi: [], komentarz: "Skwarki mogłyby być chrupiące.", autor: "Czarodziej", data: "2026-12-10" },

  // Schabowy z puree (7)
  { id: "s14", danieId: 7, gwiazdki: 5, tagi: ["duża porcja", "ciepłe"], komentarz: "Puree jak chmura. Rewelacja.", autor: "RycerZiela2", data: "2026-12-08" },
  { id: "s15", danieId: 7, gwiazdki: 4, tagi: ["duża porcja"], komentarz: "", autor: "Mnich", data: "2026-12-10" },

  // Łosoś (8)
  { id: "s16", danieId: 8, gwiazdki: 5, tagi: ["eleganckie"], komentarz: "Nie spodziewałem się w stołówce. Super.", autor: "Nawigator", data: "2026-12-09" },
  { id: "s17", danieId: 8, gwiazdki: 4, tagi: [], komentarz: "Drogo, ale warto.", autor: "Handlarz", data: "2026-12-10" },

  // Gulasz (9)
  { id: "s18", danieId: 9, gwiazdki: 4, tagi: ["sycące"], komentarz: "Mięso rozpływa się w ustach.", autor: "Barbarzyńca", data: "2026-12-08" },

  // Sałatka grecka (10)
  { id: "s19", danieId: 10, gwiazdki: 4, tagi: ["świeże"], komentarz: "", autor: "Wędrowiec", data: "2026-12-09" },

  // Szarlotka (11)
  { id: "s20", danieId: 11, gwiazdki: 5, tagi: ["słodkie"], komentarz: "Najlepsza szarlotka w mieście!", autor: "Piekarz", data: "2026-12-07" },
  { id: "s21", danieId: 11, gwiazdki: 4, tagi: ["słodkie"], komentarz: "", autor: "Gwardia", data: "2026-12-10" },

  // Panna cotta (12)
  { id: "s22", danieId: 12, gwiazdki: 5, tagi: ["eleganckie"], komentarz: "", autor: "Diplomata", data: "2026-12-09" },

  // Kawa (13)
  { id: "s23", danieId: 13, gwiazdki: 4, tagi: [], komentarz: "", autor: "MistrzKawy", data: "2026-12-08" },

  // Kompot (14)
  { id: "s24", danieId: 14, gwiazdki: 3, tagi: [], komentarz: "OK, ale za mało owoców.", autor: "Zielarz", data: "2026-12-09" },

  // Herbata (15)
  { id: "s25", danieId: 15, gwiazdki: 4, tagi: [], komentarz: "", autor: "Medyk", data: "2026-12-10" },
];
