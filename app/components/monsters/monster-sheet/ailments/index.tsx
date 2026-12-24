import { getAilments } from "../data";
import type { MonsterDetailsProps } from "../props";

const MAX_LEVEL = 3;

const Ailments = ({ monster }: { monster: MonsterDetailsProps }) => (
  <ul>
    {getAilments(monster).map(({ id, name, type, level, condition }) => (
      <li key={id} className='flex items-center gap-3 border-b border-parchment/10 py-2.5 text-sm leading-[17px]'>
        <span className='flex-1'>
          {name}
          {condition && <span className='mt-1 block text-xs text-parchment-muted'>{condition}</span>}
        </span>
        <span className='text-[11px] uppercase text-parchment-muted'>{type}</span>
        <span aria-hidden className='text-gold'>
          {"★".repeat(level).padEnd(MAX_LEVEL, "☆")}
        </span>
        <span className='sr-only'>
          {level} sur {MAX_LEVEL}
        </span>
      </li>
    ))}
  </ul>
);

export default Ailments;
