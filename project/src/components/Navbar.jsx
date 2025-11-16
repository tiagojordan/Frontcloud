import { useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar({ user }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'student':
        return 'Estudiante';
      case 'admin':
        return 'Admin';
      case 'authority':
        return 'Autoridad';
      default:
        return role;
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-left">
          <h1 className="navbar-logo">AlertaUTEC</h1>
        </div>

        <div className="navbar-right">
          <div className="user-info">
            <span className="user-email">{user.email}</span>
            <span className="user-role">{getRoleLabel(user.role)}</span>
          </div>
          <button onClick={handleLogout} className="logout-button">
            Cerrar sesión
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
