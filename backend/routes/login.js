import express from 'express';
import pool from '../db.js';

const router = express.Router();

router.post('/', async (req, res) => {
  const { usuario, password, tipo } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM usuarios WHERE usuario = $1 AND password = $2 AND tipo_usuario = $3',
      [usuario, password, tipo]
    );

    if (result.rows.length > 0) {
      res.json({ success: true, mensaje: 'Inicio de sesión correcto', usuario: result.rows[0] });
    } else {
      res.status(401).json({ success: false, mensaje: 'Credenciales incorrectas' });
    }
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ success: false, mensaje: 'Error del servidor' });
  }
});

export default router;
