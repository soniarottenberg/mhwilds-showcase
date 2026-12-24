import type { MonsterProps, ResistanceProps, WeaknessProps } from "../monster-card/props";

/** Une seule des clés `element`, `status` et `effect` est présente. */
export type AilmentProps = Pick<WeaknessProps, "id" | "level"> &
  Partial<Pick<WeaknessProps, "element" | "status" | "effect">> & {
    /** Moment du combat où la faiblesse vaut, si elle n'est pas permanente. */
    condition?: string | null;
  };

export interface PartProps {
  id: number;
  part: string;
  /** Part des dégâts reçus, de 0 à 1. */
  multipliers: Record<string, number>;
}

export interface RewardConditionProps {
  id: number;
  kind: string;
  rank: string;
  chance: number;
  part?: string | null;
}

export interface RewardProps {
  id: number;
  item: { id: number; name: string; icon: { kind: string; color: string } | null };
  conditions: RewardConditionProps[];
}

/** Réponse de https://wilds.mhdb.io/fr/monsters/:id, avec le nom et les habitats en anglais. */
export interface MonsterDetailsProps extends Omit<MonsterProps, "weaknesses" | "size"> {
  baseHealth: number;
  size: { base: number };
  variants: { id: number; name: string }[];
  weaknesses: AilmentProps[];
  resistances: ResistanceProps[];
  parts: PartProps[];
  rewards: RewardProps[];
}
