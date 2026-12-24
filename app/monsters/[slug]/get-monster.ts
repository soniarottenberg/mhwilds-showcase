import { sortByAppearance } from "@/components/monsters/appearance-order";
import type { HeroProps } from "@/components/monsters/monster-sheet/hero";
import type { MonsterDetailsProps } from "@/components/monsters/monster-sheet/props";
import { getMonsterSlug } from "@/components/monsters/slug";

const API_URL = "https://wilds.mhdb.io";
const ONE_DAY = 86400;

const fetchApi = async <T>(path: string): Promise<T> => {
  const res = await fetch(`${API_URL}${path}`, { next: { revalidate: ONE_DAY } });
  if (!res.ok) throw new Error(`${path} : ${res.status}`);
  return res.json();
};

const englishFields = encodeURIComponent(JSON.stringify({ id: true, name: true, "locations.name": true }));

/** Textes en français, nom et habitats en anglais (ils servent aussi aux adresses et aux images). */
export const getMonster = async (slug: string): Promise<HeroProps | null> => {
  const monsters = sortByAppearance(
    await fetchApi<Pick<MonsterDetailsProps, "id" | "name" | "locations">[]>(`/en/monsters?p=${englishFields}`),
  );
  const index = monsters.findIndex(({ name }) => getMonsterSlug(name) === slug);
  if (index === -1) return null;

  const { id, name, locations } = monsters[index];
  const total = monsters.length;
  const details = await fetchApi<MonsterDetailsProps>(`/fr/monsters/${id}`);

  return {
    monster: { ...details, name, locations },
    position: index + 1,
    total,
    previous: monsters[(index - 1 + total) % total].name,
    next: monsters[(index + 1) % total].name,
  };
};
