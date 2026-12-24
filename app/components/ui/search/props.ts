export interface SearchProps {
  /** Nom du champ, lu par les lecteurs d'écran. */
  label: string;
  placeholder: string;
  value: string;
  onSearch: (value: string) => void;
}
