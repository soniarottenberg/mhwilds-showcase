import preview from "#.storybook/preview";
import { LayoutGrid } from "lucide-react";
import { fn } from "storybook/test";
import ButtonIcon from ".";

const meta = preview.meta({
  title: "UI/ButtonIcon",
  component: ButtonIcon,
  args: { icon: <LayoutGrid />, onClick: fn(), active: false },
});

export default meta;

export const Default = meta.story({});

export const Active = meta.story({ args: { active: true } });
