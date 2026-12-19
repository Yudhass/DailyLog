export function dateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseLocalDate(value) {
  if (!value) return new Date(NaN);
  if (value instanceof Date) return new Date(value.getFullYear(), value.getMonth(), value.getDate());
  const str = String(value).trim();
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const parsed = new Date(str);
  return Number.isNaN(parsed.getTime())
    ? new Date(NaN)
    : new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

export function keyOfTask(task) {
  const raw = task?.logDate;
  if (!raw) return '';
  const str = String(raw).trim();
  const m = str.match(/^(\d{4}-\d{2}-\d{2})$/);
  if (m) return m[1];
  const d = new Date(str);
  return Number.isNaN(d.getTime()) ? str.slice(0, 10) : dateKey(d);
}

// 0=Min, 1=Sen, ..., 6=Sab (mengikuti Date.getDay()). Default 1 (Senin).
export function normalizeWeekStart(v) {
  const n = Number(v);
  if (!Number.isInteger(n) || n < 0 || n > 6) return 1;
  return n;
}

// Nama hari pendek diurut sesuai awal minggu. Indeks 0 = getDay() Minggu.
const DOW_PENDEK = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export function orderedDowNames(weekStart = 1) {
  const ws = normalizeWeekStart(weekStart);
  return Array.from({ length: 7 }, (_, i) => DOW_PENDEK[(ws + i) % 7]);
}

export function startOfWeek(d, weekStart = 1) {
  const ws = normalizeWeekStart(weekStart);
  const c = new Date(d);
  const off = (c.getDay() - ws + 7) % 7;
  c.setDate(c.getDate() - off);
  c.setHours(0, 0, 0, 0);
  return c;
}

export function monthMatrix(year, month, weekStart = 1) {
  const ws = normalizeWeekStart(weekStart);
  const first = new Date(year, month, 1);
  const offset = (first.getDay() - ws + 7) % 7;
  const start = new Date(year, month, 1 - offset);
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

export function weekDays(anchor, weekStart = 1) {
  const start = startOfWeek(anchor, weekStart);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

export const STATUS = {
  TODO: { label: 'Akan dilakukan', color: 'var(--stone)', bg: 'var(--stone-soft)' },
  IN_PROGRESS: { label: 'Sedang berjalan', color: 'var(--amber)', bg: 'var(--amber-soft)' },
  DONE: { label: 'Selesai', color: 'var(--green)', bg: 'var(--green-soft)' },
};

export function formatTanggal(d) {
  return new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d);
}

export function bulanTahun(d) {
  return new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(d);
}

export function tanggalPendek(d) {
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short' }).format(d);
}

export function awalBulan(d = new Date()) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export function akhirBulan(d = new Date()) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}

export function tambahBulan(d, n) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1);
}

export function jumlahHari(from, to) {
  return Math.max(1, Math.round((parseLocalDate(to) - parseLocalDate(from)) / 86400000) + 1);
}

export function formatRentang(from, to) {
  return `${tanggalPendek(new Date(`${from}T00:00:00`))} - ${tanggalPendek(new Date(`${to}T00:00:00`))}`;
}
