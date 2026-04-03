import {PeliculaModel} from '../models/peliculas.model.js'; 

// Controlador para obtener todas las películas
export const getPeliculas = async (req, res) => {
    try {   
        res.status(200).json({ peliculas: await PeliculaModel.findAll() });
    }
    catch (error) {
        console.error("Error al obtener las películas:", error);
        res.status(500).json({ error: "Error al obtener las películas" });
    }
}

// Controlador para crear una nueva película
export const createPelicula = async (req, res) => {
    const {title, description, gender, año} = req.body;

    if (!title || !description || !gender) {
        return res.status(400).json({ error: "Los campos title, description y gender son obligatorios" });
    }

    try {
        const newPelicula = await PeliculaModel.create({title, description, gender, año});
        res.status(201).json({ pelicula: newPelicula });
    }
    catch (error) {
        console.error("Error al crear la película:", error);
        res.status(500).json({ error: "Error al crear la película" });
    }
}

// Controlador para obtener una película por ID
export const getPeliculaById = async (req, res) => {
    const { id } = req.params;

    try {
        const pelicula = await PeliculaModel.findByPk(id);
        if (!pelicula) {
            return res.status(404).json({ error: "Película no encontrada" });
        }
        res.status(200).json({ pelicula });
    } catch (error) {
        console.error("Error al obtener la película:", error);
        res.status(500).json({ error: "Error al obtener la película" });
    }
};

// Controlador para actualizar una película por ID
export const updatePelicula = async (req, res) => {
    const { id } = req.params;
    const { title, description, gender, año } = req.body;

    try {
        const pelicula = await PeliculaModel.findByPk(id);
        if (!pelicula) {
            return res.status(404).json({ error: "Película no encontrada" });
        }
        pelicula.title = title || pelicula.title;
        pelicula.description = description || pelicula.description;
        pelicula.gender = gender || pelicula.gender;
        pelicula.año = año || pelicula.año;
        await pelicula.save();
        res.status(200).json({ pelicula });
    }
    catch (error) {
        console.error("Error al actualizar la película:", error);
        res.status(500).json({ error: "Error al actualizar la película" });
    }
};

// Controlador para eliminar una película por ID
export const deletePelicula = async (req, res) => {
    const { id } = req.params;
    try {
        const pelicula = await PeliculaModel.findByPk(id);
        if (!pelicula) {
            return res.status(404).json({ error: "Película no encontrada" });
        }
        await pelicula.destroy();
        res.status(200).json({ message: "Película eliminada correctamente" });
    }
    catch (error) {
        console.error("Error al eliminar la película:", error);
        res.status(500).json({ error: "Error al eliminar la película" });
    }
};


