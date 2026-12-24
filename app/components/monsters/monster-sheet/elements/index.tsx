import classNames from "classnames";
import { elementIcons } from "@/components/icons/elements";
import { elementColors, elementLabels } from "../../monster-card/labels";
import { type Affinity, getElementAffinities } from "../data";
import type { MonsterDetailsProps } from "../props";

const affinities: Record<Affinity, { mark: string; label: string; color: string }> = {
  weak: { mark: "★", label: "faiblesse", color: "text-[#f3c463]" },
  resistant: { mark: "✕", label: "résistance", color: "text-[#e07a6a]" },
  neutral: { mark: "—", label: "neutre", color: "text-[#8c8070]" },
};

const Elements = ({ monster }: { monster: MonsterDetailsProps }) => {
  const notes = monster.weaknesses.filter(({ element, condition }) => element && condition);

  return (
    <>
      <ul className='grid grid-cols-5 gap-1.5'>
        {getElementAffinities(monster).map(({ element, affinity }) => {
          const Icon = elementIcons[element];
          const { mark, label, color } = affinities[affinity];
          return (
            <li
              key={element}
              className={classNames(
                "flex flex-col items-center gap-1 rounded-[10px] border px-1 py-2.5",
                affinity === "weak" ? "border-gold/50 bg-gold/15" : "border-parchment/10 bg-parchment/5",
              )}
            >
              <Icon aria-hidden className={classNames("size-[26px]", elementColors[element])} />
              <span className='text-[11px] lowercase leading-[13px] text-parchment-soft'>{elementLabels[element]}</span>
              <span aria-hidden className={classNames("text-sm font-semibold leading-[17px]", color)}>
                {mark}
              </span>
              <span className='sr-only'>{label}</span>
            </li>
          );
        })}
      </ul>
      <p aria-hidden className='text-xs leading-[15px] text-parchment-muted'>
        {Object.values(affinities)
          .map(({ mark, label }) => `${mark} ${label}`)
          .join(" · ")}
      </p>
      {notes.map(({ id, element, condition }) => (
        <p key={id} className='text-xs leading-[1.5] text-parchment-soft'>
          {elementLabels[element]} : {condition}
        </p>
      ))}
    </>
  );
};

export default Elements;
