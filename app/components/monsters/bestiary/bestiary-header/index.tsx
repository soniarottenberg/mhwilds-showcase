import classNames from "classnames";
import { anton, cinzel } from "@/fonts";

const BestiaryHeader = ({ subtitle }: { subtitle: string }) => (
  <header className='flex flex-col gap-1.5'>
    <p className={classNames(cinzel.className, "text-[11px] leading-[15px] tracking-[0.1em] text-gold")}>
      Carnet du chasseur
    </p>
    <h1
      className={classNames(anton.className, "text-[64px] uppercase leading-[0.95] lg:text-[132px] lg:leading-[0.9]")}
    >
      Bestiaire
    </h1>
    <div className='flex items-center gap-2.5 text-sm leading-[17px] text-parchment-muted'>
      <p>{subtitle}</p>
      <span aria-hidden className='h-px flex-1 bg-gold/35' />
      <span aria-hidden className='size-[7px] rotate-45 bg-gold' />
    </div>
  </header>
);

export default BestiaryHeader;
