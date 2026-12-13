import { LoaderCircle, Film } from "lucide-react";

const Loader = ({ message = "Loading movies..." }) => {
  return (
    <div
      className="relative flex flex-col items-center justify-center gap-5 py-12"
      role="status"
      aria-live="polite"
    >
      {/* Ambient Glow */}
      <div className="absolute w-32 h-32 rounded-full bg-blue-600/10 blur-3xl" />

      {/* Spinner */}
      <div className="relative flex items-center justify-center">
        <div className="absolute w-20 h-20 rounded-full bg-gradient-to-br from-blue-500/15 to-violet-500/15 blur-xl" />

        <div className="relative w-16 h-16 rounded-2xl bg-[#101B2D] border border-[#263957] flex items-center justify-center shadow-lg shadow-blue-500/10">
          <LoaderCircle
            size={36}
            strokeWidth={2.5}
            className="animate-spin text-cyan-400"
            aria-hidden="true"
          />

          <Film
            size={13}
            className="absolute text-violet-400"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Loading Message */}
      <div className="relative flex flex-col items-center gap-2">
        <p className="text-sm font-semibold text-[#F1F5F9]">{message}</p>

        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse [animation-delay:200ms]" />
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse [animation-delay:400ms]" />
        </div>
      </div>

      <span className="sr-only">Please wait</span>
    </div>
  );
};

export default Loader;
