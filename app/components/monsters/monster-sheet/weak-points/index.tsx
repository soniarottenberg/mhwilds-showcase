import classNames from "classnames";
import { elementColors, elementLabels } from "../../monster-card/labels";
import { getWeakPoints } from "../data";
import type { MonsterDetailsProps } from "../props";

const damageTypes = [
  { short: "Tranch.", label: "Tranchant" },
  { short: "Cont.", label: "Contondant" },
  { short: "Perç.", label: "Perçant" },
];

const WeakPoints = ({ monster }: { monster: MonsterDetailsProps }) => {
  const { elements, rows } = getWeakPoints(monster);
  const isWide = elements.length > 1;
  const narrowScreen = isWide && "max-[359px]:w-10 max-[359px]:text-[9px]";

  return (
    <table className='w-full table-fixed text-right text-sm font-semibold leading-[17px]'>
      <caption className='sr-only'>Dégâts reçus par partie du corps, sur 100</caption>
      <thead className='text-[11px] uppercase leading-[13px] text-parchment-muted'>
        <tr className='border-b border-parchment/10'>
          <th scope='col' className='py-2.5 text-left font-semibold'>
            Partie
          </th>
          {damageTypes.map(({ short, label }) => (
            <th key={label} scope='col' className={classNames("w-[52px] font-semibold", narrowScreen)}>
              <abbr title={label} className='no-underline'>
                {short}
              </abbr>
            </th>
          ))}
          {elements.map((element) => (
            <th
              key={element}
              scope='col'
              className={classNames(
                "font-semibold",
                elementColors[element],
                isWide ? "w-[58px]" : "w-[52px]",
                narrowScreen,
              )}
            >
              {elementLabels[element]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, damage, elements: elementDamage }, index) => (
          <tr key={name} className='border-b border-parchment/10'>
            <th scope='row' className='py-2.5 text-left font-semibold'>
              {name}
            </th>
            {damage.map((value, column) => (
              <td key={damageTypes[column].label} className={classNames(index === 0 && "text-[#f3c463]")}>
                {value}
              </td>
            ))}
            {elementDamage.map((value, column) => (
              <td key={elements[column]} className={elementColors[elements[column]]}>
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default WeakPoints;
