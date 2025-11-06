import express from 'express';
import { obtenerPublicaciones, crearPublicacion } from '../controllers/publicacionesController.js';

const router = express.Router();

router.get('/', obtenerPublicaciones);
router.post('/', crearPublicacion);

export default router;
