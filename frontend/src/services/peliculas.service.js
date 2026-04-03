const BASE_URL = 'http://localhost:4000/api';

export const getPeliculas = async () => {
    const res = await fetch(`${BASE_URL}/peliculas`);
    return res.json();
}

export const createPelicula = async (pelicula) => {
    const res = await fetch(`${BASE_URL}/peliculas`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json' 
        },
        body: JSON.stringify(pelicula) 
    });
    return res.json();
}

export const updatePelicula = async (id, pelicula) => {
    const res = await fetch(`${BASE_URL}/peliculas/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(pelicula)
    });
    return res.json();
}

export const deletePelicula = async (id) => {
    const res = await fetch(`${BASE_URL}/peliculas/${id}`, {
        method: 'DELETE'
    });
    return res.json();
}
