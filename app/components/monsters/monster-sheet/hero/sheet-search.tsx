"use client";

import Form from "next/form";
import { useState } from "react";
import Search from "@/components/ui/search";

/** La touche Entrée ouvre le Bestiaire avec la recherche. */
const SheetSearch = () => {
  const [search, setSearch] = useState("");

  return (
    <Form action='/monsters' className='w-full max-w-[420px]'>
      <Search label='Rechercher un monstre' placeholder='Traquer un monstre…' value={search} onSearch={setSearch} />
    </Form>
  );
};

export default SheetSearch;
