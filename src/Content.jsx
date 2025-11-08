import { useState, useEffect } from "react";

function Content({ fav, favMovie, search }) {
  const [movieAll, setMovieAll] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);

  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const fetchMovies = async (query, page = 1) => {
    const searchTerm = query && query.trim() !== "" ? query : "avengers"; // Default movie
setLoading(true);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=df863afd&s=${searchTerm}&page=${page}`
      );
      const result = await res.json();

      if (result.Response === "True") {
        setMovieAll(result.Search);
        setTotalResults(Number(result.totalResults)); // Save total number of results
      } else {
        setMovieAll([]);
        setTotalResults(0);
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
    }  finally {
    setLoading(false); // Stop loader
  }
  };

  useEffect(() => {
    fetchMovies(search, currentPage);
  }, [search, currentPage]);

  useEffect(() => {
    if (!search || search.trim() === "") {
      setFilteredMovies(movieAll);
    } else {
      const searchResult = movieAll.filter((movie) =>
        movie.Title.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredMovies(searchResult);
    }
  }, [search, movieAll]);

useEffect(() => {
  window.scrollTo(0, 0);
}, [currentPage]);

  return (
    <div className="movies-container">
      <div className="card">
        { loading ? (
      <div className="spinner"></div>
          ):
        filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => {
            fav.find((item) => item.imdbID === movie.imdbID);
            return (
              <div key={movie.imdbID} className="movie-card">
                <img className="movieposter" src={movie.Poster} alt={movie.Title} width="150" />
                <h3 className="movie-title">{movie.Title}</h3>
                <p className="movie-year">{movie.Year}</p>
                <button
                  className="del-btn"
                  onClick={() => favMovie(movie)}
                >
                  {fav.some((item) => item.imdbID === movie.imdbID)
                    ? "❤️ Remove Fav"
                    : "🤍 Add Fav"}
                </button>
              </div>
            );
          })
        ) : (
          <p className="loading-text">Loading movies...</p>
        )}
      
      </div>
      <div className="pagination">
        <button
          className="page-btn"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          ⬅ 
        </button>

        <span className="page-info">
          Page {currentPage} of {Math.ceil(totalResults / 10)}
        </span>

        <button
          className="page-btn"
          disabled={currentPage >= Math.ceil(totalResults / 10)}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
           ➡
        </button>
      </div>
    </div>
  );
}

export default Content;