import preview from "#.storybook/preview";
import { elementIcons, type Element, FireIcon } from ".";

const meta = preview.meta({
  title: "Icônes/Éléments",
  component: FireIcon,
  argTypes: {
    width: { control: { type: "range", min: 12, max: 128, step: 4 } },
    height: { control: { type: "range", min: 12, max: 128, step: 4 } },
    color: { control: "color" },
  },
  args: { width: 48, height: 48, color: "#E0B252" },
});

export default meta;

/** Une icône : la couleur vient de `currentColor`, donc de `color` (ou d'une classe Tailwind `text-…`). */
export const Fire = meta.story({});

const elementColors: Record<Element, string> = {
  fire: "#E8643C",
  water: "#3D8FE0",
  thunder: "#F2C94C",
  ice: "#7FD3F0",
  dragon: "#A06CE0",
};

/** Les 5 icônes, telles que renvoyées par `elementIcons[weakness.element]`. */
export const All = meta.story({
  render: ({ width, height }) => (
    <div className='flex gap-6'>
      {(Object.keys(elementIcons) as Element[]).map((element) => {
        const Icon = elementIcons[element];
        return (
          <figure key={element} className='flex flex-col items-center gap-2'>
            <Icon width={width} height={height} style={{ color: elementColors[element] }} />
            <figcaption className='text-sm'>{element}</figcaption>
          </figure>
        );
      })}
    </div>
  ),
});
