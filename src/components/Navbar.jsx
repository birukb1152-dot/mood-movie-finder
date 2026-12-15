import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  House,
  Heart,
  Eye,
  Search,
  Clapperboard,
  ChevronDown,
  Sparkles,
  Info,
} from "lucide-react";

import SearchOverlay from "./SearchOverlay";
import { moods } from "./MoodSelector";
import { useMood } from "../context/MoodContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Independent mood dropdown states.
  const [isDesktopMoodOpen, setIsDesktopMoodOpen] = useState(false);
  const [isMobileMoodOpen, setIsMobileMoodOpen] = useState(false);

  const desktopMoodRef = useRef(null);
  const mobileMoodRef = useRef(null);

  const navigate = useNavigate();
  const { selectedMood, setSelectedMood } = useMood();

  const closeMenu = () => setIsOpen(false);
  const closeSearch = () => setIsSearchOpen(false);

  const closeMoodDropdowns = () => {
    setIsDesktopMoodOpen(false);
    setIsMobileMoodOpen(false);
  };

  // Detect page scrolling.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mood dropdowns when clicking outside or pressing Escape.
  useEffect(() => {
    if (!isDesktopMoodOpen && !isMobileMoodOpen && !isOpen) return;

    const handleOutsideClick = (event) => {
      const clickedDesktopMood = desktopMoodRef.current?.contains(event.target);

      const clickedMobileMood = mobileMoodRef.current?.contains(event.target);

      if (!clickedDesktopMood) {
        setIsDesktopMoodOpen(false);
      }

      if (!clickedMobileMood) {
        setIsMobileMoodOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMoodDropdowns();
        closeMenu();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isDesktopMoodOpen, isMobileMoodOpen, isOpen]);

  // Navigate to homepage.
  const goHome = () => {
    closeMenu();
    closeMoodDropdowns();
    navigate("/");
  };

  // Open global movie search.
  const goToSearch = () => {
    closeMenu();
    closeMoodDropdowns();
    setIsSearchOpen(true);
  };

  // Select a mood and navigate to discovery.
  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    closeMoodDropdowns();
    closeMenu();
    navigate("/");
  };

  // Navigation links shared by desktop and mobile.
  const navItems = [
    { name: "Home", path: "/", icon: House, end: true },
    { name: "Favorites", path: "/favorites", icon: Heart },
    { name: "Watched", path: "/watched", icon: Eye },
    { name: "About", path: "/about", icon: Info },
  ];

  const SelectedMoodIcon = selectedMood?.icon || Clapperboard;

  const desktopLinkStyle = ({ isActive }) =>
    `relative flex items-center gap-2 px-4 lg:px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 group ${
      isActive
        ? "text-white bg-gradient-to-r from-blue-600/25 via-blue-500/15 to-cyan-500/10 shadow-[inset_0_0_18px_rgba(59,130,246,0.10)]"
        : "text-gray-400 hover:text-white hover:bg-white/[0.055]"
    }`;

  const mobileLinkStyle = ({ isActive }) =>
    `relative flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 border ${
      isActive
        ? "bg-gradient-to-r from-blue-500/20 to-cyan-500/10 text-blue-300 border-blue-400/20 shadow-[inset_0_0_15px_rgba(59,130,246,0.06)]"
        : "text-gray-300 border-transparent hover:bg-white/[0.06] hover:text-white"
    }`;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 px-3 sm:px-5 transition-all duration-500 ${
          isScrolled ? "pt-1" : "pt-2"
        }`}
      >
        <div className="relative max-w-[1440px] mx-auto">
          {/* Main Navbar */}
          <div
            className={`relative flex items-center justify-between min-h-[70px] px-4 sm:px-6 lg:px-7 rounded-[22px] border overflow-visible transition-all duration-500 ${
              isScrolled
                ? "bg-[#090F1D]/90 border-[#3B82F6]/20 backdrop-blur-2xl shadow-[0_15px_55px_rgba(0,0,0,0.55)]"
                : "bg-[#090F1D]/65 border-white/[0.10] backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
            }`}
          >
            {/* Decorative top highlight */}
            <div className="absolute top-0 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent pointer-events-none" />

            {/* Brand */}
            <button
              onClick={goHome}
              type="button"
              aria-label="Go to homepage"
              className="relative flex items-center gap-3 group shrink-0"
            >
              <span className="relative flex items-center justify-center">
                <span className="absolute inset-0 rounded-[15px] bg-blue-500/40 blur-lg opacity-50 group-hover:opacity-90 transition-opacity duration-300" />

                <span className="relative w-11 h-11 rounded-[14px] bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 flex items-center justify-center border border-white/20 shadow-[0_5px_22px_rgba(59,130,246,0.35)] group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
                  <Clapperboard
                    size={23}
                    strokeWidth={2.2}
                    className="text-white"
                  />
                </span>
              </span>

              <span className="flex flex-col items-start leading-none">
                <span className="text-[22px] sm:text-[25px] font-black tracking-[-1.2px] bg-gradient-to-r from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent">
                  MoodFlix
                </span>

                <span className="hidden sm:block mt-1.5 text-[8px] font-bold tracking-[2.5px] text-gray-500 uppercase">
                  Cinema meets mood
                </span>
              </span>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-1 p-1.5 rounded-2xl bg-[#101B2D]/75 border border-[#263957]/70 shadow-inner">
                {navItems.map(({ name, path, icon: Icon, end }) => (
                  <NavLink
                    key={name}
                    to={path}
                    end={end}
                    className={desktopLinkStyle}
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span className="absolute inset-x-3 -top-1 h-[2px] rounded-full bg-gradient-to-r from-blue-400 to-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
                        )}

                        <Icon
                          size={17}
                          strokeWidth={isActive ? 2.3 : 1.9}
                          className={`transition-all duration-300 ${
                            isActive
                              ? "text-cyan-300"
                              : "text-gray-500 group-hover:text-blue-300"
                          }`}
                        />

                        <span>{name}</span>

                        {isActive && (
                          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-300 shadow-[0_0_7px_rgba(103,232,249,0.9)]" />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Desktop Mood Selector */}
              <div ref={desktopMoodRef} className="hidden md:block relative">
                <button
                  type="button"
                  onClick={() => {
                    setIsDesktopMoodOpen((prev) => !prev);
                    setIsMobileMoodOpen(false);
                  }}
                  aria-expanded={isDesktopMoodOpen}
                  aria-haspopup="true"
                  aria-controls="desktop-mood-dropdown"
                  className={`flex items-center gap-2.5 px-3.5 lg:px-4 py-3 rounded-xl border text-sm font-semibold transition-all duration-300 group ${
                    isDesktopMoodOpen || selectedMood
                      ? "bg-gradient-to-r from-blue-500/20 to-indigo-500/15 border-blue-400/30 text-blue-200 shadow-[0_0_22px_rgba(59,130,246,0.10)]"
                      : "bg-white/[0.035] border-white/[0.08] text-gray-300 hover:bg-blue-500/10 hover:border-blue-400/25 hover:text-white"
                  }`}
                >
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-500/15 text-blue-300 group-hover:bg-blue-500/25 transition-colors">
                    <SelectedMoodIcon size={16} />
                  </span>

                  <span className="max-w-[105px] truncate">
                    {selectedMood?.name || "Choose Mood"}
                  </span>

                  <ChevronDown
                    size={15}
                    className={`text-gray-500 transition-transform duration-300 ${
                      isDesktopMoodOpen ? "rotate-180 text-blue-300" : ""
                    }`}
                  />
                </button>

                {/* Desktop Mood Dropdown */}
                <div
                  id="desktop-mood-dropdown"
                  aria-hidden={!isDesktopMoodOpen}
                  className={`absolute top-[70px] right-0 w-[285px] p-4 rounded-2xl border border-[#3B82F6]/20 bg-[#101B2D]/95 backdrop-blur-2xl shadow-[0_20px_65px_rgba(0,0,0,0.65)] transition-all duration-200 origin-top-right ${
                    isDesktopMoodOpen
                      ? "opacity-100 visible scale-100 translate-y-0"
                      : "opacity-0 invisible scale-95 -translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="flex items-center gap-2 px-2 mb-3">
                    <Sparkles size={15} className="text-cyan-400" />
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400">
                      Discover by mood
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {moods.map((mood) => {
                      const Icon = mood.icon;
                      const isSelected = selectedMood?.name === mood.name;

                      return (
                        <button
                          key={mood.name}
                          type="button"
                          onClick={() => handleMoodSelect(mood)}
                          aria-pressed={isSelected}
                          tabIndex={isDesktopMoodOpen ? 0 : -1}
                          className={`flex items-center gap-2.5 px-3 py-3 rounded-xl text-sm font-medium border transition-all duration-200 ${
                            isSelected
                              ? "bg-gradient-to-r from-blue-500/20 to-cyan-500/10 text-cyan-200 border-blue-400/25 shadow-[0_0_15px_rgba(59,130,246,0.08)]"
                              : "text-gray-300 border-transparent hover:bg-white/[0.06] hover:border-white/[0.07] hover:text-white"
                          }`}
                        >
                          <Icon
                            size={16}
                            className={
                              isSelected ? "text-cyan-300" : "text-gray-500"
                            }
                          />
                          {mood.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Desktop Search */}
              <button
                type="button"
                onClick={goToSearch}
                aria-label="Open movie search"
                className="hidden md:flex relative w-11 h-11 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.035] text-gray-300 hover:text-white hover:bg-blue-500/15 hover:border-blue-400/30 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)] transition-all duration-300 group"
              >
                <Search
                  size={19}
                  className="group-hover:scale-110 group-hover:text-cyan-300 transition-all duration-300"
                />
              </button>

              {/* Mobile Search */}
              <button
                type="button"
                onClick={goToSearch}
                aria-label="Open movie search"
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-gray-300 hover:text-cyan-300 hover:bg-blue-500/10 transition-all duration-300"
              >
                <Search size={19} />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => {
                  setIsOpen((prev) => !prev);
                  closeMoodDropdowns();
                }}
                type="button"
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-gray-300 hover:text-white hover:bg-blue-500/15 hover:border-blue-400/20 transition-all duration-300"
              >
                <span className="transition-transform duration-300">
                  {isOpen ? <X size={21} /> : <Menu size={21} />}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div
            id="mobile-navigation"
            aria-hidden={!isOpen}
            inert={!isOpen}
            className={`md:hidden absolute top-[78px] left-0 w-full overflow-hidden rounded-2xl border border-[#3B82F6]/20 bg-[#090F1D]/[0.97] backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.65)] transition-all duration-300 ease-in-out ${
              isOpen
                ? "max-h-[80vh] opacity-100 visible overflow-y-auto"
                : "max-h-0 opacity-0 invisible pointer-events-none"
            }`}
          >
            <div className="p-3 sm:p-4 flex flex-col gap-2">
              {/* Mobile Links */}
              <div className="flex items-center gap-2 px-2 py-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                  Navigation
                </span>
              </div>

              {navItems.map(({ name, path, icon: Icon, end }) => (
                <NavLink
                  key={name}
                  to={path}
                  end={end}
                  onClick={() => {
                    closeMenu();
                    closeMoodDropdowns();
                  }}
                  className={mobileLinkStyle}
                >
                  <Icon size={19} />
                  {name}
                </NavLink>
              ))}

              {/* Mobile Mood Selector */}
              <div
                ref={mobileMoodRef}
                className="mt-2 rounded-xl border border-white/[0.08] bg-white/[0.025] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setIsMobileMoodOpen((prev) => !prev)}
                  aria-expanded={isMobileMoodOpen}
                  aria-controls="mobile-mood-dropdown"
                  className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-sm font-semibold text-gray-200 hover:bg-white/[0.04] transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center text-blue-300">
                      <SelectedMoodIcon size={18} />
                    </span>

                    <span className="text-left">
                      <span className="block text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">
                        Your current mood
                      </span>
                      {selectedMood?.name || "Choose Mood"}
                    </span>
                  </span>

                  <ChevronDown
                    size={17}
                    className={`text-gray-400 transition-transform duration-300 ${
                      isMobileMoodOpen ? "rotate-180 text-cyan-300" : ""
                    }`}
                  />
                </button>

                {isMobileMoodOpen && (
                  <div
                    id="mobile-mood-dropdown"
                    className="grid grid-cols-2 gap-2 p-3 border-t border-white/[0.07]"
                  >
                    {moods.map((mood) => {
                      const Icon = mood.icon;
                      const isSelected = selectedMood?.name === mood.name;

                      return (
                        <button
                          key={mood.name}
                          type="button"
                          onClick={() => handleMoodSelect(mood)}
                          aria-pressed={isSelected}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium border transition-all duration-200 ${
                            isSelected
                              ? "bg-blue-500/15 text-cyan-300 border-blue-400/20"
                              : "text-gray-300 border-transparent hover:bg-white/[0.06] hover:text-white"
                          }`}
                        >
                          <Icon size={16} />
                          {mood.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Mobile Search */}
              <button
                type="button"
                onClick={goToSearch}
                className="mt-1 flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold text-gray-200 bg-gradient-to-r from-blue-500/15 to-indigo-500/10 border border-blue-400/15 hover:border-blue-400/30 hover:text-cyan-300 transition-all duration-300"
              >
                <Search size={19} className="text-blue-300" />
                Search Movies
                <span className="ml-auto text-[10px] text-gray-500 uppercase tracking-wider">
                  Explore
                </span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Global Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={closeSearch} />
    </>
  );
};

export default Navbar;
