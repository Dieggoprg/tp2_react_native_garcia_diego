const GENEROS = {
  Action: "Acción",
  Comedy: "Comedia",
  Drama: "Drama",
  Horror: "Terror",
  "Sci-Fi": "Ciencia Ficción",
  Romance: "Romance",
};

function PeliculaItem({ pelicula, onEditar, onEliminar }) {
  return (
    <div className="pelicula-item">
      <div className="pelicula-info">

        <h3 className="pelicula-titulo">{pelicula.title}</h3>

        <span className="pelicula-genero">
          {GENEROS[pelicula.gender] || pelicula.gender}
        </span>

        {pelicula.año && (
          <span className="pelicula-anio"> {pelicula.año}</span>
        )}

        <p className="pelicula-descripcion">{pelicula.description}</p>
      </div>

      <div className="pelicula-acciones">

        <button
          className="btn btn-edit"
          onClick={() => onEditar(pelicula)}
        >
           Editar
        </button>

        <button
          className="btn btn-delete"
          onClick={() => onEliminar(pelicula.id)}
        >
           Eliminar
        </button>
      </div>
    </div>
  );
}

export default PeliculaItem;