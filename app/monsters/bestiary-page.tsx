"use client";

import Bestiary from "@/components/monsters/bestiary";
import { useBestiaryFilters } from "@/hooks/useBestiaryFilters";
import { useGetMonsters } from "@/hooks/useGetMonsters";

const BestiaryPage = () => {
  const { data: monsters, status, refetch } = useGetMonsters();
  const { filters, setSearch, toggleHabitat, toggleElement, clear } = useBestiaryFilters();

  return (
    <Bestiary
      monsters={monsters}
      status={status === "pending" ? "loading" : status}
      filters={filters}
      onSearch={setSearch}
      onHabitat={toggleHabitat}
      onElement={toggleElement}
      onClear={clear}
      onRetry={() => refetch()}
    />
  );
};

export default BestiaryPage;
