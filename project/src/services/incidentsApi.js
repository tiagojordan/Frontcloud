const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export async function createIncident(incident) {
  try {
    const response = await fetch(`${BASE_URL}/incidents`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(incident),
    });

    if (!response.ok) {
      throw new Error(`Error al crear el incidente: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Error de conexión al crear el incidente');
  }
}

export async function getIncidents() {
  try {
    const response = await fetch(`${BASE_URL}/incidents`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Error al obtener incidentes: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Error de conexión al obtener incidentes');
  }
}

export async function updateIncidentStatus(incidentId, status) {
  try {
    const response = await fetch(`${BASE_URL}/incidents/${incidentId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      throw new Error(`Error al actualizar el estado: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Error de conexión al actualizar el estado');
  }
}
