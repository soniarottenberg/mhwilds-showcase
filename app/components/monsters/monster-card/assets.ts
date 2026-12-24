import { getMonsterSlug } from "../slug";
import { MonsterProps } from "./props";

/** Monstres qui ont un rendu dans public/images/monsters/renders. */
const monstersWithRender = new Set([
  "ajarakan",
  "arkveld",
  "balahara",
  "blangonga",
  "chatacabra",
  "congalala",
  "doshaguma",
  "gogmazios",
  "gore-magala",
  "gravios",
  "guardian-arkveld",
  "guardian-doshaguma",
  "guardian-ebony-odogaron",
  "guardian-fulgur-anjanath",
  "guardian-rathalos",
  "gypceros",
  "hirabami",
  "jin-dahaad",
  "lagiacrus",
  "lala-barina",
  "mizutsune",
  "nerscylla",
  "nu-udra",
  "omega-planetes",
  "quematrice",
  "rathalos",
  "rathian",
  "rey-dau",
  "rompopolo",
  "seregios",
  "uth-duna",
  "xu-wu",
  "yian-kut-ku",
  "zoh-shia",
]);

/** Habitat choisi dans la maquette quand ce n'est pas le premier renvoyé par l'API. */
const featuredHabitats: Record<string, string> = {
  arkveld: "ruins-of-wyveria",
  "gore-magala": "iceshard-cliffs",
  rathalos: "scarlet-forest",
};

export const getRenderSrc = ({ name }: Pick<MonsterProps, "name">) => {
  const slug = getMonsterSlug(name);
  return monstersWithRender.has(slug) ? `/images/monsters/renders/${slug}.webp` : null;
};

export const getHabitatSrc = ({ name, locations }: Pick<MonsterProps, "name" | "locations">) => {
  const habitat = featuredHabitats[getMonsterSlug(name)] ?? (locations[0] && getMonsterSlug(locations[0].name));
  return habitat ? `/images/habitats/${habitat}.webp` : null;
};
