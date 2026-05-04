import { useReducer } from 'react';
import { PeliculasContext } from './PeliculasContext.js';

// 1. Crear el contexto a través de un archivo separado

// 2. Definir el Reducer con las acciones mínimas
const peliculasReducer = (state, action) => {
  switch (action.type) {
    case 'SET_PELICULAS':
      return { ...state, items: action.payload };
    case 'ADD_PELICULA':
      return { ...state, items: [...state.items, action.payload] };
    case 'DELETE_PELICULA':
      return { ...state, items: state.items.filter(p => p.id !== action.payload) };
    case 'UPDATE_PELICULA':
      return {
        ...state,
        items: state.items.map(p => p.id === action.payload.id ? action.payload : p)
      };
    default:
      return state;
  }
};

// 3. Provider que envolverá la App
export const PeliculasProvider = ({ children }) => {
  const [state, dispatch] = useReducer(peliculasReducer, { items: [] });

  return (
    <PeliculasContext.Provider value={{ state, dispatch }}>
      {children}
    </PeliculasContext.Provider>
  );
};