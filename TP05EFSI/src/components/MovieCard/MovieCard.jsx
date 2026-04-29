import "./MovieCard.css";

function MovieCard({ pelicula, onSeleccionar }) {
  const poster =
    pelicula.Poster !== "N/A"
      ? pelicula.Poster
      : "https://via.placeholder.com/300x450?text=Sin+poster";

  return (
    <div className="movie-card" onClick={() => onSeleccionar(pelicula.imdbID)}>
      <img src={poster} alt={pelicula.Title} />

      <h3>{pelicula.Title || "Título no disponible"}</h3>
      <p>Año: {pelicula.Year || "No disponible"}</p>
      <p>Tipo: {pelicula.Type || "No disponible"}</p>
    </div>
  );
}

export default MovieCard;