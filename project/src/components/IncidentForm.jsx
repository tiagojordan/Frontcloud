import { useState } from 'react';
import { createIncident } from '../services/incidentsApi';
import '../styles/IncidentForm.css';

function IncidentForm({ currentUser, onIncidentCreated }) {
  const [formData, setFormData] = useState({
    type: '',
    location: '',
    urgency: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!formData.type || !formData.location || !formData.urgency || !formData.description) {
      setMessage({ type: 'error', text: 'Por favor complete todos los campos' });
      return;
    }

    setIsSubmitting(true);

    try {
      const incident = {
        type: formData.type,
        location: formData.location,
        urgency: formData.urgency,
        description: formData.description,
        reportedBy: currentUser.email,
      };

      await createIncident(incident);

      setMessage({ type: 'success', text: 'Incidente reportado exitosamente' });
      setFormData({
        type: '',
        location: '',
        urgency: '',
        description: '',
      });

      if (onIncidentCreated) {
        onIncidentCreated();
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="incident-form-container">
      <form onSubmit={handleSubmit} className="incident-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="type">Tipo de Incidente</label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione un tipo</option>
              <option value="infraestructura">Infraestructura</option>
              <option value="seguridad">Seguridad</option>
              <option value="servicio">Servicio</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="urgency">Urgencia</label>
            <select
              id="urgency"
              name="urgency"
              value={formData.urgency}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione urgencia</option>
              <option value="low">Baja</option>
              <option value="medium">Media</option>
              <option value="high">Alta</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="location">Ubicación</label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Ej: Edificio E, piso 3"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describa el incidente en detalle"
            rows="4"
            required
          />
        </div>

        {message.text && (
          <div className={`form-message ${message.type}`}>
            {message.text}
          </div>
        )}

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Enviando...' : 'Reportar Incidente'}
        </button>
      </form>
    </div>
  );
}

export default IncidentForm;
