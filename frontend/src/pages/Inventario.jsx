import { useEffect, useState } from 'react';
import useInventario from '../hooks/useInventario';

const TIPO_ICONO = {
  laptop:     '💻',
  desktop:    '🖥️',
  monitor:    '🖵',
  impresora:  '🖨️',
  telefono:   '📱',
  otro:       '📦',
};

const estadoInicial = { nombre: '', tipo: 'laptop', marca: '', modelo: '', serial: '', estado: 'disponible' };

const Inventario = () => {
  const { activos, cargando, error, cargarActivos } = useInventario();
  
  const [mostrarModal, setMostrarModal] = useState(false);
  const [nuevoActivo, setNuevoActivo] = useState(estadoInicial);
  const [activoEnEdicion, setActivoEnEdicion] = useState(null); // Nuevo: Guarda el ID si estamos editando

  useEffect(() => {
    cargarActivos();
  }, [cargarActivos]);

  // Función para abrir el modal vacío (Crear)
  const abrirModalCrear = () => {
    setActivoEnEdicion(null);
    setNuevoActivo(estadoInicial);
    setMostrarModal(true);
  };

  // Función para abrir el modal lleno (Editar)
  const abrirModalEditar = (activo) => {
    setActivoEnEdicion(activo.id);
    setNuevoActivo({
      nombre: activo.nombre,
      tipo: activo.tipo,
      marca: activo.marca,
      modelo: activo.modelo,
      serial: activo.serial,
      estado: activo.estado
    });
    setMostrarModal(true);
  };

  // Función combinada para Crear o Actualizar en la base de datos
  const handleGuardarActivo = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token'); 
      
      // Si tenemos un ID en edición, usamos PUT a la ruta del ID. Si no, usamos POST a la ruta general.
      const url = activoEnEdicion 
        ? `http://localhost:5000/api/inventario/${activoEnEdicion}` 
        : 'http://localhost:5000/api/inventario';
      
      const method = activoEnEdicion ? 'PUT' : 'POST';

      const respuesta = await fetch(url, {
        method: method,
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(nuevoActivo)
      });

      if (respuesta.ok) {
        alert(activoEnEdicion ? '¡Activo actualizado exitosamente!' : '¡Activo registrado exitosamente!');
        setMostrarModal(false);
        cargarActivos(); 
      } else {
        alert('Error al guardar el activo. Verifica los datos.');
      }
    } catch (error) {
      console.error("Error al guardar:", error);
      alert('Hubo un error de conexión.');
    }
  };

  // Función para Eliminar de la base de datos
  const handleEliminarActivo = async (id) => {
    const confirmar = window.confirm('¿Estás seguro de que deseas eliminar este activo del inventario? Esta acción no se puede deshacer.');
    if (!confirmar) return;

    try {
      const token = localStorage.getItem('token');
      const respuesta = await fetch(`http://localhost:5000/api/inventario/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (respuesta.ok) {
        alert('Activo eliminado.');
        cargarActivos();
      } else {
        alert('Error al eliminar el activo. Es posible que esté asignado a un usuario.');
      }
    } catch (error) {
      console.error("Error al eliminar:", error);
      alert('Hubo un error de conexión.');
    }
  };

  if (cargando) return <div className="loading">Cargando inventario...</div>;
  if (error)    return <div className="alert alert-error">{error}</div>;

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Inventario Tecnológico</h1>
        <button className="btn btn-primary" onClick={abrirModalCrear}>
          + Registrar Activo
        </button>
      </div>

      {mostrarModal && (
        <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ccc', marginBottom: '20px' }}>
          {/* El título cambia según lo que estemos haciendo */}
          <h3>{activoEnEdicion ? 'Editar Equipo' : 'Registrar Nuevo Equipo'}</h3>
          <form onSubmit={handleGuardarActivo} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <input required type="text" placeholder="Nombre (Ej. PC Contabilidad)" value={nuevoActivo.nombre} onChange={(e) => setNuevoActivo({...nuevoActivo, nombre: e.target.value})} />
            <input required type="text" placeholder="Marca (Ej. Dell)" value={nuevoActivo.marca} onChange={(e) => setNuevoActivo({...nuevoActivo, marca: e.target.value})} />
            <input required type="text" placeholder="Modelo (Ej. Optiplex 7090)" value={nuevoActivo.modelo} onChange={(e) => setNuevoActivo({...nuevoActivo, modelo: e.target.value})} />
            <input required type="text" placeholder="Serial (Ej. SN-12345)" value={nuevoActivo.serial} onChange={(e) => setNuevoActivo({...nuevoActivo, serial: e.target.value})} />
            
            <select value={nuevoActivo.tipo} onChange={(e) => setNuevoActivo({...nuevoActivo, tipo: e.target.value})}>
              <option value="laptop">Laptop</option>
              <option value="desktop">Desktop</option>
              <option value="monitor">Monitor</option>
              <option value="impresora">Impresora</option>
              <option value="telefono">Teléfono</option>
              <option value="otro">Otro</option>
            </select>

            <select value={nuevoActivo.estado} onChange={(e) => setNuevoActivo({...nuevoActivo, estado: e.target.value})}>
              <option value="disponible">Disponible</option>
              <option value="asignado">Asignado</option>
              <option value="en_reparacion">En Reparación</option>
              <option value="dado_de_baja">Dado de Baja</option>
            </select>

            <div style={{ width: '100%', marginTop: '10px' }}>
              <button type="submit" className="btn btn-success" style={{ backgroundColor: '#28a745', marginRight: '10px' }}>
                {activoEnEdicion ? 'Actualizar Cambios' : 'Guardar Activo'}
              </button>
              <button type="button" className="btn" onClick={() => setMostrarModal(false)}>Cancelar</button>
            </div>
          </form>
        </div>
      )}

      <div className="inventario-grid">
        {activos.map((activo) => (
          <div key={activo.id} className={`activo-card estado-${activo.estado}`} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '8px', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <div className="activo-icono" style={{ fontSize: '32px' }}>{TIPO_ICONO[activo.tipo] || '📦'}</div>
              <div className="activo-info">
                <h3 style={{ margin: '0 0 5px 0' }}>{activo.nombre}</h3>
                <p className="activo-serial" style={{ color: '#666', margin: '0' }}>Serial: {activo.serial}</p>
                <p style={{ margin: '5px 0' }}>{activo.marca} {activo.modelo}</p>
                <span className={`badge badge-${activo.estado}`} style={{ background: '#eee', padding: '3px 8px', borderRadius: '12px', fontSize: '0.8em', textTransform: 'capitalize' }}>
                  {activo.estado.replace('_', ' ')}
                </span>
              </div>
            </div>

            {/* Nuevos botones de acción */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center' }}>
              <button 
                onClick={() => abrirModalEditar(activo)}
                style={{ backgroundColor: '#ffc107', color: '#000', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                ✎ Editar
              </button>
              <button 
                onClick={() => handleEliminarActivo(activo.id)}
                style={{ backgroundColor: '#dc3545', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                🗑️ Eliminar
              </button>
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