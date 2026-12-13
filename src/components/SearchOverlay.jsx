import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  X,
  Film,
  Star,
  CalendarDays,
  LoaderCircle,
  Clapperboard,
  ArrowDownUp,
  SlidersHorizontal,
  RotateCcw,
  Clock3,
  Trash2,
  Sparkles,
} from "lucide-react";

import { searchMovies } from "../services/tmdbApi";
import { useDiscovery } from "../context/DiscoveryContext";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";

const SearchOverlay = ({ isOpen, onClose }) => {
  const {
    query,
    setQuery,
    rating,
    setRating,
    releaseYear,
    setReleaseYear,
    sortBy,
    setSortBy,
  } = useDiscovery();

  const [inputQuery, setInputQuery] = useState(query);
  const [draftRating, setDraftRating] = useState(rating);
  const [draftYear, setDraftYear] = useState(releaseYear);
  const [draftSort, setDraftSort] = useState(sortBy);

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [searchHistory, setSearchHistory] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("moodflix-search-history") || "[]",
      );

      return Array.isArray(saved)
        ? saved.filter((item) => typeof item === "string").slice(0, 10)
        : [];
    } catch {
      return [];
    }
  });

  const inputRef = useRef(null);
  const searchImmediatelyRef = useRef(false);
  const navigate = useNavigate();

  const currentYear = new Date().getFullYear();

  const years = Array.from({ length: currentYear - 1949 }, (_, index) =>
    String(currentYear - index),
  );

  // Persist search history
  useEffect(() => {
    try {
      localStorage.setItem(
        "moodflix-search-history",
        JSON.stringify(searchHistory),
      );
    } catch (error) {
      console.error("Failed to save search history:", error);
    }
  }, [searchHistory]);

  // Save search history
  const saveSearchHistory = (value) => {
    const term = value.trim();

    if (!term) return;

    setSearchHistory((previous) =>
      [
        term,
        ...previous.filter((item) => item.toLowerCase() !== term.toLowerCase()),
      ].slice(0, 10),
    );
  };

  // Remove one history item
  const removeSearchHistory = (term) => {
    setSearchHistory((previous) => previous.filter((item) => item !== term));
  };

  // Clear all history
  const clearSearchHistory = () => {
    setSearchHistory([]);
  };

  // Reuse previous search
  const handleHistoryClick = (term) => {
    setInputQuery(term);
    inputRef.current?.focus();
  };

  // Sync filters whenever the overlay opens
  useEffect(() => {
    if (!isOpen) return;

    setInputQuery(query);
    setDraftRating(rating);
    setDraftYear(releaseYear);
    setDraftSort(sortBy);

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    return () => clearTimeout(timer);
  }, [isOpen, query, rating, releaseYear, sortBy]);

  // Search movies with debounce and cancellation
  useEffect(() => {
    if (!isOpen || !inputQuery.trim()) {
      setResults([]);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    const delay = searchImmediatelyRef.current ? 0 : 400;
    searchImmediatelyRef.current = false;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const movies = await searchMovies(inputQuery.trim(), controller.signal);

        if (!controller.signal.aborted) {
          setResults(Array.isArray(movies) ? movies.slice(0, 8) : []);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Movie search failed:", err);
          setError("Unable to search movies. Please try again.");
          setResults([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, delay);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [inputQuery, isOpen, retryCount]);

  // Execute search immediately
  const handleSearch = () => {
    const term = inputQuery.trim();

    if (!term) {
      inputRef.current?.focus();
      return;
    }

    saveSearchHistory(term);
    searchImmediatelyRef.current = true;
    setError("");
    setRetryCount((count) => count + 1);
    inputRef.current?.blur();
  };

  // Handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  // Prevent background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Apply discovery filters
  const handleApply = () => {
    saveSearchHistory(inputQuery);

    setQuery(inputQuery.trim());
    setRating(draftRating);
    setReleaseYear(draftYear);
    setSortBy(draftSort);

    onClose();
    navigate("/");
  };

  // Reset draft filters
  const handleReset = () => {
    setInputQuery("");
    setDraftRating("0");
    setDraftYear("all");
    setDraftSort("popularity.desc");
    setResults([]);
    setError("");

    inputRef.current?.focus();
  };

  // Open selected movie
  const handleMovieClick = (movieId) => {
    saveSearchHistory(inputQuery);

    setQuery("");
    onClose();
    navigate(`/movie/${movieId}`);
  };

  // Clear search input
  const clearSearch = () => {
    setInputQuery("");
    setResults([]);
    setError("");
    inputRef.current?.focus();
  };

  if (!isOpen) return null;

  const selectStyle =
    "w-full h-10 rounded-xl border border-[#263957] bg-[#101B2D] px-2 sm:px-3 text-xs sm:text-sm font-medium text-[#F1F5F9] outline-none transition-colors hover:border-blue-400/50 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 cursor-pointer";

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center overflow-y-auto px-3 sm:px-4 py-4 sm:py-6 bg-[#020617]/85 backdrop-blur-md"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Movie search and discovery"
        className="w-full max-w-3xl h-[calc(100dvh-2rem)] sm:h-[calc(100dvh-3rem)] min-h-0 flex flex-col overflow-hidden rounded-2xl border border-[#3B82F6]/20 bg-[#090F1D] shadow-2xl shadow-black/60 animate-in fade-in zoom-in-95 duration-200"
      >
        {/* ================= SEARCH HEADER ================= */}
        <div className="relative shrink-0 px-4 sm:px-7 pt-4 pb-3 border-b border-[#263957]/70 bg-gradient-to-br from-[#101B2D] via-[#090F1D] to-[#11102A]">
          <div className="absolute top-0 left-1/4 w-48 h-32 bg-blue-600/10 blur-3xl pointer-events-none" />
          <div className="absolute top-0 right-1/4 w-40 h-32 bg-violet-600/10 blur-3xl pointer-events-none" />

          <div className="relative flex items-center justify-between gap-3 mb-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Clapperboard size={15} className="text-cyan-400" />

                <span className="text-[10px] font-bold tracking-[0.22em] text-cyan-400 uppercase">
                  Midnight Cinema
                </span>
              </div>

              <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#F1F5F9]">
                Find your next{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  favorite movie.
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="shrink-0 p-2.5 rounded-xl border border-[#263957] bg-[#14213A]/70 text-[#94A3B8] hover:text-white hover:border-blue-400/50 hover:bg-[#1B2D49] transition-all"
            >
              <X size={19} />
            </button>
          </div>

          {/* Search Input and Button */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleSearch();
            }}
            className="relative group"
          >
            <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#7C3AED] opacity-0 blur-md transition-all duration-500 group-focus-within:opacity-80" />

            <div className="relative flex items-center gap-2 sm:gap-3 rounded-2xl border border-[#263957] bg-[#080D1A] px-3 sm:px-4 py-3 transition-all duration-300 group-focus-within:border-cyan-400/70 group-focus-within:bg-[#0B1426] group-focus-within:shadow-[0_0_0_1px_rgba(34,211,238,0.15),0_0_35px_rgba(37,99,235,0.20)]">
              <Search size={22} className="shrink-0 text-cyan-400" />

              <input
                ref={inputRef}
                type="text"
                value={inputQuery}
                onChange={(event) => setInputQuery(event.target.value)}
                placeholder="What do you feel like watching?"
                aria-label="Search movies"
                autoComplete="off"
                className="flex-1 min-w-0 w-full border-0 outline-none bg-transparent text-[#F1F5F9] text-sm sm:text-base font-medium placeholder:text-[#64748B] focus:ring-0"
              />

              {inputQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="shrink-0 p-1.5 rounded-lg text-[#64748B] hover:text-cyan-400 hover:bg-[#14213A] transition"
                >
                  <X size={17} />
                </button>
              )}

              <button
                type="submit"
                disabled={!inputQuery.trim()}
                className="shrink-0 px-3 sm:px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 text-white text-[10px] sm:text-xs font-bold tracking-wide hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition"
              >
                SEARCH
              </button>
            </div>
          </form>
        </div>

        {/* ================= DISCOVERY FILTERS ================= */}
        <div className="shrink-0 px-4 sm:px-6 py-3 border-b border-[#263957]/70 bg-[#101B2D]/40">
          <div className="flex items-center gap-2 mb-3">
            <SlidersHorizontal size={16} className="text-cyan-400" />

            <h3 className="text-[#F1F5F9] text-sm font-bold">
              Discover Your Movie
            </h3>

            <span className="text-[10px] sm:text-xs text-[#64748B] ml-auto">
              Refine your results
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {/* Rating */}
            <label className="min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-[#94A3B8] mb-1.5">
                <Star size={13} className="shrink-0 text-yellow-400" />
                Rating
              </span>

              <select
                value={draftRating}
                onChange={(event) => setDraftRating(event.target.value)}
                className={selectStyle}
              >
                <option value="0">All Ratings</option>
                <option value="6">6.0+</option>
                <option value="7">7.0+</option>
                <option value="8">8.0+</option>
                <option value="9">9.0+</option>
              </select>
            </label>

            {/* Release Year */}
            <label className="min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-[#94A3B8] mb-1.5">
                <CalendarDays size={13} className="shrink-0 text-cyan-400" />
                Year
              </span>

              <select
                value={draftYear}
                onChange={(event) => setDraftYear(event.target.value)}
                className={selectStyle}
              >
                <option value="all">Any Year</option>

                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </label>

            {/* Sorting */}
            <label className="min-w-0">
              <span className="flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold text-[#94A3B8] mb-1.5">
                <ArrowDownUp size={13} className="shrink-0 text-violet-400" />
                Sort By
              </span>

              <select
                value={draftSort}
                onChange={(event) => setDraftSort(event.target.value)}
                className={selectStyle}
              >
                <option value="popularity.desc">Popular</option>
                <option value="vote_average.desc">Highest Rated</option>
                <option value="primary_release_date.desc">Newest</option>
                <option value="primary_release_date.asc">Oldest</option>
              </select>
            </label>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between gap-2 mt-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-2 py-2 rounded-lg text-xs font-semibold text-[#94A3B8] hover:text-white hover:bg-[#14213A] transition"
            >
              <RotateCcw size={14} />
              Reset
            </button>

            <button
              type="button"
              onClick={handleApply}
              className="inline-flex items-center justify-center gap-2 px-3 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/20 hover:brightness-110 active:scale-[0.98] transition"
            >
              <Search size={15} />
              Apply & Discover Movies
            </button>
          </div>
        </div>

        {/* ================= RESULTS PANEL ================= */}
        <div className="flex-1 min-h-0 p-3 sm:p-4 bg-[#080D1A]/40">
          <div className="h-full min-h-0 flex flex-col overflow-hidden rounded-2xl border border-[#263957] bg-[#0B1425]/90 shadow-inner">
            {/* Results Header */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 border-b border-[#263957]/80 bg-[#101B2D]/70">
              <div className="flex items-center gap-2 min-w-0">
                {inputQuery.trim() ? (
                  <Search size={18} className="shrink-0 text-cyan-400" />
                ) : (
                  <Clock3 size={18} className="shrink-0 text-cyan-400" />
                )}

                <h3 className="text-sm font-bold text-[#F1F5F9] truncate">
                  {inputQuery.trim()
                    ? "Search Results"
                    : searchHistory.length
                      ? "Recent Searches"
                      : "Start Exploring"}
                </h3>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {!inputQuery.trim() && searchHistory.length > 0 && (
                  <button
                    type="button"
                    onClick={clearSearchHistory}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#94A3B8] hover:text-red-400 transition"
                  >
                    <Trash2 size={13} />
                    Clear all
                  </button>
                )}

                {inputQuery.trim() && !loading && !error && (
                  <span className="text-xs font-bold text-cyan-400">
                    {results.length} movies
                  </span>
                )}
              </div>
            </div>

            {/* Scrollable Results */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-2 sm:p-3 space-y-2 [scrollbar-width:thin] [scrollbar-color:#334155_transparent]">
              {/* Recent Searches */}
              {!inputQuery.trim() && searchHistory.length > 0 && (
                <>
                  {searchHistory.map((term) => (
                    <div
                      key={term}
                      className="group flex items-center gap-3 px-3 py-2 rounded-xl border border-[#263957]/70 bg-[#14213A]/70 hover:border-cyan-400/30 hover:bg-[#192B49] transition"
                    >
                      <button
                        type="button"
                        onClick={() => handleHistoryClick(term)}
                        className="flex-1 min-w-0 flex items-center gap-3 text-left"
                      >
                        <Clock3
                          size={16}
                          className="shrink-0 text-[#94A3B8] group-hover:text-cyan-400"
                        />

                        <span className="text-sm font-medium text-[#CBD5E1] truncate group-hover:text-white">
                          {term}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => removeSearchHistory(term)}
                        aria-label={`Remove ${term} from search history`}
                        className="shrink-0 p-1.5 rounded-lg text-[#64748B] hover:text-red-400 hover:bg-red-500/10 transition"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ))}

                  <p className="text-[11px] text-[#64748B] px-2 pt-1">
                    Your recent searches are saved on this device.
                  </p>
                </>
              )}

              {/* Empty State */}
              {!inputQuery.trim() && searchHistory.length === 0 && (
                <div className="h-full min-h-[160px] flex flex-col items-center justify-center text-center px-4">
                  <div className="w-14 h-14 mb-3 rounded-2xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-[#263957] flex items-center justify-center">
                    <Clapperboard size={25} className="text-cyan-400" />
                  </div>

                  <h3 className="text-[#F1F5F9] font-bold text-base">
                    Find Your Next Movie
                  </h3>

                  <p className="max-w-sm text-[#94A3B8] text-xs mt-2">
                    Search for a movie title and discover your next favorite
                    story.
                  </p>
                </div>
              )}

              {/* Loading State */}
              {loading && (
                <div className="h-full min-h-[160px] flex items-center justify-center gap-3 text-cyan-400">
                  <LoaderCircle size={23} className="animate-spin" />
                  <span className="text-sm font-medium">
                    Searching movies...
                  </span>
                </div>
              )}

              {/* Error State */}
              {!loading && error && (
                <div className="h-full min-h-[160px] flex flex-col items-center justify-center text-center">
                  <p className="text-red-400 text-sm">{error}</p>

                  <button
                    type="button"
                    onClick={handleSearch}
                    className="mt-3 px-4 py-2 rounded-lg bg-[#14213A] text-cyan-400 hover:bg-[#192B49] text-sm font-semibold transition"
                  >
                    Try again
                  </button>
                </div>
              )}

              {/* No Results */}
              {!loading &&
                !error &&
                inputQuery.trim() &&
                results.length === 0 && (
                  <div className="h-full min-h-[160px] flex flex-col items-center justify-center text-center">
                    <Film size={35} className="text-[#64748B] mb-3" />

                    <h3 className="text-[#F1F5F9] font-semibold text-sm">
                      No movies found
                    </h3>

                    <p className="text-[#94A3B8] text-xs mt-2">
                      Try another movie title.
                    </p>
                  </div>
                )}

              {/* Movie Results */}
              {!loading && !error && results.length > 0 && (
                <div className="space-y-2">
                  {results.map((movie) => {
                    const year = movie.release_date
                      ? new Date(movie.release_date).getFullYear()
                      : "Unknown";

                    return (
                      <button
                        key={movie.id}
                        type="button"
                        onClick={() => handleMovieClick(movie.id)}
                        className="group w-full flex items-center gap-3 p-2 rounded-xl border border-[#263957]/70 bg-[#14213A]/70 hover:bg-[#192B49] hover:border-cyan-400/40 text-left transition-all duration-200"
                      >
                        {/* Compact Poster */}
                        <div className="w-[52px] sm:w-[62px] shrink-0 aspect-[2/3] rounded-lg overflow-hidden bg-[#080D1A] border border-[#263957]">
                          {movie.poster_path ? (
                            <img
                              src={`${IMAGE_BASE_URL}w154${movie.poster_path}`}
                              alt={`${movie.title} poster`}
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <Film size={21} className="text-[#64748B]" />
                            </div>
                          )}
                        </div>

                        {/* Movie Details */}
                        <div className="flex-1 min-w-0 py-1">
                          <h4 className="text-[#F1F5F9] font-bold text-sm truncate group-hover:text-cyan-400 transition-colors">
                            {movie.title}
                          </h4>

                          <div className="flex items-center gap-3 mt-1.5 text-[11px]">
                            <span className="flex items-center gap-1 text-[#94A3B8]">
                              <CalendarDays
                                size={12}
                                className="text-cyan-400"
                              />
                              {year}
                            </span>

                            <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                              <Star size={12} fill="currentColor" />
                              {movie.vote_average
                                ? movie.vote_average.toFixed(1)
                                : "Unrated"}
                            </span>
                          </div>

                          <p className="text-[#94A3B8] text-[11px] mt-1.5 line-clamp-2 leading-relaxed">
                            {movie.overview ||
                              "Discover more about this movie."}
                          </p>
                        </div>

                        <div className="shrink-0 w-7 h-7 rounded-full bg-[#1B2D49] flex items-center justify-center text-[#94A3B8] group-hover:bg-blue-600 group-hover:text-white transition-all">
                          <span className="text-lg leading-none">›</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ================= FIXED FOOTER ================= */}
        <div className="shrink-0 px-5 py-3 border-t border-[#263957]/70 bg-[#090F1D] flex items-center justify-between text-xs text-[#64748B]">
          <span>Press ESC to close</span>
          <span>Powered by TMDB</span>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
