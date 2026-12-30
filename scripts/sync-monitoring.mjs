// Sinkron hasil Monitoring Akreditasi RME RS Umum Budi Asta dari Google Sheet
// ke data tertanam di docs/monitoring/index.html. Tanpa dependensi eksternal.

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PAGE = resolve(ROOT, 'docs/monitoring/index.html');

const SHEET_ID = '1UXH0MRv2NKvOzEVEzOUHgLwRQXoONroCN5fXMd0JKjw';
const GID = '1561195476'; // Rekap Penilaian Akreditasi Desember (18 Des)
const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${GID}`;
const HEAD_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&gid=${GID}&range=A1:O4`;
const SOURCE_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/htmlview?gid=${GID}`;
const SHEET_TITLE = 'Rekap Penilaian Akreditasi Desember (18 Des)';
const HOSPITAL = 'RS Umum Budi Asta';

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cell += '"'; i++; }
        else quoted = false;
      } else cell += ch;
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      row.push(cell.trim()); cell = '';
    } else if (ch === '\r') {
      // abaikan CR
    } else if (ch === '\n') {
      row.push(cell.trim()); rows.push(row); row = []; cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length || row.length) { row.push(cell.trim()); rows.push(row); }
  return rows;
}

const res = await fetch(CSV_URL, { redirect: 'follow' });
if (!res.ok) throw new Error(`Gagal mengambil Sheet: HTTP ${res.status}`);
const rows = parseCsv(await res.text());

const headRes = await fetch(HEAD_URL, { redirect: 'follow' });
if (!headRes.ok) throw new Error(`Gagal mengambil judul kolom: HTTP ${headRes.status}`);
const headText = await headRes.text();
const headJson = JSON.parse(headText.slice(headText.indexOf('{')).replace(/\);\s*$/, ''));
const monthCells = headJson.table.rows[0].c;
const month1 = monthCells[5]?.v || 'Bulan 1';
const month2 = monthCells[6]?.v || 'Bulan 2';

const start = rows.findIndex(r => (r[3] || '').trim().toLowerCase() === HOSPITAL.toLowerCase());
if (start === -1) throw new Error(`Baris ${HOSPITAL} tidak ditemukan di Sheet`);

const head = rows[start];
const modules = [];
for (let i = start + 1; i < rows.length; i++) {
  const r = rows[i];
  if ((r[2] || '').trim()) break; // masuk rumah sakit berikutnya
  const name = (r[4] || '').trim();
  if (!name || name.toLowerCase() === 'skor') continue;
  modules.push({
    name,
    first: r[5] || '',
    second: r[6] || '',
    igd: r[7] || '',
    rajal: r[8] || '',
    ranap: r[9] || '',
    capaian: r[10] || '',
    below80: r[11] || '',
  });
}
if (modules.length < 5) throw new Error(`Baris modul terlalu sedikit (${modules.length})`);

const updatedAt = new Intl.DateTimeFormat('id-ID', {
  timeZone: 'Asia/Jakarta',
  day: 'numeric', month: 'short', year: 'numeric',
  hour: '2-digit', minute: '2-digit', hour12: false,
}).format(new Date()).replace(/\./g, ':') + ' WIB';

const data = {
  hospital: head[3],
  code: head[2],
  sheet: SHEET_TITLE,
  months: { first: month1, second: month2 },
  score: {
    konsistensi: head[10] || '',
    kelengkapan: head[11] || '',
    nilaiAkhir: head[12] || '',
  },
  modules,
  updatedAt,
  sourceUrl: SOURCE_URL,
};

const json = JSON.stringify(data, null, 2);
const html = readFileSync(PAGE, 'utf8');
const marker = /(<script id="monitoring-data" type="application\/json">)[\s\S]*?(<\/script>)/;
if (!marker.test(html)) throw new Error('Penanda data tidak ditemukan di index.html');
const eol = html.includes('\r\n') ? '\r\n' : '\n';
const next = html.replace(marker, (_, awal, akhir) =>
  awal + eol + json.split('\n').join(eol) + eol + akhir);

const previous = html.match(marker)?.[0] || '';
const nextBlock = next.match(marker)?.[0] || '';
// Bandingkan blok data tanpa timestamp agar tidak commit ulang bila angka belum berubah
const stripTime = s => s.replace(/"updatedAt": "[^"]*"/, '"updatedAt": ""');
if (stripTime(previous) === stripTime(nextBlock)) {
  console.log('Tidak ada perubahan angka; halaman dibiarkan.');
  process.exit(0);
}

writeFileSync(PAGE, next, 'utf8');
console.log(`Diperbarui: ${data.hospital} — Nilai Akhir ${data.score.nilaiAkhir}, ${modules.length} modul (${updatedAt})`);
