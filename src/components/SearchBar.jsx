import { memo, useCallback } from "react";
import { Search, X } from "lucide-react";

const SearchBar = ({ query, setQuery, handleSearch }) => {
  const clearSearch = useCallback(() => {
    setQuery("");
  }, [setQuery]);

  return (
    <form
      onSubmit={handleSearch}
      className="w-full min-w-0 md:flex-1"
      role="search"
    >
      <div className="flex items-center gap-3 w-full min-w-0">
        <div className="relative flex-1 min-w-0 group">
          <Search
            size={19}
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] group-focus-within:text-[#22D3EE] transition-colors duration-300"
          />

          <input
            type="text"
            placeholder="Search for a movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search movies"
            autoComplete="off"
            className="w-full min-w-0 h-11 pl-11 pr-10 bg-[#101B2D] border border-[#263957] rounded-xl text-sm text-[#F1F5F9] placeholder-[#64748B] outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/25 hover:border-[#3B82F6]/50 transition-all duration-300"
          />

          {query.length > 0 && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              title="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded transition-colors duration-200"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="h-11 shrink-0 flex items-center justify-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#3B82F6] hover:from-[#1D4ED8] hover:to-[#2563EB] active:scale-95 px-5 rounded-xl text-white text-sm font-semibold shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 transition-all duration-300 whitespace-nowrap"
        >
          <Search size={16} aria-hidden="true" />
          <span>Search</span>
        </button>
      </div>
    </form>
  );
};

SearchBar.displayName = "SearchBar";

export default memo(SearchBar);
