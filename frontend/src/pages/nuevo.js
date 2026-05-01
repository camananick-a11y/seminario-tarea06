// Lógica del formulario: detecta modo crear o editar según el parámetro ?id= en la URL
import { getDistritoById, createDistrito, updateDistrito } from '../api/distritos.js';

const params    = new URLSearchParams(window.location.search);
const editId    = params.get('id');
const isEditing = Boolean(editId);

const form      = document.getElementById('distrito-form');
const inputNom  = document.getElementById('nom_dis');
const inputCod  = document.getElementById('cod_postal');
const submitBtn = document.getElementById('submit-btn');
const formTitle = document.getElementById('form-card-title');
const formSub   = document.getElementById('form-card-sub');
const loadingEl = document.getElementById('loading-overlay');
const toastEl   = document.getElementById('toast');

// Si hay un id en la URL, carga los datos del distrito para editar
async function initForm() {
  if (!isEditing) return;

  formTitle.textContent = 'Editar Distrito';
  formSub.textContent   = `Modificando registro #${editId}`;
  submitBtn.textContent = 'Actualizar Distrito';
  document.title        = 'Editar Distrito — GeoDistritos';

  showLoading(true);
  try {
    const d = await getDistritoById(editId);
    inputNom.value = d.nom_dis;
    inputCod.value = d.cod_postal;
  } catch (err) {
    showToast('No se pudo cargar el distrito', 'error');
  } finally {
    showLoading(false);
  }
}

// Envía el formulario como POST (crear) o PUT (editar) según el modo
form.addEventListener('submit', async e => {
  e.preventDefault();

  const nom_dis    = inputNom.value.trim();
  const cod_postal = inputCod.value.trim();

  if (!nom_dis) {
    inputNom.focus();
    showToast('El nombre del distrito es requerido', 'error');
    return;
  }
  if (!cod_postal) {
    inputCod.focus();
    showToast('El codigo postal es requerido', 'error');
    return;
  }

  submitBtn.disabled    = true;
  submitBtn.textContent = isEditing ? 'Actualizando...' : 'Guardando...';

  try {
    if (isEditing) {
      await updateDistrito(editId, { nom_dis, cod_postal });
      showToast('Distrito actualizado correctamente', 'success');
    } else {
      await createDistrito({ nom_dis, cod_postal });
      showToast('Distrito creado correctamente', 'success');
    }
    setTimeout(() => { window.location.href = '/'; }, 1500);
  } catch (err) {
    showToast(err.message || 'Error al guardar', 'error');
    submitBtn.disabled    = false;
    submitBtn.textContent = isEditing ? 'Actualizar Distrito' : 'Guardar Distrito';
  }
});

function showLoading(show) {
  loadingEl.style.display = show ? 'flex' : 'none';
}

function showToast(msg, type = 'success') {
  toastEl.textContent = msg;
  toastEl.className   = `toast toast-${type} show`;
  setTimeout(() => { toastEl.className = `toast toast-${type}`; }, 3500);
}

initForm();
