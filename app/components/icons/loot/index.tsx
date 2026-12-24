import { lootShapes } from "./shapes";

/** Couleurs du jeu, par item.icon.color de l'API. */
const lootColors: Record<string, string> = {
  white: "#e8e4dc",
  gray: "#9a968f",
  yellow: "#f0c63f",
  orange: "#f08a34",
  vermilion: "#f0623a",
  red: "#e0483e",
  rose: "#e8788f",
  pink: "#f3a6c4",
  purple: "#a46be0",
  "dark-purple": "#7a4fa8",
  "blue-purple": "#7d78e8",
  ultramarine: "#4a63d8",
  blue: "#5b9bf0",
  sky: "#8fd6f2",
  green: "#6cbf5a",
  brown: "#a9794a",
};

const DARK = "#14100b";

interface LootIconProps extends React.SVGProps<SVGSVGElement> {
  kind?: string;
  color?: string;
}

/** Icône d'un objet du butin. Un type inconnu donne le point d'interrogation. */
const LootIcon = ({ kind, color, ...props }: LootIconProps) => {
  const isKnown = Object.hasOwn(lootShapes, kind ?? "");
  const { body, lines, fill, dots = [] } = lootShapes[isKnown ? kind : "question"];
  const isQuestion = !isKnown || kind === "question";

  return (
    <svg width='24' height='24' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path d={body} fill={lootColors[color] ?? lootColors.white} />
      <path
        d={lines}
        stroke={DARK}
        strokeOpacity={isQuestion ? 0.8 : 0.6}
        strokeWidth={isQuestion ? 2 : 1.3}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      {fill && <path d={fill} fill={DARK} fillOpacity={0.75} />}
      {dots.map(([x, y, radius]) => (
        <circle key={x} cx={x} cy={y} r={radius} fill={DARK} fillOpacity={0.75} />
      ))}
    </svg>
  );
};

export default LootIcon;
