import '../styles/IncidentList.css';

function IncidentList({ incidents, currentUser, onChangeStatus }) {
  const isStudent = currentUser.role === 'student';
  const isAdminOrAuthority = currentUser.role === 'admin' || currentUser.role === 'authority';

  const filteredIncidents = isStudent
    ? incidents.filter((incident) => incident.reportedBy === currentUser.email)
    : incidents;

  const getUrgencyClass = (urgency) => {
    switch (urgency) {
      case 'high':
        return 'urgency-high';
      case 'medium':
        return 'urgency-medium';
      case 'low':
        return 'urgency-low';
      default:
        return '';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'in_progress':
        return 'status-in-progress';
      case 'resolved':
        return 'status-resolved';
      default:
        return '';
    }
  };

  const getUrgencyLabel = (urgency) => {
    switch (urgency) {
      case 'high':
        return 'Alta';
      case 'medium':
        return 'Media';
      case 'low':
        return 'Baja';
      default:
        return urgency;
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'pending':
        return 'Pendiente';
      case 'in_progress':
        return 'En Progreso';
      case 'resolved':
        return 'Resuelto';
      default:
        return status;
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'infraestructura':
        return 'Infraestructura';
      case 'seguridad':
        return 'Seguridad';
      case 'servicio':
        return 'Servicio';
      case 'otro':
        return 'Otro';
      default:
        return type;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleStatusChange = (incidentId, newStatus) => {
    if (onChangeStatus) {
      onChangeStatus(incidentId, newStatus);
    }
  };

  if (filteredIncidents.length === 0) {
    return (
      <div className="empty-state">
        <p>Aún no hay incidentes reportados.</p>
      </div>
    );
  }

  return (
    <div className="incident-list-container">
      <div className="incident-table">
        <table>
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Ubicación</th>
              <th>Urgencia</th>
              <th>Estado</th>
              <th>Fecha</th>
              {isAdminOrAuthority && <th>Reportado por</th>}
              {isAdminOrAuthority && <th>Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {filteredIncidents.map((incident) => (
              <tr key={incident.incidentId}>
                <td>{getTypeLabel(incident.type)}</td>
                <td>{incident.location}</td>
                <td>
                  <span className={`badge ${getUrgencyClass(incident.urgency)}`}>
                    {getUrgencyLabel(incident.urgency)}
                  </span>
                </td>
                <td>
                  <span className={`badge ${getStatusClass(incident.status)}`}>
                    {getStatusLabel(incident.status)}
                  </span>
                </td>
                <td>{formatDate(incident.createdAt)}</td>
                {isAdminOrAuthority && <td>{incident.reportedBy}</td>}
                {isAdminOrAuthority && (
                  <td>
                    <select
                      value={incident.status}
                      onChange={(e) => handleStatusChange(incident.incidentId, e.target.value)}
                      className="status-select"
                    >
                      <option value="pending">Pendiente</option>
                      <option value="in_progress">En Progreso</option>
                      <option value="resolved">Resuelto</option>
                    </select>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="incident-cards">
        {filteredIncidents.map((incident) => (
          <div key={incident.incidentId} className="incident-card">
            <div className="card-header">
              <span className="card-type">{getTypeLabel(incident.type)}</span>
              <span className={`badge ${getUrgencyClass(incident.urgency)}`}>
                {getUrgencyLabel(incident.urgency)}
              </span>
            </div>
            <div className="card-body">
              <p className="card-location">{incident.location}</p>
              <p className="card-description">{incident.description}</p>
              <div className="card-footer">
                <span className={`badge ${getStatusClass(incident.status)}`}>
                  {getStatusLabel(incident.status)}
                </span>
                <span className="card-date">{formatDate(incident.createdAt)}</span>
              </div>
              {isAdminOrAuthority && (
                <div className="card-actions">
                  <label>Cambiar estado:</label>
                  <select
                    value={incident.status}
                    onChange={(e) => handleStatusChange(incident.incidentId, e.target.value)}
                    className="status-select"
                  >
                    <option value="pending">Pendiente</option>
                    <option value="in_progress">En Progreso</option>
                    <option value="resolved">Resuelto</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default IncidentList;
