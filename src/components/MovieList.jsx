import { memo } from "react";
import MovieCard from "./MovieCard";

const MovieList = ({ movies = [] }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5 lg:gap-6 mt-7">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

MovieList.displayName = "MovieList";

export default memo(MovieList);
