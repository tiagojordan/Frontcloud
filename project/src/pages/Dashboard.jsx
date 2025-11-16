import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import IncidentForm from '../components/IncidentForm';
import IncidentList from '../components/IncidentList';
import { getIncidents, updateIncidentStatus } from '../services/incidentsApi';
import '../styles/Dashboard.css';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const fetchIncidents = async () => {
    try {
      setError('');
      const data = await getIncidents();
      setIncidents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchIncidents();
      const interval = setInterval(fetchIncidents, 5000);
      return () => clearInterval(interval);
    }
  }, [user]);

  const handleIncidentCreated = () => {
    fetchIncidents();
  };

  const handleChangeStatus = async (incidentId, newStatus) => {
    try {
      setError('');
      await updateIncidentStatus(incidentId, newStatus);
      fetchIncidents();
    } catch (err) {
      setError(err.message);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="dashboard-container">
      <Navbar user={user} />

      <main className="dashboard-content">
        {error && (
          <div className="error-banner">
            {error}
          </div>
        )}

        {user.role === 'student' && (
          <>
            <section className="dashboard-section">
              <h2>Reportar Incidente</h2>
              <IncidentForm
                currentUser={user}
                onIncidentCreated={handleIncidentCreated}
              />
            </section>

            <section className="dashboard-section">
              <h2>Mis Incidentes</h2>
              {loading ? (
                <p className="loading-message">Cargando incidentes...</p>
              ) : (
                <IncidentList
                  incidents={incidents}
                  currentUser={user}
                  onChangeStatus={null}
                />
              )}
            </section>
          </>
        )}

        {(user.role === 'admin' || user.role === 'authority') && (
          <section className="dashboard-section">
            <h2>Incidentes Activos</h2>
            {loading ? (
              <p className="loading-message">Cargando incidentes...</p>
            ) : (
              <IncidentList
                incidents={incidents}
                currentUser={user}
                onChangeStatus={handleChangeStatus}
              />
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
