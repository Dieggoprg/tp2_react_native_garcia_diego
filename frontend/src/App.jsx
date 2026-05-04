import { useCallback, useEffect, useMemo, useState } from "react";
import { usePeliculas } from "./context/usePeliculas.js";
import { getPeliculas, createPelicula, updatePelicula, deletePelicula } from "./services/peliculas.service";
import PeliculaForm from "./components/PeliculasForms";
import PeliculaList from "./components/PeliculasList";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const { state, dispatch } = usePeliculas();
  const [search, setSearch] = useState("");
  const [peliculaEditando, setPeliculaEditando] = useState(null);

  useEffect(() => {
    const cargarPeliculas = async () => {
      try {
        const data = await getPeliculas();
        dispatch({ type: 'SET_PELICULAS', payload: data.peliculas });
      } catch (error) {
        console.error("Error al cargar películas:", error);
      }
    };

    cargarPeliculas();
  }, [dispatch]);

  const handleCreate = useCallback(async (datos) => {
    try {
      const nueva = await createPelicula(datos);
      dispatch({ type: 'ADD_PELICULA', payload: nueva });
    } catch (error) {
      console.error("Error al crear película:", error);
    }
  }, [dispatch]);

  const handleUpdate = useCallback(async (id, datos) => {
    try {
      const actualizada = await updatePelicula(id, datos);
      dispatch({ type: 'UPDATE_PELICULA', payload: actualizada });
      setPeliculaEditando(null);
    } catch (error) {
      console.error("Error al actualizar película:", error);
    }
  }, [dispatch]);

  const handleDelete = useCallback(async (id) => {
    try {
      await deletePelicula(id);
      dispatch({ type: 'DELETE_PELICULA', payload: id });
    } catch (error) {
      console.error("Error al eliminar película:", error);
    }
  }, [dispatch]);

  const peliculasFiltradas = useMemo(
    () => state.items.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    ),
    [state.items, search]
  );

  return (
    <div className="app">
      <PeliculaForm
        key={peliculaEditando ? peliculaEditando.id : "new"}
        onSubmit={peliculaEditando ? (d) => handleUpdate(peliculaEditando.id, d) : handleCreate}
        peliculaEditando={peliculaEditando}
        onCancelarEdicion={() => setPeliculaEditando(null)}
      />
      <SearchBar value={search} onChange={setSearch} />
      <PeliculaList
        peliculas={peliculasFiltradas}
        onEditar={setPeliculaEditando}
        onEliminar={handleDelete}
      />
    </div>
  );
}

export default App;