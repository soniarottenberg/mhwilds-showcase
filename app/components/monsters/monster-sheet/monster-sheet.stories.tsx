import preview from "#.storybook/preview";
import { inter } from "@/fonts";
import MonsterSheet from ".";
import gogmazios from "./fixtures/gogmazios.json";
import guardianEbonyOdogaron from "./fixtures/guardian-ebony-odogaron.json";
import nerscylla from "./fixtures/nerscylla.json";
import reyDau from "./fixtures/rey-dau.json";

const meta = preview.meta({
  title: "Monsters/MonsterSheet",
  component: MonsterSheet,
  parameters: { layout: "fullscreen", nextjs: { appDirectory: true } },
  args: { monster: reyDau, position: 9, total: 34, previous: "Rompopolo", next: "Nerscylla" },
  decorators: [
    (Story) => (
      <div className={`${inter.className} bg-ink`}>
        <Story />
      </div>
    ),
  ],
});

export default meta;

export const ReyDau = meta.story();

/** Nom sur deux ou trois lignes, longue liste de butin. */
export const LongName = meta.story({
  args: {
    monster: guardianEbonyOdogaron,
    position: 17,
    previous: "Jin Dahaad",
    next: "Xu Wu",
  },
});

/** Deux éléments, dont un sous condition. */
export const TwoWeakElements = meta.story({
  args: { monster: nerscylla, position: 10, previous: "Rey Dau", next: "Hirabami" },
});

/** Aucune faiblesse élémentaire, un seul rang de butin. */
export const NoWeakElement = meta.story({
  args: { monster: gogmazios, position: 34, previous: "Omega Planetes", next: "Chatacabra" },
});
