import { Link } from 'react-router-dom';

export default function Navbar({ tipoUsuario }) {
  return (
    <nav className="navbar navbar-dark bg-dark fixed-top">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Carrera de Pedagogía</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasDarkNavbar">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="offcanvas offcanvas-end text-bg-dark" id="offcanvasDarkNavbar">
          <div className="offcanvas-header">
            <h5 className="offcanvas-title">Menú</h5>
            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas"></button>
          </div>
          <div className="offcanvas-body">
            <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">

              {tipoUsuario === 'docente' && (
                <>
                  <li><Link className="nav-link text-white" to="/publicacion">Subir nueva publicación</Link></li>
                  <li><Link className="nav-link text-white" to="/malla">Malla curricular</Link></li>
                  <li><Link className="nav-link text-white" to="/vision">Visión</Link></li>
                  <li><Link className="nav-link text-white" to="/mision">Misión</Link></li>
                  <li><Link className="nav-link text-white" to="/planta">Planta docente</Link></li>
                </>
              )}

              {tipoUsuario === 'estudiante' && (
                <>
                  <li><Link className="nav-link text-white" to="/malla">Malla curricular</Link></li>
                  <li><Link className="nav-link text-white" to="/vision">Visión</Link></li>
                  <li><Link className="nav-link text-white" to="/mision">Misión</Link></li>
                  <li><Link className="nav-link text-white" to="/planta">Planta docente</Link></li>
                </>
              )}

              {!tipoUsuario && (
                <li><span className="nav-link text-white">Inicia sesión para ver el menú</span></li>
              )}

              {(tipoUsuario === 'docente' || tipoUsuario === 'estudiante') && (
                <li><Link className="nav-link text-danger" to="/">Cerrar sesión</Link></li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
}
