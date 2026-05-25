import { useState } from 'react';
import { useTickets } from '../../context/TicketContext';

const CATEGORIAS = ['Hardware', 'Software', 'Red / Conectividad', 'Accesos y cuentas', 'Correo electronico', 'Otro'];

const NuevoTicketModal = ({ onClose }) => {
  const { crearTicket } = useTickets();
  const [formData, setFormData] = useState({
    titulo:      '',
    descripcion: '',
    prioridad:   'media',
    categoria:   'Hardware',
  });
  const [enviando, setEnviando] = useState(false);
  const [error,    setError]    = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.titulo.trim() || !formData.descripcion.trim()) {
      setError('El titulo y la descripcion son obligatorios.');
      return;
    }
    setEnviando(true);
    try {
      await crearTicket(formData);
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al crear el ticket');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Nueva Solicitud de Soporte</h2>
          <button className="btn-cerrar" onClick={onClose}>x</button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Titulo *</label>
            <input
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              placeholder="Ej: El equipo no enciende"
              maxLength={200}
            />
          </div>

          <div className="form-group">
            <label>Descripcion *</label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows={4}
              placeholder="Describe el problema con el mayor detalle posible..."
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Categoria</label>
              <select name="categoria" value={formData.categoria} onChange={handleChange}>
                {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label>Prioridad</label>
              <select name="prioridad" value={formData.prioridad} onChange={handleChange}>
                <option value="baja">Baja</option>
                <option value="media">Media</option>
                <option value="alta">Alta</option>
                <option value="critica">Critica</option>
              </select>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary" disabled={enviando}>
              {enviando ? 'Enviando...' : 'Crear Solicitud'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NuevoTicketModal;
