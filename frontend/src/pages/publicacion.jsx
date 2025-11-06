import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Publicacion() {
  const [contenido, setContenido] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [publicaciones, setPublicaciones] = useState([]);

  // Cargar publicaciones al iniciar
  useEffect(() => {
    cargarPublicaciones();
  }, []);

  const cargarPublicaciones = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/publicaciones');
      setPublicaciones(response.data);
    } catch (error) {
      console.error('Error al obtener publicaciones', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/api/publicaciones', { contenido });
      setMensaje('Publicación enviada correctamente');
      setContenido('');
      cargarPublicaciones(); // Recargar publicaciones
    } catch (error) {
      setMensaje('Error al enviar publicación');
    }
  };

  return (
    <div className="container mt-4">
      <h2>Subir nueva publicación</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <textarea
            className="form-control"
            rows="3"
            value={contenido}
            onChange={(e) => setContenido(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Publicar</button>
      </form>
      {mensaje && <div className="alert alert-info mt-3">{mensaje}</div>}

      <hr />
      <h2>Publicaciones recientes</h2>
      <ul className="list-group">
        {publicaciones.map((publi) => (
          <li key={publi.id} className="list-group-item">
            {publi.contenido}
          </li>
        ))}
      </ul>
    </div>
  );
}
