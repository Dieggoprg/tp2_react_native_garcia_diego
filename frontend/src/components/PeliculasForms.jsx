import { useState, useEffect } from "react";

function PeliculaForm({ onSubmit, peliculaEditando, onCancelarEdicion }) {

  const [form, setForm] = useState({
    title: "",
    description: "",
    gender: "",
    año: "",
  });

  useEffect(() => {
    if (peliculaEditando) {
      setForm({
        title: peliculaEditando.title,
        description: peliculaEditando.description,
        gender: peliculaEditando.gender,
        año: peliculaEditando.año || "",
      });
    } else {
      setForm({ title: "", description: "", gender: "", año: "" });
    }
  }, [peliculaEditando]); // se ejecuta cuando cambia peliculaEditando

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // Validación básica en el frontend
    if (!form.title || !form.description || !form.gender) {
      alert("Título, descripción y género son obligatorios");
      return;
    }

    onSubmit(form); // Mando los datos al padre (App.jsx)

    // Si estamos en modo creación, limpiamos el form
    if (!peliculaEditando) {
      setForm({ title: "", description: "", gender: "", año: "" });
    }
  };

  return (
    <div className="form-container">
      <h2>{peliculaEditando ? "Editar Película" : "Nueva Película"}</h2>

      <form onSubmit={handleSubmit} className="pelicula-form">

        <div className="form-group">
          <label>Título *</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Ej: Inception"
          />
        </div>

        <div className="form-group">
          <label>Descripción *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Breve descripción de la película..."
            rows={3}
          />
        </div>

        <div className="form-group">
          <label>Género *</label>
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="">-- Seleccioná un género --</option>
            <option value="Action">Acción</option>
            <option value="Comedy">Comedia</option>
            <option value="Drama">Drama</option>
            <option value="Horror">Terror</option>
            <option value="Sci-Fi">Ciencia Ficción</option>
            <option value="Romance">Romance</option>
          </select>
        </div>

        <div className="form-group">
          <label>Año</label>
          <input
            type="number"
            name="año"
            value={form.año}
            onChange={handleChange}
            placeholder="Ej: 2010"
            min="1900"
            max="2026"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {peliculaEditando ? "Guardar Cambios" : "Agregar Película"}
          </button>

          {peliculaEditando && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelarEdicion}
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default PeliculaForm;