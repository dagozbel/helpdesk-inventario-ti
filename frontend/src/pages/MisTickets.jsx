import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTickets } from '../context/TicketContext';
import { useAuth }    from '../context/AuthContext';
import NuevoTicketModal from '../components/tickets/NuevoTicketModal';

const BADGE_COLOR = {
  abierto:     'badge-info',
  en_progreso: 'badge-warning',
  resuelto:    'badge-success',
  cerrado:     'badge-secondary',
};

const PRIORIDAD_COLOR = {
  baja:    'prioridad-baja',
  media:   'prioridad-media',
  alta:    'prioridad-alta',
  critica: 'prioridad-critica',
};

const MisTickets = () => {
  const { usuario }                                      = useAuth();
  const { tickets, cargando, error, cargarTickets }      = useTickets();
  const [mostrarModal, setMostrarModal]                  = useState(false);
  const [filtroEstado, setFiltroEstado]                  = useState('todos');

  // useEffect: cargar tickets al montar el componente
  useEffect(() => {
    cargarTickets();
  }, [cargarTickets]);

  const ticketsFiltrados = filtroEstado === 'todos'
    ? tickets
    : tickets.filter((t) => t.estado === filtroEstado);

  if (cargando) return <div className="loading">Cargando tickets...</div>;
  if (error)    return <div className="alert alert-error">{error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1>Mis Solicitudes de Soporte</h1>
          <p>Bienvenido, {usuario?.nombre}</p>
        </div>
        <button className="btn btn-primary" onClick={() => setMostrarModal(true)}>
          + Nueva Solicitud
        </button>
      </div>

      {/* Filtros por estado */}
      <div className="filtros">
        {['todos', 'abierto', 'en_progreso', 'resuelto', 'cerrado'].map((estado) => (
          <button
            key={estado}
            className={`btn-filtro ${filtroEstado === estado ? 'activo' : ''}`}
            onClick={() => setFiltroEstado(estado)}
          >
            {estado.charAt(0).toUpperCase() + estado.slice(1).replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Lista de tickets */}
      {ticketsFiltrados.length === 0 ? (
        <div className="empty-state">
          <p>No hay solicitudes {filtroEstado !== 'todos' ? `con estado "${filtroEstado}"` : ''}.</p>
        </div>
      ) : (
        <div className="ticket-grid">
          {ticketsFiltrados.map((ticket) => (
            <Link key={ticket.id} to={`/tickets/${ticket.id}`} className="ticket-card-link">
              <div className={`ticket-card ${PRIORIDAD_COLOR[ticket.prioridad]}`}>
                <div className="ticket-card-header">
                  <span className="ticket-id">#{ticket.id}</span>
                  <span className={`badge ${BADGE_COLOR[ticket.estado]}`}>{ticket.estado}</span>
                </div>
                <h3 className="ticket-titulo">{ticket.titulo}</h3>
                <p className="ticket-categoria">{ticket.categoria || 'General'}</p>
                <div className="ticket-card-footer">
                  <span>Prioridad: {ticket.prioridad}</span>
                  <span>{new Date(ticket.createdAt).toLocaleDateString('es-CO')}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Modal para crear nuevo ticket */}
      {mostrarModal && (
        <NuevoTicketModal onClose={() => setMostrarModal(false)} />
      )}
    </div>
  );
};

export default MisTickets;
