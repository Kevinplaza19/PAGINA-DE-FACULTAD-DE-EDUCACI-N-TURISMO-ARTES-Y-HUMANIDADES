import pool from '../db.js';

export const obtenerPublicaciones = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM publicaciones ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const crearPublicacion = async (req, res) => {
  const { contenido } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO publicaciones (contenido) VALUES ($1) RETURNING *',
      [contenido]
    );
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
