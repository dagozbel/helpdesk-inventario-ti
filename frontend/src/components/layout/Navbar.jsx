import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { usuario, cerrarSesion } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    cerrarSesion();
    navigate('/login');
  };

  const ROL_LABEL = {
    usuario_final: 'Usuario',
    tecnico:       'Tecnico TI',
    admin_ti:      'Administrador TI',
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">🛠</span>
        <span>Mesa de Ayuda TI</span>
      </div>

      <div className="navbar-links">
        <NavLink
          to="/mis-tickets"
          className={({ isActive }) => isActive ? 'nav-link activo' : 'nav-link'}
        >
          Mis Tickets
        </NavLink>

        {(usuario?.rol === 'admin_ti' || usuario?.rol === 'tecnico') && (
          <NavLink
            to="/panel-ti"
            className={({ isActive }) => isActive ? 'nav-link activo' : 'nav-link'}
          >
            Panel TI
          </NavLink>
        )}

        {usuario?.rol === 'admin_ti' && (
          <NavLink
            to="/inventario"
            className={({ isActive }) => isActive ? 'nav-link activo' : 'nav-link'}
          >
            Inventario
          </NavLink>
        )}
      </div>

      <div className="navbar-user">
        <span className="usuario-info">
          {usuario?.nombre} &bull; {ROL_LABEL[usuario?.rol]}
        </span>
        <button className="btn btn-outline" onClick={handleLogout}>
          Cerrar sesion
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
