import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

// 1. Crear el contexto
export const AuthContext = createContext(null);

// 2. Proveedor del contexto
export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario]   = useState(null);
  const [cargando, setCargando] = useState(true); // verifica sesion al iniciar

  // Al montar: recuperar usuario si hay token guardado
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authService.getMe()
        .then(setUsuario)
        .catch(() => localStorage.removeItem('token'))
        .finally(() => setCargando(false));
    } else {
      setCargando(false);
    }
  }, []);

  const iniciarSesion = async (credenciales) => {
    const { token, usuario: user } = await authService.login(credenciales);
    localStorage.setItem('token', token);
    setUsuario(user);
    return user;
  };

  const cerrarSesion = () => {
    localStorage.removeItem('token');
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, cargando, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Hook personalizado para consumir el contexto
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
};
