import preview from "#.storybook/preview";
import { fn } from "storybook/test";
import Button from ".";

const meta = preview.meta({
  title: "UI/Button",
  component: Button,
  args: { children: "Réessayer", onClick: fn() },
  decorators: [
    (Story) => (
      <div className='inline-block bg-ink p-5'>
        <Story />
      </div>
    ),
  ],
});

export default meta;

export const Primary = meta.story({});

export const Secondary = meta.story({ args: { variant: "secondary", children: "Effacer les filtres" } });
