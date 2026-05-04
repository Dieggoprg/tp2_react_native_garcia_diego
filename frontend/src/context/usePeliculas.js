import { useContext } from 'react';
import { PeliculasContext } from './PeliculasContext.js';

export const usePeliculas = () => useContext(PeliculasContext);
