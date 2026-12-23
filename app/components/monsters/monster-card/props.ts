export interface WeaknessProps {
  element: string;
  status: string;
  effect: string;
  level: number;
  id: number;
}

export interface ResistanceProps {
  id: number;
  element?: string;
  status?: string;
  effect?: string;
}

export interface LocationProps {
  name: string;
}

export interface MonsterProps {
  id: number;
  name: string;
  species: string;
  size: string;
  description: string;
  weaknesses: WeaknessProps[];
  resistances: ResistanceProps[];
  locations: LocationProps[];
}
