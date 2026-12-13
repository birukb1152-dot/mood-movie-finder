import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Play,
  Star,
  CalendarDays,
  Info,
  ChevronLeft,
  ChevronRight,
  X,
  Film,
} from "lucide-react";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";
const AUTO_SLIDE_INTERVAL = 6000;
const TRANSITION_DURATION = 850;

const HeroSection = ({ movies = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showTrailer, setShowTrailer] = useState(false);

  const [displayedBackdrop, setDisplayedBackdrop] = useState(null);
  const [previousBackdrop, setPreviousBackdrop] = useState(null);
  const [backgroundVisible, setBackgroundVisible] = useState(true);
  const [contentVisible, setContentVisible] = useState(true);

  const displayedBackdropRef = useRef(null);

  const featuredMovies = movies.filter(Boolean);

  useEffect(() => {
    setActiveIndex(0);
    setShowTrailer(false);
  }, [featuredMovies.length]);

  const movie = featuredMovies[activeIndex] || featuredMovies[0];

  const backdropUrl = movie?.backdrop_path
    ? `${IMAGE_BASE_URL}original${movie.backdrop_path}`
    : null;

  // Cinematic background crossfade
  useEffect(() => {
    if (backdropUrl === displayedBackdropRef.current) return;

    const previous = displayedBackdropRef.current;

    setPreviousBackdrop(previous);
    setDisplayedBackdrop(backdropUrl);
    displayedBackdropRef.current = backdropUrl;

    setBackgroundVisible(false);

    const frame = requestAnimationFrame(() => {
      setBackgroundVisible(true);
    });

    const timeout = setTimeout(() => {
      setPreviousBackdrop(null);
    }, TRANSITION_DURATION);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [backdropUrl]);

  // Fade movie content between slides
  useEffect(() => {
    setContentVisible(false);

    const frame = requestAnimationFrame(() => {
      setContentVisible(true);
    });

    return () => cancelAnimationFrame(frame);
  }, [activeIndex]);

  // Automatic carousel
  useEffect(() => {
    if (featuredMovies.length <= 1 || showTrailer) return;

    const interval = setInterval(() => {
      setActiveIndex((previous) => (previous + 1) % featuredMovies.length);
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(interval);
  }, [featuredMovies.length, showTrailer]);

  // Close trailer with Escape
  useEffect(() => {
    if (!showTrailer) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowTrailer(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [showTrailer]);

  if (featuredMovies.length === 0) return null;

  const { id, title, overview, vote_average, release_date, trailer } = movie;

  const releaseYear = release_date
    ? new Date(release_date).getFullYear()
    : "Coming Soon";

  const trailerUrl = trailer?.key
    ? `https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1&mute=0&controls=1&rel=0&playsinline=1`
    : null;

  const goToPrevious = () => {
    setActiveIndex(
      (previous) =>
        (previous - 1 + featuredMovies.length) % featuredMovies.length,
    );
  };

  const goToNext = () => {
    setActiveIndex((previous) => (previous + 1) % featuredMovies.length);
  };

  const selectMovie = (index) => {
    setActiveIndex(index);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#080D18]">
      {/* Progress Bar Animation */}
      <style>
        {`
          @keyframes heroProgress {
            from {
              transform: scaleX(0);
            }
            to {
              transform: scaleX(1);
            }
          }
        `}
      </style>

      {/* Cinematic Background */}
      <div className="absolute inset-0 overflow-hidden">
        {previousBackdrop && (
          <img
            src={previousBackdrop}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{
              opacity: backgroundVisible ? 0 : 1,
              transition: `opacity ${TRANSITION_DURATION}ms ease-in-out`,
            }}
          />
        )}

        {displayedBackdrop ? (
          <img
            src={displayedBackdrop}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{
              opacity: backgroundVisible ? 1 : 0,
              transition: `opacity ${TRANSITION_DURATION}ms ease-in-out`,
            }}
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-[#080D1A] via-[#102B55] to-[#31205F]" />

            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(37,99,235,0.35),transparent_50%),radial-gradient(ellipse_at_80%_70%,rgba(124,58,237,0.30),transparent_50%)]" />

            <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/25 to-transparent" />
          </>
        )}
      </div>

      {/* Cinematic Gradient Overlays */}

      {/* Midnight Cinema Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080D1A]/95 via-[#080D1A]/65 to-[#080D1A]/20" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#080D1A] via-[#080D1A]/30 to-[#080D1A]/10" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_35%,rgba(37,99,235,0.22),transparent_45%),radial-gradient(ellipse_at_85%_65%,rgba(124,58,237,0.18),transparent_45%)]" />

      <div className="absolute inset-0 bg-black/10" />

      {/* Hero Content */}
      <div className="relative z-10 min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20">
          <div
            className="max-w-2xl transition-all duration-700 ease-in-out"
            style={{
              opacity: contentVisible ? 1 : 0,
              transform: contentVisible ? "translateY(0)" : "translateY(18px)",
            }}
          >
            {/* Featured Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 text-xs font-bold tracking-[0.2em] mb-6 backdrop-blur-md">
              <Film size={14} />
              MOODFLIX ORIGINAL DISCOVERY
            </div>

            {/* Movie Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight drop-shadow-2xl">
              {title}
            </h1>

            {/* Movie Information */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-6 text-sm text-gray-200">
              <span className="flex items-center gap-1.5 text-yellow-400 font-bold">
                <Star size={17} fill="currentColor" />
                {vote_average ? vote_average.toFixed(1) : "Unrated"}
              </span>

              <span className="flex items-center gap-1.5">
                <CalendarDays size={16} />
                {releaseYear}
              </span>

              <span className="px-2.5 py-1 rounded-md border border-white/30 bg-white/10 text-xs font-semibold backdrop-blur-sm">
                FEATURED
              </span>
            </div>

            {/* Movie Overview */}
            <p className="max-w-xl text-sm sm:text-base text-gray-200 leading-relaxed mt-6 line-clamp-4 drop-shadow-lg">
              {overview || "Discover this movie on MoodFlix."}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-8">
              {trailerUrl && (
                <button
                  type="button"
                  onClick={() => setShowTrailer(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-600/30 hover:scale-105 transition-all duration-300"
                >
                  <Play size={18} fill="currentColor" />
                  Watch Trailer
                </button>
              )}

              <Link
                to={`/movie/${id}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm backdrop-blur-md transition-all duration-300"
              >
                <Info size={18} />
                More Details
              </Link>
            </div>
          </div>

          {/* Carousel Navigation */}
          {featuredMovies.length > 1 && (
            <div className="flex items-center justify-between mt-12 max-w-2xl">
              {/* Slide Indicators */}
              <div className="flex items-center gap-2">
                {featuredMovies.map((featuredMovie, index) => (
                  <button
                    key={featuredMovie.id}
                    type="button"
                    onClick={() => selectMovie(index)}
                    aria-label={`Show ${featuredMovie.title}`}
                    aria-current={activeIndex === index ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-9 bg-blue-500"
                        : "w-3 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>

              {/* Previous / Next */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous featured movie"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all"
                >
                  <ChevronLeft size={21} />
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next featured movie"
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transition-all"
                >
                  <ChevronRight size={21} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Six-Second Progress Indicator */}
      {featuredMovies.length > 1 && (
        <div
          className="absolute bottom-0 left-0 z-20 w-full h-1 bg-white/10 overflow-hidden"
          role="progressbar"
          aria-label="Carousel progress"
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            key={`${activeIndex}-${showTrailer ? "paused" : "running"}`}
            className="h-full w-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]"
            style={{
              transform: "scaleX(0)",
              transformOrigin: "left",
              animation: `heroProgress ${AUTO_SLIDE_INTERVAL}ms linear forwards`,
              animationPlayState: showTrailer ? "paused" : "running",
            }}
          />
        </div>
      )}

      {/* Trailer Modal */}
      {showTrailer && trailerUrl && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowTrailer(false)}
        >
          <div
            className="w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="text-white text-lg sm:text-xl font-bold line-clamp-1">
                {title} - Official Trailer
              </h2>

              <button
                type="button"
                onClick={() => setShowTrailer(false)}
                aria-label="Close trailer"
                className="shrink-0 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              >
                <X size={22} />
              </button>
            </div>

            <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 bg-black shadow-2xl">
              <iframe
                src={trailerUrl}
                title={`${title} official trailer`}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
