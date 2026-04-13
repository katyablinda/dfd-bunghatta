/**
 * DFD Data Configuration
 * Universitas Bung Hatta - Sistem Informasi
 * Notasi: Gane & Sarson
 */

// ===== TYPES =====
export interface Database {
  id: string;
  name: string;
  shortName: string;
  description: string;
  color: string;
  colorClass: string;
  fields: string[];
}

export interface Unit {
  id: string;
  name: string;
  color: string;
  colorClass: string;
  icon: string;
}

export interface CrossUnitFlow {
  id: string;
  from: string;
  to: string;
  databases: string[];
  label: string;
  description: string;
}

export type UnitActivitiesMap = Record<string, Record<string, string[]>>;

// ===== DATABASE DEFINITIONS =====
export const databases: Database[] = [
  {
    id: 'D1',
    name: 'Database Mahasiswa',
    shortName: 'Mahasiswa',
    description: 'Data registrasi, biodata, status akademik, dan riwayat mahasiswa',
    color: '#3b82f6',
    colorClass: 'd1',
    fields: ['NIM', 'Nama', 'Prodi', 'Angkatan', 'Status', 'IPK', 'Alamat', 'No. Telp'],
  },
  {
    id: 'D2',
    name: 'Database Dosen',
    shortName: 'Dosen',
    description: 'Data kepegawaian, jabatan fungsional, dan kualifikasi dosen',
    color: '#8b5cf6',
    colorClass: 'd2',
    fields: ['NIDN', 'Nama', 'Prodi', 'Jabatan', 'Golongan', 'Pendidikan', 'Sertifikasi'],
  },
  {
    id: 'D3',
    name: 'Database Kurikulum',
    shortName: 'Kurikulum',
    description: 'Data mata kuliah, silabus, RPS, dan struktur kurikulum',
    color: '#10b981',
    colorClass: 'd3',
    fields: ['Kode MK', 'Nama MK', 'SKS', 'Semester', 'Prasyarat', 'Silabus', 'RPS'],
  },
  {
    id: 'D4',
    name: 'Database Ruang Kelas',
    shortName: 'Ruang Kelas',
    description: 'Data ruangan, kapasitas, fasilitas, dan jadwal penggunaan',
    color: '#f59e0b',
    colorClass: 'd4',
    fields: ['Kode Ruang', 'Gedung', 'Lantai', 'Kapasitas', 'Fasilitas', 'Status'],
  },
];

// ===== UNIT DEFINITIONS =====
export const units: Unit[] = [
  { id: 'U1', name: 'Akademik', color: '#3b82f6', colorClass: 'u1', icon: '🎓' },
  { id: 'U2', name: 'Kemahasiswaan (KMS)', color: '#8b5cf6', colorClass: 'u2', icon: '👥' },
  { id: 'U3', name: 'LPPM', color: '#10b981', colorClass: 'u3', icon: '🔬' },
  { id: 'U4', name: 'Penjaminan Mutu', color: '#f59e0b', colorClass: 'u4', icon: '✅' },
  { id: 'U5', name: 'Keuangan', color: '#f43f5e', colorClass: 'u5', icon: '💰' },
  { id: 'U6', name: 'SDM (HR)', color: '#06b6d4', colorClass: 'u6', icon: '🏢' },
  { id: 'U7', name: 'Kerjasama', color: '#6366f1', colorClass: 'u7', icon: '🤝' },
  { id: 'U8', name: 'Pimpinan', color: '#14b8a6', colorClass: 'u8', icon: '👔' },
];

// ===== UNIT ACTIVITIES (per database) =====
export const unitActivities: UnitActivitiesMap = {
  U1: {
    D1: ['Registrasi & Herregistrasi', 'Pengisian KRS/KHS', 'Pengelolaan Nilai & Transkrip', 'Penetapan Status Akademik', 'Wisuda'],
    D2: ['Penugasan Dosen Pengajar', 'Penetapan Dosen Pembimbing', 'Penetapan Dosen Penguji', 'Pemetaan Beban Mengajar'],
    D3: ['Penyusunan Jadwal Perkuliahan', 'Pengelolaan Mata Kuliah', 'Manajemen Silabus & RPS', 'Evaluasi Kurikulum Prodi'],
    D4: ['Alokasi Ruang Perkuliahan', 'Penjadwalan Ruang Ujian', 'Manajemen Jadwal Penggunaan'],
  },
  U2: {
    D1: ['Pendataan Kegiatan Mahasiswa', 'Pengelolaan Beasiswa', 'Organisasi & UKM', 'Bimbingan Konseling', 'Tracer Study'],
    D4: ['Peminjaman Ruang Kegiatan', 'Alokasi Ruang Seminar/Workshop'],
  },
  U3: {
    D1: ['Pendataan Mahasiswa Peneliti', 'PKM (Program Kreativitas Mahasiswa)', 'KKN (Kuliah Kerja Nyata)'],
    D2: ['Pengelolaan Penelitian Dosen', 'Pengabdian kepada Masyarakat', 'Publikasi Ilmiah', 'HKI & Paten'],
    D3: ['Integrasi Hasil Riset ke Kurikulum', 'Pengembangan MK berbasis Riset'],
  },
  U4: {
    D1: ['Evaluasi Kinerja Akademik', 'Survei Kepuasan Mahasiswa', 'Data Akreditasi (BAN-PT)'],
    D2: ['Evaluasi Kinerja Dosen (BKD/LKD)', 'Audit Mutu Internal', 'Penilaian Kecukupan Dosen'],
    D3: ['Evaluasi & Review Kurikulum', 'Pemenuhan Standar SNPT', 'Benchmarking Kurikulum'],
    D4: ['Evaluasi Kecukupan Fasilitas', 'Audit Sarana & Prasarana', 'Standar Rasio Ruang/Mahasiswa'],
  },
  U5: {
    D1: ['Penagihan & Pembayaran SPP/UKT', 'Pengelolaan Dana Beasiswa', 'Billing Wisuda & Administrasi'],
    D2: ['Honor Mengajar & Bimbingan', 'Tunjangan Sertifikasi', 'Remunerasi Dosen'],
    D4: ['Anggaran Pemeliharaan Ruang', 'Biaya Operasional Gedung'],
  },
  U6: {
    D2: ['Data Kepegawaian Dosen', 'Jabatan Fungsional & Pangkat', 'Sertifikasi & Kompetensi', 'Rekrutmen & Mutasi', 'Pengembangan Karir'],
  },
  U7: {
    D1: ['Program Pertukaran Mahasiswa', 'Magang/Internship', 'Double Degree / Joint Degree'],
    D2: ['Program Dosen Tamu', 'Kolaborasi Penelitian', 'Visiting Professor'],
    D3: ['Kurikulum Bersama', 'Transfer Kredit / RPL', 'Joint Curriculum Development'],
  },
  U8: {
    D1: ['Dashboard & Statistik Mahasiswa', 'Laporan Penerimaan Mahasiswa Baru', 'Analisis Kelulusan & Retensi'],
    D2: ['Laporan Kinerja Dosen', 'Rasio Dosen/Mahasiswa', 'Perencanaan Kebutuhan SDM'],
    D3: ['Kebijakan Kurikulum', 'Evaluasi Program Studi', 'Pengambilan Keputusan Strategis'],
    D4: ['Laporan Penggunaan Fasilitas', 'Perencanaan Pengembangan Kampus', 'Anggaran Infrastruktur'],
  },
};

// ===== CROSS-UNIT INTERACTIONS =====
export const crossUnitFlows: CrossUnitFlow[] = [
  {
    id: 'cross-1',
    from: 'U1',
    to: 'U5',
    databases: ['D1'],
    label: 'Validasi Pembayaran untuk KRS',
    description: 'Unit Akademik memvalidasi status pembayaran mahasiswa ke Keuangan sebelum mengizinkan pengisian KRS',
  },
  {
    id: 'cross-2',
    from: 'U1',
    to: 'U4',
    databases: ['D1', 'D2', 'D3'],
    label: 'Data Akreditasi',
    description: 'Unit Akademik menyediakan data mahasiswa, dosen, dan kurikulum untuk keperluan akreditasi oleh Penjaminan Mutu',
  },
  {
    id: 'cross-3',
    from: 'U1',
    to: 'U2',
    databases: ['D1'],
    label: 'Data Mahasiswa Aktif',
    description: 'Unit Akademik menyediakan data status akademik mahasiswa untuk validasi kegiatan kemahasiswaan',
  },
  {
    id: 'cross-4',
    from: 'U3',
    to: 'U6',
    databases: ['D2'],
    label: 'Kinerja Riset Dosen',
    description: 'LPPM melaporkan kinerja penelitian dosen ke SDM sebagai bahan evaluasi dan kenaikan pangkat',
  },
  {
    id: 'cross-5',
    from: 'U6',
    to: 'U5',
    databases: ['D2'],
    label: 'Data Penggajian Dosen',
    description: 'Unit SDM menyediakan data kepegawaian dosen ke Keuangan untuk memproses penggajian dan tunjangan',
  },
  {
    id: 'cross-6',
    from: 'U2',
    to: 'U5',
    databases: ['D1'],
    label: 'Distribusi Beasiswa',
    description: 'Unit Kemahasiswaan mengajukan pencairan dana beasiswa ke Keuangan berdasarkan data mahasiswa penerima',
  },
  {
    id: 'cross-7',
    from: 'U4',
    to: 'U8',
    databases: ['D1', 'D2', 'D3', 'D4'],
    label: 'Laporan Mutu',
    description: 'Penjaminan Mutu menyampaikan laporan evaluasi komprehensif ke Pimpinan untuk pengambilan keputusan strategis',
  },
  {
    id: 'cross-8',
    from: 'U7',
    to: 'U1',
    databases: ['D1', 'D3'],
    label: 'Transfer Kredit & RPL',
    description: 'Unit Kerjasama mengkoordinasikan transfer kredit dari program pertukaran ke Unit Akademik',
  },
  {
    id: 'cross-9',
    from: 'U3',
    to: 'U1',
    databases: ['D3'],
    label: 'Update Kurikulum Riset',
    description: 'LPPM merekomendasikan pembaruan kurikulum berbasis hasil riset terbaru ke Unit Akademik',
  },
  {
    id: 'cross-10',
    from: 'U7',
    to: 'U3',
    databases: ['D2'],
    label: 'Kolaborasi Riset Internasional',
    description: 'Unit Kerjasama memfasilitasi kolaborasi riset internasional dosen melalui LPPM',
  },
];

// ===== DB Color Map =====
export const dbColorMap: Record<string, string> = {
  D1: '#3b82f6',
  D2: '#8b5cf6',
  D3: '#10b981',
  D4: '#f59e0b',
};

// ===== NODE LAYOUT CONFIG =====
// DB index map for computing relative positions
const DB_ORDER = ['D1', 'D2', 'D3', 'D4'];
const UNIT_ROW1 = ['U1', 'U2', 'U3', 'U4'];
const UNIT_ROW2 = ['U5', 'U6', 'U7', 'U8'];

// Horizontal centers per column (DB and Unit share same x-centers)
const COL_X = [180, 580, 980, 1380]; // 4 columns, wider spacing to reduce overlap

// ===== GENERATE REACT FLOW NODES =====
export function generateNodes() {
  const nodes: Array<{
    id: string;
    type: string;
    position: { x: number; y: number };
    data: Record<string, unknown>;
  }> = [];

  // Data Store nodes - Row at top, one per column
  const dbY = 60;
  databases.forEach((db, idx) => {
    nodes.push({
      id: db.id,
      type: 'dataStore',
      position: { x: COL_X[idx], y: dbY },
      data: {
        id: db.id,
        name: db.shortName,
        fullName: db.name,
        description: db.description,
        color: db.color,
        colorClass: db.colorClass,
        fields: db.fields,
      },
    });
  });

  // Process nodes - Row 1: U1-U4 (aligned with DB columns)
  const row1Y = 320;
  UNIT_ROW1.forEach((uid, idx) => {
    const unit = units.find(u => u.id === uid)!;
    const activities = unitActivities[uid];
    const connectedDbs = Object.keys(activities);
    nodes.push({
      id: uid,
      type: 'process',
      position: { x: COL_X[idx], y: row1Y },
      data: {
        id: uid,
        name: unit.name,
        icon: unit.icon,
        color: unit.color,
        colorClass: unit.colorClass,
        activities,
        connectedDbs,
      },
    });
  });

  // Process nodes - Row 2: U5-U8 (aligned with DB columns)
  const row2Y = 720;
  UNIT_ROW2.forEach((uid, idx) => {
    const unit = units.find(u => u.id === uid)!;
    const activities = unitActivities[uid];
    const connectedDbs = Object.keys(activities);
    nodes.push({
      id: uid,
      type: 'process',
      position: { x: COL_X[idx], y: row2Y },
      data: {
        id: uid,
        name: unit.name,
        icon: unit.icon,
        color: unit.color,
        colorClass: unit.colorClass,
        activities,
        connectedDbs,
      },
    });
  });

  return nodes;
}

// ===== HELPERS =====
function getUnitCol(unitId: string): number {
  const r1 = UNIT_ROW1.indexOf(unitId);
  if (r1 !== -1) return r1;
  const r2 = UNIT_ROW2.indexOf(unitId);
  return r2 !== -1 ? r2 : 0;
}

function getUnitRow(unitId: string): 1 | 2 {
  return UNIT_ROW1.includes(unitId) ? 1 : 2;
}

// ===== GENERATE REACT FLOW EDGES =====
export function generateEdges() {
  const edges: Array<Record<string, unknown>> = [];

  // ── DB → Unit edges ──
  // For each DB, collect which units connect to it and spread handles horizontally
  // so multiple arrows from/to the same DB don't overlap.

  // Group connections: dbId -> list of unitIds
  const dbToUnits: Record<string, string[]> = {};
  DB_ORDER.forEach(dbId => { dbToUnits[dbId] = []; });
  Object.entries(unitActivities).forEach(([unitId, dbActivities]) => {
    Object.keys(dbActivities).forEach(dbId => {
      if (dbToUnits[dbId]) dbToUnits[dbId].push(unitId);
    });
  });

  Object.entries(unitActivities).forEach(([unitId, dbActivities]) => {
    Object.entries(dbActivities).forEach(([dbId, activities]) => {
      const db = databases.find(d => d.id === dbId)!;
      const unit = units.find(u => u.id === unitId)!;

      const dbIdx = DB_ORDER.indexOf(dbId);         // 0-3
      const unitCol = getUnitCol(unitId);            // 0-3

      // Compute a small horizontal offset so edges that share the same
      // source DB node fan out and don't pile on top of each other.
      const siblingsOfDb = dbToUnits[dbId];          // all units connected to this DB
      const siblingIdx = siblingsOfDb.indexOf(unitId);
      const siblingCount = siblingsOfDb.length;
      // Spread from -0.3 to +0.3 of node width around center
      const spreadFraction = siblingCount > 1
        ? (siblingIdx / (siblingCount - 1)) - 0.5
        : 0;

      // Is the unit directly below (same column) or to the side?
      const sameCol = dbIdx === unitCol;

      // Use bezier with explicit offsets for non-same-column connections
      const edgeType = sameCol ? 'smoothstep' : 'bezier';

      edges.push({
        id: `${dbId}-${unitId}`,
        source: dbId,
        target: unitId,
        type: edgeType,
        animated: false,
        // pathOptions only applies to smoothstep/step
        ...(edgeType === 'smoothstep' ? { pathOptions: { offset: Math.round(spreadFraction * 60) } } : {}),
        style: { stroke: db.color, strokeWidth: 2 },
        markerEnd: { type: 'arrowclosed', color: db.color, width: 16, height: 12 },
        data: { dbId, unitId, activities, dbName: db.shortName, unitName: unit.name },
      });
    });
  });

  // ── Cross-unit edges ──
  // Give each flow a unique bend so same-source or same-target flows
  // don't collapse into one line.
  crossUnitFlows.forEach((flow, flowIdx) => {
    const fromUnit = units.find(u => u.id === flow.from)!;
    const toUnit = units.find(u => u.id === flow.to)!;

    const fromRow = getUnitRow(flow.from);
    const toRow = getUnitRow(flow.to);

    // Count how many cross flows share the same from→to row pair
    // to stagger them with different curvatures.
    const peerFlows = crossUnitFlows.filter(f =>
      getUnitRow(f.from) === fromRow && getUnitRow(f.to) === toRow
    );
    const peerIdx = peerFlows.indexOf(flow);
    const peerCount = peerFlows.length;

    // Base curvature: vary between 0.15 and 0.55 per peer
    const curvature = peerCount > 1
      ? 0.15 + (peerIdx / (peerCount - 1)) * 0.4
      : 0.3 + (flowIdx % 3) * 0.1;

    // Within-row (same row): use curved bezier
    // Cross-row: use smoothstep for clarity
    const sameRow = fromRow === toRow;

    // Color: derive a soft hue from both unit colors for the flow
    const crossColors = [
      '#94a3b8', '#a78bfa', '#34d399', '#fb923c',
      '#f472b6', '#38bdf8', '#a3e635', '#fbbf24',
      '#c084fc', '#4ade80',
    ];
    const strokeColor = crossColors[flowIdx % crossColors.length];

    edges.push({
      id: `cross-${flow.from}-${flow.to}`,
      source: flow.from,
      target: flow.to,
      type: sameRow ? 'bezier' : 'smoothstep',
      animated: true,
      label: flow.label,
      ...(sameRow ? { pathOptions: { curvature } } : {
        pathOptions: { offset: 20 + peerIdx * 30 },
      }),
      style: {
        stroke: strokeColor,
        strokeWidth: 1.8,
        strokeDasharray: '7 3',
      },
      labelStyle: {
        fontSize: 9,
        fontFamily: 'var(--font-sans)',
        fontWeight: 600,
        fill: strokeColor,
      },
      labelBgStyle: {
        fill: 'hsl(var(--card))',
        stroke: strokeColor,
        strokeWidth: 0.8,
        rx: 4,
        ry: 4,
        opacity: 0.97,
      },
      labelBgPadding: [6, 4] as [number, number],
      markerEnd: { type: 'arrowclosed', color: strokeColor, width: 14, height: 10 },
      data: {
        from: flow.from,
        to: flow.to,
        fromName: fromUnit.name,
        toName: toUnit.name,
        databases: flow.databases,
        description: flow.description,
        isCrossUnit: true,
      },
    });
  });

  return edges;
}
