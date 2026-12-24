/** « Rey Dau » → « rey-dau » : sert aux images, à l'ordre d'apparition et aux filtres. */
export const getMonsterSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");
