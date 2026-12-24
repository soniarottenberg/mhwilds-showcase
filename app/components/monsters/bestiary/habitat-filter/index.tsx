import classNames from "classnames";
import Image from "next/image";
import { type Habitat, habitatLabels } from "../filters";

interface HabitatFilterProps {
  value: Habitat | null;
  onChange: (habitat: Habitat | null) => void;
}

const HabitatFilter = ({ value, onChange }: HabitatFilterProps) => {
  const options: [Habitat | null, string][] = [
    [null, "Tous"],
    ...(Object.entries(habitatLabels) as [Habitat, string][]),
  ];

  return (
    <div
      role='group'
      aria-label='Habitat'
      className='-mx-4 -my-1.5 flex min-w-0 gap-2 overflow-x-auto px-4 py-1.5 [scrollbar-width:none] lg:-mx-1.5 lg:px-1.5'
    >
      {options.map(([habitat, label]) => (
        <button
          key={label}
          type='button'
          aria-pressed={value === habitat}
          onClick={() => onChange(habitat)}
          className={classNames(
            "flex h-[38px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full border text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold",
            habitat ? "pl-1.5 pr-3.5" : "px-3.5",
            value === habitat
              ? "border-gold bg-gold text-ink"
              : "border-parchment/10 bg-parchment/5 text-parchment hover:border-gold",
          )}
        >
          {habitat && (
            <Image
              src={`/images/habitats/${habitat}.webp`}
              alt=''
              width={24}
              height={24}
              className='size-6 rounded-full border border-parchment-line/25 object-cover'
            />
          )}
          {label}
        </button>
      ))}
    </div>
  );
};

export default HabitatFilter;
