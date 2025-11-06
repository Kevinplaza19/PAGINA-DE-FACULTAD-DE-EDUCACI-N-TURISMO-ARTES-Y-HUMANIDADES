import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';

export default function Login({ onLogin }) {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [tipo, setTipo] = useState('estudiante');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post('http://localhost:3001/api/login', {
        usuario,
        password,
        tipo
      });

      if (res.data.success) {
        onLogin(tipo); // Llama a función para redirigir según el tipo de usuario
        navigate(tipo === 'docente' ? '/publicacion' : '/malla');
      } else {
        setError(res.data.mensaje);
      }
    } catch (err) {
      setError('Error al iniciar sesión');
    }
  };

  return (
    <div className="container mt-4">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Usuario" className="form-control mb-2"
          value={usuario} onChange={(e) => setUsuario(e.target.value)} required />
        <input type="password" placeholder="Contraseña" className="form-control mb-2"
          value={password} onChange={(e) => setPassword(e.target.value)} required />
        <select className="form-control mb-2" value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="estudiante">Estudiante</option>
          <option value="docente">Docente</option>
        </select>
        <button className="btn btn-primary">Ingresar</button>
        {error && <div className="alert alert-danger mt-2">{error}</div>}
      </form>
    </div>
  );
}
