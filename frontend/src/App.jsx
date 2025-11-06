import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import  Login from "./pages/login";
import  Malla  from "./pages/malla";
import  Mision from "./pages/mision";
import  Planta from "./pages/planta";
import  Publicacion from "./pages/publicacion";
import  Vision from "./pages/vision";
import  Navbar from "./components/navbar";

export default function App() {
  const [tipoUsuario, setTipoUsuario] = useState(null);

  const handleLogin = (tipo) => {
    setTipoUsuario(tipo);
  }

  return (
    <Router>
      {tipoUsuario && <Navbar />} {/* Solo mostrar navbar si hay sesión */}
      <div className="container mt-5 pt-4">
        <Routes>
          <Route path="/" element={<Login setTipoUsuario={setTipoUsuario} />} />
          <Route path="/publicacion" element={tipoUsuario === 'docente' ? <Publicacion/> : <p>No autorizado</p>} />
          <Route path="/malla" element={<Malla />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/mision" element={<Mision />} />
          <Route path="/planta" element={<Planta />} />
        </Routes>
      </div>
    </Router>
  )
}
