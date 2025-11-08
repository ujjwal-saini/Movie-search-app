function FavoritesPage({ fav, favMovie }) {
  return (
    <div className="movies-container">
      <div className="card">
        {fav.length > 0 ? (
          fav.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <img className="movieposter"
                src={
                  movie?.Poster && movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/150/cccccc/000000?text=No+Image"
                }
                alt={movie.Title}
                width="150"
              />
              <h3 className="movie-title">{movie.Title}</h3>
              <p className="movie-year">{movie.Year}</p>
              <button className="del-btn"onClick={() => favMovie(movie)} >
                Remove from Fav
              </button>
            </div>
          ))
        ) : (
          <p className="loading-text">No favourites added yet.</p>
        )}
      </div>
    </div>
  );
}

export default FavoritesPage;
