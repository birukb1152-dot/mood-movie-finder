import {
  Clapperboard,
  Heart,
  Search,
  PlayCircle,
  Bookmark,
  Eye,
  Sparkles,
  Film,
  Code2,
  Database,
  Monitor,
  ArrowRight,
  Github,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const features = [
  {
    icon: Sparkles,
    title: "Discover by Mood",
    description:
      "Choose how you feel and explore movies that match your mood, from happy and romantic to thrilling and adventurous.",
  },
  {
    icon: Search,
    title: "Smart Movie Search",
    description:
      "Search for movies and explore detailed information to help you decide what to watch next.",
  },
  {
    icon: PlayCircle,
    title: "Watch Trailers",
    description:
      "Explore available movie trailers and get a preview before adding a film to your watchlist.",
  },
  {
    icon: Heart,
    title: "Save Favorites",
    description:
      "Keep the movies you love in one place so you can easily find them again.",
  },
  {
    icon: Eye,
    title: "Track Watched Movies",
    description:
      "Keep track of movies you've already watched and organize your personal movie experience.",
  },
  {
    icon: Bookmark,
    title: "Explore Recommendations",
    description:
      "Discover similar movies and find more films related to the ones you already enjoy.",
  },
];

const technologies = [
  {
    icon: Code2,
    name: "React",
    description: "Interactive user interface",
  },
  {
    icon: Monitor,
    name: "Vite",
    description: "Fast development and builds",
  },
  {
    icon: Sparkles,
    name: "Tailwind CSS",
    description: "Modern responsive styling",
  },
  {
    icon: Database,
    name: "TMDB API",
    description: "Movie information and data",
  },
];

const About = () => {
  useEffect(() => {
    document.title = "About MoodFlix | Discover Movies That Match Your Mood";

    const description =
      "Learn about MoodFlix, a movie discovery platform for exploring films by mood, finding trailers, and saving your favorite movies.";

    let metaDescription = document.querySelector('meta[name="description"]');

    const previousDescription = metaDescription?.getAttribute("content");

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.name = "description";
      document.head.appendChild(metaDescription);
    }

    metaDescription.setAttribute("content", description);

    return () => {
      document.title = "MoodFlix - Discover Movies That Match Your Mood";

      if (previousDescription !== null && previousDescription !== undefined) {
        metaDescription.setAttribute("content", previousDescription);
      } else {
        metaDescription.remove();
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#080D1A] text-white">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-blue-600/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-[850px] -right-40 w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Hero */}
        <section className="relative flex flex-col items-center text-center pt-20 sm:pt-28 pb-24 sm:pb-32">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/20 bg-blue-500/10 text-blue-300 text-xs sm:text-sm font-semibold mb-7">
            <Sparkles size={15} />
            ABOUT MOODFLIX
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 rounded-[30px] bg-blue-500/30 blur-2xl" />
            <div className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-[25px] bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 border border-white/20 shadow-[0_15px_50px_rgba(59,130,246,0.3)]">
              <Clapperboard size={42} strokeWidth={1.8} />
            </div>
          </div>

          <h1 className="max-w-4xl text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[1.1]">
            Cinema Meets{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">
              Your Mood.
            </span>
          </h1>

          <p className="max-w-2xl mt-7 text-base sm:text-lg text-gray-400 leading-8">
            MoodFlix helps you discover movies that match how you feel. Explore
            films, watch trailers, find similar movies, and build your own
            collection of favorites.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mt-10">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg shadow-blue-600/20 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              Explore Movies
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/favorites"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 font-semibold hover:bg-white/[0.08] hover:text-white transition-all duration-300"
            >
              <Heart size={17} />
              My Favorites
            </Link>
          </div>
        </section>

        {/* Our Story */}
        <section className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-16 sm:py-20 border-t border-white/[0.07]">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400 uppercase">
              Our Story
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-black leading-tight">
              Finding the right movie should feel effortless.
            </h2>

            <p className="mt-6 text-gray-400 leading-8">
              Sometimes you know exactly what you want to watch. Other times,
              you only know how you feel. That is where MoodFlix comes in.
            </p>

            <p className="mt-4 text-gray-400 leading-8">
              MoodFlix brings movie discovery and mood-based exploration
              together in one place. Instead of endlessly searching, you can
              explore movies based on your mood, discover new stories, and keep
              track of the films you love.
            </p>

            <p className="mt-4 text-gray-400 leading-8">
              Our goal is simple: make discovering your next favorite movie
              easier, more enjoyable, and more personal.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-3xl rounded-full" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#15233B] via-[#101B2D] to-[#17132D] p-8 sm:p-12 shadow-2xl">
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative flex flex-col items-center text-center py-8">
                <Film size={55} className="text-cyan-300 mb-6" />

                <p className="text-2xl sm:text-3xl font-black leading-snug">
                  Every mood has
                  <span className="block text-cyan-300">a movie.</span>
                </p>

                <p className="mt-5 text-sm text-gray-400">
                  Discover. Explore. Enjoy.
                </p>

                <div className="flex items-center gap-3 mt-8">
                  <span className="w-10 h-1 rounded-full bg-blue-500" />
                  <span className="w-5 h-1 rounded-full bg-cyan-400" />
                  <span className="w-10 h-1 rounded-full bg-violet-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 border-t border-white/[0.07]">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400 uppercase">
              What You Can Do
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-black">
              Your movie discovery experience
            </h2>

            <p className="mt-5 text-gray-400 leading-7">
              Everything you need to explore movies, organize your favorites,
              and discover something new.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group relative p-7 rounded-2xl border border-white/[0.08] bg-[#101B2D]/70 hover:bg-[#14223A] hover:border-blue-400/25 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-400/15 text-cyan-300 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={22} />
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-white">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {feature.description}
                  </p>

                  <span className="absolute top-5 right-6 text-xs font-bold text-gray-700">
                    0{index + 1}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Technology */}
        <section className="py-20 border-t border-white/[0.07]">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold tracking-[0.2em] text-cyan-400 uppercase">
              Under The Hood
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl font-black">
              Built with modern technology
            </h2>

            <p className="mt-5 text-gray-400 leading-7">
              MoodFlix combines modern frontend technologies with movie data
              from TMDB to deliver its discovery experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {technologies.map((technology) => {
              const Icon = technology.icon;

              return (
                <div
                  key={technology.name}
                  className="flex items-center gap-4 p-5 rounded-2xl border border-white/[0.08] bg-[#101B2D]/70"
                >
                  <div className="flex items-center justify-center w-12 h-12 shrink-0 rounded-xl bg-blue-500/10 text-blue-300">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="font-bold text-white">{technology.name}</h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {technology.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-gray-500 leading-6">
            Movie data and images are provided by{" "}
            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-cyan-300 underline underline-offset-4"
            >
              The Movie Database (TMDB)
            </a>
            .
          </p>
        </section>

        {/* Closing CTA */}
        <section className="py-20">
          <div className="relative overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#13284A] via-[#101B35] to-[#21163D] px-6 py-14 sm:px-12 sm:py-16 text-center">
            <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-blue-500/15 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-purple-500/15 blur-3xl" />

            <div className="relative">
              <Sparkles size={32} className="mx-auto text-cyan-300" />

              <h2 className="mt-6 text-3xl sm:text-4xl font-black">
                Ready to find your next favorite movie?
              </h2>

              <p className="max-w-xl mx-auto mt-5 text-gray-400 leading-7">
                Your next great movie discovery is just a mood away. Start
                exploring with MoodFlix.
              </p>

              <Link
                to="/"
                className="inline-flex items-center gap-2 mt-8 px-7 py-3.5 rounded-xl bg-white text-[#101827] font-bold hover:bg-cyan-100 hover:-translate-y-1 transition-all duration-300"
              >
                Start Discovering
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
