import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CalendarDays,
  Clock3,
  Film,
  Heart,
  Play,
  Star,
  UserRound,
  Users,
  Check,
  Eye,
  EyeOff,
  Clapperboard,
  ArrowLeft,
  Sparkles,
} from "lucide-react";

import {
  fetchMovieDetails,
  fetchMovieVideos,
  fetchMovieCredits,
  fetchSimilarMovies,
  fetchMovieWatchProviders,
} from "../services/tmdbApi";

import Loader from "../components/Loader";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { getProviderUrl } from "../utils/providerLinks";

// ==========================================
// Similar Movie Card
// ==========================================

const SimilarMovieCard = ({ movie }) => {
  const [posterError, setPosterError] = useState(false);

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const hasRating =
    typeof movie.vote_average === "number" && movie.vote_average > 0;

  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Coming Soon";

  return (
    <Link
      to={`/movie/${movie.id}`}
      title={movie.title}
      className="group relative block w-[175px] sm:w-[195px] shrink-0 snap-start"
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-[#14213A] border border-[#263957]/80 shadow-lg shadow-black/30 transition-all duration-500 group-hover:-translate-y-2 group-hover:border-[#3B82F6]/60 group-hover:shadow-xl group-hover:shadow-blue-500/20">
        {poster && !posterError ? (
          <img
            src={poster}
            alt={movie.title || "Movie poster"}
            loading="lazy"
            decoding="async"
            onError={() => setPosterError(true)}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#101D36] via-[#172B50] to-[#31205F] p-4 text-center">
            <Film size={42} className="text-blue-300/70 mb-4" />
            <span className="text-white font-bold text-base line-clamp-3">
              {movie.title}
            </span>
            <span className="text-blue-200/60 text-xs mt-2">
              Poster unavailable
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#080D1A]/80 backdrop-blur-md border border-white/10">
          <Star
            size={12}
            fill="currentColor"
            className={hasRating ? "text-yellow-400" : "text-gray-500"}
          />
          <span className="text-white text-xs font-bold">
            {hasRating ? movie.vote_average.toFixed(1) : "NR"}
          </span>
        </div>

        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-blue-600/90 backdrop-blur-md flex items-center justify-center text-white opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
          <Play size={14} fill="currentColor" />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3
            className="text-white text-sm sm:text-base font-bold leading-snug line-clamp-2 drop-shadow-lg group-hover:text-blue-300 transition-colors duration-300"
            title={movie.title}
          >
            {movie.title}
          </h3>

          <div className="flex items-center gap-2 mt-2">
            <CalendarDays size={13} className="text-cyan-400 shrink-0" />
            <span className="text-gray-300 text-xs font-medium">
              {releaseYear}
            </span>
          </div>

          <div className="h-0.5 w-0 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full mt-3 group-hover:w-full transition-all duration-500" />
        </div>
      </div>
    </Link>
  );
};

// ==========================================
// Movie Details Page
// ==========================================

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trailer, setTrailer] = useState(null);
  const [credits, setCredits] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [similarLoading, setSimilarLoading] = useState(false);
  const [posterError, setPosterError] = useState(false);

  const [watchProviders, setWatchProviders] = useState(null);
  const [providersLoading, setProvidersLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("ET");

  const [favorites, setFavorites] = useLocalStorage("favorites", []);
  const [watched, setWatched] = useLocalStorage("watched", []);

  const [notification, setNotification] = useState("");

  // ==========================================
  // Notification
  // ==========================================

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [notification]);

  // ==========================================
  // Fetch Movie Details, Trailer and Credits
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const loadDetails = async () => {
      setLoading(true);
      setMovie(null);
      setTrailer(null);
      setCredits(null);
      setPosterError(false);

      try {
        const data = await fetchMovieDetails(id, signal);

        if (signal.aborted) return;

        setMovie(data);

        const [videosResult, creditsResult] = await Promise.allSettled([
          fetchMovieVideos(id, signal),
          fetchMovieCredits(id, signal),
        ]);

        if (signal.aborted) return;

        if (videosResult.status === "fulfilled") {
          const videos = videosResult.value || [];

          const selectedTrailer =
            videos.find(
              (video) =>
                video.site === "YouTube" &&
                video.type === "Trailer" &&
                video.official,
            ) ||
            videos.find(
              (video) => video.site === "YouTube" && video.type === "Trailer",
            ) ||
            videos.find(
              (video) => video.site === "YouTube" && video.type === "Teaser",
            );

          setTrailer(selectedTrailer || null);
        } else {
          if (videosResult.reason?.code !== "ERR_CANCELED") {
            console.error("Failed to load movie trailer:", videosResult.reason);
          }

          setTrailer(null);
        }

        if (creditsResult.status === "fulfilled") {
          setCredits(creditsResult.value);
        } else {
          if (creditsResult.reason?.code !== "ERR_CANCELED") {
            console.error(
              "Failed to load movie credits:",
              creditsResult.reason,
            );
          }

          setCredits(null);
        }
      } catch (error) {
        if (signal.aborted || error.code === "ERR_CANCELED") return;

        console.error("Failed to load movie details:", error);
        setMovie(null);
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadDetails();

    return () => controller.abort();
  }, [id]);

  // ==========================================
  // Fetch Similar Movies
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const loadSimilarMovies = async () => {
      setSimilarLoading(true);
      setSimilarMovies([]);

      try {
        const data = await fetchSimilarMovies(id, 1, signal);

        if (!signal.aborted) {
          setSimilarMovies(data || []);
        }
      } catch (error) {
        if (signal.aborted || error.code === "ERR_CANCELED") return;

        console.error("Failed to load similar movies:", error);
        setSimilarMovies([]);
      } finally {
        if (!signal.aborted) {
          setSimilarLoading(false);
        }
      }
    };

    loadSimilarMovies();

    return () => controller.abort();
  }, [id]);

  // ==========================================
  // Fetch Movie Watch Providers
  // ==========================================

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const loadWatchProviders = async () => {
      setProvidersLoading(true);
      setWatchProviders(null);

      try {
        const data = await fetchMovieWatchProviders(id, signal);

        if (!signal.aborted) {
          setWatchProviders(data?.[selectedCountry] || null);
        }
      } catch (error) {
        if (signal.aborted || error.code === "ERR_CANCELED") return;

        console.error("Failed to load watch providers:", error);
        setWatchProviders(null);
      } finally {
        if (!signal.aborted) {
          setProvidersLoading(false);
        }
      }
    };

    loadWatchProviders();

    return () => controller.abort();
  }, [id, selectedCountry]);

  // ==========================================
  // Movie Status
  // ==========================================

  const isFavorite = favorites.some((fav) => fav.id === movie?.id);
  const isWatched = watched.some((item) => item.id === movie?.id);

  const toggleFavorite = () => {
    if (!movie) return;

    if (isFavorite) {
      setFavorites((current) => current.filter((item) => item.id !== movie.id));

      setNotification("Removed from favorites!");
    } else {
      setFavorites((current) => [
        movie,
        ...current.filter((item) => item.id !== movie.id),
      ]);

      setNotification("Added to favorites successfully!");
    }
  };

  const toggleWatched = () => {
    if (!movie) return;

    if (isWatched) {
      setWatched((current) => current.filter((item) => item.id !== movie.id));

      setNotification("Removed from watched movies!");
    } else {
      setWatched((current) => [...current, movie]);
      setNotification("Marked as watched!");
    }
  };

  // ==========================================
  // Loading and Error States
  // ==========================================

  if (loading) return <Loader />;

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#080D1A] flex flex-col items-center justify-center text-white px-5">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-blue-400/20 flex items-center justify-center mb-6">
          <Film size={42} className="text-blue-400" />
        </div>

        <h2 className="text-xl font-bold mb-3 text-center">
          Movie details could not be loaded.
        </h2>

        <p className="text-gray-400 text-sm mb-6 text-center max-w-md leading-6">
          The movie may be unavailable or there was a connection problem. Please
          try again.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition"
        >
          <ArrowLeft size={17} />
          Return to Home
        </Link>
      </div>
    );
  }

  // ==========================================
  // Movie Information
  // ==========================================

  const releaseYear = movie.release_date
    ? movie.release_date.slice(0, 4)
    : "Unknown";

  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "Unknown";

  const hasRating =
    typeof movie.vote_average === "number" && movie.vote_average > 0;

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;

  const director = credits?.crew?.find((person) => person.job === "Director");

  const cast = credits?.cast?.slice(0, 15) || [];

  const trailerEmbedUrl = trailer
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
        trailer.key,
      )}?autoplay=1&mute=1&controls=1&playsinline=1&rel=0`
    : null;

  const scrollToTrailer = () => {
    document.getElementById("movie-trailer")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  // ==========================================
  // Watch Provider Configuration
  // ==========================================

  const countries = [
    { code: "ET", name: "Ethiopia" },
    { code: "US", name: "United States" },
    { code: "GB", name: "United Kingdom" },
    { code: "CA", name: "Canada" },
    { code: "AU", name: "Australia" },
    { code: "IN", name: "India" },
  ];

  const providerCategories = [
    { key: "flatrate", title: "Stream" },
    { key: "free", title: "Free" },
    { key: "ads", title: "Free with Ads" },
    { key: "rent", title: "Rent" },
    { key: "buy", title: "Buy" },
  ];

  const availableProviderCategories = providerCategories.filter(
    (category) => watchProviders?.[category.key]?.length > 0,
  );

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase();

  // ==========================================
  // Render
  // ==========================================

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080D1A]">
      {/* Cinematic Backdrop */}

      {backdrop && (
        <div
          className="absolute inset-x-0 top-0 h-[800px] bg-cover bg-center opacity-40"
          style={{
            backgroundImage: `url(${backdrop})`,
          }}
        />
      )}

      {/* Midnight Cinema Ambient Glow */}

      <div className="absolute inset-x-0 top-0 h-[650px] pointer-events-none bg-[radial-gradient(ellipse_at_15%_10%,rgba(37,99,235,0.22),transparent_45%),radial-gradient(ellipse_at_85%_20%,rgba(124,58,237,0.16),transparent_40%)]" />

      {/* Background Overlay */}

      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#080D1A]/65 via-[#080D1A]/90 to-[#080D1A]" />

      {/* Notification */}

      {notification && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-24 right-4 sm:right-6 z-50 bg-[#101B2D]/95 backdrop-blur-xl border border-emerald-400/30 text-white px-5 py-4 rounded-xl shadow-2xl shadow-black/40 flex items-center gap-3 animate-in fade-in slide-in-from-top-2"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-500/15 flex items-center justify-center">
            <Check size={18} className="text-emerald-400" />
          </div>

          <span className="text-sm font-semibold">{notification}</span>
        </div>
      )}

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        {/* Back Navigation */}

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-cyan-400 transition-colors mb-7 group"
        >
          <ArrowLeft
            size={17}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to Discover
        </Link>

        {/* Main Hero */}

        <section className="grid grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)] lg:grid-cols-[340px_minmax(0,1fr)] gap-7 lg:gap-10 items-start">
          {/* Poster and Trailer */}

          <div className="w-full max-w-[340px] mx-auto md:mx-0">
            {/* Main Poster */}

            <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-[#14213A] border border-[#3B82F6]/20 shadow-2xl shadow-black/50">
              {poster && !posterError ? (
                <img
                  src={poster}
                  alt={movie.title || "Movie poster"}
                  onError={() => setPosterError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-[#101D36] via-[#172B50] to-[#31205F] p-6 text-center">
                  <Film size={60} className="text-blue-300/70" />

                  <span className="text-white text-lg font-bold">
                    {movie.title}
                  </span>

                  <span className="text-blue-200/60 text-xs">
                    Poster unavailable
                  </span>
                </div>
              )}

              <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl" />
            </div>

            {/* Embedded Trailer */}

            <div
              id="movie-trailer"
              className="mt-5 rounded-2xl overflow-hidden bg-[#101B2D]/95 backdrop-blur-xl border border-[#263957] shadow-xl shadow-black/30"
            >
              <div className="flex items-center gap-2 px-4 py-4 border-b border-[#263957]">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <Play size={15} className="text-cyan-400" />
                </div>

                <h2 className="text-sm font-bold text-white">Movie Trailer</h2>
              </div>

              {trailerEmbedUrl ? (
                <div className="aspect-video bg-black">
                  <iframe
                    key={trailer.key}
                    src={trailerEmbedUrl}
                    title={`${movie.title} official trailer`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              ) : (
                <div className="relative aspect-video bg-gradient-to-br from-[#14213A] to-[#101B2D] flex flex-col items-center justify-center gap-3 text-gray-400">
                  {poster && !posterError ? (
                    <img
                      src={poster}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover opacity-20"
                    />
                  ) : null}

                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <Film size={32} className="text-blue-300/60" />

                    <p className="text-xs font-medium">Trailer not available</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Movie Information Panel */}

          <div className="w-full min-w-0 bg-[#101B2D]/90 backdrop-blur-2xl border border-[#263957]/80 rounded-2xl p-5 sm:p-7 lg:p-9 shadow-2xl shadow-black/30 relative overflow-hidden">
            <div className="absolute -top-28 -right-28 w-64 h-64 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />

            <div className="absolute -bottom-28 -left-28 w-64 h-64 rounded-full bg-violet-600/10 blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Movie Type */}

              <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase">
                <Clapperboard size={15} />
                Feature Film
              </div>

              {/* Title and Tagline */}

              <div className="mt-5">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  {movie.title}
                </h1>

                {movie.tagline && (
                  <p className="text-gray-400 italic text-sm md:text-base mt-4 leading-6">
                    "{movie.tagline}"
                  </p>
                )}
              </div>

              {/* Rating */}

              <div className="flex flex-wrap items-center gap-3 mt-7">
                <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/25 px-4 py-2.5 rounded-xl">
                  {hasRating ? (
                    <>
                      <Star
                        size={19}
                        className="text-yellow-400"
                        fill="currentColor"
                      />

                      <span className="text-yellow-400 font-bold text-lg">
                        {movie.vote_average.toFixed(1)}
                      </span>

                      <span className="text-gray-400 text-xs">/ 10</span>
                    </>
                  ) : (
                    <span className="text-gray-300 text-sm font-semibold">
                      Unrated
                    </span>
                  )}
                </div>

                <span className="text-gray-400 text-xs">TMDB Rating</span>
              </div>

              {/* Metadata */}

              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-7 text-sm text-gray-300">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={16} className="text-cyan-400" />
                  {releaseYear}
                </span>

                <span className="inline-flex items-center gap-2">
                  <Clock3 size={16} className="text-cyan-400" />
                  {runtime}
                </span>

                <span className="inline-flex items-center gap-2">
                  <Users size={16} className="text-cyan-400" />
                  {movie.vote_count?.toLocaleString() || 0} votes
                </span>
              </div>

              {/* Genres */}

              {movie.genres?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-7">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-3 py-1.5 bg-[#14213A] border border-[#263957] text-gray-300 rounded-lg text-xs font-medium hover:border-blue-400/50 hover:text-cyan-300 transition"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Overview */}

              <div className="mt-8">
                <h2 className="text-white text-lg font-bold mb-3 flex items-center gap-2">
                  <Sparkles size={17} className="text-violet-400" />
                  Overview
                </h2>

                <p className="text-gray-300 text-sm md:text-base leading-7">
                  {movie.overview || "No movie description available."}
                </p>
              </div>

              {/* Director */}

              {director && (
                <div className="flex items-center gap-3 mt-7 p-3.5 rounded-xl bg-[#14213A]/80 border border-[#263957]">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-400/10 flex items-center justify-center shrink-0">
                    <UserRound size={19} className="text-cyan-400" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">
                      Director
                    </p>

                    <p className="text-sm font-semibold text-white mt-1">
                      {director.name}
                    </p>
                  </div>
                </div>
              )}

              {/* Actions */}

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 mt-8">
                {trailer && (
                  <button
                    type="button"
                    onClick={scrollToTrailer}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-cyan-500 hover:shadow-lg hover:shadow-blue-500/20 text-white text-sm font-bold transition duration-300"
                  >
                    <Play size={17} fill="currentColor" />
                    Watch Trailer
                  </button>
                )}

                <button
                  type="button"
                  onClick={toggleFavorite}
                  aria-pressed={isFavorite}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border transition duration-300 ${
                    isFavorite
                      ? "bg-red-500/10 border-red-500/40 text-red-400"
                      : "bg-[#14213A] border-[#263957] text-white hover:border-blue-400/50 hover:text-blue-300"
                  }`}
                >
                  <Heart
                    size={17}
                    fill={isFavorite ? "currentColor" : "none"}
                  />

                  {isFavorite ? "Remove Favorite" : "Add to Favorites"}
                </button>

                <button
                  type="button"
                  onClick={toggleWatched}
                  aria-pressed={isWatched}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border transition duration-300 ${
                    isWatched
                      ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-400"
                      : "bg-[#14213A] border-[#263957] text-white hover:border-cyan-400/50 hover:text-cyan-300"
                  }`}
                >
                  {isWatched ? <Eye size={17} /> : <EyeOff size={17} />}

                  {isWatched ? "Watched" : "I Watched This"}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================
            Where to Watch
        ====================================== */}

        <section className="mt-16">
          <div className="mb-7">
            <span className="text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase">
              Watch Your Way
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-white mt-2 flex items-center gap-3">
              <Play size={25} className="text-blue-400" />
              Where to Watch
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Find streaming, rental and purchase options for this movie.
            </p>
          </div>

          {/* Country Selector */}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 p-4 rounded-2xl bg-[#101B2D]/80 border border-[#263957]">
            <div>
              <h3 className="text-white text-sm font-bold">
                Select your country
              </h3>

              <p className="text-gray-400 text-xs mt-1">
                Availability depends on your region.
              </p>
            </div>

            <select
              value={selectedCountry}
              onChange={(event) => setSelectedCountry(event.target.value)}
              className="w-full sm:w-56 bg-[#14213A] border border-[#263957] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            >
              {countries.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                </option>
              ))}
            </select>
          </div>

          {/* Provider Loading */}

          {providersLoading ? (
            <div className="py-12 text-center bg-[#101B2D]/70 border border-[#263957] rounded-2xl">
              <div className="w-8 h-8 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin mx-auto mb-4" />

              <p className="text-gray-400 text-sm">
                Checking streaming availability...
              </p>
            </div>
          ) : availableProviderCategories.length > 0 ? (
            <div className="space-y-6">
              {availableProviderCategories.map((category) => (
                <div
                  key={category.key}
                  className="p-5 sm:p-6 rounded-2xl bg-[#101B2D]/80 border border-[#263957]/80"
                >
                  <h3 className="text-white font-bold text-base mb-5">
                    {category.title}
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {watchProviders[category.key].map((provider) => {
                      const providerUrl = getProviderUrl(
                        provider.provider_name,
                        watchProviders.link,
                        movie.title,
                      );

                      const CardWrapper = providerUrl ? "a" : "div";

                      return (
                        <CardWrapper
                          key={provider.provider_id}
                          {...(providerUrl
                            ? {
                                href: providerUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                              }
                            : {})}
                          title={
                            providerUrl
                              ? `Visit ${provider.provider_name}`
                              : `${provider.provider_name} - Link unavailable`
                          }
                          className={`group flex flex-col items-center gap-3 p-4 rounded-xl bg-[#14213A] border border-[#263957] transition-all duration-300 ${
                            providerUrl
                              ? "hover:border-blue-500/60 hover:bg-[#192B49] cursor-pointer"
                              : "opacity-75 cursor-default"
                          }`}
                        >
                          {provider.logo_path ? (
                            <img
                              src={`https://image.tmdb.org/t/p/w92${provider.logo_path}`}
                              alt={provider.provider_name}
                              loading="lazy"
                              className={`w-14 h-14 rounded-xl object-cover shadow-lg ${
                                providerUrl ? "group-hover:scale-105" : ""
                              } transition-transform`}
                            />
                          ) : (
                            <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center">
                              <Film size={25} className="text-blue-400" />
                            </div>
                          )}

                          <span className="text-gray-200 text-xs font-semibold text-center leading-5">
                            {provider.provider_name}
                          </span>

                          {providerUrl ? (
                            <span className="text-cyan-400 text-[10px] font-bold inline-flex items-center gap-1">
                              Visit
                              <ArrowLeft
                                size={11}
                                className="rotate-[135deg]"
                              />
                            </span>
                          ) : (
                            <span className="text-gray-500 text-[10px] font-semibold">
                              Link unavailable
                            </span>
                          )}
                        </CardWrapper>
                      );
                    })}
                  </div>
                </div>
              ))}

              <p className="text-gray-500 text-xs text-center">
                Streaming availability provided by JustWatch through TMDB.
                Availability and prices may change.
              </p>
            </div>
          ) : (
            <div className="py-12 px-5 text-center bg-[#101B2D]/70 border border-[#263957]/80 rounded-2xl">
              <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-400/10 flex items-center justify-center mx-auto mb-5">
                <Film size={32} className="text-blue-300/70" />
              </div>

              <h3 className="text-white font-bold text-lg">
                No providers available
              </h3>

              <p className="text-gray-400 text-sm mt-2 max-w-md mx-auto leading-6">
                We couldn't find streaming, rental or purchase options for this
                movie in the selected country.
              </p>

              <p className="text-gray-500 text-xs mt-4">
                Try selecting another country.
              </p>
            </div>
          )}
        </section>

        {/* ======================================
            Cast and Crew
        ====================================== */}

        {credits && (
          <section className="mt-20">
            <div className="mb-7">
              <span className="text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase">
                Behind the Movie
              </span>

              <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">
                Cast & Crew
              </h2>

              <p className="text-gray-400 text-sm mt-2">
                Meet the people who brought this movie to life.
              </p>
            </div>

            {cast.length > 0 ? (
              <div className="flex gap-4 overflow-x-auto pb-5 snap-x snap-mandatory">
                {cast.map((actor) => {
                  const isVoiceActor = /\bvoice\b/i.test(actor.character || "");

                  return (
                    <article
                      key={actor.credit_id || actor.id}
                      className="group min-w-[135px] sm:min-w-[155px] max-w-[155px] shrink-0 snap-start bg-[#101B2D] border border-[#263957]/80 rounded-xl overflow-hidden hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300"
                    >
                      <div className="aspect-[2/3] bg-[#14213A] overflow-hidden">
                        {actor.profile_path ? (
                          <img
                            src={`https://image.tmdb.org/t/p/w342${actor.profile_path}`}
                            alt={actor.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 bg-gradient-to-br from-[#14213A] to-[#101B2D]">
                            <UserRound
                              size={42}
                              strokeWidth={1.3}
                              className="text-blue-300/60"
                            />

                            <span className="text-sm font-bold mt-2 text-blue-200/70">
                              {getInitials(actor.name)}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-3">
                        <h3
                          className="text-white text-sm font-bold leading-5 line-clamp-2"
                          title={actor.name}
                        >
                          {actor.name}
                        </h3>

                        <p
                          className="text-gray-400 text-xs mt-2 line-clamp-2 leading-4"
                          title={actor.character}
                        >
                          {actor.character || "Character unknown"}
                        </p>

                        {isVoiceActor && (
                          <span className="inline-block mt-2 px-2 py-1 rounded-md bg-violet-500/10 border border-violet-400/15 text-violet-300 text-[10px] font-semibold">
                            Voice Actor
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">
                Cast information is currently unavailable.
              </p>
            )}
          </section>
        )}

        {/* ======================================
            Similar Movies
        ====================================== */}

        <section className="mt-20">
          <div className="mb-7">
            <span className="text-cyan-400 text-xs font-bold tracking-[0.2em] uppercase">
              Keep Exploring
            </span>

            <h2 className="text-2xl md:text-3xl font-bold text-white mt-2">
              Similar Movies
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Discover more movies you might enjoy.
            </p>
          </div>

          {similarLoading ? (
            <div className="py-12 text-center bg-[#101B2D]/60 border border-[#263957]/60 rounded-2xl">
              <div className="w-8 h-8 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin mx-auto mb-4" />

              <p className="text-gray-400 text-sm">Finding similar movies...</p>
            </div>
          ) : similarMovies.length > 0 ? (
            <div className="flex gap-5 overflow-x-auto overflow-y-hidden pb-8 pt-2 px-1 snap-x snap-mandatory scroll-smooth">
              {similarMovies.slice(0, 12).map((similar) => (
                <div key={similar.id} className="snap-start">
                  <SimilarMovieCard movie={similar} />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center bg-[#101B2D]/70 border border-[#263957]/80 rounded-2xl">
              <Film size={38} className="mx-auto text-blue-300/50 mb-4" />

              <p className="text-gray-400 text-sm">
                No similar movies are available for this movie.
              </p>

              <Link
                to="/"
                className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl bg-blue-600/10 border border-blue-500/20 text-sm font-semibold text-cyan-400 hover:bg-blue-600/20 transition"
              >
                <ArrowLeft size={15} />
                Explore Movies
              </Link>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};;;

export default MovieDetails;
