import { Ocena, DanieZOcena } from "@/types";
import { dania } from "@/data/dania";
import { seedOpinie } from "@/data/opinie-seed";

const STORAGE_KEY = "stolowka_opinie";
const SEED_FLAG = "stolowka_seeded_v1";

/**
 * Pobiera wszystkie opinie (seed + użytkownika) z localStorage.
 */
export function getOpinie(): Ocena[] {
  if (typeof window === "undefined") return seedOpinie;

  // Pierwsze uruchomienie — zasiej dane
  const seeded = localStorage.getItem(SEED_FLAG);
  if (!seeded) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedOpinie));
    localStorage.setItem(SEED_FLAG, "true");
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Ocena[]) : seedOpinie;
  } catch {
    return seedOpinie;
  }
}

/**
 * Dodaje nową ocenę do localStorage.
 */
export function dodajOcene(ocena: Omit<Ocena, "id" | "data">): Ocena {
  const nowe = getOpinie();
  const pelnaOcena: Ocena = {
    ...ocena,
    id: `u_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    data: new Date().toISOString(),
  };
  const zaktualizowane = [...nowe, pelnaOcena];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(zaktualizowane));
  return pelnaOcena;
}

/**
 * Usuwa ocenę (cofnij).
 */
export function usunOcene(id: string): void {
  const nowe = getOpinie().filter((o) => o.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nowe));
}

/**
 * Zwraca dania z obliczoną średnią oceną.
 */
export function getDaniaZOcenami(): DanieZOcena[] {
  const opinie = getOpinie();
  return dania.map((d) => {
    const ocenyDanego = opinie.filter((o) => o.danieId === d.id);
    const srednia =
      ocenyDanego.length > 0
        ? ocenyDanego.reduce((sum, o) => sum + o.gwiazdki, 0) / ocenyDanego.length
        : null;
    return { ...d, sredniaOcena: srednia, liczbaOcen: ocenyDanego.length };
  });
}

/**
 * Zwraca ranking (sortowanie po średniej, potem po liczbie ocen).
 */
export function getRanking(): DanieZOcena[] {
  return getDaniaZOcenami()
    .filter((d) => d.sredniaOcena !== null)
    .sort((a, b) => {
      const diff = (b.sredniaOcena ?? 0) - (a.sredniaOcena ?? 0);
      if (diff !== 0) return diff;
      return b.liczbaOcen - a.liczbaOcen;
    });
}

/**
 * Zwraca opinie dla konkretnego dania.
 */
export function getOpinieDania(danieId: number): Ocena[] {
  return getOpinie().filter((o) => o.danieId === danieId);
}
