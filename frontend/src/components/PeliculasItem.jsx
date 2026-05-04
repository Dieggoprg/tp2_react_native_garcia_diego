import { memo } from "react";

const GENEROS = {
  Action: "Acción",
  Comedy: "Comedia",
  Drama: "Drama",
  Horror: "Terror",
  "Sci-Fi": "Ciencia Ficción",
  Romance: "Romance",
};

function PeliculaItem({ pelicula, onEditar, onEliminar }) {
  const handleEliminar = () => {
    if (window.confirm(`¿Seguro que querés eliminar ${pelicula.title}?`)) {
      onEliminar(pelicula.id);
    }
  };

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
          onClick={handleEliminar}
          >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default memo(PeliculaItem);