import preview from "#.storybook/preview";
import { useState } from "react";
import { inter } from "@/fonts";
import Bestiary from ".";
import { allMonsters } from "../monster-card/fixtures";
import { emptyFilters } from "./filters";

const meta = preview.meta({
  title: "Monsters/Bestiary",
  component: Bestiary,
  parameters: { layout: "fullscreen" },
  args: { status: "success", monsters: allMonsters },
  decorators: [
    (Story) => (
      <div className={`${inter.className} bg-ink`}>
        <Story />
      </div>
    ),
  ],
});

export default meta;

const InteractiveBestiary = (args: React.ComponentProps<typeof Bestiary>) => {
  const [filters, setFilters] = useState(args.filters ?? emptyFilters);
  return (
    <Bestiary
      {...args}
      filters={filters}
      onSearch={(search) => setFilters({ ...filters, search })}
      onHabitat={(habitat) => setFilters({ ...filters, habitat: habitat === filters.habitat ? null : habitat })}
      onElement={(element) => setFilters({ ...filters, element: element === filters.element ? null : element })}
      onClear={() => setFilters(emptyFilters)}
    />
  );
};

/** La page complète : recherche et filtres fonctionnent. */
export const Interactive = meta.story({ render: (args) => <InteractiveBestiary {...args} /> });

export const ActiveFilters = meta.story({
  args: { filters: { search: "", habitat: "windward-plains", element: "thunder" } },
  render: (args) => <InteractiveBestiary {...args} />,
});

export const NoResult = meta.story({
  args: { filters: { ...emptyFilters, search: "zinogre" } },
  render: (args) => <InteractiveBestiary {...args} />,
});

export const Loading = meta.story({ args: { status: "loading", monsters: undefined } });

export const LoadingError = meta.story({ args: { status: "error", monsters: undefined } });
