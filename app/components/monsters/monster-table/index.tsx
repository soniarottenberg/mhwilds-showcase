import { ColDef } from "ag-grid-community";
import Table from "@/components/ui/table";
import { useGetMonsters } from "@/hooks/useGetMonsters";
import { MonsterProps } from "@/components/monsters/monster-card/props";

type RowData = Pick<MonsterProps, "name" | "species" | "weaknesses"> & {
  resistances?: unknown;
};

// Column Definitions: Defines the columns to be displayed.
const colDefs: ColDef<RowData>[] = [
  { field: "name" },
  { field: "species" },
  { field: "weaknesses" },
  { field: "resistances" },
];

const MonsterTable = () => {
  // TODO: display a table of monsters
  const { data: monsters, isLoading, error } = useGetMonsters();

  // TODO: display a loading and error component
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: ...</div>;

  return (
    <div style={{ height: 500 }}>
      <Table<RowData> rowData={monsters ?? []} colDefs={colDefs} />
    </div>
  );
};

export default MonsterTable;
