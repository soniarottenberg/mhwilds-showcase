import Link from "next/link";
import StateMessage from "@/components/ui/state-message";

export default function MonsterNotFound() {
  return (
    <main className='flex min-h-screen flex-col justify-center'>
      <StateMessage
        title='Aucune trace'
        text='Ce monstre n’est pas dans le Bestiaire.'
        action={
          <Link
            href='/monsters'
            className='min-h-11 rounded-[10px] border border-gold bg-gold px-5 py-3 text-sm font-semibold leading-[17px] text-ink transition-colors hover:bg-gold/85 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-parchment'
          >
            Retour au Bestiaire
          </Link>
        }
      />
    </main>
  );
}
