import classNames from "classnames";
import { anton } from "@/fonts";
import type { MonsterDetailsProps } from "../props";

// Anton n'a pas l'espace fine insécable de fr-FR
const formatNumber = (value: number) => Math.round(value).toLocaleString("fr-FR").replace(/\s/g, "\u00a0");

const Stats = ({ monster }: { monster: MonsterDetailsProps }) => (
  <dl className='grid grid-cols-3 gap-2'>
    {[
      { label: "PV de base", value: monster.baseHealth },
      { label: "Taille", value: monster.size.base },
      { label: "Variantes", value: monster.variants.length },
    ].map(({ label, value }) => (
      <div
        key={label}
        className='flex flex-col gap-0.5 rounded-b-[10px] border-t-2 border-gold bg-parchment/5 px-3 py-2.5'
      >
        <dt className='text-[10px] font-semibold uppercase leading-3 tracking-[0.08em] text-parchment-muted'>
          {label}
        </dt>
        <dd className={classNames(anton.className, "text-2xl leading-9")}>{formatNumber(value)}</dd>
      </div>
    ))}
  </dl>
);

export default Stats;
