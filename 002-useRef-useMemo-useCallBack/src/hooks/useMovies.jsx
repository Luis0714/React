import { useState, useEffect } from "react";
import { getMovies } from "../services/moviesService.js";



export function useMovies({ initialMovieSearch }) {

  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState(initialMovieSearch);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getMovies(search).then((movies) => setMovies(movies));
    setIsLoading(false);
  }, [search]);

  return { movies,  isLoading, setSearch };
}