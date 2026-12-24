/** Silhouette d'une carte pendant le chargement. */
const MonsterCardSkeleton = () => (
  <div
    aria-hidden
    className='relative aspect-[302/442] w-full animate-pulse overflow-hidden rounded-2xl border border-white/10 bg-white/5 motion-reduce:animate-none'
  >
    <div className='absolute left-[14%] top-[6.5%] h-[13%] w-[72%] rounded-md bg-white/10' />
    <div className='absolute left-[12%] top-[42%] h-[28%] w-[76%] rounded-[44px] bg-white/[0.06]' />
    <div className='absolute inset-x-0 bottom-0 flex h-[18%] min-h-[63px] flex-col justify-center gap-2.5 bg-white/5 px-[5.5%]'>
      <div className='h-3 w-1/2 rounded bg-white/[0.12]' />
      <div className='h-5 w-[36%] rounded-full bg-white/[0.09]' />
    </div>
  </div>
);

export default MonsterCardSkeleton;
