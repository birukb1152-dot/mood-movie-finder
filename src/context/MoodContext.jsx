import { createContext, useContext, useState } from "react";

const MoodContext = createContext(null);

export const MoodProvider = ({ children }) => {
  const [selectedMood, setSelectedMood] = useState(null);

  return (
    <MoodContext.Provider
      value={{
        selectedMood,
        setSelectedMood,
      }}
    >
      {children}
    </MoodContext.Provider>
  );
};

export const useMood = () => {
  const context = useContext(MoodContext);

  if (!context) {
    throw new Error("useMood must be used inside a MoodProvider");
  }

  return context;
};
