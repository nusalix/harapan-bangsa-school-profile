// Central content source for the HBICS demo site.
// Compiled from public information about Sekolah Kristen Harapan Bangsa Balikpapan.

import {
  GraduationCap,
  Users,
  Award,
  CalendarClock,
  BookOpen,
  Microscope,
  Music2,
  Palette,
  Dumbbell,
  Library,
  Laptop2,
  Baby,
  Sparkles,
  HeartHandshake,
  Globe2,
  Lightbulb,
  ShieldCheck,
  Rocket,
} from 'lucide-react'

export const school = {
  name: 'Sekolah Kristen Harapan Bangsa',
  shortName: 'HBICS',
  fullName: 'Harapan Bangsa Integrated Christian School',
  city: 'Balikpapan',
  foundation: 'Yayasan Tunas Cahaya Bangsa',
  founded: 2008,
  address:
    'Jl. Indrakila No. 99 G, RT.04, Gunung Samarinda Baru, Balikpapan Utara, Kalimantan Timur 76125',
  phone: '0542 721 26xx',
  whatsapp: '+62 813-5011-4557',
  whatsappLink:
    'https://wa.me/6281350114557?text=Halo%20HBICS%2C%20saya%20ingin%20bertanya%20mengenai%20PPDB%20Tahun%20Ajaran%20baru.',
  email: 'info@hbics.sch.id',
  website: 'hbics.sch.id',
  instagram: 'https://www.instagram.com/harapanbangsa_balikpapan/',
  mapsQuery: 'Sekolah Harapan Bangsa Balikpapan, Jl. Indrakila, Balikpapan',
  tagline: 'Mendidik Generasi Berkarakter Kristus untuk Indonesia',
  vision:
    'Menjadi sekolah terbaik dalam pelayanan, yang memaksimalkan pendidikan generasi berkarakter Kristus yang menghasilkan karya unggul bagi Indonesia.',
}

// Real photos pulled from the school's live site (hbics.sch.id) for the demo.
const U = 'https://hbics.sch.id/wp-content/uploads'
export const images = {
  logo: `${U}/2021/08/LOGO-ADA-SEKOLAH-KARYANYA-2.png`,
  classroom1: `${U}/2021/09/eb9f21fc-ac22-4b03-b408-da39a069c8b8-1536x1024.jpeg`,
  classroom2: `${U}/2021/09/thumbnail-2.jpeg`,
  classroom3: `${U}/2021/09/Screenshot-1-1536x864.png`,
  computerLab: `${U}/2021/10/Hnet.com-image-13.jpg`,
  scienceLab: `${U}/2021/10/LAB-BIO1-1536x1024.jpg`,
  scienceLab2: `${U}/2021/09/ea56e996-74fc-4fc2-a522-43b43dd13045-1536x1024.jpeg`,
  sports1: `${U}/2021/09/IMG_0792.jpg`,
  sports2: `${U}/2021/09/IMG_0791.jpg`,
  sports3: `${U}/2021/09/IMG_0788.jpg`,
  art1: `${U}/2021/09/IMG_0766.jpg`,
  art2: `${U}/2021/10/Hnet.com-image-8.jpg`,
  art3: `${U}/2021/09/IMG_4347JPG.jpg`,
  music: `${U}/2021/10/Hnet.com-image-22-1.jpg`,
  dpc1: `${U}/2021/10/Hnet.com-image-9-1-1024x691.jpg`,
  dpc2: `${U}/2021/10/Hnet.com-image-4-3-768x691.jpg`,
  dpc3: `${U}/2021/10/Hnet.com-image-7-2-768x691.jpg`,
}

export const stats = [
  { icon: Users, value: 750, suffix: '+', label: 'Siswa Aktif' },
  { icon: GraduationCap, value: 50, suffix: '+', label: 'Guru Bertalenta' },
  { icon: Award, value: 500, suffix: '+', label: 'Lulusan Terbaik' },
  { icon: CalendarClock, value: 2008, suffix: '', label: 'Berdiri Sejak', noPlus: true },
]

export const missions = [
  {
    icon: HeartHandshake,
    title: 'Karakter Mulia',
    text: 'Membangun karakter mulia yang berlandaskan nilai-nilai Kekristenan dalam setiap aspek pembelajaran.',
  },
  {
    icon: Lightbulb,
    title: 'Tujuan Hidup',
    text: 'Mengarahkan siswa menemukan tujuan hidup yang benar sejak usia dini.',
  },
  {
    icon: Rocket,
    title: 'Maksimalkan Potensi',
    text: 'Menggali dan mengembangkan potensi setiap siswa secara maksimal.',
  },
  {
    icon: Sparkles,
    title: 'Inovasi & Kreasi',
    text: 'Memfasilitasi siswa untuk berinovasi dan menciptakan karya nyata.',
  },
  {
    icon: ShieldCheck,
    title: 'Pelayanan Unggul',
    text: 'Memberikan pelayanan terbaik kepada seluruh pemangku kepentingan sekolah.',
  },
  {
    icon: Globe2,
    title: 'Wawasan Global',
    text: 'Mempersiapkan siswa berkompetisi di tingkat global melalui kurikulum Cambridge.',
  },
]

// "Sekolah K.A.R.Y.A" — the school's educational framework since March 2020
export const karya = [
  { letter: 'K', word: 'Karakter', desc: 'Pembentukan karakter Kristus sebagai fondasi utama.' },
  { letter: 'A', word: 'Akademik', desc: 'Standar akademik nasional dan internasional Cambridge.' },
  { letter: 'R', word: 'Relasi', desc: 'Relasi sehat antara siswa, guru, dan orang tua.' },
  { letter: 'Y', word: 'Yakin', desc: 'Menumbuhkan iman dan keyakinan diri yang kokoh.' },
  { letter: 'A', word: 'Aksi', desc: 'Mewujudkan pembelajaran menjadi karya dan aksi nyata.' },
]

export const levels = [
  {
    id: 'hhk',
    icon: Baby,
    name: 'Happy Holy Kids',
    age: 'Usia 2–6 Tahun',
    tag: 'Playgroup & TK',
    color: 'from-pink-500 to-rose-500',
    img: images.dpc2,
    blurb:
      'Pendidikan anak usia dini yang menumbuhkan rasa ingin tahu, kemandirian, dan nilai-nilai kebenaran melalui bermain dan belajar yang menyenangkan.',
    highlights: ['Dramatic Play Center', 'Pembelajaran berbasis bermain', 'Stimulasi motorik & sensorik'],
  },
  {
    id: 'sd',
    icon: BookOpen,
    name: 'Sekolah Dasar (SD)',
    age: 'Grade 1–6',
    tag: 'Kurikulum Nasional + Cambridge',
    color: 'from-brand-500 to-brand-700',
    img: images.classroom1,
    blurb:
      'Memadukan Kurikulum Nasional (K-13) dengan Cambridge untuk Bahasa Inggris. Siswa diajak berpikir kritis sejak dini melalui eksperimen dan field trip.',
    highlights: ['Career Fair', 'Kidspreneurship', '15+ Ekstrakurikuler (robotik, coding, tari)'],
  },
  {
    id: 'smp',
    icon: Microscope,
    name: 'Sekolah Menengah Pertama (SMP)',
    age: 'Grade 7–9',
    tag: 'Kurikulum Cambridge',
    color: 'from-indigo-500 to-violet-700',
    img: images.scienceLab2,
    blurb:
      'Menggunakan kurikulum Cambridge yang menekankan penalaran, riset, dan kemampuan berbahasa Inggris untuk mempersiapkan siswa menuju jenjang internasional.',
    highlights: ['Cambridge Lower Secondary', 'Beasiswa Rapor & Prestasi', 'Lab Sains lengkap'],
  },
  {
    id: 'sma',
    icon: GraduationCap,
    name: 'Sekolah Menengah Atas (SMA)',
    age: 'Grade 10–12',
    tag: 'Cambridge IGCSE',
    color: 'from-gold-500 to-amber-600',
    img: images.computerLab,
    blurb:
      'Program IGCSE dengan sertifikasi internasional Cambridge, menyiapkan lulusan untuk melanjutkan ke universitas dalam dan luar negeri.',
    highlights: ['Sertifikasi IGCSE', 'Bimbingan universitas', 'Pengembangan kepemimpinan'],
  },
]

export const facilities = [
  { icon: BookOpen, name: 'Ruang Kelas', desc: 'Kelas nyaman ber-AC dengan fasilitas multimedia.', img: images.classroom1 },
  { icon: Library, name: 'Perpustakaan', desc: 'Koleksi buku nasional & internasional yang lengkap.', img: images.classroom2 },
  { icon: Laptop2, name: 'Lab Komputer', desc: 'Perangkat modern untuk coding & literasi digital.', img: images.computerLab },
  { icon: Microscope, name: 'Lab Sains', desc: 'Lab Biologi, Fisika, dan Kimia untuk eksperimen nyata.', img: images.scienceLab },
  { icon: Dumbbell, name: 'Lapangan Olahraga', desc: 'Area olahraga luas untuk berbagai aktivitas fisik.', img: images.sports1 },
  { icon: Palette, name: 'Ruang Seni', desc: 'Ruang kreatif untuk mengembangkan bakat seni rupa.', img: images.art1 },
  { icon: Music2, name: 'Ruang Musik', desc: 'Studio musik dengan beragam alat musik.', img: images.music },
  { icon: Baby, name: 'Dramatic Play Center', desc: 'Pusat bermain peran interaktif untuk usia dini.', img: images.dpc1 },
]

export const programs = [
  {
    title: 'Cambridge Curriculum',
    desc: 'Kurikulum internasional dari Cambridge University, Inggris — diadaptasi untuk kompetisi global.',
    icon: Globe2,
  },
  {
    title: 'Kidspreneurship',
    desc: 'Melatih jiwa wirausaha dan kemandirian finansial siswa sejak dini.',
    icon: Rocket,
  },
  {
    title: 'Career Fair',
    desc: 'Mengenalkan beragam profesi untuk membantu siswa menemukan passion-nya.',
    icon: Lightbulb,
  },
  {
    title: '15+ Ekstrakurikuler',
    desc: 'Mulai dari robotik, coding, tari, hingga memasak — wadah untuk setiap bakat.',
    icon: Sparkles,
  },
]

// PPDB / Admissions programs and discount structures
export const ppdbPrograms = [
  {
    id: 'trust',
    name: 'Program TRUST',
    period: '1 Mei – 31 Agustus',
    discount: 20,
    badge: 'Populer',
    desc: 'Penerimaan siswa baru periode awal untuk Tahun Ajaran berikutnya, jenjang TK A hingga SMA.',
  },
  {
    id: 'earlybird',
    name: 'Early Bird I & II',
    period: '1 September – 30 April',
    discount: 15,
    desc: 'Diberikan bagi calon siswa yang mendaftar lebih awal untuk jenjang TK A hingga SMA.',
  },
  {
    id: 'special',
    name: 'Diskon Khusus',
    period: 'Sepanjang periode',
    discount: 30,
    desc: 'Diskon 30% untuk calon siswa tingkat lanjut, melebihi program Trust & Early Bird.',
  },
  {
    id: 'scholarship',
    name: 'Beasiswa Prestasi',
    period: 'Grade 7 & Grade 10',
    discount: 0,
    desc: 'Beasiswa Rapor dan Beasiswa Prestasi Lomba untuk jenjang SMP & SMA.',
  },
]

export const siblingDiscount = [
  { order: 'Anak Pertama', percent: 25 },
  { order: 'Anak Kedua', percent: 30 },
  { order: 'Anak Ketiga', percent: 40 },
]

// Illustrative base fees for the demo calculator (rupiah). Not official figures.
export const tuitionEstimate = {
  hhk: { name: 'Happy Holy Kids', registration: 3000000, annual: 9500000 },
  sd: { name: 'Sekolah Dasar', registration: 5000000, annual: 14500000 },
  smp: { name: 'Sekolah Menengah Pertama', registration: 6500000, annual: 17500000 },
  sma: { name: 'Sekolah Menengah Atas', registration: 7500000, annual: 19500000 },
}

export const ppdbSteps = [
  {
    step: 1,
    title: 'Konsultasi & Campus Tour',
    desc: 'Hubungi tim admisi via WhatsApp untuk konsultasi dan jadwalkan kunjungan ke sekolah.',
  },
  {
    step: 2,
    title: 'Isi Formulir Pendaftaran',
    desc: 'Lengkapi formulir online beserta dokumen calon siswa (akta, KK, rapor, pas foto).',
  },
  {
    step: 3,
    title: 'Observasi & Placement Test',
    desc: 'Calon siswa mengikuti observasi/tes penempatan sesuai jenjang yang dituju.',
  },
  {
    step: 4,
    title: 'Pengumuman & Daftar Ulang',
    desc: 'Pengumuman hasil, pemilihan program diskon, dan penyelesaian administrasi.',
  },
]

export const requiredDocs = [
  'Fotokopi Akta Kelahiran',
  'Fotokopi Kartu Keluarga (KK)',
  'Fotokopi Rapor terakhir (untuk SD–SMA)',
  'Pas foto terbaru 3x4 (2 lembar)',
  'Fotokopi KTP Orang Tua / Wali',
  'Formulir pendaftaran yang telah diisi',
]

export const testimonials = [
  {
    name: 'Ibu Yulianti',
    role: 'Orang Tua Siswa SD',
    quote:
      'Anak saya bukan hanya pintar secara akademik, tapi karakternya bertumbuh berlandaskan kebenaran Firman Tuhan. Inilah yang membuat kami percaya pada HBICS.',
  },
  {
    name: 'Bpk. Hendra',
    role: 'Orang Tua Siswa SMP',
    quote:
      'Kurikulum Cambridge-nya benar-benar menyiapkan anak untuk berpikir kritis dan percaya diri berbahasa Inggris. Gurunya sangat peduli.',
  },
  {
    name: 'Stevanie',
    role: 'Alumni SMA, kini di luar negeri',
    quote:
      'Bekal dari HBICS membuat saya siap kuliah di luar negeri. Sertifikasi IGCSE dan pembentukan karakternya sangat berharga.',
  },
]

export const news = [
  {
    id: 1,
    category: 'Prestasi',
    date: '12 Mei 2026',
    title: 'Siswa HBICS Raih Juara Olimpiade Sains Tingkat Provinsi',
    excerpt:
      'Tim sains HBICS kembali mengharumkan nama sekolah dengan meraih medali emas di ajang olimpiade tingkat Kalimantan Timur.',
    tag: 'from-brand-500 to-brand-700',
    img: images.scienceLab,
  },
  {
    id: 2,
    category: 'Event',
    date: '28 April 2026',
    title: 'Career Fair 2026: Mengenal Dunia Profesi Sejak Dini',
    excerpt:
      'Lebih dari 20 profesional hadir berbagi inspirasi kepada siswa dalam acara Career Fair tahunan yang penuh antusiasme.',
    tag: 'from-gold-500 to-amber-600',
    img: images.art2,
  },
  {
    id: 3,
    category: 'Pengumuman',
    date: '1 Mei 2026',
    title: 'PPDB Program TRUST Resmi Dibuka untuk Tahun Ajaran Baru',
    excerpt:
      'Pendaftaran siswa baru periode TRUST telah dibuka dengan berbagai keuntungan dan program diskon menarik.',
    tag: 'from-emerald-500 to-teal-600',
    img: images.classroom2,
  },
  {
    id: 4,
    category: 'Kegiatan',
    date: '15 April 2026',
    title: 'Kidspreneurship Day: Anak-anak Belajar Berwirausaha',
    excerpt:
      'Para siswa SD memamerkan produk kreasi mereka dalam bazar mini, melatih kemandirian dan jiwa wirausaha.',
    tag: 'from-violet-500 to-purple-700',
    img: images.dpc3,
  },
]

export const galleryTiles = [
  { label: 'Ruang Kelas', span: 'md:col-span-2 md:row-span-2', img: images.classroom1 },
  { label: 'Lab Sains', span: '', img: images.scienceLab },
  { label: 'Ruang Seni', span: '', img: images.art1 },
  { label: 'Olahraga', span: 'md:col-span-2', img: images.sports1 },
  { label: 'Lab Komputer', span: '', img: images.computerLab },
  { label: 'Dramatic Play', span: '', img: images.dpc1 },
]
