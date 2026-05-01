// Lógica de la página principal: carga de tabla, búsqueda y paginación
import { getDistritos, deleteDistrito } from '../api/distritos.js';

let currentPage  = 1;
let totalPages   = 1;
let searchQuery  = '';
let debounceTimer;
const LIMIT = 10;

const tableBody  = document.getElementById('tabla-body');
const searchInput = document.getElementById('search-input');
const pagination  = document.getElementById('pagination');
const totalInfo   = document.getElementById('total-info');
const loadingEl   = document.getElementById('loading-overlay');
const toastEl     = document.getElementById('toast');
const modalEl     = document.getElementById('confirm-modal');

// Solicita los distritos al backend y renderiza la tabla y paginación
async function cargarDistritos() {
  showLoading(true);
  try {
    const res = await getDistritos(currentPage, LIMIT, searchQuery);
    totalPages = res.totalPaginas;
    renderTable(res.data);
    renderPagination(res.totalPaginas, res.paginaActual);
    totalInfo.textContent = `${res.totalRegistros} registro${res.totalRegistros !== 1 ? 's' : ''}`;
  } catch (err) {
    showToast('No se pudo conectar con el servidor', 'error');
    tableBody.innerHTML = `
      <tr><td colspan="4" class="empty-state">
        <div class="empty-icon"></div>
        <p>Error al cargar los datos</p>
      </td></tr>`;
  } finally {
    showLoading(false);
  }
}

// Genera las filas de la tabla con los datos recibidos
function renderTable(distritos) {
  tableBody.innerHTML = '';

  if (!distritos.length) {
    tableBody.innerHTML = `
      <tr><td colspan="4" class="empty-state">
        <p>No se encontraron distritos</p>
      </td></tr>`;
    return;
  }

  distritos.forEach((d, i) => {
    const tr = document.createElement('tr');
    tr.classList.add('row-animate');
    tr.style.animationDelay = `${i * 40}ms`;
    tr.innerHTML = `
      <td data-label="ID"><span class="id-badge">${d.id_dis}</span></td>
      <td data-label="Nombre">${escapeHtml(d.nom_dis)}</td>
      <td data-label="Cod. Postal"><span class="postal-badge">${escapeHtml(d.cod_postal)}</span></td>
      <td data-label="Acciones" class="actions-cell">
        <a href="/nuevo.html?id=${d.id_dis}" class="btn btn-edit" id="edit-${d.id_dis}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          Editar
        </a>
        <button class="btn btn-delete" id="delete-${d.id_dis}"
                data-id="${d.id_dis}" data-nombre="${escapeHtml(d.nom_dis)}">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
            <path d="M10 11v6M14 11v6"/>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
          </svg>
          Eliminar
        </button>
      </td>`;
    tableBody.appendChild(tr);
  });

  tableBody.querySelectorAll('.btn-delete').forEach(btn =>
    btn.addEventListener('click', handleDelete)
  );
}

// Renderiza los controles de paginación con rango de páginas
function renderPagination(total, actual) {
  pagination.innerHTML = '';
  if (total <= 1) return;

  const addBtn = (label, page, classes = '') => {
    const btn = document.createElement('button');
    btn.className = `page-btn ${classes}`;
    btn.innerHTML = label;
    if (!classes.includes('disabled')) {
      btn.addEventListener('click', () => { currentPage = page; cargarDistritos(); });
    }
    pagination.appendChild(btn);
  };

  addBtn('&#8592;', actual - 1, actual === 1 ? 'disabled' : '');

  getPaginationRange(actual, total).forEach(item => {
    if (item === '...') {
      const sp = document.createElement('span');
      sp.className = 'page-ellipsis';
      sp.textContent = '...';
      pagination.appendChild(sp);
    } else {
      addBtn(item, item, item === actual ? 'active' : '');
    }
  });

  addBtn('&#8594;', actual + 1, actual === total ? 'disabled' : '');
}

// Calcula el rango de páginas visibles con elipsis
function getPaginationRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 4)        return [1, 2, 3, 4, 5, '...', total];
  if (current >= total - 3) return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
}

// Muestra el modal de confirmación y ejecuta la eliminación
function handleDelete(e) {
  const btn    = e.currentTarget;
  const id     = btn.dataset.id;
  const nombre = btn.dataset.nombre;

  showModal(
    `Eliminar "${nombre}"`,
    'Esta accion no se puede deshacer.',
    async () => {
      showLoading(true);
      try {
        await deleteDistrito(id);
        showToast('Distrito eliminado correctamente', 'success');
        if (currentPage > 1) currentPage--;
        await cargarDistritos();
      } catch (err) {
        showToast(err.message || 'Error al eliminar', 'error');
      } finally {
        showLoading(false);
      }
    }
  );
}

// Buscador con debounce de 300ms para no saturar el backend
searchInput.addEventListener('input', e => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    searchQuery = e.target.value.trim();
    currentPage = 1;
    cargarDistritos();
  }, 300);
});

// Escapa HTML para evitar XSS en el renderizado de datos
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showLoading(show) {
  loadingEl.style.display = show ? 'flex' : 'none';
}

function showToast(msg, type = 'success') {
  toastEl.textContent = msg;
  toastEl.className   = `toast toast-${type} show`;
  setTimeout(() => { toastEl.className = `toast toast-${type}`; }, 3500);
}

function showModal(title, subtitle, onConfirm) {
  document.getElementById('modal-title').textContent    = title;
  document.getElementById('modal-subtitle').textContent = subtitle;
  modalEl.classList.add('show');

  const confirmBtn = document.getElementById('modal-confirm');
  const cancelBtn  = document.getElementById('modal-cancel');

  const close = () => {
    modalEl.classList.remove('show');
    confirmBtn.removeEventListener('click', onOk);
    cancelBtn.removeEventListener('click', close);
  };
  const onOk = () => { close(); onConfirm(); };

  confirmBtn.addEventListener('click', onOk);
  cancelBtn.addEventListener('click', close);
  modalEl.addEventListener('click', e => { if (e.target === modalEl) close(); }, { once: true });
}

cargarDistritos();
