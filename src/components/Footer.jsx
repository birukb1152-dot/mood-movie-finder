import { Link, NavLink } from "react-router-dom";
import { Film, Heart, House, ExternalLink, Info } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinkStyle = ({ isActive }) =>
    `group inline-flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
      isActive ? "text-[#60A5FA]" : "text-[#94A3B8] hover:text-[#22D3EE]"
    }`;

  return (
    <footer className="relative w-full overflow-hidden border-t border-[#263957]/60 bg-[#090F1D]">
      {/* Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_15%_0%,rgba(37,99,235,0.12),transparent_45%),radial-gradient(ellipse_at_85%_100%,rgba(124,58,237,0.10),transparent_45%)]" />

      {/* Top Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <Link
              to="/"
              className="group flex items-center gap-3 text-[#F1F5F9] font-bold text-xl hover:text-[#60A5FA] transition-colors duration-300"
            >
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] shadow-lg shadow-blue-600/20 group-hover:shadow-blue-500/40 group-hover:-translate-y-0.5 transition-all duration-300">
                <Film size={20} className="text-white" />
              </span>

              <span className="tracking-tight">MoodFlix</span>
            </Link>

            <p className="text-sm text-[#94A3B8]">Find Your Movie Mood.</p>

            <p className="text-xs text-[#64748B]">Discover. Explore. Enjoy.</p>
          </div>

          {/* Navigation and Attribution */}
          <div className="flex flex-col items-center md:items-end gap-5">
            <nav className="flex items-center gap-7">
              <NavLink to="/" end className={navLinkStyle}>
                <House
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5"
                />
                Home
              </NavLink>

              <NavLink to="/favorites" className={navLinkStyle}>
                <Heart
                  size={15}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
                Favorites
              </NavLink>

              <NavLink to="/about" className={navLinkStyle}>
                <Info size={15} />
                About
              </NavLink>
            </nav>

            <p className="flex flex-wrap items-center justify-center md:justify-end gap-1.5 text-xs text-[#64748B]">
              Movie data provided by
              <a
                href="https://www.themoviedb.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#94A3B8] hover:text-[#60A5FA] transition-colors duration-300 underline-offset-4 hover:underline"
              >
                TMDb
                <ExternalLink size={11} />
              </a>
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-9 pt-6 border-t border-[#263957]/50 text-center">
          <p className="text-xs text-[#64748B]">
            © {currentYear} MoodFlix. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
