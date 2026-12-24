"use client";

import { useMemo } from "react";
import type { Element } from "@/components/icons/elements";
import Button from "@/components/ui/button";
import Search from "@/components/ui/search";
import StateMessage from "@/components/ui/state-message";
import { appearanceOrder, sortByAppearance } from "../appearance-order";
import MonsterCard from "../monster-card";
import MonsterCardSkeleton from "../monster-card/skeleton";
import { MonsterProps } from "../monster-card/props";
import { getMonsterSlug } from "../slug";
import BestiaryHeader from "./bestiary-header";
import ElementFilter from "./element-filter";
import { type BestiaryFilters, emptyFilters, filterMonsters, type Habitat } from "./filters";
import HabitatFilter from "./habitat-filter";

const noop = () => {};

interface BestiaryProps {
  status: "loading" | "error" | "success";
  monsters?: MonsterProps[];
  filters?: BestiaryFilters;
  onSearch?: (search: string) => void;
  onHabitat?: (habitat: Habitat | null) => void;
  onElement?: (element: Element) => void;
  onClear?: () => void;
  onRetry?: () => void;
}

const Bestiary = ({
  status,
  monsters = [],
  filters = emptyFilters,
  onSearch = noop,
  onHabitat = noop,
  onElement = noop,
  onClear = noop,
  onRetry = noop,
}: BestiaryProps) => {
  const sorted = useMemo(() => sortByAppearance(monsters), [monsters]);
  const results = filterMonsters(sorted, filters);
  const search = filters.search.trim();
  const hasTileFilter = Boolean(filters.habitat || filters.element);
  const total = monsters.length || appearanceOrder.length;

  return (
    <main className='mx-auto flex min-h-screen w-full max-w-[1440px] flex-col gap-[18px] bg-ink px-4 pb-8 pt-7 text-parchment lg:gap-8 lg:px-20 lg:pb-20'>
      <BestiaryHeader
        subtitle={status === "loading" ? "Chargement des monstres…" : `${total} grands monstres · Monster Hunter Wilds`}
      />
      <div className='lg:-order-1 lg:w-[420px] lg:self-end'>
        <Search
          label='Rechercher un monstre'
          placeholder='Traquer un monstre…'
          value={filters.search}
          onSearch={onSearch}
        />
      </div>
      <div className='flex flex-col gap-[18px] xl:flex-row xl:items-center xl:justify-between xl:gap-6'>
        <HabitatFilter value={filters.habitat} onChange={onHabitat} />
        <ElementFilter value={filters.element} onChange={onElement} />
      </div>

      {status === "success" && results.length > 0 && (search || hasTileFilter) && (
        <div className='flex items-center justify-between gap-4'>
          <p className='text-sm font-semibold lg:text-base'>
            {results.length} monstre{results.length > 1 && "s"} sur {total}
          </p>
          <Button variant='secondary' onClick={onClear}>
            {hasTileFilter ? "Effacer les filtres" : "Effacer la recherche"}
          </Button>
        </div>
      )}
      <p role='status' className='sr-only'>
        {status === "success" && `${results.length} monstre${results.length > 1 ? "s" : ""} sur ${total}`}
      </p>

      {status === "error" && (
        <StateMessage
          title='La piste s’est effacée'
          text='Impossible de charger les monstres. Vérifie ta connexion, puis réessaie.'
          action={<Button onClick={onRetry}>Réessayer</Button>}
        />
      )}
      {status === "success" && results.length === 0 && (
        <StateMessage
          title='Aucune trace'
          text={
            search
              ? `Aucun monstre ne correspond à « ${search} »${hasTileFilter ? " avec ces filtres" : ""}. Vérifie l’orthographe ou élargis ta traque.`
              : "Aucun monstre ne correspond à ces filtres. Élargis ta traque."
          }
          action={<Button onClick={onClear}>{hasTileFilter ? "Effacer les filtres" : "Effacer la recherche"}</Button>}
        />
      )}
      {(status === "loading" || results.length > 0) && (
        <ul className='grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-6'>
          {status === "loading"
            ? Array.from({ length: 8 }, (_, index) => (
                <li key={index}>
                  <MonsterCardSkeleton />
                </li>
              ))
            : results.map((monster) => (
                <li key={monster.id}>
                  <MonsterCard monster={monster} href={`/monsters/${getMonsterSlug(monster.name)}`} />
                </li>
              ))}
        </ul>
      )}
    </main>
  );
};

export default Bestiary;
