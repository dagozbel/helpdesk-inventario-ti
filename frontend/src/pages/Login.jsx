import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { iniciarSesion } = useAuth();
  const navigate = useNavigate();

  // useState: gestionar los campos del formulario usando formData
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error,    setError]    = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    try {
      await iniciarSesion(formData);
      navigate('/mis-tickets');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al iniciar sesión. Verifica tus datos.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        
        <div className="login-header">
          <h1>⚙️ Mesa de Ayuda TI</h1>
          <p>Ingresa tus credenciales para continuar</p>
        </div>

        <form onSubmit={handleSubmit}> 
          
          <div className="form-group">
            <label>Correo electrónico</label>
            <input 
              type="email" 
              name="email"
              placeholder="ejemplo@empresa.com"
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Contraseña</label>
            <input 
              type="password" 
              name="password"
              placeholder="••••••••"
              value={formData.password} 
              onChange={handleChange} 
              required 
            />
          </div>

          {/* Muestra el mensaje de error si las credenciales son incorrectas */}
          {error && (
            <div style={{ color: '#dc3545', fontSize: '14px', marginBottom: '15px', textAlign: 'center', backgroundColor: '#fee2e2', padding: '10px', borderRadius: '5px' }}>
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-block" disabled={cargando}>
            {cargando ? 'Ingresando...' : 'Ingresar'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default Login;