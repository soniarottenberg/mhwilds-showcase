import { useMemo } from "react";
import { WeaknessProps } from "@/components/monsters/monster-card/props";
import Tag from "@/components/ui/tag";

const MonsterStatusWeaknessCell = ({ value: weaknesses }: { value: WeaknessProps[] }) => {
  const statusWeaknessList = useMemo(() => {
    return weaknesses
      .filter((weakness) => !!weakness.status)
      .map((weakness) => {
        return {
          status: weakness.status,
          level: weakness.level,
          id: weakness.id,
        };
      })
      .sort((a, b) => b.level - a.level);
  }, [weaknesses]);

  return (
    <div className='flex items-center gap-2 h-full'>
      {statusWeaknessList.map((weakness) => (
        <Tag key={weakness.id}>
          <span className='capitalize'>{weakness.status}</span>
          <span>{weakness.level}</span>
        </Tag>
      ))}
    </div>
  );
};

export default MonsterStatusWeaknessCell;
