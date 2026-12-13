import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

import MoodSelector from "../components/MoodSelector";
import MovieList from "../components/MovieList";
import Loader from "../components/Loader";
import HeroSection from "../components/HeroSection";

import {
  fetchDiscoverMoviesPage,
  searchMovies,
  fetchFeaturedMovies,
} from "../services/tmdbApi";

import { useMood } from "../context/MoodContext";
import { useDiscovery } from "../context/DiscoveryContext";

const AUTO_LOAD_LIMIT = 3;

const Home = () => {
  const { selectedMood, setSelectedMood } = useMood();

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

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [currentMode, setCurrentMode] = useState("discover");
  const [hasMore, setHasMore] = useState(true);
  const [featuredMovies, setFeaturedMovies] = useState([]);
  const [autoLoadedPages, setAutoLoadedPages] = useState(0);

  const observerRef = useRef(null);
  const requestLock = useRef(false);
  const requestIdRef = useRef(0);
  const observerArmedRef = useRef(true);

  const firstPageControllerRef = useRef(null);
  const nextPageControllerRef = useRef(null);
  const searchControllerRef = useRef(null);

  const removeDuplicates = (movieList) => {
    return Array.from(
      new Map(movieList.map((movie) => [movie.id, movie])).values(),
    );
  };

  // Load featured movies independently of discovery.
  useEffect(() => {
    const controller = new AbortController();

    const loadFeaturedMovies = async () => {
      try {
        const data = await fetchFeaturedMovies(controller.signal);

        if (!controller.signal.aborted) {
          setFeaturedMovies(data);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Failed to load featured movies:", err);
        }
      }
    };

    loadFeaturedMovies();

    return () => controller.abort();
  }, []);

  // Clean up active requests when Home unmounts.
  useEffect(() => {
    return () => {
      firstPageControllerRef.current?.abort();
      nextPageControllerRef.current?.abort();
      searchControllerRef.current?.abort();
    };
  }, []);

  // Load the first discovery page.
  const loadFirstPage = useCallback(async () => {
    firstPageControllerRef.current?.abort();
    nextPageControllerRef.current?.abort();

    const controller = new AbortController();
    firstPageControllerRef.current = controller;

    const requestId = ++requestIdRef.current;

    requestLock.current = true;
    observerArmedRef.current = true;

    setLoading(true);
    setError("");
    setMovies([]);
    setPage(1);
    setHasMore(true);
    setAutoLoadedPages(0);

    try {
      const data = await fetchDiscoverMoviesPage({
        page: 1,
        genreId: selectedMood?.genre || null,
        rating,
        releaseYear,
        sortBy,
        signal: controller.signal,
      });

      if (controller.signal.aborted || requestId !== requestIdRef.current) {
        return;
      }

      setMovies(removeDuplicates(data.results || []));
      setPage(data.page || 1);
      setTotalPages(data.total_pages || 1);
      setHasMore((data.page || 1) < (data.total_pages || 1));
    } catch (err) {
      if (controller.signal.aborted || requestId !== requestIdRef.current) {
        return;
      }

      console.error("Failed to load movies:", err);
      setError("Failed to load movies. Please try again.");
    } finally {
      if (!controller.signal.aborted && requestId === requestIdRef.current) {
        requestLock.current = false;
        setLoading(false);
      }
    }
  }, [selectedMood, rating, releaseYear, sortBy]);

  // Load exactly one next discovery page.
  const loadNextPage = useCallback(
    async (automatic = false) => {
      if (
        (automatic && autoLoadedPages >= AUTO_LOAD_LIMIT) ||
        requestLock.current ||
        loading ||
        !hasMore ||
        page >= totalPages ||
        currentMode === "search"
      ) {
        return;
      }

      const controller = new AbortController();
      nextPageControllerRef.current = controller;

      requestLock.current = true;
      setLoading(true);
      setError("");

      const requestId = requestIdRef.current;
      const nextPage = page + 1;

      try {
        const data = await fetchDiscoverMoviesPage({
          page: nextPage,
          genreId: selectedMood?.genre || null,
          rating,
          releaseYear,
          sortBy,
          signal: controller.signal,
        });

        if (controller.signal.aborted || requestId !== requestIdRef.current) {
          return;
        }

        setMovies((previousMovies) =>
          removeDuplicates([...previousMovies, ...(data.results || [])]),
        );

        setPage(data.page || nextPage);
        setTotalPages(data.total_pages || totalPages);
        setHasMore(nextPage < (data.total_pages || totalPages));

        // Count only successfully loaded automatic pages.
        if (automatic) {
          setAutoLoadedPages((count) => count + 1);
        }
      } catch (err) {
        if (controller.signal.aborted || requestId !== requestIdRef.current) {
          return;
        }

        console.error("Failed to load more movies:", err);
        setError("Couldn't load more movies. Please try again.");
      } finally {
        if (!controller.signal.aborted && requestId === requestIdRef.current) {
          requestLock.current = false;
          setLoading(false);
        }
      }
    },
    [
      loading,
      hasMore,
      page,
      totalPages,
      currentMode,
      selectedMood,
      rating,
      releaseYear,
      sortBy,
      autoLoadedPages,
    ],
  );

  // Reload discovery when mood or filters change.
  useEffect(() => {
    if (currentMode === "search") return;

    loadFirstPage();

    return () => {
      firstPageControllerRef.current?.abort();
      nextPageControllerRef.current?.abort();
      requestLock.current = false;
    };
  }, [loadFirstPage, currentMode]);

  // Search movies using the committed global search query.
  const runSearch = useCallback(async () => {
    if (!query.trim()) return;

    searchControllerRef.current?.abort();
    firstPageControllerRef.current?.abort();
    nextPageControllerRef.current?.abort();

    const controller = new AbortController();
    searchControllerRef.current = controller;

    const requestId = ++requestIdRef.current;

    requestLock.current = true;
    observerArmedRef.current = true;

    setLoading(true);
    setError("");
    setMovies([]);
    setCurrentMode("search");
    setHasMore(false);

    try {
      const data = await searchMovies(query.trim(), controller.signal);

      if (controller.signal.aborted || requestId !== requestIdRef.current) {
        return;
      }

      setMovies(removeDuplicates(data || []));
    } catch (err) {
      if (controller.signal.aborted || requestId !== requestIdRef.current) {
        return;
      }

      console.error("Search failed:", err);
      setError("Search failed. Please try again.");
    } finally {
      if (!controller.signal.aborted && requestId === requestIdRef.current) {
        requestLock.current = false;
        setLoading(false);
      }
    }
  }, [query]);

  // Apply a committed global search query.
  useEffect(() => {
    if (query.trim()) {
      runSearch();
    } else {
      setCurrentMode("discover");
    }
  }, [query, runSearch]);

  // Handle mood selection from Home.
  const handleMoodChange = (mood) => {
    searchControllerRef.current?.abort();

    setQuery("");
    setSelectedMood(mood);
    setCurrentMode("discover");
  };

  // Also leave search mode when a mood is selected from the Navbar.
  useEffect(() => {
    if (selectedMood && query.trim()) {
      searchControllerRef.current?.abort();
      setQuery("");
      setCurrentMode("discover");
    }
  }, [selectedMood]);

  // Reset all discovery settings.
  const resetFilters = () => {
    searchControllerRef.current?.abort();

    setSelectedMood(null);
    setQuery("");
    setRating("0");
    setReleaseYear("all");
    setSortBy("popularity.desc");
    setCurrentMode("discover");
    setError("");
  };

  // Retry failed requests.
  const handleRetry = () => {
    if (currentMode === "search") {
      runSearch();
    } else if (movies.length === 0) {
      loadFirstPage();
    } else {
      // Retry without consuming an automatic loading allowance.
      observerArmedRef.current = true;
      loadNextPage(false);
    }
  };

  // Apply rating, year, and sorting to displayed results.
  const filteredMovies = movies
    .filter((movie) => {
      const matchesRating = movie.vote_average >= Number(rating);

      const movieYear = movie.release_date
        ? new Date(movie.release_date).getFullYear().toString()
        : null;

      const matchesYear = releaseYear === "all" || movieYear === releaseYear;

      return matchesRating && matchesYear;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "vote_average.desc":
          return (b.vote_average || 0) - (a.vote_average || 0);

        case "primary_release_date.desc":
          return (
            new Date(b.release_date || "1900-01-01") -
            new Date(a.release_date || "1900-01-01")
          );

        case "primary_release_date.asc":
          return (
            new Date(a.release_date || "2999-12-31") -
            new Date(b.release_date || "2999-12-31")
          );

        case "revenue.desc":
          return (b.revenue || 0) - (a.revenue || 0);

        case "popularity.desc":
        default:
          return (b.popularity || 0) - (a.popularity || 0);
      }
    });

  const hasActiveFilters =
    selectedMood !== null ||
    query.trim() !== "" ||
    rating !== "0" ||
    releaseYear !== "all" ||
    sortBy !== "popularity.desc";

  const sectionTitle =
    currentMode === "search"
      ? `Search Results for "${query.trim()}"`
      : selectedMood
        ? `${selectedMood.name} Movies`
        : "Popular Movies";

  // Controlled infinite scroll with an automatic page limit.
  useEffect(() => {
    const currentElement = observerRef.current;

    if (
      !currentElement ||
      !hasMore ||
      currentMode === "search" ||
      autoLoadedPages >= AUTO_LOAD_LIMIT
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        // Re-arm only after the user scrolls away from the sentinel.
        if (!entry.isIntersecting) {
          observerArmedRef.current = true;
          return;
        }

        // One page load per intersection cycle.
        if (!observerArmedRef.current || loading || requestLock.current) {
          return;
        }

        observerArmedRef.current = false;
        loadNextPage(true);
      },
      {
        root: null,
        rootMargin: "100px",
        threshold: 0,
      },
    );

    observer.observe(currentElement);

    return () => observer.disconnect();
  }, [loadNextPage, hasMore, currentMode, loading, autoLoadedPages]);

  return (
    <div className="relative min-h-screen w-full min-w-0 overflow-x-hidden bg-[#080D1A]">
      {/* Ambient background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[550px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 20% 0%, rgba(37, 99, 235, 0.18), transparent 55%), radial-gradient(ellipse at 85% 20%, rgba(124, 58, 237, 0.12), transparent 45%)",
        }}
      />

      {/* Featured Movies Carousel */}
      {currentMode !== "search" && featuredMovies.length > 0 && (
        <HeroSection movies={featuredMovies} />
      )}

      <main className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 min-w-0">
        {/* Discovery Hero */}
        <section className="text-center mb-9">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Discover Movies{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              by Mood
            </span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base mt-3 max-w-xl mx-auto leading-relaxed">
            Choose your mood or explore thousands of movies with global search.
            Find your next favorite movie in seconds.
          </p>
        </section>

        {/* Mood Selection */}
        <section className="mb-8 min-w-0">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-4">
            <SlidersHorizontal size={17} className="text-blue-400" />
            <h2 className="text-white font-semibold text-sm">
              Choose your mood
            </h2>
          </div>

          <MoodSelector
            selectedMood={selectedMood}
            setSelectedMood={handleMoodChange}
          />
        </section>

        {/* Results Heading */}
        <section className="flex flex-wrap items-center justify-between gap-3 mt-9 mb-5 min-w-0">
          <div className="min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold text-white break-words">
              {sectionTitle}
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              {currentMode === "search"
                ? `${filteredMovies.length} matching movies`
                : selectedMood
                  ? `Explore movies that match your ${selectedMood.name.toLowerCase()} mood`
                  : "Explore what's trending and popular"}
            </p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors shrink-0"
            >
              <RotateCcw size={15} />
              Reset all
            </button>
          )}
        </section>

        {/* Initial Loading */}
        {loading && movies.length === 0 ? (
          <Loader />
        ) : (
          <MovieList movies={filteredMovies} />
        )}

        {/* Error and Retry */}
        {error && (
          <div className="text-center py-8">
            <p className="text-red-400 mb-3">{error}</p>

            <button
              type="button"
              onClick={handleRetry}
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg transition"
            >
              Try Again
            </button>
          </div>
        )}

        {/* No Results */}
        {!loading &&
          !error &&
          filteredMovies.length === 0 &&
          movies.length > 0 && (
            <p className="text-center text-gray-400 py-10">
              No movies match your selected filters.
            </p>
          )}

        {/* No Search Results */}
        {!loading &&
          !error &&
          currentMode === "search" &&
          movies.length === 0 && (
            <p className="text-center text-gray-400 py-10">
              No movies found. Try another title or adjust your filters.
            </p>
          )}

        {/* Bottom Loading Indicator */}
        {loading && movies.length > 0 && (
          <div className="py-6">
            <Loader />
          </div>
        )}

        {/* Automatic Scroll Observer */}
        {currentMode !== "search" &&
          hasMore &&
          autoLoadedPages < AUTO_LOAD_LIMIT && (
            <div ref={observerRef} className="h-10 w-full" aria-hidden="true" />
          )}

        {/* Manual Load More Button */}
        {currentMode !== "search" &&
          hasMore &&
          autoLoadedPages >= AUTO_LOAD_LIMIT && (
            <div className="flex justify-center py-8">
              <button
                type="button"
                onClick={() => loadNextPage(false)}
                disabled={loading}
                className="px-7 py-3 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-sm font-semibold shadow-lg shadow-blue-600/20 hover:shadow-blue-500/40 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                {loading ? "Loading movies..." : "Load More Movies"}
              </button>
            </div>
          )}

        {/* End of Movies */}
        {!hasMore && movies.length > 0 && currentMode !== "search" && (
          <p className="text-center text-gray-400 py-6">
            You've reached the end of the movies.
          </p>
        )}
      </main>
    </div>
  );
};

export default Home;
