
const form = document.getElementById('reservaForm');
const tbody = document.getElementById('tbody');
const statusEl = document.getElementById('status');
const emptyState = document.getElementById('emptyState');
const tableWrapper = document.querySelector('.table-wrapper');

const selectAllBtn = document.querySelector('[data-action="select-all"]');
const clearBtn = document.querySelector('[data-action="clear"]');

selectAllBtn.addEventListener('click', () => {
  document.querySelectorAll('input[name="aulas"]').forEach(cb => cb.checked = true);
});
clearBtn.addEventListener('click', () => {
  document.querySelectorAll('input[name="aulas"]').forEach(cb => cb.checked = false);
});

function renderEmpty() {
  statusEl.textContent = '';
  emptyState.hidden = false;
  tableWrapper.hidden = true;
}
function renderTable() {
  statusEl.textContent = '';
  emptyState.hidden = true;
  tableWrapper.hidden = false;
}

const data = [];

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const aulas = Array.from(document.querySelectorAll('input[name="aulas"]:checked')).map(cb => cb.value).join(', ');
  const item = {
    professor: fd.get('professor'),
    disciplina: fd.get('disciplina'),
    serie: fd.get('serie'),
    data: fd.get('data'),
    aulas: aulas || '-',
    turno: fd.get('turno'),
    recurso: fd.get('recurso'),
    atividade: fd.get('atividade') || '-'
  };
  data.push(item);
  updateTable();
  form.reset();
});

function updateTable() {
  if (!data.length) return renderEmpty();
  renderTable();
  tbody.innerHTML = '';
  for (const item of data) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.professor}</td>
      <td>${item.disciplina}</td>
      <td>${item.serie}</td>
      <td>${item.data}</td>
      <td>${item.aulas}</td>
      <td>${item.turno}</td>
      <td>${item.recurso}</td>
      <td>${item.atividade}</td>
      <td><button class="danger">Excluir</button></td>
    `;
    tr.querySelector('button').addEventListener('click', () => {
      const i = data.indexOf(item);
      if (i > -1) { data.splice(i, 1); updateTable(); }
    });
    tbody.appendChild(tr);
  }
}

// Initialize view
statusEl.textContent = '';
renderEmpty();
