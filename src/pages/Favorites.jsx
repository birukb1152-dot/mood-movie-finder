
import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Film,
  Heart,
  Search,
  Star,
  Trash2,
  X,
  RotateCcw,
  ArrowUpDown,
  Check,
} from "lucide-react";

import {useLocalStorage} from "../hooks/useLocalStorage";

const FavoriteMovieCard = ({ movie, onRemove }) => {
  const [imageError, setImageError] = useState(false);

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : null;

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-[#263957]/70 bg-[#101B2D] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:border-[#3B82F6]/50 hover:shadow-[0_15px_40px_rgba(37,99,235,0.13)]">
      {/* Poster */}
      <Link
        to={`/movie/${movie.id}`}
        className="relative block aspect-[2/3] overflow-hidden bg-gradient-to-br from-[#14213A] via-[#172B4A] to-[#1E1B4B]"
      >
        {posterUrl && !imageError ? (
          <img
            src={posterUrl}
            alt={movie.title || "Movie poster"}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#14213A] via-[#172B4A] to-[#251B50] text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <Film size={28} className="text-[#22D3EE]" />
            </div>
            <span className="px-4 text-sm font-medium text-[#94A3B8]">
              No Poster Available
            </span>
          </div>
        )}

        {/* Poster overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A]/80 via-transparent to-transparent opacity-70" />

        {/* Rating */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080D1A]/85 px-2.5 py-1.5 backdrop-blur-md">
          <Star
            size={13}
            className={
              movie.vote_average
                ? "fill-amber-400 text-amber-400"
                : "text-[#64748B]"
            }
          />
          <span className="text-xs font-semibold text-white">
            {movie.vote_average ? movie.vote_average.toFixed(1) : "Unrated"}
          </span>
        </div>

        {/* Remove button */}
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onRemove(movie);
          }}
          aria-label={`Remove ${movie.title} from favorites`}
          title="Remove from favorites"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#080D1A]/80 text-white/80 backdrop-blur-md transition-all duration-200 hover:border-red-400/40 hover:bg-red-500 hover:text-white"
        >
          <Trash2 size={16} />
        </button>

        {/* Hover overlay */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#080D1A]/65 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
          <span className="rounded-xl border border-[#60A5FA]/40 bg-[#2563EB]/90 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/40">
            View Details
          </span>
        </div>
      </Link>

      {/* Movie information */}
      <div className="p-3.5 sm:p-4">
        <Link to={`/movie/${movie.id}`}>
          <h3 className="line-clamp-2 min-h-[2.8rem] text-sm font-semibold leading-5 text-[#F1F5F9] transition-colors group-hover:text-[#60A5FA] sm:text-base">
            {movie.title || "Untitled Movie"}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-2 text-xs text-[#94A3B8]">
          <CalendarDays size={13} className="shrink-0 text-[#22D3EE]" />
          <span>{releaseYear || "Release year unavailable"}</span>
        </div>
      </div>
    </article>
  );
};

const Favorites = () => {
  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [showClearConfirmation, setShowClearConfirmation] = useState(false);
  const [recentlyRemoved, setRecentlyRemoved] = useState(null);

  // Remove one favorite and remember its original position for Undo.
  const removeFavorite = useCallback(
    (movie) => {
      const originalIndex = favorites.findIndex(
        (item) => item.id === movie.id
      );

      setRecentlyRemoved({
        movie,
        originalIndex,
      });

      setFavorites((previous) =>
        previous.filter((item) => item.id !== movie.id)
      );
    },
    [favorites, setFavorites]
  );

  // Restore the last removed movie.
  const undoRemove = useCallback(() => {
    if (!recentlyRemoved) return;

    setFavorites((previous) => {
      if (previous.some((item) => item.id === recentlyRemoved.movie.id)) {
        return previous;
      }

      const updated = [...previous];
      const index = Math.min(
        recentlyRemoved.originalIndex,
        updated.length
      );

      updated.splice(index, 0, recentlyRemoved.movie);
      return updated;
    });

    setRecentlyRemoved(null);
  }, [recentlyRemoved, setFavorites]);

  // Clear all favorites.
  const clearAllFavorites = () => {
    setFavorites([]);
    setRecentlyRemoved(null);
    setShowClearConfirmation(false);
  };

  // Search and sort favorites.
  const filteredFavorites = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let result = favorites.filter((movie) =>
      (movie.title || "").toLowerCase().includes(query)
    );

    switch (sortBy) {
      case "rating":
        result = [...result].sort(
          (a, b) => (b.vote_average || 0) - (a.vote_average || 0)
        );
        break;

      case "newest":
        result = [...result].sort(
          (a, b) =>
            (b.release_date || "").localeCompare(a.release_date || "")
        );
        break;

      case "oldest":
        result = [...result].sort(
          (a, b) =>
            (a.release_date || "9999").localeCompare(
              b.release_date || "9999"
            )
        );
        break;

      case "recent":
      default:
        break;
    }

    return result;
  }, [favorites, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#080D1A] px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Page heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-[#F1F5F9] sm:text-4xl">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] to-[#A78BFA]">Favorites</span>
            </h1>

            <p className="mt-2 text-sm text-[#94A3B8] sm:text-base">
              All the movies you love, collected in one place.
            </p>
          </div>

          {favorites.length > 0 && (
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-[#263957] bg-[#101B2D] px-4 py-2.5">
                <span className="text-2xl font-bold text-[#F1F5F9]">
                  {favorites.length}
                </span>
                <span className="ml-2 text-xs text-[#94A3B8]">
                  {favorites.length === 1 ? "Movie saved" : "Movies saved"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowClearConfirmation(true)}
                className="flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-500/10 px-3.5 py-3 text-sm font-medium text-red-300 transition-all hover:border-red-400/40 hover:bg-red-500/20"
              >
                <Trash2 size={15} />
                <span className="hidden sm:inline">Clear All</span>
              </button>
            </div>
          )}
        </div>

        {/* Search and sorting */}
        {favorites.length > 0 && (
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
              />

              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search your favorite movies..."
                aria-label="Search favorite movies"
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
                aria-label="Sort favorite movies"
                className="h-12 w-full appearance-none rounded-xl border border-[#263957] bg-[#101B2D] pl-10 pr-4 text-sm text-[#F1F5F9] outline-none transition-all focus:border-[#3B82F6] focus:ring-2 focus:ring-[#2563EB]/20"
              >
                <option value="recent">Recently Added</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Releases</option>
                <option value="oldest">Oldest Releases</option>
              </select>
            </div>
          </div>
        )}

        {/* Undo notification */}
        {recentlyRemoved && (
          <div className="mb-6 flex flex-col gap-3 rounded-xl border border-[#3B82F6]/25 bg-[#101B2D] px-4 py-3 shadow-lg shadow-black/20 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm text-[#CBD5E1]">
              <Check size={17} className="shrink-0 text-[#22D3EE]" />
              <span>
                Removed{" "}
                <span className="font-semibold text-white">
                  {recentlyRemoved.movie.title}
                </span>{" "}
                from favorites.
              </span>
            </div>

            <button
              type="button"
              onClick={undoRemove}
              className="flex items-center gap-2 self-start text-sm font-semibold text-[#60A5FA] transition-colors hover:text-[#22D3EE] sm:self-auto"
            >
              <RotateCcw size={15} />
              Undo
            </button>
          </div>
        )}

        {/* Favorites grid */}
        {favorites.length > 0 && filteredFavorites.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
            {filteredFavorites.map((movie) => (
              <FavoriteMovieCard
                key={movie.id}
                movie={movie}
                onRemove={removeFavorite}
              />
            ))}
          </div>
        )}

        {/* No favorites */}
        {favorites.length === 0 && (
          <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#263957] bg-gradient-to-br from-[#101B2D]/80 to-[#14213A]/40 px-6 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#7C3AED]/25 bg-gradient-to-br from-[#2563EB]/20 to-[#7C3AED]/20 shadow-lg shadow-blue-950/20">
              <Heart size={36} className="text-[#A78BFA]" />
            </div>

            <h2 className="text-xl font-bold text-[#F1F5F9] sm:text-2xl">
              Your collection is waiting
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#94A3B8]">
              You haven't saved any movies yet. Explore MoodFlix and add
              movies you love to your personal collection.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition-all hover:-translate-y-0.5 hover:shadow-blue-900/40"
            >
              <Film size={17} />
              Discover Movies
            </Link>
          </div>
        )}

        {/* No search results */}
        {favorites.length > 0 && filteredFavorites.length === 0 && (
          <div className="flex min-h-[320px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#263957] bg-[#101B2D]/60 px-6 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#14213A]">
              <Search size={28} className="text-[#64748B]" />
            </div>

            <h2 className="text-lg font-bold text-[#F1F5F9]">
              No movies found
            </h2>

            <p className="mt-2 max-w-sm text-sm text-[#94A3B8]">
              We couldn't find any favorite movies matching "{searchQuery}".
              Try another title.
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
      </div>

      {/* Clear all confirmation modal */}
      {showClearConfirmation && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          onClick={() => setShowClearConfirmation(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="clear-favorites-title"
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
              id="clear-favorites-title"
              className="text-xl font-bold text-[#F1F5F9]"
            >
              Clear all favorites?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#94A3B8]">
              Are you sure you want to remove all {favorites.length} saved
              {favorites.length === 1 ? " movie" : " movies"} from your
              favorites? This action cannot be undone.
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
                onClick={clearAllFavorites}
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

export default Favorites;
