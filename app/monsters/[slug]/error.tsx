"use client";

import Button from "@/components/ui/button";
import StateMessage from "@/components/ui/state-message";

export default function MonsterError({ retry }: { retry: () => void }) {
  return (
    <main className='flex min-h-screen flex-col justify-center'>
      <StateMessage
        title='La piste s’est effacée'
        text='Impossible de charger ce monstre. Vérifie ta connexion, puis réessaie.'
        action={<Button onClick={() => retry()}>Réessayer</Button>}
      />
    </main>
  );
}
