import "./MovieDetail.css";

function MovieDetail({ pelicula }) {
  const poster =
    pelicula.Poster !== "N/A"
      ? pelicula.Poster
      : "https://via.placeholder.com/300x450?text=Sin+poster";

  return (
    <div className="movie-detail">
      <img src={poster} alt={pelicula.Title} />

      <div>
        <h2>{pelicula.Title || "Título no disponible"}</h2>
        <p><strong>Año:</strong> {pelicula.Year || "No disponible"}</p>
        <p><strong>Género:</strong> {pelicula.Genre || "No disponible"}</p>
        <p><strong>Director:</strong> {pelicula.Director || "No disponible"}</p>
        <p><strong>Actores:</strong> {pelicula.Actors || "No disponible"}</p>
        <p><strong>Sinopsis:</strong> {pelicula.Plot || "No disponible"}</p>
        <p><strong>Duración:</strong> {pelicula.Runtime || "No disponible"}</p>
        <p><strong>Idioma:</strong> {pelicula.Language || "No disponible"}</p>
        <p><strong>País:</strong> {pelicula.Country || "No disponible"}</p>
        <p><strong>Puntaje IMDb:</strong> {pelicula.imdbRating || "No disponible"}</p>
      </div>
    </div>
  );
}

export default MovieDetail;