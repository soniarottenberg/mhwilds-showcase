import { getMonsterSlug } from "./slug";

/** Ordre de première apparition dans une quête. L'API ne le donne pas : à compléter à chaque nouveau monstre. */
export const appearanceOrder = [
  "chatacabra",
  "quematrice",
  "lala-barina",
  "congalala",
  "balahara",
  "doshaguma",
  "uth-duna",
  "rompopolo",
  "rey-dau",
  "nerscylla",
  "hirabami",
  "ajarakan",
  "nu-udra",
  "guardian-doshaguma",
  "guardian-rathalos",
  "jin-dahaad",
  "guardian-ebony-odogaron",
  "xu-wu",
  "guardian-arkveld",
  "zoh-shia",
  "yian-kut-ku",
  "gypceros",
  "rathian",
  "guardian-fulgur-anjanath",
  "rathalos",
  "gravios",
  "blangonga",
  "gore-magala",
  "arkveld",
  "mizutsune",
  "lagiacrus",
  "seregios",
  "omega-planetes",
  "gogmazios",
];

const rankBySlug = new Map(appearanceOrder.map((slug, index) => [slug, index]));

/** Trie par ordre d'apparition ; un monstre absent de la liste passe à la fin. */
export const sortByAppearance = <T extends { id: number; name: string }>(monsters: T[]): T[] => {
  const getRank = (monster: T) => rankBySlug.get(getMonsterSlug(monster.name)) ?? appearanceOrder.length + monster.id;
  return monsters.toSorted((a, b) => getRank(a) - getRank(b));
};
