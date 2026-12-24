import { Search as SearchIcon } from "lucide-react";
import { SearchProps } from "./props";

const Search = ({ label, placeholder, value, onSearch }: SearchProps) => (
  <label className='flex h-12 w-full items-center gap-2.5 rounded-xl border border-gold/35 bg-parchment/5 px-3.5 focus-within:outline focus-within:outline-2 focus-within:outline-gold'>
    <span className='sr-only'>{label}</span>
    <SearchIcon aria-hidden className='size-[18px] shrink-0 text-gold' strokeWidth={2} />
    <input
      type='search'
      name='q'
      placeholder={placeholder}
      value={value}
      onChange={(event) => onSearch(event.target.value)}
      autoComplete='off'
      // 16px au minimum sur mobile, sinon iOS zoome sur le champ
      className='w-full min-w-0 bg-transparent text-base text-parchment outline-none placeholder:text-parchment-muted lg:text-[15px] [&::-webkit-search-cancel-button]:hidden'
    />
  </label>
);

export default Search;
