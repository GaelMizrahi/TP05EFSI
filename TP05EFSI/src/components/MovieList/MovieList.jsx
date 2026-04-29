import MovieCard from "../MovieCard/MovieCard";
import "./MovieList.css";

function MovieList({ peliculas, onSeleccionar }) {
  return (
    <div className="movie-list">
      {peliculas.map((pelicula) => (
        <MovieCard
          key={pelicula.imdbID}
          pelicula={pelicula}
          onSeleccionar={onSeleccionar}
        />
      ))}
    </div>
  );
}

export default MovieList;