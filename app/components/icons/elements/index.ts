import FireIcon from "./fire-icon";
import WaterIcon from "./water-icon";
import ThunderIcon from "./thunder-icon";
import IceIcon from "./ice-icon";
import DragonIcon from "./dragon-icon";

export { FireIcon, WaterIcon, ThunderIcon, IceIcon, DragonIcon };

/** Clés d'éléments renvoyées par l'API (weaknesses[].element). */
export type Element = "fire" | "water" | "thunder" | "ice" | "dragon";

/** Icône par élément, pour afficher directement une faiblesse venant de l'API. */
export const elementIcons: Record<Element, (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  fire: FireIcon,
  water: WaterIcon,
  thunder: ThunderIcon,
  ice: IceIcon,
  dragon: DragonIcon,
};
