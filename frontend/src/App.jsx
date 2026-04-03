import { useState, useEffect } from "react";
import PeliculaList from "./components/PeliculasList";
import PeliculaForm from "./components/PeliculasForms";
import SearchBar from "./components/SearchBar";
import {
  getPeliculas,
  createPelicula,
  updatePelicula,
  deletePelicula,
} from "./services/peliculas.service";
import "./App.css";

function App() {
  const [peliculas, setPeliculas] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");

  const [peliculaEditando, setPeliculaEditando] = useState(null);

 
  useEffect(() => {
    fetchPeliculas();
  }, []);

  const fetchPeliculas = async () => {
    setLoading(true);   
    setError(null);     
    try {
      const data = await getPeliculas(); // Llamo al service
      setPeliculas(data.peliculas);      // Guardo en el estado
    } catch (err) {
      setError("Error al cargar las películas. ¿Está corriendo el backend?");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (datosPelicula) => {
    try {
      await createPelicula(datosPelicula); // Llamo al service con los datos
      fetchPeliculas(); // Recargo la lista para mostrar la nueva película
    } catch (err) {
      setError("Error al crear la película.");
    }
  };

  const handleUpdate = async (id, datosPelicula) => {
    try {
      await updatePelicula(id, datosPelicula);
      setPeliculaEditando(null); // Salgo del modo edición
      fetchPeliculas();          // Recargo la lista
    } catch (err) {
      setError("Error al actualizar la película.");
    }
  };

  const handleDelete = async (id) => {
    // Pido confirmación antes de eliminar
    if (!window.confirm("¿Seguro que querés eliminar esta película?")) return;
    try {
      await deletePelicula(id);
      fetchPeliculas(); // Recargo la lista
    } catch (err) {
      setError("Error al eliminar la película.");
    }
  };

  const peliculasFiltradas = peliculas.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1>Mis Películas FAVs</h1>
        <p className="subtitle">Gestioná tu colección de películas favoritas</p>
      </header>

      <main className="app-main">
        <PeliculaForm
          onSubmit={peliculaEditando
            ? (datos) => handleUpdate(peliculaEditando.id, datos)
            : handleCreate
          }
          peliculaEditando={peliculaEditando}
          onCancelarEdicion={() => setPeliculaEditando(null)}
        />

        <SearchBar value={search} onChange={setSearch} />

        {loading && <p className="estado-msg loading">⏳ Cargando películas...</p>}
        {error && <p className="estado-msg error"> {error}</p>}

        {!loading && (
          <PeliculaList
            peliculas={peliculasFiltradas}
            onEditar={setPeliculaEditando}
            onEliminar={handleDelete}
          />
        )}
      </main>
    </div>
  );
}

export default App;