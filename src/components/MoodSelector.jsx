import {
  Smile,
  Frown,
  Flame,
  Coffee,
  Heart,
  Ghost,
  Clapperboard,
} from "lucide-react";

export const moods = [
  { name: "Happy", icon: Smile, genre: 35 },
  { name: "Sad", icon: Frown, genre: 18 },
  { name: "Hype", icon: Flame, genre: 28 },
  { name: "Chill", icon: Coffee, genre: 12 },
  { name: "Romantic", icon: Heart, genre: 10749 },
  { name: "Horror", icon: Ghost, genre: 27 },
  { name: "Animation", icon: Clapperboard, genre: 16 },
];

const MoodSelector = ({ selectedMood, setSelectedMood }) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
      {moods.map((mood) => {
        const Icon = mood.icon;
        const isSelected = selectedMood?.name === mood.name;

        return (
          <button
            key={mood.name}
            type="button"
            onClick={() => setSelectedMood(mood)}
            aria-pressed={isSelected}
            className={`group relative px-4 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 border overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
              isSelected
                ? "bg-gradient-to-r from-[#2563EB] to-[#7C3AED] border-[#60A5FA]/70 text-white shadow-lg shadow-blue-600/30"
                : "bg-[#101B2D] border-[#263957] text-[#94A3B8] hover:bg-[#14213A] hover:border-[#3B82F6]/70 hover:text-[#F1F5F9] hover:shadow-md hover:shadow-blue-500/10"
            }`}
          >
            <Icon
              size={17}
              strokeWidth={2}
              className={`transition-colors duration-300 ${
                isSelected
                  ? "text-white"
                  : "text-[#60A5FA] group-hover:text-[#22D3EE]"
              }`}
            />

            <span>{mood.name}</span>

            {isSelected && (
              <span className="absolute inset-0 rounded-full bg-white/5 pointer-events-none" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default MoodSelector;
