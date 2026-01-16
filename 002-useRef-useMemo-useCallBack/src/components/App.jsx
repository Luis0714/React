import "./App.css";

import { useMovies } from "../hooks/useMovies.jsx";

import { Button } from "./Button.jsx";
import { Movies } from "./Movies.jsx";




export default function App() {
  
  const { movies, isLoading, setSearch } = useMovies({ initialMovieSearch: "avengers" });

  const handleSummit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const jsonData = Object.fromEntries(formData);
    const { search } = jsonData;
    if(!search || search.trim() === "") return;
    setSearch(search);
  };

  return (
    <>
      <h1>Search Movies App</h1>

      <header className="formContainer">
        <form className="form" onSubmit={handleSummit}>
          <input
            name="search"
            className="input"
            type="text"
            placeholder="Search for movies..."
          />
          <Button className="button" type="submit" disabled={isLoading}>
            Search
          </Button>
        </form>
      </header>

      <main>
        <Movies movies={movies} isLoading={isLoading} />
      </main>
    </>
  );
}
