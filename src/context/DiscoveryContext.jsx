import { createContext, useContext, useState } from "react";

const DiscoveryContext = createContext(null);

export const DiscoveryProvider = ({ children }) => {
  const [query, setQuery] = useState("");
  const [rating, setRating] = useState("0");
  const [releaseYear, setReleaseYear] = useState("all");
  const [sortBy, setSortBy] = useState("popularity.desc");

  return (
    <DiscoveryContext.Provider
      value={{
        query,
        setQuery,
        rating,
        setRating,
        releaseYear,
        setReleaseYear,
        sortBy,
        setSortBy,
      }}
    >
      {children}
    </DiscoveryContext.Provider>
  );
};

export const useDiscovery = () => {
  const context = useContext(DiscoveryContext);

  if (!context) {
    throw new Error("useDiscovery must be used inside a DiscoveryProvider");
  }

  return context;
};
