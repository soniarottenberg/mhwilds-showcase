import classNames from "classnames";
import { Element, elementIcons } from "@/components/icons/elements";
import { elementLabels } from "../labels";

const elementColors: Record<Element, string> = {
  fire: "text-element-fire",
  water: "text-element-water",
  thunder: "text-element-thunder",
  ice: "text-element-ice",
  dragon: "text-element-dragon",
};

const ElementWeaknessChip = ({ element }: { element: Element }) => {
  const Icon = elementIcons[element];

  return (
    <li className='flex items-center gap-[5px] rounded-full border border-parchment/10 bg-parchment/5 py-[3px] pl-[5px] pr-[9px] text-xs font-semibold leading-[15px] text-parchment'>
      <Icon className={classNames("size-3.5 shrink-0", elementColors[element])} aria-hidden />
      {elementLabels[element]}
    </li>
  );
};

export default ElementWeaknessChip;
