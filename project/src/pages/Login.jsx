import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/app');
    }
  }, [navigate]);

  const determineRole = (email) => {
    const lowerEmail = email.toLowerCase();
    if (lowerEmail.includes('admin')) {
      return 'admin';
    }
    if (lowerEmail.includes('autoridad') || lowerEmail.includes('seguridad')) {
      return 'authority';
    }
    return 'student';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.includes('@utec.edu.pe')) {
      setError('Debe usar un correo institucional @utec.edu.pe');
      return;
    }

    if (!email || !password) {
      setError('Por favor complete todos los campos');
      return;
    }

    const role = determineRole(email);
    const user = { email, role };

    localStorage.setItem('user', JSON.stringify(user));
    navigate('/app');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>AlertaUTEC</h1>
          <p>Sistema de Gestión de Incidentes del Campus</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Correo Institucional</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nombre.apellido@utec.edu.pe"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingrese su contraseña"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button">
            Ingresar
          </button>
        </form>

        <div className="login-footer">
          <p className="demo-hint">
            Demo: use admin@utec.edu.pe, seguridad@utec.edu.pe, o cualquier correo @utec.edu.pe
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
