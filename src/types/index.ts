export type Dieta = "wegetariańska" | "wegańska" | "bezglutenowa";

export type Alergen = "gluten" | "mleko" | "jaja" | "orzechy" | "soja" | "ryby";

export interface Danie {
  id: number;
  nazwa: string;
  opis: string;
  cena: number; // w groszach (gil)
  kategoria: KategoriaDania;
  dieta: Dieta[];
  alergeny: Alergen[];
  skladniki: string[];
  zdjecie?: string;
}

export type KategoriaDania = "zupa" | "danie_glowne" | "deser" | "napoj";

export interface Ocena {
  id: string;
  danieId: number;
  gwiazdki: number; // 1-5
  tagi: string[];
  komentarz?: string;
  autor: string;
  data: string; // ISO date
}

export interface DanieZOcena extends Danie {
  sredniaOcena: number | null;
  liczbaOcen: number;
}
