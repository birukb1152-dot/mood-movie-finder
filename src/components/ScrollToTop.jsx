import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      title="Back to top"
      className="
        fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50
        flex h-12 w-12 items-center justify-center
        rounded-2xl
        border border-blue-400/30
        bg-gradient-to-br from-[#2563EB] to-[#7C3AED]
        text-cyan-100
        shadow-lg shadow-blue-600/25
        transition-all duration-300 ease-out
        hover:-translate-y-1.5 hover:scale-105
        hover:shadow-xl hover:shadow-blue-500/40
        active:scale-95
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-cyan-400
        focus-visible:ring-offset-2
        focus-visible:ring-offset-[#080D1A]
      "
    >
      <ArrowUp
        size={22}
        strokeWidth={2.5}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-y-0.5"
      />
    </button>
  );
};

export default ScrollToTop;
