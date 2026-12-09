import logo from './assets/logo.jpg'
import direktur from './assets/direktur.jpg'
import wakil from './assets/wakil.jpg'
import pullup from './assets/pullup.jpg'
import stepper from './assets/stepper.jpg'
import so from './assets/so.jpg'
import iso9001 from './assets/iso9001.jpg'
import iso45001 from './assets/iso45001.jpg'
import awardFacility from './assets/award-facility.jpg'
import awardMhc from './assets/award-mhc.jpg'

export const images = { logo, so }

export const company = {
  name: 'PT Clavia Celestia Company',
  short: 'Clavia Celestia',
  tagline: 'Facility Layout & Industrial Engineering Consultancy',
  founded: '14 Maret 2012',
  address:
    'Jl. Raya Cicalengka - Majalaya, Mandalasari, Kec. Cikancung, Kabupaten Bandung, Jawa Barat 40396',
  mapsUrl: 'https://maps.app.goo.gl/eHbKgXZ56hdnZiiX7?g_st=aw',
  mapsEmbed:
    'https://www.google.com/maps?q=Jl.+Raya+Cicalengka+-+Majalaya,+Mandalasari,+Cikancung,+Kabupaten+Bandung&output=embed',
  email: 'claviacelestiacompany@gmail.com',
  phone: '0889-0645-3279',
  phoneRaw: '6288906453279',
}

export const nav = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'layanan', label: 'Layanan' },
  { id: 'sertifikasi', label: 'Sertifikasi' },
  { id: 'organisasi', label: 'Organisasi' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'analisis', label: 'Analisis' },
  { id: 'kontak', label: 'Kontak' },
]

export const stats = [
  { value: '2012', label: 'Berdiri di Bandung' },
  { value: '9', label: 'Divisi spesialis' },
  { value: '4', label: 'Sertifikasi ISO' },
  { value: '4', label: 'Penghargaan' },
]

export const services = [
  {
    icon: 'flow',
    title: 'Analisis Aliran Material',
    desc: 'Menemukan hambatan dan jarak perpindahan yang boros.',
  },
  {
    icon: 'layout',
    title: 'Perancangan Tata Letak',
    desc: 'Alternatif layout yang sesuai produk dan kapasitas produksi.',
  },
  {
    icon: 'cube',
    title: 'Visualisasi 2D & 3D',
    desc: 'Rancangan yang mudah dilihat dan dipahami sebelum diterapkan.',
  },
  {
    icon: 'coin',
    title: 'Perhitungan Ongkos Material Handling',
    desc: 'Hasil rancangan yang terukur dalam rupiah.',
  },
]

export const misi = [
  'Menyediakan rancangan tata letak fasilitas yang efisien sesuai kebutuhan dan kapasitas produksi klien.',
  'Menerapkan metode perancangan yang sistematis, akurat, dan dapat dipertanggungjawabkan secara ilmiah.',
  'Mengembangkan kemampuan tim konsultan secara berkelanjutan melalui pelatihan dan pengalaman proyek.',
  'Menjaga hubungan kerja sama yang baik dan saling percaya dengan seluruh klien.',
]

export const certifications = [
  { code: 'ISO 9001:2015', name: 'Sistem Manajemen Mutu', image: iso9001 },
  { code: 'ISO 45001:2018', name: 'Sistem Manajemen K3', image: iso45001 },
  { code: 'ISO 14001', name: 'Sistem Manajemen Lingkungan' },
  { code: 'ISO 41001', name: 'Sistem Manajemen Fasilitas' },
  { code: 'SMK3', name: 'Sistem Manajemen Keselamatan & Kesehatan Kerja' },
]

export const awards = [
  {
    year: '2024',
    title: 'Silver Award Tingkat Nasional',
    by: 'Konsultan Tata Letak Fasilitas',
  },
  {
    year: '2021',
    title: 'Facility Design Innovation Award',
    by: 'Institute of Facility Planning & Optimization (IFPO)',
    desc: 'Inovasi alternatif desain layout, termasuk model template 3D yang membantu klien memahami hasil rancangan secara visual.',
    image: awardFacility,
  },
  {
    year: '2020',
    title: 'Material Handling Cost Reduction Award',
    by: 'Material Handling & Logistics Institute (MHLI)',
    desc: 'Rancangan tata letak yang memperpendek jarak perpindahan material dan menurunkan ongkos material handling di berbagai proyek klien.',
    image: awardMhc,
  },
  {
    year: '2018',
    title: 'Konsultan Tata Letak Terbaik Tingkat Regional',
    by: 'Penghargaan Regional',
  },
]

export const leaders = [
  {
    role: 'Direktur',
    name: 'Liestia Fri Sepia, S.T., M.T.',
    photo: direktur,
    ttl: 'Bandung, 09 September 1986',
    edu: ['S1 Teknik Industri, ITENAS', 'S2 Teknik Industri, ITB'],
    addr: 'Bandung, Jawa Barat',
    email: 'liestiafrisepia@gmail.com',
  },
  {
    role: 'Wakil Direktur',
    name: 'Clara Veananda, S.T., M.T.',
    photo: wakil,
    ttl: 'Magetan, 22 November 1985',
    edu: ['S1 Teknik Industri, ITENAS', 'S2 Teknik Industri, UGM'],
    addr: 'Bandung, Jawa Barat',
    email: 'veanandac@gmail.com',
  },
]

export const divisions = [
  {
    name: 'Produksi',
    members: [
      { role: 'Kepala Divisi', name: 'Lee Jae-Wook, S.T.', ttl: 'Jakarta, 11 Januari 1985', edu: 'S1 Teknik Industri, ITS', addr: 'Jakarta Selatan, DKI Jakarta', email: 'jaewook@gmail.com' },
      { role: 'Staff', name: 'Kim Bum, S.T.', ttl: 'Jakarta, 07 Maret 1985', edu: 'S1 Teknik Industri, UGM', addr: 'Jakarta Selatan, DKI Jakarta', email: 'bumki@gmail.com' },
    ],
  },
  {
    name: 'Penjaminan Mutu',
    members: [
      { role: 'Kepala Divisi', name: 'Cha Eun Woo, S.T.', ttl: 'Bandung, 26 Desember 1986', edu: 'S1 Teknik Industri, UGM', addr: 'Bandung, Jawa Barat', email: 'woonii@gmail.com' },
      { role: 'Staff', name: 'Kim Ji-won, S.T.', ttl: 'Bandung, 14 Juli 1986', edu: 'S1 Teknik Industri, ITB', addr: 'Bandung, Jawa Barat', email: 'jiwon@gmail.com' },
    ],
  },
  {
    name: 'Pemasaran & Penjualan',
    members: [
      { role: 'Kepala Divisi', name: 'Han So Hee, S.M.', ttl: 'Jakarta, 06 April 1985', edu: 'S1 Manajemen, UI', addr: 'Jakarta Utara, DKI Jakarta', email: 'hhsohee@gmail.com' },
      { role: 'Staff', name: 'Ikbal Ramadhan, S.M.', ttl: 'Bandung, 19 Maret 1986', edu: 'S1 Manajemen, UI', addr: 'Bandung, Jawa Barat', email: 'dhannnn@gmail.com' },
    ],
  },
  {
    name: 'Finansial & Keuangan',
    members: [
      { role: 'Divisi', name: 'Chanikarn Primly, S.Ak.', ttl: 'Surabaya, 10 Maret 1986', edu: 'S1 Akuntansi, UB', addr: 'Surabaya, Jawa Timur', email: 'primly77@gmail.com' },
    ],
  },
  {
    name: 'Sumber Daya Manusia',
    members: [
      { role: 'Divisi', name: 'Go Youn-jung, S.Psi.', ttl: 'Semarang, 18 Mei 1986', edu: 'S1 Psikologi, UB', addr: 'Semarang, Jawa Tengah', email: 'younyo@gmail.com' },
    ],
  },
  {
    name: 'Rantai Pasok',
    members: [
      { role: 'Kepala Divisi', name: 'Jude Belligham, S.T.', ttl: 'Bandung, 20 Juni 1986', edu: 'S1 Teknik Logistik, UISI', addr: 'Bandung, Jawa Barat', email: 'belighamjd@gmail.com' },
      { role: 'Staff', name: 'Fattah Syah, S.T.', ttl: 'Jakarta, 02 September 1987', edu: 'S1 Teknik Logistik, UISI', addr: 'Jakarta, DKI Jakarta', email: 'Fattsyah@gmail.com' },
    ],
  },
  {
    name: 'Teknologi Informasi (IT)',
    members: [
      { role: 'Kepala Divisi', name: 'Bright Vachirawit, S.Kom.', ttl: 'Bandung, 20 Juni 1986', edu: 'S1 Teknik Informatika, ITENAS', addr: 'Bandung, Jawa Barat', email: 'vachirawit@gmail.com' },
      { role: 'Staff', name: 'Byeon Woo-seok, S.Kom.', ttl: 'Bandung, 05 November 1986', edu: 'S1 Teknik Informatika, ITENAS', addr: 'Bandung, Jawa Barat', email: 'woosoek@gmail.com' },
    ],
  },
  {
    name: 'K3 Lapangan',
    members: [
      { role: 'Divisi', name: 'Ramzi Al-Muzaki, S.T.', ttl: 'Bandung, 28 Mei 1986', edu: 'S1 Teknik Industri, ITB', addr: 'Bandung, Jawa Barat', email: 'muzakiram@gmail.com' },
    ],
  },
  {
    name: 'Customer Service',
    members: [
      { role: 'Divisi', name: 'Oliver Roberts, S.I.Kom.', ttl: 'Denpasar, 28 Mei 1986', edu: 'S1 Ilmu Komunikasi, Unpad', addr: 'Denpasar, Bali', email: 'oroberts@gmail.com' },
    ],
  },
]

export const project = {
  client: 'PT Xycrøɳëx Vőrėllĺ Qălțriχ',
  intro:
    'PT Xycrøɳëx Vőrėllĺ Qălțriχ memproduksi dua alat utama yang mendukung aktivitas kebugaran, yaitu Pull Up Bar dan Twist Mini Stepper. Kedua produk ini menjadi dasar perancangan tata letak fasilitas produksinya.',
}

const rows = (prefix, names) =>
  names.map((n, i) => [`${prefix}-${String(i + 1).padStart(2, '0')}`, n])

export const products = [
  {
    key: 'pullup',
    tab: 'Pull Up Bar',
    title: 'Pull Up Bar',
    image: pullup,
    desc: 'Alat latihan kekuatan otot tubuh bagian atas yang dirancang agar pengguna dapat melakukan gerakan pull up, chin up, maupun dips dengan nyaman dan aman.',
    rows: rows('KPU', [
      'Rangka Vertikal Utama',
      'Rangka Pegangan Utama Bawah',
      'Dudukan Rangka Penopang Utama',
      'Rangka Penopang Siku',
      'Rangka Pegangan Utama Depan',
      'Rangka Penghubung Tengah',
      'Plat Sambungan Penghubung',
      'Rangka Penopang Utama Atas',
      'Cincin Pengait',
      'Rangka Penyangga Tengah',
      'Plat Sambungan Pegangan Tengah',
      'Rangka Pengangan Tengah',
      'Rangka Pegangan Utama',
      'Plat Sambungan Pegangan',
      'Rangka Pengait Dinding',
      'Karet Pegangan',
      'Satu Set Bantalan Tubuh',
      'Bantalan Karet Penahan Dinding',
    ]),
  },
  {
    key: 'stepper',
    tab: 'Twist Mini Stepper',
    title: 'Twist Mini Stepper',
    image: stepper,
    desc: 'Alat latihan kardio yang membantu pengguna melatih otot kaki, pinggang, dan lengan secara bersamaan.',
    rows: rows('KMS', [
      'Rangka Utama Depan',
      'Plat Dudukan Rangka Utama',
      'Penyangga Utama',
      'Dudukan Hidrolik Bawah',
      'Rangka Utama Belakang',
      'Penyangga Rangka Utama',
      'Penghubung Pedal',
      'Sambungan Engsel',
      'Dudukan Pedal',
      'Dudukan Hidrolik Atas',
      'Batang Pegangan',
      'Satu Set Plastik Pegangan',
      'Hidrolik',
      'Display',
      'Satu Set Pengunci',
      'Satu Set Karet',
    ]),
  },
  {
    key: 'penunjang',
    tab: 'Komponen Penunjang',
    title: 'Komponen Penunjang',
    desc: 'Pengikat, bahan kimia pelapis, pelabelan, dan pengemasan yang mendukung proses produksi dan perakitan kedua produk.',
    rows: rows('P', [
      'Baut', 'Mur', 'Ring Plat', 'Kawal Elektroda', 'Dynabolt', 'Alkaline (NaOH + KOH)', 'Aqua DM',
      'Varnish', 'Inspecting Label', 'SNI Label', 'Plastic Stretch', 'Plastic Bag', 'Masking Tape',
      'Packing Case', 'Packing Tase', 'Cat',
    ]),
  },
]

export const workflow = [
  ['AC & OPC', 'Assembly Chart dan Operation Process Chart untuk memetakan urutan komponen dan operasi.'],
  ['PC & Routing Sheet', 'Process Chart serta penentuan kebutuhan mesin dan estimasi waktu proses.'],
  ['MPPC', 'Multi Product Process Chart untuk keterkaitan aliran proses antarproduk.'],
  ['LLP & LLK', 'Perhitungan luas lantai produksi, gudang, dan luas lantai kantor.'],
  ['OMH, FTC & OI Chart', 'Ongkos Material Handling, From To Chart, dan Outflow-Inflow Chart.'],
  ['Skala Prioritas, ARD & ARC', 'Penentuan kedekatan antaraktivitas produksi dan seluruh fasilitas.'],
  ['AAD & Template 2D/3D', 'Area Allocation Diagram, template 2D (AutoCAD), dan visualisasi 3D (SketchUp).'],
  ['Evaluasi Template', 'Pengukuran 5 indeks pemanfaatan ruang dan finalisasi OMH template.'],
]

export const OMH_TOTAL = 6662883.18

export const omhAreas = [
  { name: 'Storage I', value: 2609818.71, pct: 39.17, color: 'bg-burgundy-700' },
  { name: 'Storage II', value: 2677671.53, pct: 40.19, color: 'bg-gold-500' },
  { name: 'Warehouse', value: 1375392.94, pct: 20.64, color: 'bg-burgundy-400' },
]

export const formatIDR = (v) =>
  'Rp' + v.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
