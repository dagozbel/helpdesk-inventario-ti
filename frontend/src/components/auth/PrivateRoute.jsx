import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * Componente guardia de rutas privadas.
 * Redirige al login si no hay sesion activa.
 * Redirige a /no-autorizado si el rol no esta en la lista permitida.
 *
 * @param {string[]} rolesPermitidos - Roles que pueden acceder a la ruta.
 */
const PrivateRoute = ({ children, rolesPermitidos }) => {
  const { usuario, cargando } = useAuth();

  if (cargando) return <div className="loading">Verificando sesion...</div>;

  if (!usuario) return <Navigate to="/login" replace />;

  if (rolesPermitidos && !rolesPermitidos.includes(usuario.rol)) {
    return <Navigate to="/no-autorizado" replace />;
  }

  return children;
};

export default PrivateRoute;
