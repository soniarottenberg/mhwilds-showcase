import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { type BestiaryFilters, type Habitat, parseFilters } from "@/components/monsters/bestiary/filters";
import type { Element } from "@/components/icons/elements";

const PARAMS = { search: "q", habitat: "habitat", element: "faible-a" } as const;

const buildUrl = (changes: Partial<Record<keyof typeof PARAMS, string | null>>) => {
  const params = new URLSearchParams(window.location.search);
  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(PARAMS[key as keyof typeof PARAMS], value);
    else params.delete(PARAMS[key as keyof typeof PARAMS]);
  }
  const query = params.toString();
  return query ? `?${query}` : window.location.pathname;
};

/** Filtres du Bestiaire, gardés dans l'URL pour partager un lien et revenir en arrière. */
export const useBestiaryFilters = () => {
  const params = useSearchParams();
  // useSearchParams se met à jour après coup : l'état local évite de perdre des lettres en tapant vite.
  const [search, setSearchState] = useState(params.get(PARAMS.search) ?? "");

  useEffect(() => {
    const syncSearch = () => setSearchState(new URLSearchParams(window.location.search).get(PARAMS.search) ?? "");
    window.addEventListener("popstate", syncSearch);
    return () => window.removeEventListener("popstate", syncSearch);
  }, []);

  const filters: BestiaryFilters = parseFilters({
    search,
    habitat: params.get(PARAMS.habitat),
    element: params.get(PARAMS.element),
  });

  return {
    filters,
    setSearch: (value: string) => {
      setSearchState(value);
      window.history.replaceState(null, "", buildUrl({ search: value }));
    },
    toggleHabitat: (habitat: Habitat | null) =>
      window.history.pushState(null, "", buildUrl({ habitat: habitat === filters.habitat ? null : habitat })),
    toggleElement: (element: Element) =>
      window.history.pushState(null, "", buildUrl({ element: element === filters.element ? null : element })),
    clear: () => {
      setSearchState("");
      window.history.pushState(null, "", buildUrl({ search: null, habitat: null, element: null }));
    },
  };
};
