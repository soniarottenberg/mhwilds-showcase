import { useMemo } from "react";
import { ColDef } from "ag-grid-community";
import Table from "@/components/ui/table";
import { useGetMonsters } from "@/hooks/useGetMonsters";
import { useMonsterStore } from "@/store/monster-search-store";
import { MonsterProps } from "@/components/monsters/monster-card/props";
import MonsterElementWeaknessCell from "./monster-element-weakness-cell";
import MonsterStatusWeaknessCell from "./monster-status-weakness-cell";

type RowData = Pick<MonsterProps, "name" | "species" | "weaknesses" | "resistances">;

// Column Definitions: Defines the columns to be displayed.
const colDefs: ColDef<RowData>[] = [
  { field: "name" },
  { field: "species" },
  {
    field: "weaknesses",
    headerName: "Status Weaknesses",
    minWidth: 200,
    cellRenderer: MonsterStatusWeaknessCell,
  },
  {
    colId: "elementWeaknesses",
    field: "weaknesses",
    headerName: "Element Weaknesses",
    minWidth: 200,
    cellRenderer: MonsterElementWeaknessCell,
  },
  {
    field: "resistances",
    valueFormatter: ({ value }) =>
      (value as RowData["resistances"])?.map((r) => r.element ?? r.status ?? r.effect).join(", ") ?? "",
  },
];

const MonsterTable = () => {
  // TODO: display a table of monsters
  const { data: monsters, isLoading, error } = useGetMonsters();
  const { searchTerm } = useMonsterStore();

  const filteredMonsters = useMemo(
    () => monsters?.filter((monster) => monster.name.toLowerCase().includes(searchTerm.toLowerCase())) ?? [],
    [monsters, searchTerm],
  );

  // TODO: display a loading and error component
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: ...</div>;

  return (
    <div style={{ height: 500 }}>
      <Table<RowData> rowData={filteredMonsters} colDefs={colDefs} />
    </div>
  );
};

export default MonsterTable;
