import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MonsterSheet from "@/components/monsters/monster-sheet";
import { getMonster } from "./get-monster";

/** Aucune fiche au build, qui ne dépend donc pas de l'API : chacune est créée à la première visite, puis gardée un jour. */
export const generateStaticParams = () => [];

export const generateMetadata = async ({ params }: PageProps<"/monsters/[slug]">): Promise<Metadata> => {
  const sheet = await getMonster((await params).slug);
  if (!sheet) notFound();
  return { title: sheet.monster.name, description: sheet.monster.description };
};

export default async function MonsterPage({ params }: PageProps<"/monsters/[slug]">) {
  const sheet = await getMonster((await params).slug);
  if (!sheet) notFound();
  return <MonsterSheet {...sheet} />;
}
