import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Watched from "./pages/Watched";
import MovieDetails from "./pages/MovieDetails";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import About from "./pages/About";

import { MoodProvider } from "./context/MoodContext";
import { DiscoveryProvider } from "./context/DiscoveryContext";

const App = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <DiscoveryProvider>
      <MoodProvider>
        <div className="relative flex min-h-screen w-full min-w-0 flex-col overflow-x-hidden bg-[#080D1A]">
          <Navbar />

          <main className={`flex-1 ${isHomePage ? "" : "pt-20"}`}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/watched" element={<Watched />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>

          <Footer />

          <ScrollToTop />
        </div>
      </MoodProvider>
    </DiscoveryProvider>
  );
};

export default App;
