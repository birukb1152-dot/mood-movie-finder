import { memo } from "react";
import { Star, CalendarDays, ArrowDownUp } from "lucide-react";

const FilterBar = ({
  rating,
  setRating,
  releasePeriod,
  setReleasePeriod,
  sortBy,
  setSortBy,
}) => {
  const selectStyle =
    "h-11 w-full min-w-0 md:w-auto md:flex-1 appearance-none border border-[#263957] bg-[#101B2D] rounded-xl pl-9 pr-9 text-sm text-[#F1F5F9] font-medium outline-none focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/25 hover:border-[#3B82F6]/60 transition-all duration-200 cursor-pointer";

  const iconStyle =
    "absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full md:w-auto md:flex-1 min-w-0">
      {/* Rating Filter */}
      <label className="relative min-w-0">
        <span className="sr-only">Minimum movie rating</span>

        <Star size={16} className={`${iconStyle} text-amber-400`} />

        <select
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className={selectStyle}
          aria-label="Minimum movie rating"
        >
          <option value="0">Rating: All</option>
          <option value="6">Rating: 6+</option>
          <option value="7">Rating: 7+</option>
          <option value="8">Rating: 8+</option>
          <option value="9">Rating: 9+</option>
        </select>
      </label>

      {/* Release Period Filter */}
      <label className="relative min-w-0">
        <span className="sr-only">Movie release period</span>

        <CalendarDays size={16} className={`${iconStyle} text-[#60A5FA]`} />

        <select
          value={releasePeriod}
          onChange={(e) => setReleasePeriod(e.target.value)}
          className={selectStyle}
          aria-label="Movie release period"
        >
          <option value="all">Any Year</option>
          <option value="2020-2025">2020–2025</option>
          <option value="2015-2025">2015–2025</option>
          <option value="2010-2019">2010–2019</option>
          <option value="2000-2009">2000–2009</option>
        </select>
      </label>

      {/* Sorting Filter */}
      <label className="relative min-w-0">
        <span className="sr-only">Sort movies</span>

        <ArrowDownUp size={16} className={`${iconStyle} text-[#22D3EE]`} />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className={selectStyle}
          aria-label="Sort movies"
        >
          <option value="popularity.desc">Most Popular</option>
          <option value="vote_average.desc">Highest Rated</option>
          <option value="primary_release_date.desc">Newest Releases</option>
          <option value="revenue.desc">Highest Revenue</option>
        </select>
      </label>
    </div>
  );
};

FilterBar.displayName = "FilterBar";

export default memo(FilterBar);
