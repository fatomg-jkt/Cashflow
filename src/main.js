const icons = {
  grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
  swap: '<svg viewBox="0 0 24 24"><path d="M7 7h11m0 0-3-3m3 3-3 3M17 17H6m0 0 3 3m-3-3 3-3"/></svg>',
  wallet: '<svg viewBox="0 0 24 24"><path d="M4 7.5h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-12a2 2 0 0 1 2-2h12v4"/><path d="M16 13.5h5"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m15 9 5-5"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 20V10m6 10V4m6 16v-7m5 7H2"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>'
};
document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icons[el.dataset.icon]; });

const modal = document.querySelector('#modal');
const input = document.querySelector('#balanceInput');
const openModal = () => { modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); setTimeout(() => document.querySelector('#brandInput').focus(), 100); };
const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); };
document.querySelector('#updateBalance').addEventListener('click', openModal);
document.querySelector('#closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });

input.addEventListener('input', () => {
  const digits = input.value.replace(/\D/g, '');
  input.value = digits ? Number(digits).toLocaleString('id-ID') : '';
});
const rupiah = (value) => `Rp ${Math.round(Number(value) || 0).toLocaleString('id-ID')}`;
const parseRupiah = (value) => {
  const parsed = Number(String(value).replace(/[^0-9-]/g, ''));
  return Number.isFinite(parsed) ? parsed : 0;
};
const safeText = (value, fallback = '—') => value === null || value === undefined || value === '' ? fallback : String(value);
const today = new Date();
document.querySelector('#dateInput').value = today.toISOString().slice(0, 10);
document.querySelector('#currentDate').textContent = today.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).toUpperCase();

const confirmModal = document.querySelector('#confirmModal');
let pendingUpdate = null;
const setError = (id, message = '') => { document.querySelector(`#${id}`).textContent = message; };
const validateBalanceForm = () => {
  const amount = parseRupiah(input.value);
  const values = {
    brand: document.querySelector('#brandInput').value,
    bank: document.querySelector('#bankInput').value,
    account: document.querySelector('#accountInput').value.trim(),
    accountNumber: document.querySelector('#accountNumberInput').value.trim(),
    date: document.querySelector('#dateInput').value,
    note: document.querySelector('#noteInput').value.trim(),
    user: document.querySelector('#userInput').value.trim(),
    amount
  };
  setError('brandError', values.brand ? '' : 'Brand wajib dipilih.');
  setError('bankError', values.bank ? '' : 'Bank wajib dipilih.');
  setError('dateError', values.date ? '' : 'Tanggal saldo wajib diisi.');
  setError('balanceError', amount > 0 && Number.isFinite(amount) ? '' : 'Masukkan saldo berupa angka lebih dari nol.');
  return values.brand && values.bank && values.account && values.date && values.user && amount > 0 ? values : null;
};
document.querySelector('#balanceForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const values = validateBalanceForm();
  if (!values) return;
  const previous = parseRupiah(document.querySelector('.balance-value').dataset.value);
  pendingUpdate = { ...values, previous, difference: values.amount - previous };
  document.querySelector('#confirmationDetails').innerHTML = [
    ['Rekening', `${values.bank} · ${values.account}`],
    ['Saldo sebelumnya', rupiah(previous)],
    ['Saldo baru', rupiah(values.amount)],
    ['Selisih', `${pendingUpdate.difference >= 0 ? '+' : '-'}${rupiah(Math.abs(pendingUpdate.difference))}`],
    ['Tanggal update', new Date(`${values.date}T00:00:00`).toLocaleDateString('id-ID', { dateStyle: 'long' })]
  ].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');
  closeModal();
  confirmModal.classList.add('open');
  confirmModal.setAttribute('aria-hidden', 'false');
});
document.querySelector('#cancelConfirm').addEventListener('click', () => {
  confirmModal.classList.remove('open'); confirmModal.setAttribute('aria-hidden', 'true'); openModal();
});
document.querySelector('#confirmSave').addEventListener('click', () => {
  if (!pendingUpdate) return;
  const balance = document.querySelector('.balance-value');
  balance.dataset.value = rupiah(pendingUpdate.amount);
  balance.textContent = balance.dataset.value;
  const history = document.querySelector('#historyBody');
  history.querySelector('.empty-row')?.remove();
  const row = document.createElement('tr');
  row.innerHTML = `<td>${new Date().toLocaleString('id-ID')}</td><td>${safeText(pendingUpdate.brand)}</td><td>${safeText(pendingUpdate.bank)} · ${safeText(pendingUpdate.account)}</td><td>${rupiah(pendingUpdate.previous)}</td><td>${rupiah(pendingUpdate.amount)}</td><td class="${pendingUpdate.difference < 0 ? 'negative' : 'positive'}">${pendingUpdate.difference >= 0 ? '+' : '-'}${rupiah(Math.abs(pendingUpdate.difference))}</td><td>${safeText(pendingUpdate.user)}</td><td><span class="badge safe">Berhasil</span></td>`;
  history.prepend(row);
  confirmModal.classList.remove('open'); confirmModal.setAttribute('aria-hidden', 'true');
  document.querySelector('.footer-note').textContent = `Data terakhir diperbarui ${new Date().toLocaleString('id-ID')} WIB`;
  const toast = document.querySelector('#toast'); toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3500);
  pendingUpdate = null;
});

let hidden = false;
document.querySelector('#toggleBalance').addEventListener('click', (event) => {
  hidden = !hidden;
  const value = document.querySelector('.balance-value');
  value.textContent = hidden ? 'Rp •••••••••' : value.dataset.value;
  event.currentTarget.textContent = hidden ? '○' : '◉';
});

document.querySelector('#addTransaction').addEventListener('click', openModal);
document.querySelector('#menuButton').addEventListener('click', () => document.querySelector('#sidebar').classList.toggle('open'));
document.querySelector('#sidebarCollapse').addEventListener('click', () => {
  document.querySelector('.app-shell').classList.toggle('sidebar-collapsed');
});

document.querySelector('#refreshData').addEventListener('click', (event) => {
  const button = event.currentTarget; button.classList.add('is-refreshing'); button.disabled = true;
  setTimeout(() => {
    button.classList.remove('is-refreshing'); button.disabled = false;
    document.querySelector('.footer-note').textContent = `Data terakhir diperbarui ${new Date().toLocaleString('id-ID')} WIB`;
  }, 700);
});
document.querySelector('#resetFilters').addEventListener('click', () => {
  document.querySelectorAll('.filter-bar select').forEach((select) => { select.selectedIndex = 0; });
});
document.querySelectorAll('.filter-bar select').forEach((select) => select.addEventListener('change', () => {
  document.querySelectorAll('.stats-grid article,.metric-grid article,.content-grid .panel').forEach((card) => {
    card.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 260 });
  });
}));
document.querySelector('#projectionSearch').addEventListener('input', (event) => {
  const query = event.target.value.toLocaleLowerCase('id-ID');
  document.querySelectorAll('#projectionBody tr').forEach((row) => { row.hidden = !row.textContent.toLocaleLowerCase('id-ID').includes(query); });
});
document.querySelector('#exportCsv').addEventListener('click', () => {
  const rows = [...document.querySelectorAll('.projection-panel tr')].map((row) => [...row.cells].map((cell) => `"${cell.textContent.trim().replaceAll('"', '""')}"`).join(','));
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' }));
  link.download = `proyeksi-aktual-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click(); URL.revokeObjectURL(link.href);
});
document.querySelectorAll('.nav-item').forEach((item) => item.addEventListener('click', () => {
  document.querySelectorAll('.nav-item').forEach((link) => link.classList.remove('active'));
  item.classList.add('active'); document.querySelector('#sidebar').classList.remove('open');
}));
