// Capa de acceso a la API — funciones fetch centralizadas hacia el backend
const BASE_URL = 'http://localhost:3000/api/distritos';

// Obtiene distritos paginados con filtro opcional
export async function getDistritos(page = 1, limit = 10, search = '') {
  const params = new URLSearchParams({ page, limit, search });
  const res = await fetch(`${BASE_URL}?${params}`);
  if (!res.ok) throw new Error('Error al obtener distritos');
  return res.json();
}

// Obtiene un distrito por ID
export async function getDistritoById(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error('Distrito no encontrado');
  return res.json();
}

// Crea un nuevo distrito enviando un POST al backend
export async function createDistrito(data) {
  const res = await fetch(BASE_URL, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Error al crear el distrito');
  }
  return res.json();
}

// Actualiza un distrito existente con un PUT
export async function updateDistrito(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method:  'PUT',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Error al actualizar el distrito');
  }
  return res.json();
}

// Elimina un distrito por ID con un DELETE
export async function deleteDistrito(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Error al eliminar el distrito');
  }
  return res.json();
}
