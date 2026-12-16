const toast = (t) => { const e = document.getElementById('toast'); e.textContent = t; e.classList.add('show'); setTimeout(() => e.classList.remove('show'), 2600); };
const post = (u, d) => fetch(u, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d || {}) }).then(r => r.json());
async function setujui(key) { const r = await post('/api/setujui', { key }); if (r.ok) { toast('Pengiriman disetujui'); setTimeout(() => location.reload(), 500); } }
async function ubah(key, kg, cust) {
  const c = prompt('Tujuan pengiriman:', cust); if (c === null) return;
  const q = prompt('Jumlah (kg):', kg); if (q === null || isNaN(q) || q <= 0) return;
  const r = await post('/api/ubah', { key, kg: q, cust: c }); if (r.ok) { toast('Pengiriman diubah'); setTimeout(() => location.reload(), 500); }
}
async function optimasi() {
  const r = await post('/api/optimasi');
  document.querySelectorAll('.waktu').forEach(e => e.textContent = r.waktu);
  toast(`Optimasi selesai: ${r.n} rekomendasi dalam ${r.waktu}`);
}
