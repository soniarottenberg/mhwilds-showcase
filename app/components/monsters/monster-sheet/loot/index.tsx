"use client";

import classNames from "classnames";
import { useState } from "react";
import LootIcon from "@/components/icons/loot";
import Button from "@/components/ui/button";
import type { LootItem, Rank } from "../data";

const rankLabels: Record<Rank, string> = { low: "Rang bas", high: "Rang haut" };

/** Sur mobile, une liste plus longue que MAX_ITEMS est repliée à COLLAPSED_ITEMS objets. */
const MAX_ITEMS = 7;
const COLLAPSED_ITEMS = 6;

const Loot = ({ loot }: { loot: Record<Rank, LootItem[]> }) => {
  const ranks = (Object.keys(rankLabels) as Rank[]).filter((rank) => loot[rank].length > 0);
  const [rank, setRank] = useState<Rank>(ranks[0]);
  const [isExpanded, setIsExpanded] = useState(false);
  const items = loot[rank] ?? [];
  const isLong = items.length > MAX_ITEMS;

  return (
    <>
      <div role='group' aria-label='Rang de quête' className='flex gap-2'>
        {ranks.map((value) => (
          <button
            key={value}
            type='button'
            aria-pressed={value === rank}
            onClick={() => {
              setRank(value);
              setIsExpanded(false);
            }}
            className={classNames(
              "relative h-[38px] rounded-full border px-3.5 text-sm font-semibold transition-colors before:absolute before:-inset-y-[3px] before:inset-x-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-parchment",
              value === rank ? "border-gold bg-gold text-ink" : "border-parchment/10 bg-parchment/5 hover:border-gold",
            )}
          >
            {rankLabels[value]} · {loot[value].length}
          </button>
        ))}
      </div>
      <ul className='grid gap-2 md:grid-cols-2 lg:gap-3 xl:grid-cols-3'>
        {items.map(({ id, name, icon, source }, index) => (
          <li
            key={id}
            className={classNames(
              "flex min-h-14 items-center gap-3 rounded-[10px] bg-parchment/5 p-3",
              isLong && !isExpanded && index >= COLLAPSED_ITEMS && "max-md:hidden",
            )}
          >
            <span className='flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/5'>
              <LootIcon aria-hidden kind={icon?.kind} color={icon?.color} />
            </span>
            <span className='min-w-0 flex-1 text-sm font-semibold leading-[17px]'>{name}</span>
            <span className='shrink-0 text-right text-xs leading-[15px] text-parchment-muted'>{source}</span>
          </li>
        ))}
      </ul>
      {isLong && (
        <Button
          variant='secondary'
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded(!isExpanded)}
          className='md:hidden'
        >
          {isExpanded ? "Réduire la liste" : `Voir les ${items.length} objets`}
        </Button>
      )}
    </>
  );
};

export default Loot;
