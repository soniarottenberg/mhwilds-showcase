import classNames from "classnames";
import { type Element, elementIcons } from "@/components/icons/elements";
import { elementColors, elementLabels } from "../../monster-card/labels";

interface ElementFilterProps {
  value: Element | null;
  onChange: (element: Element) => void;
}

const ElementFilter = ({ value, onChange }: ElementFilterProps) => (
  <div role='group' aria-label='Faible à' className='flex shrink-0 items-center gap-1.5'>
    <span aria-hidden className='text-[11px] font-semibold uppercase leading-[13px] text-parchment-muted'>
      Faible à
    </span>
    {(Object.keys(elementIcons) as Element[]).map((element) => {
      const Icon = elementIcons[element];
      return (
        <button
          key={element}
          type='button'
          aria-label={elementLabels[element]}
          title={elementLabels[element]}
          aria-pressed={value === element}
          onClick={() => onChange(element)}
          className={classNames(
            "flex size-10 items-center justify-center rounded-[10px] border transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold",
            value === element ? "border-gold bg-gold/15" : "border-parchment/10 bg-parchment/5 hover:border-gold",
          )}
        >
          <Icon aria-hidden className={classNames("size-5", elementColors[element])} />
        </button>
      );
    })}
  </div>
);

export default ElementFilter;
