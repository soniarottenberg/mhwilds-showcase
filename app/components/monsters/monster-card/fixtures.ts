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
};
