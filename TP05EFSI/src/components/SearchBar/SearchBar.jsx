import { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onBuscar, onLimpiar }) {
  const [texto, setTexto] = useState("");

  function manejarSubmit(e) {
    e.preventDefault();

    if (texto.trim() === "") return;

    onBuscar(texto);
  }

  function limpiar() {
    setTexto("");
    onLimpiar();
  }

  return (
    <form className="search-bar" onSubmit={manejarSubmit}>
      <input
        type="text"
        placeholder="Buscar película o serie..."
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
      />

      <button type="submit">Buscar</button>
      <button type="button" onClick={limpiar}>
        Limpiar
      </button>
    </form>
  );
}

export default SearchBar;