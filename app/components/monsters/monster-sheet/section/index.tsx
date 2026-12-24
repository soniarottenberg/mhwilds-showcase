import classNames from "classnames";
import { cinzel } from "@/fonts";

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section = ({ title, children }: SectionProps) => (
  <section className='flex flex-col gap-3'>
    <div className='flex items-center gap-2.5'>
      <h2 className={classNames(cinzel.className, "text-lg leading-6 tracking-[0.06em] text-gold")}>{title}</h2>
      <span aria-hidden className='h-px flex-1 bg-gold/35' />
      <span aria-hidden className='size-1.5 rotate-45 bg-gold' />
    </div>
    {children}
  </section>
);

export default Section;
