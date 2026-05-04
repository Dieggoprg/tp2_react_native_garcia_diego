import PeliculaItem from "./PeliculasItem";

function PeliculaList({ peliculas, onEditar, onEliminar }) {
  if (!peliculas || peliculas.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay películas para mostrar.</p>
        <p>¡Agregá una usando el formulario de arriba!</p>
      </div>
    );
  }

  return (
    <div className="pelicula-list">
      {peliculas.map((pelicula) => (
        <PeliculaItem
          key={pelicula.id}
          pelicula={pelicula}
          onEditar={onEditar}
          onEliminar={onEliminar}
        />
      ))}
    </div>
  );
}

export default PeliculaList;