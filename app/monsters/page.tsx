import { Suspense } from "react";
import Bestiary from "@/components/monsters/bestiary";
import BestiaryPage from "./bestiary-page";

export default function MonstersPage() {
  return (
    <Suspense fallback={<Bestiary status='loading' />}>
      <BestiaryPage />
    </Suspense>
  );
}
