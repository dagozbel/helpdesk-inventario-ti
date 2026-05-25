import { useEffect } from 'react';
import useInventario from '../hooks/useInventario';

const TIPO_ICONO = {
  laptop:     '💻',
  desktop:    '🖥️',
  monitor:    '🖵',
  impresora:  '🖨️',
  telefono:   '📱',
  otro:       '📦',
};

const Inventario = () => {
  const { activos, cargando, error, cargarActivos } = useInventario();

  // useEffect: cargar inventario al montar
  useEffect(() => {
    cargarActivos();
  }, [cargarActivos]);

  if (cargando) return <div className="loading">Cargando inventario...</div>;
  if (error)    return <div className="alert alert-error">{error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Inventario Tecnologico</h1>
        <button className="btn btn-primary">+ Registrar Activo</button>
      </div>

      <div className="inventario-grid">
        {activos.map((activo) => (
          <div key={activo.id} className={`activo-card estado-${activo.estado}`}>
            <div className="activo-icono">{TIPO_ICONO[activo.tipo] || '📦'}</div>
            <div className="activo-info">
              <h3>{activo.nombre}</h3>
              <p className="activo-serial">Serial: {activo.serial}</p>
              <p>{activo.marca} {activo.modelo}</p>
              <span className={`badge badge-${activo.estado}`}>{activo.estado}</span>
            </div>
            <div className="activo-usuario">
              {activo.asignadoA
                ? <span>Asignado a: {activo.asignadoA.nombre}</span>
                : <span className="sin-asignar">Sin asignar</span>}
            </div>
          </div>
        ))}
      </div>

      {activos.length === 0 && (
        <div className="empty-state">No hay activos registrados en el inventario.</div>
      )}
    </div>
  );
};

export default Inventario;
