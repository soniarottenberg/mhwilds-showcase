import classNames from "classnames";
import Link from "next/link";
import { getMonsterSlug } from "../../slug";

interface NeighboursProps {
  previous: string;
  next: string;
  className?: string;
}

const linkClass =
  "flex min-h-11 items-center rounded-md transition-colors hover:text-gold focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold";

/** Liens vers le monstre précédent et le suivant, dans l'ordre d'apparition. */
const Neighbours = ({ previous, next, className }: NeighboursProps) => (
  <nav
    aria-label='Monstre précédent et suivant'
    className={classNames("items-center text-sm font-medium leading-[17px] text-parchment-soft", className)}
  >
    <Link href={`/monsters/${getMonsterSlug(previous)}`} rel='prev' className={linkClass}>
      <span className='sr-only'>Monstre précédent : </span>
      <span aria-hidden>←&nbsp;</span>
      {previous}
    </Link>
    <Link href={`/monsters/${getMonsterSlug(next)}`} rel='next' className={classNames(linkClass, "text-right")}>
      <span className='sr-only'>Monstre suivant : </span>
      {next}
      <span aria-hidden>&nbsp;→</span>
    </Link>
  </nav>
);

export default Neighbours;
