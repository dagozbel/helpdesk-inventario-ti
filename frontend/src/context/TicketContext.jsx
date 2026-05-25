import { createContext, useContext, useReducer, useCallback } from 'react';
import { ticketService } from '../services/ticketService';

// ── Reducer ───────────────────────────────────────────────────────────────────
const initialState = { tickets: [], ticket: null, cargando: false, error: null };

const ticketReducer = (state, action) => {
  switch (action.type) {
    case 'CARGANDO':
      return { ...state, cargando: true, error: null };
    case 'CARGAR_LISTA':
      return { ...state, cargando: false, tickets: action.payload };
    case 'CARGAR_UNO':
      return { ...state, cargando: false, ticket: action.payload };
    case 'AGREGAR':
      return { ...state, tickets: [action.payload, ...state.tickets] };
    case 'ACTUALIZAR':
      return {
        ...state,
        tickets: state.tickets.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'ERROR':
      return { ...state, cargando: false, error: action.payload };
    default:
      return state;
  }
};

// ── Contexto ──────────────────────────────────────────────────────────────────
export const TicketContext = createContext(null);

export const TicketProvider = ({ children }) => {
  const [state, dispatch] = useReducer(ticketReducer, initialState);

  const cargarTickets = useCallback(async () => {
    dispatch({ type: 'CARGANDO' });
    try {
      const data = await ticketService.getAll();
      dispatch({ type: 'CARGAR_LISTA', payload: data });
    } catch (err) {
      dispatch({ type: 'ERROR', payload: err.message });
    }
  }, []);

  const crearTicket = async (datos) => {
    const nuevo = await ticketService.crear(datos);
    dispatch({ type: 'AGREGAR', payload: nuevo });
    return nuevo;
  };

  const actualizarEstado = async (id, datos) => {
    const actualizado = await ticketService.actualizarEstado(id, datos);
    dispatch({ type: 'ACTUALIZAR', payload: actualizado });
    return actualizado;
  };

  return (
    <TicketContext.Provider value={{ ...state, cargarTickets, crearTicket, actualizarEstado }}>
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => useContext(TicketContext);
