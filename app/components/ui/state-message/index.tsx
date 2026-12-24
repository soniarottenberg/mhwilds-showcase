import classNames from "classnames";
import { anton } from "@/fonts";

interface StateMessageProps {
  title: string;
  text: string;
  /** Bouton pour sortir de cet état. */
  action: React.ReactNode;
}

/** Message plein cadre : aucun résultat, erreur… */
const StateMessage = ({ title, text, action }: StateMessageProps) => (
  <div className='flex flex-col items-center gap-4 px-6 py-16 text-center'>
    <span aria-hidden className='size-3 rotate-45 bg-gold' />
    <h2 className={classNames(anton.className, "text-[40px] uppercase leading-[1.05] text-parchment-title/95")}>
      {title}
    </h2>
    <p className='max-w-[560px] text-base leading-[1.55] text-parchment-soft'>{text}</p>
    {action}
  </div>
);

export default StateMessage;
