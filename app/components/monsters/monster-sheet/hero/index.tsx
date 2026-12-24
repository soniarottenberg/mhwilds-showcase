import classNames from "classnames";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { anton, cinzel } from "@/fonts";
import { habitatLabels } from "../../bestiary/filters";
import { getHabitatSrc, getRenderSrc } from "../../monster-card/assets";
import { speciesLabels } from "../../monster-card/labels";
import { getMonsterSlug } from "../../slug";
import Neighbours from "../neighbours";
import type { MonsterDetailsProps } from "../props";
import { getNameLayout } from "./name-layout";
import SheetSearch from "./sheet-search";

export interface HeroProps {
  monster: MonsterDetailsProps;
  /** Place dans l'ordre d'apparition, à partir de 1. */
  position: number;
  total: number;
  /** Noms des monstres voisins. */
  previous: string;
  next: string;
}

const focusRing = "focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold";

const Hero = ({ monster, position, total, previous, next }: HeroProps) => {
  const habitatSrc = getHabitatSrc(monster);
  const renderSrc = getRenderSrc(monster);
  const { lines, mobileSize, desktopSize } = getNameLayout(monster.name);
  const tags = [
    speciesLabels[monster.species] ?? monster.species,
    ...monster.locations.map(({ name }) => habitatLabels[getMonsterSlug(name)] ?? name),
  ];
  const number = `Nº ${String(position).padStart(2, "0")} / ${total}`;

  return (
    <header className='relative h-[640px] overflow-hidden lg:h-[780px]'>
      {habitatSrc && (
        <div className='absolute -inset-10 blur-[5px] lg:blur-[4px]'>
          <Image src={habitatSrc} alt='' fill preload sizes='100vw' className='object-cover' />
        </div>
      )}
      <div className='absolute inset-0 bg-[linear-gradient(to_bottom,rgba(28,36,46,0.55),rgba(200,190,170,0.05)_45%,rgba(18,15,11,0))]' />
      <div className='absolute inset-y-0 left-0 hidden w-[640px] bg-gradient-to-r from-ink/60 to-transparent lg:block' />

      <div className='relative mx-auto h-full max-w-[1440px] [container-type:inline-size]'>
        <h1
          className={classNames(
            anton.className,
            "absolute inset-x-0 top-[76px] whitespace-nowrap text-center text-[length:var(--name)] uppercase leading-[0.82] text-parchment-title/95 lg:top-[100px] lg:text-[length:var(--name-lg)] lg:leading-[0.9]",
          )}
          style={{ "--name": mobileSize, "--name-lg": desktopSize } as React.CSSProperties}
        >
          {lines.map((words) => (
            <span key={words.join(" ")} className='block'>
              {words.map((word) => (
                <span key={word} className='block lg:inline'>
                  {word}{" "}
                </span>
              ))}
            </span>
          ))}
        </h1>
        {renderSrc && (
          <div className='absolute bottom-[52px] left-1/2 aspect-[600/358] w-[min(154cqw,760px)] -translate-x-[51.5%] lg:-bottom-3.5 lg:left-[16.7%] lg:aspect-[1080/644] lg:w-[75%] lg:translate-x-0'>
            <Image
              src={renderSrc}
              alt=''
              fill
              preload
              sizes='(min-width: 1440px) 1080px, (min-width: 1024px) 75vw, (min-width: 494px) 760px, 154vw'
              className='object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.55)]'
            />
          </div>
        )}
      </div>
      <div className='absolute inset-x-0 bottom-0 h-[130px] bg-gradient-to-t from-ink to-transparent lg:h-[150px]' />

      <div className='absolute inset-0 mx-auto max-w-[1440px]'>
        <div className='absolute inset-x-4 top-4 flex h-11 items-center justify-between lg:hidden'>
          <Link
            href='/monsters'
            aria-label='Retour au Bestiaire'
            className={classNames(
              "flex size-11 items-center justify-center rounded-full border border-parchment-line/25 bg-ink/45 text-parchment-strong",
              focusRing,
            )}
          >
            <ChevronLeft aria-hidden className='size-5' />
          </Link>
          <p className={classNames(cinzel.className, "text-sm tracking-[0.12em] text-[#fff1c8]")}>{number}</p>
        </div>

        <div className='absolute inset-x-20 top-7 hidden h-12 items-center gap-8 lg:flex'>
          <Link href='/monsters' className={classNames("group shrink-0 rounded-md", focusRing)}>
            <span
              className={classNames(cinzel.className, "block text-[11px] leading-[15px] tracking-[0.1em] text-gold")}
            >
              Carnet du chasseur
            </span>
            <span
              className={classNames(
                anton.className,
                "block text-[28px] uppercase leading-[42px] transition-colors group-hover:text-gold",
              )}
            >
              Bestiaire
            </span>
          </Link>
          <SheetSearch />
          <Neighbours previous={previous} next={next} className='ml-auto flex shrink-0 gap-8' />
        </div>

        <div className='absolute inset-x-5 bottom-[21px] flex flex-col gap-3.5 lg:bottom-[63px] lg:left-20 lg:right-auto lg:w-[560px]'>
          <p
            className={classNames(
              cinzel.className,
              "hidden text-base leading-[22px] tracking-[0.12em] text-gold lg:block",
            )}
          >
            {number}
          </p>
          <ul aria-label='Espèce et habitats' className='flex flex-wrap gap-2'>
            {tags.map((tag) => (
              <li
                key={tag}
                className='rounded-full border border-gold/50 bg-[#33291a]/80 px-3 py-1.5 text-xs font-semibold leading-[15px] text-[#f3d9a0]'
              >
                {tag}
              </li>
            ))}
          </ul>
          <p className='hidden text-[17px] leading-[1.55] lg:block'>{monster.description}</p>
        </div>
      </div>
    </header>
  );
};

export default Hero;
