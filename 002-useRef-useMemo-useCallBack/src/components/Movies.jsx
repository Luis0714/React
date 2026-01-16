import "./Movies.css";

import { NotElements } from "./NotElements";
import { CardMovie } from "./CardMovie";
import { Loading } from "./Loading";

export function Movies({ movies, isLoading }) {
  const hasMovies = movies?.length > 0;
  const showMovies = !isLoading && hasMovies;
  return (
    <>
      {isLoading ? (
        <Loading />
      ) : showMovies ? (
        <ul className="moviesGrid">
          {movies.map((movie) => (
            <li className="moviesItem" key={movie.id}>
              <CardMovie
                title={movie.title}
                year={movie.year}
                poster={movie.poster}
              />
            </li>
          ))}
        </ul>
      ) : (
        !isLoading && <NotElements name="películas" />
      )}
    </>
  );
}
