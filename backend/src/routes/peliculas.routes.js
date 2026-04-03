import {getPeliculas,createPelicula, deletePelicula, updatePelicula, getPeliculaById } from '../controllers/peliculas.controller.js';
import { Router } from 'express';

const router = Router();

router.get('/peliculas', getPeliculas);
router.post('/peliculas', createPelicula);
router.get('/peliculas/:id', getPeliculaById);
router.put('/peliculas/:id', updatePelicula);
router.delete('/peliculas/:id', deletePelicula);
export default router;