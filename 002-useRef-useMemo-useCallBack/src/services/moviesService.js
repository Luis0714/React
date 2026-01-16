import { CONFIG } from "../utils/config.js";

const URL = `${CONFIG.API_URL}/?apikey=${CONFIG.API_KEY}`;

export const getMovies = async (search) => {
  const response = await fetch(`${URL}&s=${search}`);
  const data = await response.json();
  return data.Search ? mappedMovies(data.Search) : [];
};

const mappedMovies = (movies) =>
  movies?.map((movie) => ({
    id: movie.imdbID,
    title: movie.Title,
    year: movie.Year,
    poster: movie.Poster,
  }));
