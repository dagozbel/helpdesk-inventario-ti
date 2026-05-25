import { useReducer, useCallback } from 'react';
import { inventarioService } from '../services/inventarioService';

const initialState = { activos: [], cargando: false, error: null };

const inventarioReducer = (state, action) => {
  switch (action.type) {
    case 'CARGANDO':      return { ...state, cargando: true,  error: null };
    case 'CARGA_EXITOSA': return { ...state, cargando: false, activos: action.payload };
    case 'ERROR':         return { ...state, cargando: false, error: action.payload };
    case 'AGREGAR':
      return { ...state, activos: [action.payload, ...state.activos] };
    case 'ACTUALIZAR':
      return {
        ...state,
        activos: state.activos.map((a) =>
          a.id === action.payload.id ? action.payload : a
        ),
      };
    case 'ELIMINAR':
      return { ...state, activos: state.activos.filter((a) => a.id !== action.payload) };
    default: return state;
  }
};

/**
 * Hook personalizado para gestionar el inventario de activos tecnologicos.
 * Encapsula useReducer + llamadas al servicio.
 */
const useInventario = () => {
  const [state, dispatch] = useReducer(inventarioReducer, initialState);

  const cargarActivos = useCallback(async (usuarioId = null) => {
    dispatch({ type: 'CARGANDO' });
    try {
      const data = usuarioId
        ? await inventarioService.getByUsuario(usuarioId)
        : await inventarioService.getAll();
      dispatch({ type: 'CARGA_EXITOSA', payload: data });
    } catch (err) {
      dispatch({ type: 'ERROR', payload: err.message });
    }
  }, []);

  const agregarActivo = async (datos) => {
    const nuevo = await inventarioService.crear(datos);
    dispatch({ type: 'AGREGAR', payload: nuevo });
    return nuevo;
  };

  const actualizarActivo = async (id, datos) => {
    const actualizado = await inventarioService.actualizar(id, datos);
    dispatch({ type: 'ACTUALIZAR', payload: actualizado });
    return actualizado;
  };

  const eliminarActivo = async (id) => {
    await inventarioService.eliminar(id);
    dispatch({ type: 'ELIMINAR', payload: id });
  };

  return { ...state, cargarActivos, agregarActivo, actualizarActivo, eliminarActivo };
};

export default useInventario;
