import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TicketProvider } from './context/TicketContext';

import PrivateRoute from './components/auth/PrivateRoute';
import Navbar       from './components/layout/Navbar';

import Login      from './pages/Login';
import MisTickets from './pages/MisTickets';
import Inventario from './pages/Inventario';

// Layout que envuelve las paginas protegidas con la barra de navegacion
const AppLayout = () => (
  <>
    <Navbar />
    <main className="main-content">
      <Outlet />
    </main>
  </>
);

// Pagina de acceso no autorizado
const NoAutorizado = () => (
  <div className="page-container">
    <h1>Acceso no autorizado</h1>
    <p>No tienes permisos para ver esta pagina.</p>
  </div>
);

const App = () => (
  <AuthProvider>
    <TicketProvider>
      <BrowserRouter>
        <Routes>
          {/* Ruta publica */}
          <Route path="/login" element={<Login />} />
          <Route path="/no-autorizado" element={<NoAutorizado />} />

          {/* Rutas protegidas con layout */}
          <Route element={<AppLayout />}>

            {/* Todos los roles autenticados */}
            <Route
              path="/mis-tickets"
              element={
                <PrivateRoute rolesPermitidos={['usuario_final', 'tecnico', 'admin_ti']}>
                  <MisTickets />
                </PrivateRoute>
              }
            />

            {/* Solo admin_ti */}
            <Route
              path="/inventario"
              element={
                <PrivateRoute rolesPermitidos={['admin_ti']}>
                  <Inventario />
                </PrivateRoute>
              }
            />

          </Route>

          {/* Redireccion raiz */}
          <Route path="/" element={<Navigate to="/mis-tickets" replace />} />
          <Route path="*" element={<Navigate to="/mis-tickets" replace />} />
        </Routes>
      </BrowserRouter>
    </TicketProvider>
  </AuthProvider>
);

export default App;
