import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Eye,
  Film,
  Heart,
  Search,
  Star,
  Trash2,
  Undo2,
  X,
  ArrowUpDown,
  Check,
} from "lucide-react";

import { useLocalStorage } from "../hooks/useLocalStorage";

const WatchedMovieCard = ({ movie, onRemove }) => {
  const [posterError, setPosterError] = useState(false);

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const hasRating =
    typeof movie.vote_average === "number" && movie.vote_average > 0;

  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Unknown";

  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-[#263957]/70 bg-[#101B2D] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/50 hover:shadow-[0_15px_40px_rgba(37,99,235,0.13)]">
      {/* Movie poster */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gradient-to-br from-[#14213A] via-[#172B4A] to-[#251B50]">
        {poster && !posterError ? (
          <img
            src={poster}
            alt={movie.title || "Movie poster"}
            loading="lazy"
            decoding="async"
            onError={() => setPosterError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[#94A3B8]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <Film size={28} className="text-[#22D3EE]" />
            </div>
            <span className="text-xs">No Poster Available</span>
          </div>
        )}

        {/* Poster gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D1A]/75 via-transparent to-transparent" />

        {/* Rating */}
        <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080D1A]/85 px-2.5 py-1.5 backdrop-blur-md">
          {hasRating ? (
            <>
              <Star size={12} fill="currentColor" className="text-amber-400" />
              <span className="text-xs font-bold text-white">
                {movie.vote_average.toFixed(1)}
              </span>
            </>
          ) : (
            <span className="text-xs text-[#CBD5E1]">Unrated</span>
          )}
        </div>

        {/* Watched badge */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5 rounded-lg border border-emerald-400/20 bg-[#064E3B]/90 px-2.5 py-1.5 text-emerald-200 backdrop-blur-md">
          <Eye size={12} />
          <span className="text-[10px] font-bold">Watched</span>
        </div>

        {/* Hover overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center gap-3 bg-[#080D1A]/70 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
          <Link
            to={`/movie/${movie.id}`}
            aria-label={`View ${movie.title} details`}
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-xl border border-blue-300/20 bg-[#2563EB] text-white shadow-lg transition-all hover:scale-110 hover:bg-blue-500"
          >
            <Film size={19} />
          </Link>

          <button
            type="button"
            onClick={() => onRemove(movie.id)}
            aria-label={`Remove ${movie.title} from watched movies`}
            title="Remove from watched"
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-xl border border-red-300/20 bg-red-500/90 text-white shadow-lg transition-all hover:scale-110 hover:bg-red-500"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      {/* Movie information */}
      <div className="p-3.5 sm:p-4">
        <Link to={`/movie/${movie.id}`}>
          <h3
            className="line-clamp-2 min-h-[2.8rem] text-sm font-semibold leading-5 text-[#F1F5F9] transition-colors hover:text-[#60A5FA] sm:text-base"
            title={movie.title}
          >
            {movie.title || "Untitled Movie"}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-2 text-xs text-[#94A3B8]">
          <CalendarDays size={13} className="shrink-0 text-[#22D3EE]" />
          <span>{releaseYear}</span>
        </div>

        <Link
          to={`/movie/${movie.id}`}
          className="mt-3 block text-center text-xs font-semibold text-[#60A5FA] transition-colors hover:text-[#22D3EE]"
        >
          View Details
        </Link>
      </div>
    </article>
  );
};

const Watched = () => {
  const [watched, setWatched] = useLocalStorage("watched", []);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [recentlyRemoved, setRecentlyRemoved] = useState(null);
  const [showClearConfirmation, setShowClearConfirmation] = useState(false);

  // Remove a movie and remember its original position for Undo.
  const removeWatched = (movieId) => {
    const originalIndex = watched.findIndex((movie) => movie.id === movieId);

    const movieToRemove = watched[originalIndex];

    if (!movieToRemove) return;

    setRecentlyRemoved({
      movie: movieToRemove,
      originalIndex,
    });

    setWatched((current) => current.filter((movie) => movie.id !== movieId));
  };

  // Restore the most recently removed movie.
  const undoRemoval = () => {
    if (!recentlyRemoved) return;

    setWatched((current) => {
      if (current.some((movie) => movie.id === recentlyRemoved.movie.id)) {
        return current;
      }

      const updated = [...current];

      const index = Math.min(recentlyRemoved.originalIndex, updated.length);

      updated.splice(index, 0, recentlyRemoved.movie);

      return updated;
    });

    setRecentlyRemoved(null);
  };

  // Clear all watched movies.
  const clearWatched = () => {
    setWatched([]);
    setRecentlyRemoved(null);
    setShowClearConfirmation(false);
  };

  // Search and sort watched movies.
  const filteredMovies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = watched.filter((movie) =>
      (movie.title || "").toLowerCase().includes(query),
    );

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return (b.vote_average || 0) - (a.vote_average || 0);

        case "newest":
          return (b.release_date || "").localeCompare(a.release_date || "");

        case "oldest":
          return (a.release_date || "9999").localeCompare(
            b.release_date || "9999",
          );

        case "recent":
        default:
          return (
            watched.findIndex((movie) => movie.id === b.id) -
            watched.findIndex((movie) => movie.id === a.id)
          );
      }
    });
  }, [watched, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#080D1A] px-4 pb-16 pt-28 text-[#F1F5F9] sm:px-6 lg:px-8">
      <main className="mx-auto max-w-7xl">
        {/* Page heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
              <Eye size={14} />
              Your Movie Collection
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#F1F5F9] sm:text-4xl">
              Watched{" "}
              <span className="bg-gradient-to-r from-[#60A5FA] to-[#22D3EE] bg-clip-text text-transparent">
                Movies
              </span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#94A3B8] sm:text-base">
              Keep track of the movies you have already watched. Your watched
              list is separate from your favorites.
            </p>
          </div>

          {/* Statistics and clear button */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative min-w-[185px] overflow-hidden rounded-2xl border border-[#3B82F6]/20 bg-gradient-to-br from-[#142746] via-[#101B2D] to-[#211B42] px-5 py-3.5 shadow-lg shadow-blue-950/20">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-500/10 blur-2xl" />

              <div className="relative flex items-center justify-between gap-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-200/70">
                    Your Collection
                  </p>

                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold tracking-tight text-white tabular-nums">
                      {watched.length}
                    </span>

                    <span className="text-xs font-medium text-[#94A3B8]">
                      {watched.length === 1 ? "Movie" : "Movies"}
                    </span>
                  </div>

                  <p className="mt-0.5 text-[11px] text-[#94A3B8]">
                    Successfully watched
                  </p>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/20 bg-[#22D3EE]/10">
                  <Eye size={22} className="text-[#22D3EE]" />
                </div>
              </div>

              <div className="relative mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]" />
              </div>
            </div>

            {watched.length > 0 && (
              <button
                type="button"
                onClick={() => setShowClearConfirmation(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-3.5 text-xs font-bold text-red-300 transition-all duration-300 hover:border-red-400/40 hover:bg-red-500/20"
              >
                <Trash2 size={15} />
                Clear All
              </button>
            )}
          </div>
        </div>

        {/* Search and sorting */}
        {watched.length > 0 && (
          <div className="mb-7 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search your watched movies..."
                aria-label="Search watched movies"
                className="h-12 w-full rounded-xl border border-[#263957] bg-[#101B2D] pl-11 pr-11 text-sm text-[#F1F5F9] outline-none transition-all placeholder:text-[#64748B] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/20"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#64748B] transition-colors hover:text-[#22D3EE]"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <div className="relative sm:w-56">
              <ArrowUpDown
                size={16}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#22D3EE]"
              />

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                aria-label="Sort watched movies"
                className="h-12 w-full appearance-none rounded-xl border border-[#263957] bg-[#101B2D] pl-10 pr-4 text-sm text-[#F1F5F9] outline-none transition-all focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/20"
              >
                <option value="recent">Recently Watched</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Movies</option>
                <option value="oldest">Oldest Movies</option>
              </select>
            </div>
          </div>
        )}

        {/* Undo notification */}
        {recentlyRemoved && (
          <div
            role="status"
            className="mb-6 flex flex-col gap-3 rounded-xl border border-[#3B82F6]/25 bg-[#101B2D] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-2 text-sm text-[#CBD5E1]">
              <Check size={17} className="shrink-0 text-[#22D3EE]" />
              <span>
                Removed{" "}
                <span className="font-semibold text-white">
                  {recentlyRemoved.movie.title}
                </span>{" "}
                from your watched list.
              </span>
            </div>

            <button
              type="button"
              onClick={undoRemoval}
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#60A5FA] transition-colors hover:text-[#22D3EE] sm:self-auto"
            >
              <Undo2 size={16} />
              Undo
            </button>
          </div>
        )}

        {/* Movie collection */}
        {watched.length === 0 ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#263957] bg-gradient-to-br from-[#101B2D]/80 to-[#14213A]/40 px-6 py-12 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#22D3EE]/20 bg-gradient-to-br from-[#2563EB]/20 to-[#22D3EE]/10 shadow-lg shadow-blue-950/20">
              <Eye size={36} className="text-[#22D3EE]" />
            </div>

            <h2 className="text-xl font-bold text-[#F1F5F9] sm:text-2xl">
              Your watched list is empty
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#94A3B8]">
              When you finish watching a movie, open its details and click "I
              Watched This". It will appear here.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition-all hover:-translate-y-0.5 hover:shadow-blue-900/40"
            >
              <Film size={17} />
              Explore Movies
            </Link>
          </div>
        ) : filteredMovies.length > 0 ? (
          <>
            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-[#94A3B8]">
                Showing{" "}
                <span className="font-bold text-white">
                  {filteredMovies.length}
                </span>{" "}
                of{" "}
                <span className="font-bold text-white">{watched.length}</span>{" "}
                movies
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
              {filteredMovies.map((movie) => (
                <WatchedMovieCard
                  key={movie.id}
                  movie={movie}
                  onRemove={removeWatched}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#263957] bg-[#101B2D]/60 px-6 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#14213A]">
              <Search size={28} className="text-[#64748B]" />
            </div>

            <h2 className="text-lg font-bold text-[#F1F5F9]">
              No movies found
            </h2>

            <p className="mt-2 text-sm text-[#94A3B8]">
              Try another movie title.
            </p>

            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="mt-5 rounded-xl border border-[#3B82F6]/30 bg-[#2563EB]/10 px-5 py-2.5 text-sm font-semibold text-[#60A5FA] transition-colors hover:bg-[#2563EB]/20"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Bottom navigation */}
        <div className="mt-12 flex justify-center">
          <Link
            to="/favorites"
            className="inline-flex items-center gap-2 text-sm text-[#94A3B8] transition-colors hover:text-[#A78BFA]"
          >
            <Heart size={16} />
            Explore your Favorites
          </Link>
        </div>
      </main>

      {/* Clear all confirmation modal */}
      {showClearConfirmation && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          onClick={() => setShowClearConfirmation(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-watched-title"
            className="relative w-full max-w-md rounded-2xl border border-[#263957] bg-[#101B2D] p-6 shadow-2xl shadow-black/50"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowClearConfirmation(false)}
              aria-label="Close confirmation"
              className="absolute right-4 top-4 rounded-lg p-2 text-[#94A3B8] transition-colors hover:bg-white/5 hover:text-white"
            >
              <X size={18} />
            </button>

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10">
              <Trash2 size={25} className="text-red-400" />
            </div>

            <h2
              id="clear-watched-title"
              className="text-xl font-bold text-[#F1F5F9]"
            >
              Clear watched movies?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#94A3B8]">
              Are you sure you want to remove all {watched.length}{" "}
              {watched.length === 1 ? "movie" : "movies"} from your watched
              list? This action cannot be undone.
            </p>

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowClearConfirmation(false)}
                className="rounded-xl border border-[#263957] bg-[#14213A] px-5 py-2.5 text-sm font-semibold text-[#CBD5E1] transition-colors hover:bg-[#1B2D49]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={clearWatched}
                className="rounded-xl bg-red-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-600"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Watched;
