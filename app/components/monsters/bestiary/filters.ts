import { type Element, elementIcons } from "@/components/icons/elements";
import { speciesLabels } from "../monster-card/labels";
import { MonsterProps } from "../monster-card/props";
import { getMonsterSlug } from "../slug";

export const habitatLabels = {
  "windward-plains": "Plaines venteuses",
  "scarlet-forest": "Forêt écarlate",
  "oilwell-basin": "Bassin pétrolier",
  "iceshard-cliffs": "Falaises de glace",
  "ruins-of-wyveria": "Ruines de Wyveria",
};

export type Habitat = keyof typeof habitatLabels;

export interface BestiaryFilters {
  search: string;
  habitat: Habitat | null;
  element: Element | null;
}

export const emptyFilters: BestiaryFilters = { search: "", habitat: null, element: null };

/** Ignore les valeurs inconnues venues de l'URL. */
export const parseFilters = (raw: {
  search: string;
  habitat: string | null;
  element: string | null;
}): BestiaryFilters => ({
  search: raw.search,
  habitat: raw.habitat && Object.hasOwn(habitatLabels, raw.habitat) ? (raw.habitat as Habitat) : null,
  element: raw.element && Object.hasOwn(elementIcons, raw.element) ? (raw.element as Element) : null,
});

/** Minuscules, sans accents ni tirets : « leviathan » trouve « Léviathan », « kut ku » trouve « Kut-Ku ». */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[\s-]+/g, " ")
    .trim();

export const filterMonsters = (monsters: MonsterProps[], { search, habitat, element }: BestiaryFilters) => {
  const query = normalize(search);
  return monsters.filter(
    (monster) =>
      (!query || normalize(`${monster.name} ${speciesLabels[monster.species] ?? monster.species}`).includes(query)) &&
      (!habitat || monster.locations.some((location) => getMonsterSlug(location.name) === habitat)) &&
      (!element || monster.weaknesses.some((weakness) => weakness.element === element)),
  );
};
