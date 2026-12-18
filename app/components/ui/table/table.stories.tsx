import preview from "#.storybook/preview";
import Table from ".";
import { MonsterProps } from "@/components/monsters/monster-card/props";
import { nerscylla, reyDau } from "@/components/monsters/monster-card/fixtures";

const meta = preview.meta({
  title: "UI/Table",
  component: Table<MonsterProps>,
  decorators: [
    (Story) => (
      <div style={{ height: 240 }}>
        <Story />
      </div>
    ),
  ],
});

export default meta;

export const Monsters = meta.story({
  args: {
    rowData: [reyDau, nerscylla],
    colDefs: [{ field: "name" }, { field: "species" }, { field: "size" }],
  },
});
