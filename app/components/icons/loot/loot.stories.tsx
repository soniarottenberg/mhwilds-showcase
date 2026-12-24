import preview from "#.storybook/preview";
import LootIcon from ".";
import { lootShapes } from "./shapes";

const meta = preview.meta({
  title: "Icons/Loot",
  component: LootIcon,
  args: { kind: "scale", color: "yellow", width: 48, height: 48 },
});

export default meta;

export const Default = meta.story();

export const AllKinds = meta.story({
  render: ({ color }) => (
    <div className='flex max-w-xl flex-wrap gap-4 rounded-xl bg-ink p-4 text-xs text-parchment'>
      {Object.keys(lootShapes).map((kind) => (
        <div key={kind} className='flex w-20 flex-col items-center gap-1 text-center'>
          <LootIcon kind={kind} color={color} width={40} height={40} />
          {kind}
        </div>
      ))}
    </div>
  ),
});
