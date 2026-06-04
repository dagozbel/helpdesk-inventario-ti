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

  useEffect(() => {
    cargarTickets();
  }, [cargarTickets]);

  // 1. AQUÍ COLOCAMOS LA FUNCIÓN PARA RESOLVER EL TICKET
const handleResolverTicket = async (e, id) => {
    e.preventDefault(); 
    e.stopPropagation(); // ¡CRUCIAL! Esto evita que el clic choque con el enlace de la tarjeta

    try {
      // 1. Buscamos la "llave" de tu sesión activa
      const token = localStorage.getItem('token'); 

      // 2. Enviamos la petición incluyendo la autorización de seguridad
      const respuesta = await fetch(`http://localhost:5000/api/tickets/${id}/estado`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Enviamos el token al backend
        },
        body: JSON.stringify({ estado: 'resuelto' })
      });

      if (respuesta.ok) {
        alert('¡Ticket resuelto exitosamente!');
        cargarTickets(); // Recarga la lista para que cambie de color
      } else {
        alert('El servidor rechazó la acción. Revisa la consola.');
      }
    } catch (error) {
      console.error("Error al resolver:", error);
      alert('Hubo un error de conexión al resolver el ticket.');
    }
  };

  const ticketsFiltrados = filtroEstado === 'todos'
    ? tickets
    : tickets.filter((t) => t.estado === filtroEstado);

  if (cargando) return <div className="loading">Cargando tickets...</div>;
  if (error)    return <div className="alert alert-error">{error}</div>;

  // AQUÍ EMPIEZA EL HTML (JSX)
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

      {ticketsFiltrados.length === 0 ? (
        <div className="empty-state">
          <p>No hay solicitudes {filtroEstado !== 'todos' ? `con estado "${filtroEstado}"` : ''}.</p>
        </div>
      ) : (
        <div className="ticket-grid">
          {ticketsFiltrados.map((ticket) => (
            <Link key={ticket.id} to={`/tickets/${ticket.id}`} className="ticket-card-link" style={{textDecoration: 'none', color: 'inherit'}}>
              <div className={`ticket-card ${PRIORIDAD_COLOR[ticket.prioridad]}`}>
                <div className="ticket-card-header" style={{display: 'flex', justifyContent: 'space-between'}}>
                  <span className="ticket-id">#{ticket.id}</span>
                  <span className={`badge ${BADGE_COLOR[ticket.estado]}`}>{ticket.estado}</span>
                </div>
                <h3 className="ticket-titulo">{ticket.titulo}</h3>
                <p className="ticket-categoria">{ticket.categoria || 'General'}</p>
                
                <div className="ticket-card-footer" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px'}}>
                  <div>
                    <span style={{marginRight: '10px'}}>Prioridad: <strong>{ticket.prioridad}</strong></span>
                    <span style={{fontSize: '0.85em', color: '#666'}}>{new Date(ticket.createdAt).toLocaleDateString('es-CO')}</span>
                  </div>
                  
                  {/* 2. AQUÍ COLOCAMOS EL BOTÓN EN EL HTML */}
                  {ticket.estado !== 'resuelto' && ticket.estado !== 'cerrado' && (
                    <button 
                      className="btn btn-success" 
                      onClick={(e) => handleResolverTicket(e, ticket.id)}
                      style={{backgroundColor: '#28a745', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer'}}
                    >
                      ✔ Resolver
                    </button>
                  )}

                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {mostrarModal && (
        <NuevoTicketModal onClose={() => setMostrarModal(false)} />
      )}
    </div>
  );
};

export default MisTickets;