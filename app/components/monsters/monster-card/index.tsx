import classNames from "classnames";
import Image from "next/image";
import Link from "next/link";
import { Element, elementIcons } from "@/components/icons/elements";
import { anton } from "@/fonts";
import { getHabitatSrc, getRenderSrc } from "./assets";
import ElementWeaknessChip from "./element-weakness-chip";
import { speciesLabels } from "./labels";
import { MonsterProps } from "./props";

const IMAGE_SIZES = "(min-width: 1024px) 25vw, 50vw";

/** Taille du nom en % de la largeur de la carte, réduite pour que le mot le plus long tienne sur une ligne et que le rendu ne cache pas les noms de trois mots. */
const getNameSize = (name: string) => {
  const longestWord = Math.max(
    ...name.split(/[\s-]/).map((word) => word.length + 0.6 * (word.match(/[mw]/gi)?.length ?? 0)),
  );
  const wordCount = name.split(/\s/).length;
  return `${Math.min(27.8, 188 / longestWord, 55.6 / wordCount)}cqw`;
};

interface MonsterCardProps {
  monster: MonsterProps;
  /** Rend toute la carte cliquable. */
  href?: string;
}

const MonsterCard = ({ monster, href }: MonsterCardProps) => {
  const habitatSrc = getHabitatSrc(monster);
  const renderSrc = getRenderSrc(monster);
  const elements = monster.weaknesses
    .map((weakness) => weakness.element)
    .filter((element): element is Element => element in elementIcons);

  return (
    <article
      lang='fr'
      className={classNames(
        "relative flex aspect-[302/442] w-full flex-col overflow-hidden rounded-2xl border border-parchment-line/15 bg-ink [container-type:inline-size]",
        href &&
          "transition hover:border-gold hover:shadow-[0_0_24px_rgba(224,178,82,0.35)] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-gold motion-reduce:transition-none",
      )}
    >
      {habitatSrc && (
        <div className='absolute -inset-3 blur-[2.5px]'>
          <Image src={habitatSrc} alt='' fill sizes={IMAGE_SIZES} className='object-cover' />
        </div>
      )}
      <div className='absolute inset-0 bg-gradient-to-b from-ink/45 to-transparent to-35%' />

      <div className='relative min-h-0 flex-1'>
        <h2
          className={classNames(
            anton.className,
            "absolute inset-x-[3.5cqw] top-[5.3cqw] text-center uppercase leading-[0.88] text-parchment-title/95",
          )}
          style={{ fontSize: getNameSize(monster.name) }}
        >
          {monster.name}
        </h2>
        {renderSrc && (
          <div className='absolute -bottom-[2.6cqw] left-1/2 h-[61cqw] w-[102cqw] -translate-x-1/2 [@container(min-width:240px)]:h-[71.5cqw] [@container(min-width:240px)]:w-[119cqw]'>
            <Image
              src={renderSrc}
              alt=''
              fill
              sizes={IMAGE_SIZES}
              className='object-contain drop-shadow-[0_14px_14px_rgba(0,0,0,0.55)]'
            />
          </div>
        )}
      </div>

      <div className='relative flex flex-col gap-[5px] border-t border-gold/35 bg-ink/85 px-2.5 pb-2.5 pt-[9px] [@container(min-width:240px)]:gap-2 [@container(min-width:240px)]:px-4 [@container(min-width:240px)]:pb-4 [@container(min-width:240px)]:pt-3.5'>
        <p className='text-xs font-semibold leading-[15px] text-parchment-strong [@container(min-width:240px)]:text-sm [@container(min-width:240px)]:leading-[17px]'>
          {speciesLabels[monster.species] ?? monster.species}
        </p>
        <div className='flex min-h-[23px] flex-wrap items-center gap-x-[5px] gap-y-1 [@container(min-width:240px)]:gap-x-2'>
          <span className='text-[10px] font-semibold uppercase leading-3 tracking-[0.08em] text-parchment-muted'>
            Faible à
          </span>
          {elements.length > 0 ? (
            <ul className='contents'>
              {elements.map((element) => (
                <ElementWeaknessChip key={element} element={element} compact={elements.length > 1} />
              ))}
            </ul>
          ) : (
            <span className='text-xs font-semibold text-parchment'>aucun élément</span>
          )}
        </div>
      </div>
      {href && <Link href={href} aria-label={monster.name} className='absolute inset-0 z-10 outline-none' />}
    </article>
  );
};

export default MonsterCard;
