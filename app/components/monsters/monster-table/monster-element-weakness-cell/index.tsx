import { useMemo } from "react";
import { WeaknessProps } from "@/components/monsters/monster-card/props";
import Tag from "@/components/ui/tag";

const MonsterElementWeaknessCell = ({ value: weaknesses }: { value: WeaknessProps[] }) => {
  const elementWeaknessList = useMemo(() => {
    return weaknesses
      .filter((weakness) => !!weakness.element)
      .map((weakness) => {
        return {
          element: weakness.element,
          level: weakness.level,
          id: weakness.id,
        };
      })
      .sort((a, b) => b.level - a.level);
  }, [weaknesses]);

  const tagColor = useMemo(() => {
    return {
      fire: "bg-red-200 text-red-500",
      water: "bg-blue-200 text-blue-500",
      dragon: "bg-purple-200 text-purple-500",
      thunder: "bg-yellow-200 text-yellow-500",
      ice: "bg-white text-blue-500 border border-blue-500",
    };
  }, []);

  return (
    <div className='flex items-center gap-2 h-full'>
      {elementWeaknessList.map((weakness) => (
        <Tag key={weakness.id} color={tagColor[weakness.element]}>
          <span className='capitalize'>{weakness.element}</span>
        </Tag>
      ))}
    </div>
  );
};

export default MonsterElementWeaknessCell;
