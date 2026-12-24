import Ailments from "./ailments";
import { getLoot } from "./data";
import Elements from "./elements";
import Hero, { type HeroProps } from "./hero";
import Loot from "./loot";
import Neighbours from "./neighbours";
import Section from "./section";
import Stats from "./stats";
import WeakPoints from "./weak-points";

const MonsterSheet = (props: HeroProps) => {
  const { monster, previous, next } = props;

  return (
    <main className='min-h-screen bg-ink text-parchment'>
      <Hero {...props} />
      <div className='mx-auto flex max-w-[1440px] flex-col gap-[30px] px-5 pb-10 pt-2 lg:gap-12 lg:px-20 lg:pb-20 lg:pt-10'>
        <p className='text-[15px] leading-[1.6] text-parchment-soft lg:hidden'>{monster.description}</p>
        <div className='grid gap-[30px] md:grid-cols-2 lg:gap-12 xl:grid-cols-3 [&>*]:min-w-0'>
          <div className='flex flex-col gap-[30px] lg:gap-7'>
            <Stats monster={monster} />
            <Section title='Éléments'>
              <Elements monster={monster} />
            </Section>
          </div>
          <Section title='Statuts & effets'>
            <Ailments monster={monster} />
          </Section>
          <div className='md:max-xl:col-span-2'>
            <Section title='Points faibles'>
              <WeakPoints monster={monster} />
            </Section>
          </div>
        </div>
        <Section title='Butin'>
          {/* La clé remet le rang et la liste à zéro quand on change de monstre. */}
          <Loot key={monster.id} loot={{ low: getLoot(monster, "low"), high: getLoot(monster, "high") }} />
        </Section>
        <Neighbours previous={previous} next={next} className='flex justify-between gap-4 lg:hidden' />
      </div>
    </main>
  );
};

export default MonsterSheet;
