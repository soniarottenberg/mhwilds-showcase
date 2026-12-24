import { type Element, elementIcons } from "@/components/icons/elements";
import { ailmentLabels, brokenPartLabels, partLabels, sourceLabels } from "./labels";
import type { MonsterDetailsProps, PartProps, RewardConditionProps, RewardProps } from "./props";

const elements = Object.keys(elementIcons) as Element[];

export const getWeakElements = ({ weaknesses }: MonsterDetailsProps) =>
  elements.filter((element) => weaknesses.some((weakness) => weakness.element === element));

export type Affinity = "weak" | "resistant" | "neutral";

export const getElementAffinities = (monster: MonsterDetailsProps): { element: Element; affinity: Affinity }[] => {
  const weakElements = getWeakElements(monster);
  return elements.map((element) => {
    if (weakElements.includes(element)) return { element, affinity: "weak" };
    const isResistant = monster.resistances.some((resistance) => resistance.element === element);
    return { element, affinity: isResistant ? "resistant" : "neutral" };
  });
};

/** Statuts puis effets, du plus au moins efficace. */
export const getAilments = ({ weaknesses }: MonsterDetailsProps) =>
  weaknesses
    .filter((weakness) => weakness.status || weakness.effect)
    .map(({ id, status, effect, level, condition }) => ({
      id,
      name: ailmentLabels[status || effect] ?? (status || effect),
      type: status ? "statut" : "effet",
      level,
      condition,
    }))
    .toSorted((a, b) => Number(a.type === "effet") - Number(b.type === "effet") || b.level - a.level);

/** « left-wing » et « right-wing » sont la même ligne du tableau. */
const removeSide = (part: string) => part.replace(/(^|-)(left|right)-/, "$1");

const toPercent = (multiplier = 0) => Math.round(multiplier * 100);

/** Éléments affichés dans le tableau : les faiblesses, sinon l'élément qui fait le plus de dégâts. */
const getTableElements = (monster: MonsterDetailsProps): Element[] => {
  const weakElements = getWeakElements(monster);
  if (weakElements.length > 0) return weakElements;
  const getBest = (element: Element) => Math.max(0, ...monster.parts.map(({ multipliers }) => multipliers[element]));
  const strongest = elements.toSorted((a, b) => getBest(b) - getBest(a))[0];
  return getBest(strongest) > 0 ? [strongest] : [];
};

export const getWeakPoints = (monster: MonsterDetailsProps) => {
  const tableElements = getTableElements(monster);
  const groups = new Map<string, PartProps[]>();
  for (const part of monster.parts) {
    const code = removeSide(part.part);
    const name = partLabels[code] ?? code;
    groups.set(name, [...(groups.get(name) ?? []), part]);
  }

  const rows = Array.from(groups, ([name, parts]) => {
    const getDamage = (type: string) => Math.max(...parts.map(({ multipliers }) => toPercent(multipliers[type])));
    // Plusieurs zones du même nom, sans côté gauche ou droit : « Peau (×6) ».
    const count = parts.filter(({ part }) => part === parts[0].part).length;
    return {
      name: count > 1 ? `${name} (×${count})` : name,
      damage: ["slash", "blunt", "pierce"].map(getDamage),
      elements: tableElements.map(getDamage),
    };
  });
  const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);

  return {
    elements: tableElements,
    rows: rows.toSorted((a, b) => sum(b.damage) - sum(a.damage) || sum(b.elements) - sum(a.elements)),
  };
};

export type Rank = "low" | "high";

const byChance = (a: RewardConditionProps, b: RewardConditionProps) => b.chance - a.chance;

/** Une seule façon d'obtenir l'objet : la partie à briser, sinon la queue coupée, sinon la découpe, sinon la plus probable. */
const getMainCondition = (conditions: RewardConditionProps[]) => {
  const sorted = conditions.toSorted(byChance);
  return (
    sorted.find(({ kind, chance }) => kind === "broken-part" && chance === 100) ??
    sorted.find(({ kind, chance }) => kind === "carve-severed" && chance >= 50) ??
    sorted.find(({ kind }) => kind === "carve") ??
    sorted[0]
  );
};

const getSourceLabel = ({ kind, part }: RewardConditionProps) =>
  (kind === "broken-part" && part && brokenPartLabels[removeSide(part)]) || (sourceLabels[kind] ?? kind);

export interface LootItem {
  id: number;
  name: string;
  icon: RewardProps["item"]["icon"];
  source: string;
}

/** Les objets du monstre d'abord, puis le certificat et la sanguine, communs à toutes les chasses. */
const getLootOrder = (icon: LootItem["icon"], kind: string) => {
  if (kind === "tempered-wound-destroyed") return 2;
  return icon?.kind === "certificate" ? 1 : 0;
};

export const getLoot = ({ rewards }: MonsterDetailsProps, rank: Rank): LootItem[] =>
  rewards
    .flatMap(({ id, item, conditions }) => {
      const main = getMainCondition(conditions.filter((condition) => condition.rank === rank));
      return main ? [{ id, item, main }] : [];
    })
    .toSorted((a, b) => getLootOrder(a.item.icon, a.main.kind) - getLootOrder(b.item.icon, b.main.kind))
    .map(({ id, item, main }) => ({
      id,
      // Garde le « + » du rang haut sur la même ligne que le dernier mot
      name: item.name.replace(/ \+$/, "\u00a0+"),
      icon: item.icon,
      source: `${getSourceLabel(main)} ${main.chance}\u00a0%`,
    }));
