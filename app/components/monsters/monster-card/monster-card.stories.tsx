import preview from "#.storybook/preview";
import { inter } from "@/fonts";
import MonsterCard from ".";
import { allMonsters, bestiary, monsterWithoutRender, nerscylla, reyDau } from "./fixtures";
import { MonsterProps } from "./props";

const renderGrid = (monsters: MonsterProps[]) => (
  <div className='grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-6'>
    {monsters.map((monster) => (
      <MonsterCard key={monster.id} monster={monster} />
    ))}
  </div>
);

const meta = preview.meta({
  title: "Monsters/MonsterCard",
  component: MonsterCard,
  decorators: [
    (Story, { parameters }) => (
      <div className={`${inter.className} ${parameters.cardWidth ?? "w-[302px]"}`}>
        <Story />
      </div>
    ),
  ],
});

export default meta;

export const ReyDau = meta.story({ args: { monster: reyDau } });

export const TwoElementWeaknesses = meta.story({ args: { monster: nerscylla } });

export const Mobile = meta.story({ args: { monster: reyDau }, parameters: { cardWidth: "w-[167px]" } });

/** Carte cliquable : bordure et halo dorés au survol, anneau au focus clavier. */
export const Clickable = meta.story({ args: { monster: reyDau, href: "#rey-dau" } });

export const WithoutRender = meta.story({ args: { monster: monsterWithoutRender } });

export const Bestiary = meta.story({
  args: { monster: reyDau },
  parameters: { cardWidth: "w-full max-w-[1280px]" },
  render: () => renderGrid(bestiary),
});

export const AllMonsters = meta.story({
  args: { monster: reyDau },
  parameters: { cardWidth: "w-full max-w-[1280px]" },
  render: () => renderGrid(allMonsters),
});
