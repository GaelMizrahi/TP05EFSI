import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar/SearchBar";
import MovieList from "./components/MovieList/MovieList";
import MovieDetail from "./components/MovieDetail/MovieDetail";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import "./App.css";

function App() {
  const [busqueda, setBusqueda] = useState("");
  const [peliculas, setPeliculas] = useState([]);
  const [detalle, setDetalle] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [sinResultados, setSinResultados] = useState(false);

  const API_KEY = "31091a4a";

  useEffect(() => {
    if (busqueda === "") return;

    async function buscarPeliculas() {
      setCargando(true);
      setError("");
      setSinResultados(false);
      setDetalle(null);

      try {
        const respuesta = await axios.get(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${busqueda}`
        );

        if (respuesta.data.Response === "True") {
          setPeliculas(respuesta.data.Search);
        } else {
          setPeliculas([]);
          setSinResultados(true);
        }
      } catch (error) {
        setError("Ocurrió un error al buscar las películas.");
      } finally {
        setCargando(false);
      }
    }

    buscarPeliculas();
  }, [busqueda]);

  async function verDetalle(imdbID) {
    setCargando(true);
    setError("");

    try {
      const respuesta = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`
      );

      if (respuesta.data.Response === "True") {
        setDetalle(respuesta.data);
      } else {
        setError("No se pudo cargar el detalle.");
      }
    } catch (error) {
      setError("Ocurrió un error al cargar el detalle.");
    } finally {
      setCargando(false);
    }
  }

  function limpiarBusqueda() {
    setBusqueda("");
    setPeliculas([]);
    setDetalle(null);
    setError("");
    setSinResultados(false);
  }

  return (
    <div className="app">
      <h1>Buscador de películas</h1>

      <SearchBar onBuscar={setBusqueda} onLimpiar={limpiarBusqueda} />

      {cargando && <Loader />}
      {error && <ErrorMessage mensaje={error} />}
      {sinResultados && <p className="mensaje">No hubo coincidencias.</p>}

      {detalle && <MovieDetail pelicula={detalle} />}

      {!detalle && (
        <MovieList peliculas={peliculas} onSeleccionar={verDetalle} />
      )}
    </div>
  );
}

export default App;