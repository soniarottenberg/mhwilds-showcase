import { ColDef } from "ag-grid-community";
import { useMemo, useState } from "react";
import Table from "../../ui/table";
import { useGetMonsters } from "../../../hooks/useGetMonsters";
import MonsterWeaknessCell from "./monster-status-weakness-cell";
import MonsterElementWeaknessCell from "./monster-element-weakness-cell";
import MonsterStatusWeaknessCell from "./monster-status-weakness-cell";
import { useMonsterStore } from "../../../store/monster-search-store";

interface RowData {
  name: string;
  species: string;
  weaknesses: any;
  resistances: any;
}

const MonsterTable = () => {
  // TODO: display a table of monsters
  const { data: monsters, isLoading, error } = useGetMonsters();
  const { searchTerm } = useMonsterStore();
  console.log("searchTerm", searchTerm);

  const filteredMonsters = useMemo(() => {
    return monsters?.filter((monster) => {
      return monster.name.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [monsters, searchTerm]);

  // Column Definitions: Defines the columns to be displayed.
  const [colDefs] = useState<ColDef<RowData>[]>([
    { field: "name" },
    { field: "species" },
    {
      field: "weaknesses",
      headerName: "Status Weaknesses",
      minWidth: 200,
      cellRenderer: (params) => {
        return <MonsterStatusWeaknessCell weaknesses={params.value} />;
      },
    },
    {
      field: "weaknesses",
      headerName: "Element Weaknesses",
      minWidth: 200,
      cellRenderer: (params) => {
        return <MonsterElementWeaknessCell weaknesses={params.value} />;
      },
    },
    {
      field: "resistances",
      cellRenderer: (params) => {
        return <div>{params.value.map((resistance: string) => resistance).join(", ")}</div>;
      },
    },
  ]);

  // TODO: display a loading and error component
  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: ...</div>;

  return (
    <div style={{ height: 500 }}>
      <Table rowData={filteredMonsters} colDefs={colDefs} />
    </div>
  );
};

export default MonsterTable;
