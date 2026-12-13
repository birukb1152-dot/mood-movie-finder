const PROVIDER_LINKS = {
  netflix: "https://www.netflix.com/",
  "amazon video": "https://www.primevideo.com/",
  "amazon prime video": "https://www.primevideo.com/",
  "prime video": "https://www.primevideo.com/",
  "disney plus": "https://www.disneyplus.com/",
  "disney+": "https://www.disneyplus.com/",
  "apple tv": "https://tv.apple.com/",
  hulu: "https://www.hulu.com/",
  max: "https://www.max.com/",
  "paramount plus": "https://www.paramountplus.com/",
  "paramount+": "https://www.paramountplus.com/",
  peacock: "https://www.peacocktv.com/",
  crunchyroll: "https://www.crunchyroll.com/",
  "fandango at home": "https://athome.fandango.com/",
  fandango: "https://athome.fandango.com/",
  vudu: "https://athome.fandango.com/",
  "google play movies": "https://play.google.com/store/movies",
};

export const getProviderUrl = (providerName, fallbackUrl, movieTitle = "") => {
  if (!providerName) return null;

  const normalizedName = providerName.trim().toLowerCase();

  if (normalizedName === "youtube") {
    return movieTitle
      ? `https://www.youtube.com/results?search_query=${encodeURIComponent(movieTitle)}`
      : "https://www.youtube.com/";
  }

  return PROVIDER_LINKS[normalizedName] || null;
};
