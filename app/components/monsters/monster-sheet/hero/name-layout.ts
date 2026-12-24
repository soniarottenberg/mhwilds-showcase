/** Largeur de chaque lettre d'Anton, en em. */
const letterWidths: Record<string, number> = {
  A: 0.485,
  B: 0.479,
  C: 0.474,
  D: 0.493,
  E: 0.412,
  F: 0.399,
  G: 0.485,
  H: 0.499,
  I: 0.227,
  J: 0.466,
  K: 0.472,
  L: 0.397,
  M: 0.746,
  N: 0.498,
  O: 0.486,
  P: 0.472,
  Q: 0.494,
  R: 0.477,
  S: 0.461,
  T: 0.396,
  U: 0.474,
  V: 0.469,
  W: 0.712,
  X: 0.484,
  Y: 0.446,
  Z: 0.41,
  "-": 0.311,
  " ": 0.234,
};

const getWidth = (text: string) =>
  [...text.toUpperCase()].reduce((width, letter) => width + (letterWidths[letter] ?? 0.5), 0);

const getWidest = (lines: string[]) => Math.max(...lines.map(getWidth));

/** Largeur prise par le nom, en % du cadre. */
const MOBILE_FIT = 90;
const DESKTOP_FIT = 86;

/** Hauteur de lettre maximale sur ordinateur, pour une ligne puis pour deux. */
const DESKTOP_MAX = [330, 183];

/**
 * Taille du nom géant. Sur mobile, un mot par ligne ; sur ordinateur, une ou deux lignes,
 * selon ce qui donne les plus grandes lettres dans la maquette de 1440 px.
 */
export const getNameLayout = (name: string) => {
  const words = name.split(" ");
  const candidates = [
    [name],
    ...words.slice(1).map((_, index) => [words.slice(0, index + 1).join(" "), words.slice(index + 1).join(" ")]),
  ].map((lines) => {
    const max = DESKTOP_MAX[lines.length - 1];
    const fit = DESKTOP_FIT / getWidest(lines);
    return { lines, size: `min(${fit.toFixed(2)}cqw, ${max}px)`, at1440: Math.min(fit * 14.4, max) };
  });
  const desktop = candidates.toSorted((a, b) => b.at1440 - a.at1440)[0];

  return {
    lines: desktop.lines.map((line) => line.split(" ")),
    mobileSize: `min(${(MOBILE_FIT / getWidest(words)).toFixed(2)}cqw, ${Math.min(200, Math.round(400 / words.length))}px)`,
    desktopSize: desktop.size,
  };
};
