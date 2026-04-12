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

// ===== GENERATE REACT FLOW NODES =====
export function generateNodes() {
  const nodes: Array<{
    id: string;
    type: string;
    position: { x: number; y: number };
    data: Record<string, unknown>;
  }> = [];

  // Data Store nodes - horizontal row at top
  const dbStartX = 150;
  const dbSpacing = 420;
  const dbY = 50;

  databases.forEach((db, idx) => {
    nodes.push({
      id: db.id,
      type: 'dataStore',
      position: { x: dbStartX + idx * dbSpacing, y: dbY },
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

  // Process nodes - Row 1: U1-U4
  const row1Units = ['U1', 'U2', 'U3', 'U4'];
  const row1Y = 280;
  const row1StartX = 80;
  const row1Spacing = 420;

  row1Units.forEach((uid, idx) => {
    const unit = units.find(u => u.id === uid)!;
    const activities = unitActivities[uid];
    const connectedDbs = Object.keys(activities);

    nodes.push({
      id: uid,
      type: 'process',
      position: { x: row1StartX + idx * row1Spacing, y: row1Y },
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

  // Process nodes - Row 2: U5-U8
  const row2Units = ['U5', 'U6', 'U7', 'U8'];
  const row2Y = 620;
  const row2StartX = 80;
  const row2Spacing = 420;

  row2Units.forEach((uid, idx) => {
    const unit = units.find(u => u.id === uid)!;
    const activities = unitActivities[uid];
    const connectedDbs = Object.keys(activities);

    nodes.push({
      id: uid,
      type: 'process',
      position: { x: row2StartX + idx * row2Spacing, y: row2Y },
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

// ===== GENERATE REACT FLOW EDGES =====
export function generateEdges() {
  const edges: Array<Record<string, unknown>> = [];

  // DB -> Unit edges
  Object.entries(unitActivities).forEach(([unitId, dbActivities]) => {
    Object.entries(dbActivities).forEach(([dbId, activities]) => {
      const db = databases.find(d => d.id === dbId)!;
      const unit = units.find(u => u.id === unitId)!;

      const edgeId = `${dbId}-${unitId}`;
      const label = activities.slice(0, 2).join(', ') + (activities.length > 2 ? ` (+${activities.length - 2})` : '');

      edges.push({
        id: edgeId,
        source: dbId,
        target: unitId,
        type: 'smoothstep',
        animated: false,
        label,
        style: { stroke: db.color, strokeWidth: 1.8 },
        labelStyle: { fontSize: 9, fontFamily: 'var(--font-sans)', fontWeight: 500, fill: 'hsl(var(--muted-foreground))' },
        labelBgStyle: { fill: 'hsl(var(--card))', stroke: 'hsl(var(--border))', strokeWidth: 0.5, rx: 4, ry: 4, opacity: 0.95 },
        labelBgPadding: [6, 4] as [number, number],
        markerEnd: { type: 'arrowclosed', color: db.color, width: 16, height: 12 },
        data: { dbId, unitId, activities, dbName: db.shortName, unitName: unit.name },
      });
    });
  });

  // Cross-unit edges
  crossUnitFlows.forEach((flow) => {
    const fromUnit = units.find(u => u.id === flow.from)!;
    const toUnit = units.find(u => u.id === flow.to)!;

    edges.push({
      id: `cross-${flow.from}-${flow.to}`,
      source: flow.from,
      target: flow.to,
      type: 'smoothstep',
      animated: true,
      label: flow.label,
      style: { stroke: '#94a3b8', strokeWidth: 1.5, strokeDasharray: '6 3' },
      labelStyle: { fontSize: 9, fontFamily: 'var(--font-sans)', fontWeight: 500, fill: '#94a3b8' },
      labelBgStyle: { fill: 'hsl(var(--card))', stroke: 'hsl(var(--border))', strokeWidth: 0.5, rx: 4, ry: 4, opacity: 0.95 },
      labelBgPadding: [6, 4] as [number, number],
      markerEnd: { type: 'arrowclosed', color: '#94a3b8', width: 14, height: 10 },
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
