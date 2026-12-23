import preview from "#.storybook/preview";
import { inter } from "@/fonts";
import MonsterCard from ".";
import { bestiary, guardianEbonyOdogaron, nerscylla, reyDau } from "./fixtures";

const meta = preview.meta({
  title: "Monsters/MonsterCard",
  component: MonsterCard,
  decorators: [
    (Story, { parameters }) => (
      <div className={`${inter.className} bg-ink p-6`}>
        <div className={parameters.cardWidth ?? "w-[302px]"}>
          <Story />
        </div>
      </div>
    ),
  ],
});

export default meta;

export const ReyDau = meta.story({ args: { monster: reyDau } });

export const TwoElementWeaknesses = meta.story({ args: { monster: nerscylla } });

export const Mobile = meta.story({ args: { monster: reyDau }, parameters: { cardWidth: "w-[167px]" } });

export const WithoutRender = meta.story({ args: { monster: guardianEbonyOdogaron } });

export const Bestiary = meta.story({
  args: { monster: reyDau },
  parameters: { cardWidth: "w-full max-w-[1280px]" },
  render: () => (
    <div className='grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-6'>
      {bestiary.map((monster) => (
        <MonsterCard key={monster.id} monster={monster} />
      ))}
    </div>
  ),
});
