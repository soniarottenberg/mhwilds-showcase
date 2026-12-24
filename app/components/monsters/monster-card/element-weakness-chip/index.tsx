import classNames from "classnames";
import { Element, elementIcons } from "@/components/icons/elements";
import { elementColors, elementLabels } from "../labels";

interface ElementWeaknessChipProps {
  element: Element;
  /** Sur une carte étroite, n'affiche que l'icône. */
  compact?: boolean;
}

const ElementWeaknessChip = ({ element, compact }: ElementWeaknessChipProps) => {
  const Icon = elementIcons[element];

  return (
    <li
      className={classNames(
        "relative flex items-center gap-[5px] rounded-full border border-parchment/10 bg-parchment/5 py-[3px] pl-[5px] pr-[9px] text-xs font-semibold leading-[15px] text-parchment",
        compact && "[@container(max-width:239px)]:min-h-[23px] [@container(max-width:239px)]:pr-[5px]",
      )}
    >
      <Icon className={classNames("size-3.5 shrink-0", elementColors[element])} aria-hidden />
      <span className={classNames(compact && "[@container(max-width:239px)]:sr-only")}>{elementLabels[element]}</span>
    </li>
  );
};

export default ElementWeaknessChip;
