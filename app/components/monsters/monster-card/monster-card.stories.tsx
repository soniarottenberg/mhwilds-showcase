import preview from "#.storybook/preview";
import MonsterCard from ".";
import { nerscylla, reyDau } from "./fixtures";

const meta = preview.meta({
  title: "Monsters/MonsterCard",
  component: MonsterCard,
  decorators: [
    (Story) => (
      <div className='w-72'>
        <Story />
      </div>
    ),
  ],
});

export default meta;

export const ReyDau = meta.story({ args: { monster: reyDau } });

export const TwoElementWeaknesses = meta.story({ args: { monster: nerscylla } });
