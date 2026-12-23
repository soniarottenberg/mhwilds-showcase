import { MonsterProps } from "./props";

/** Rey Dau, données reprises de https://wilds.mhdb.io/en/monsters (faiblesses simplifiées). */
export const reyDau: MonsterProps = {
  id: 3,
  name: "Rey Dau",
  species: "flying-wyvern",
  size: "large",
  description: "A flying wyvern that reigns over the Windward Plains, storing and unleashing lightning.",
  weaknesses: [
    { id: 1, element: "ice", status: null, effect: null, level: 1 },
    { id: 2, element: null, status: "paralysis", effect: null, level: 1 },
    { id: 3, element: null, status: "poison", effect: null, level: 2 },
    { id: 4, element: null, status: "sleep", effect: null, level: 2 },
    { id: 5, element: null, status: "blastblight", effect: null, level: 2 },
    { id: 6, element: null, status: null, effect: "flash", level: 1 },
    { id: 7, element: null, status: null, effect: "stun", level: 1 },
  ],
  resistances: [
    { id: 1, element: "thunder" },
    { id: 2, effect: "noise" },
  ],
  locations: [{ name: "Windward Plains" }],
};

export const nerscylla: MonsterProps = {
  id: 6,
  name: "Nerscylla",
  species: "temnoceran",
  size: "large",
  description: "A temnoceran that weaves webs and lies in wait for its prey.",
  weaknesses: [
    { id: 1, element: "thunder", status: null, effect: null, level: 1 },
    { id: 2, element: "fire", status: null, effect: null, level: 1 },
    { id: 3, element: null, status: "paralysis", effect: null, level: 3 },
  ],
  resistances: [
    { id: 1, element: "water" },
    { id: 2, element: "dragon" },
    { id: 3, effect: "noise" },
  ],
  locations: [{ name: "Oilwell Basin" }, { name: "Ruins of Wyveria" }, { name: "Iceshard Cliffs" }],
};

const createMonster = (
  id: number,
  name: string,
  species: string,
  elements: string[],
  locations: string[],
): MonsterProps => ({
  id,
  name,
  species,
  size: "large",
  description: "",
  weaknesses: elements.map((element, index) => ({ id: index, element, status: null, effect: null, level: 1 })),
  resistances: [],
  locations: locations.map((location) => ({ name: location })),
});

/** Les 8 cartes de la maquette Figma, dans le même ordre. */
export const bestiary: MonsterProps[] = [
  reyDau,
  createMonster(25, "Uth Duna", "leviathan", ["thunder"], ["Scarlet Forest"]),
  createMonster(26, "Jin Dahaad", "leviathan", ["fire"], ["Iceshard Cliffs"]),
  createMonster(20, "Arkveld", "flying-wyvern", ["dragon"], ["Oilwell Basin", "Ruins of Wyveria"]),
  createMonster(12, "Balahara", "leviathan", ["thunder"], ["Windward Plains"]),
  nerscylla,
  createMonster(7, "Gore Magala", "demi-elder", ["fire", "dragon"], ["Ruins of Wyveria", "Iceshard Cliffs"]),
  createMonster(29, "Rathalos", "flying-wyvern", ["dragon"], ["Oilwell Basin", "Scarlet Forest"]),
];

/** Les 34 grands monstres, repris de https://wilds.mhdb.io/en/monsters. */
export const allMonsters: MonsterProps[] = [
  ...bestiary,
  createMonster(1, "Zoh Shia", "construct", ["dragon"], ["Ruins of Wyveria"]),
  createMonster(2, "Guardian Doshaguma", "construct", ["fire"], ["Ruins of Wyveria"]),
  createMonster(4, "Lala Barina", "temnoceran", ["fire"], ["Scarlet Forest", "Ruins of Wyveria"]),
  createMonster(5, "Congalala", "fanged-beast", ["fire"], ["Scarlet Forest", "Ruins of Wyveria"]),
  createMonster(8, "Gravios", "flying-wyvern", ["water", "dragon"], ["Oilwell Basin", "Ruins of Wyveria"]),
  createMonster(9, "Guardian Arkveld", "construct", ["dragon"], ["Ruins of Wyveria"]),
  createMonster(10, "Quematrice", "brute-wyvern", ["water"], ["Windward Plains", "Ruins of Wyveria"]),
  createMonster(11, "Doshaguma", "fanged-beast", ["fire"], ["Windward Plains", "Scarlet Forest", "Ruins of Wyveria"]),
  createMonster(13, "Rathian", "flying-wyvern", ["dragon"], ["Oilwell Basin", "Windward Plains", "Scarlet Forest"]),
  createMonster(14, "Chatacabra", "amphibian", ["thunder"], ["Windward Plains"]),
  createMonster(15, "Mizutsune", "leviathan", ["thunder"], ["Scarlet Forest", "Ruins of Wyveria"]),
  createMonster(16, "Guardian Fulgur Anjanath", "construct", ["ice"], ["Ruins of Wyveria"]),
  createMonster(17, "Hirabami", "leviathan", ["fire"], ["Ruins of Wyveria", "Iceshard Cliffs"]),
  createMonster(18, "Yian Kut-Ku", "bird-wyvern", ["ice"], ["Scarlet Forest", "Iceshard Cliffs"]),
  createMonster(19, "Rompopolo", "brute-wyvern", ["water"], ["Oilwell Basin"]),
  createMonster(21, "Ajarakan", "fanged-beast", ["water"], ["Oilwell Basin", "Ruins of Wyveria"]),
  createMonster(
    22,
    "Gypceros",
    "bird-wyvern",
    ["fire"],
    ["Oilwell Basin", "Windward Plains", "Ruins of Wyveria", "Iceshard Cliffs"],
  ),
  createMonster(23, "Xu Wu", "cephalopod", ["ice"], ["Ruins of Wyveria"]),
  createMonster(24, "Guardian Rathalos", "construct", ["dragon"], ["Ruins of Wyveria"]),
  createMonster(27, "Nu Udra", "cephalopod", ["water"], ["Oilwell Basin"]),
  createMonster(28, "Guardian Ebony Odogaron", "construct", ["water"], ["Ruins of Wyveria"]),
  createMonster(30, "Blangonga", "fanged-beast", ["fire"], ["Iceshard Cliffs"]),
  createMonster(31, "Lagiacrus", "leviathan", ["fire"], ["Scarlet Forest"]),
  createMonster(32, "Seregios", "flying-wyvern", ["thunder"], ["Windward Plains", "Ruins of Wyveria"]),
  createMonster(33, "Omega Planetes", "machine", ["thunder"], ["Iceshard Cliffs"]),
  createMonster(34, "Gogmazios", "elder-dragon", [], ["Oilwell Basin"]),
];

/** Monstre fictif, sans rendu dans public/images/monsters/renders. */
export const monsterWithoutRender = createMonster(
  0,
  "Unknown Monster",
  "elder-dragon",
  ["water"],
  ["Ruins of Wyveria"],
);
