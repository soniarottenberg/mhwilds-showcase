import preview from "#.storybook/preview";
import { useState } from "react";
import { fn } from "storybook/test";
import Search from ".";

const meta = preview.meta({
  title: "UI/Search",
  component: Search,
  args: { label: "Rechercher un monstre", placeholder: "Traquer un monstre…", value: "", onSearch: fn() },
  decorators: [
    (Story) => (
      <div className='max-w-[460px] bg-ink p-5'>
        <Story />
      </div>
    ),
  ],
});

export default meta;

export const Empty = meta.story({});

export const WithValue = meta.story({ args: { value: "Rey Dau" } });

const ControlledSearch = (args: React.ComponentProps<typeof Search>) => {
  const [value, setValue] = useState("");
  return (
    <Search
      {...args}
      value={value}
      onSearch={(next) => {
        setValue(next);
        args.onSearch(next);
      }}
    />
  );
};

/** Champ contrôlé : on peut taper dedans. */
export const Interactive = meta.story({ render: (args) => <ControlledSearch {...args} /> });
