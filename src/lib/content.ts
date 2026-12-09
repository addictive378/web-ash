export type ServiceCategory =
  | "Web & Sistem"
  | "Desain & Prototipe"
  | "AI & Otomasi";

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  tagline: string;
  description: string;
  pricingNote: string;
  stack: string;
  architectureNote: string;
  highlights: string[];
  characterNote: string;
  cameraPreset: {
    yaw: number;
    pitch: number;
    zoom: number;
    haloX: number;
    haloY: number;
  };
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Web & Sistem",
  "Desain & Prototipe",
  "AI & Otomasi",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "saas-erp-custom",
    title: "SaaS & ERP Custom",
    category: "Web & Sistem",
    tagline:
      "Aplikasi operasional bisnis, manajemen inventori, keuangan, dan platform langganan sesuai alur tim Anda.",
    description:
      "Pengembangan sistem SaaS maupun ERP dari awal yang mengikuti proses bisnis internal perusahaan, lengkap dengan peran pengguna, pencatatan transaksi, serta pelaporan terstruktur.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "Next.js + TypeScript + PostgreSQL",
    architectureNote: "Multi-peran & skalabel",
    highlights: [
      "Modul disesuaikan dengan alur kerja divisi internal Anda",
      "Hak akses bertingkat (admin, staf, manajemen) dan log aktivitas",
      "Integrasi API eksternal, ekspor laporan, serta manajemen data terpusat",
      "Arsitektur basis data bersih agar mudah ditambah modul di masa depan",
    ],
    characterNote:
      "Diskusikan alur operasional dan modul prioritas Anda untuk menyusun rencana pengembangan SaaS atau ERP.",
    cameraPreset: { yaw: -18, pitch: 2, zoom: 1.04, haloX: 28, haloY: -5 },
  },
  {
    id: "website-umkm",
    title: "Website UMKM",
    category: "Web & Sistem",
    tagline:
      "Katalog produk rapi yang ringan dibuka di ponsel dan terhubung langsung ke WhatsApp bisnis.",
    description:
      "Dirancang bagi pelaku UMKM kuliner, fashion, kriya, maupun jasa lokal agar calon pembeli mudah melihat katalog produk, lokasi usaha, dan langsung menghubungi admin.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "Next.js + shadcn/ui",
    architectureNote: "Halaman statis, ramah ponsel",
    highlights: [
      "Katalog produk dengan kategori rapi tanpa muat ulang halaman",
      "Tombol pesan langsung ke WhatsApp dengan format nama produk otomatis",
      "Pengaturan domain resmi, SSL, dan struktur dasar SEO lokal",
      "Tampilan responsif agar nyaman dibaca di layar ponsel",
    ],
    characterNote:
      "Sampaikan jumlah produk dan cara pemesanan usaha Anda lewat halaman Kontak untuk menyusun rekomendasi struktur.",
    cameraPreset: { yaw: -12, pitch: 3, zoom: 1.02, haloX: 26, haloY: -3 },
  },
  {
    id: "website-company-profile",
    title: "Website Company Profile",
    category: "Web & Sistem",
    tagline:
      "Profil usaha multi-halaman untuk memperkenalkan layanan, portofolio, dan kontak perusahaan secara meyakinkan.",
    description:
      "Menyajikan identitas perusahaan, daftar layanan, rekam jejak proyek, artikel, dan saluran kontak dalam struktur antarmuka yang bersih bagi mitra B2B maupun pelanggan baru.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "Next.js + shadcn/ui + WebGL",
    architectureNote: "Multi-halaman, siap indeks Google",
    highlights: [
      "Struktur halaman lengkap: Beranda, Tentang Kami, Layanan, Portofolio, Blog, Kontak",
      "Tipografi teknis yang rapi dan konsisten di seluruh perangkat",
      "Dukungan integrasi visual interaktif ringan berbasis shader",
      "Konfigurasi domain, email bisnis, dan pendaftaran Google Search Console",
    ],
    characterNote:
      "Hubungi kami untuk menyelaraskan struktur halaman dan identitas visual perusahaan Anda.",
    cameraPreset: { yaw: 14, pitch: -2, zoom: 1.06, haloX: 22, haloY: -8 },
  },
  {
    id: "website-toko-online",
    title: "Website Toko Online",
    category: "Web & Sistem",
    tagline:
      "E-commerce mandiri dengan keranjang belanja, varian produk, hitung ongkir, serta pembayaran otomatis.",
    description:
      "Bangun kanal penjualan milik sendiri dengan kendali penuh atas katalog, stok, promo, dan data pelanggan tanpa bergantung pada potongan komisi platform pihak ketiga.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "Next.js + PostgreSQL + Payment Gateway",
    architectureNote: "Checkout otomatis & kelola stok",
    highlights: [
      "Keranjang belanja, pilihan varian produk, dan pencatatan stok",
      "Integrasi pembayaran QRIS, Virtual Account, dan dompet digital",
      "Perhitungan ongkos kirim otomatis untuk ekspedisi nasional",
      "Panel pengelolaan pesanan dan notifikasi status transaksi",
    ],
    characterNote:
      "Ceritakan jenis produk, metode pembayaran, dan pengiriman yang Anda butuhkan melalui halaman Kontak.",
    cameraPreset: { yaw: -8, pitch: 4, zoom: 1.03, haloX: 30, haloY: 2 },
  },
  {
    id: "website-custom",
    title: "Website Custom",
    category: "Web & Sistem",
    tagline:
      "Aplikasi web dengan fitur khusus, portal pelanggan, sistem reservasi, atau integrasi API sesuai kebutuhan unik.",
    description:
      "Ketika template biasa tidak cukup menampung proses bisnis Anda, kami merancang dan membangun website custom dengan arsitektur kode yang tepat guna dan terukur.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "Next.js + Node.js / API Custom",
    architectureNote: "Fitur dan integrasi fleksibel",
    highlights: [
      "Perancangan alur fitur khusus seperti booking, portal anggota, atau direktori",
      "Integrasi dengan sistem pihak ketiga, webhook, maupun database existing",
      "Kontrol penuh atas desain, aksesibilitas keyboard, dan keamanan dasar",
      "Dokumentasi teknis untuk memudahkan pemeliharaan jangka panjang",
    ],
    characterNote:
      "Bagikan gambaran fitur khusus yang ingin Anda bangun agar kita bisa memetakan spesifikasi teknisnya.",
    cameraPreset: { yaw: 20, pitch: 1, zoom: 1.08, haloX: 24, haloY: -4 },
  },
  {
    id: "prototyping",
    title: "Prototyping",
    category: "Desain & Prototipe",
    tagline:
      "Purwarupa interaktif yang dapat diklik untuk menguji alur produk dan validasi ide sebelum masuk tahap coding penuh.",
    description:
      "Memvisualisasikan alur pengguna, struktur layar, dan interaksi utama dalam bentuk prototipe nyata sehingga tim atau calon investor bisa mencoba produk lebih awal.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "Interactive UI Prototype / Next.js Sandbox",
    architectureNote: "Validasi cepat sebelum produksi",
    highlights: [
      "Pemetaan alur layar utama dari awal hingga akhir skenario pengguna",
      "Prototipe interaktif yang bisa langsung dicoba di browser maupun ponsel",
      "Mengurangi risiko salah arah fitur sebelum investasi pengembangan penuh",
      "Siap dilanjutkan langsung ke tahap desain final dan implementasi kode",
    ],
    characterNote:
      "Mulai dari ide kasar atau dokumen fitur, lalu kita ubah menjadi prototipe yang bisa langsung diuji.",
    cameraPreset: { yaw: -22, pitch: -3, zoom: 1.05, haloX: 27, haloY: -6 },
  },
  {
    id: "desain-web",
    title: "Desain Web",
    category: "Desain & Prototipe",
    tagline:
      "Perancangan tampilan antarmuka (UI/UX) dan sistem komponen yang konsisten, bersih, serta siap diimplementasi developer.",
    description:
      "Menyusun hirarki visual, tipografi, palet warna, komponen antarmuka, dan tata letak responsif desktop hingga ponsel agar produk digital Anda tampil terarah dan mudah digunakan.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "Design System + Komponen shadcn/ui",
    architectureNote: "Responsif & aksesibel",
    highlights: [
      "Sistem warna, tipografi, dan komponen UI yang konsisten di setiap halaman",
      "Tata letak dirancang khusus untuk layar ponsel, tablet, dan desktop",
      "Pemeriksaan kontras teks dan keterbacaan antarmuka",
      "Hand-off rapi dan siap langsung diimplementasikan oleh tim developer",
    ],
    characterNote:
      "Diskusikan karakter brand dan referensi tampilan yang Anda inginkan di halaman Kontak.",
    cameraPreset: { yaw: 16, pitch: -4, zoom: 1.07, haloX: 23, haloY: -7 },
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    category: "AI & Otomasi",
    tagline:
      "Menghubungkan kemampuan LLM, pencarian dokumen cerdas, atau pemrosesan teks ke website dan aplikasi bisnis Anda.",
    description:
      "Mengintegrasikan model AI ke dalam produk digital atau sistem internal secara aman, terukur, dan relevan dengan pekerjaan nyata seperti ringkasan dokumen, klasifikasi data, atau asisten produk.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "LLM API + RAG + Next.js Backend",
    architectureNote: "Terhubung langsung ke sistem Anda",
    highlights: [
      "Integrasi API model AI ke fitur web, dashboard, atau layanan pelanggan",
      "Pencarian berbasis dokumen internal perusahaan (knowledge base / RAG)",
      "Kontrol prompt, batasan respons, dan pemantauan penggunaan token",
      "Desain antarmuka interaksi AI yang jelas dan tetap mudah diverifikasi manusia",
    ],
    characterNote:
      "Ceritakan proses kerja atau fitur aplikasi yang ingin diperkuat dengan integrasi AI.",
    cameraPreset: { yaw: -16, pitch: 5, zoom: 1.1, haloX: 29, haloY: -2 },
  },
  {
    id: "setup-ai-agent",
    title: "Setup AI Agent",
    category: "AI & Otomasi",
    tagline:
      "Perancangan dan konfigurasi agen AI yang terhubung ke tool kerja, basis pengetahuan, dan saluran pesan tim.",
    description:
      "Membangun asisten agen AI yang mampu membaca konteks dokumen usaha, menjawab pertanyaan pelanggan, membuat draf laporan, atau menjalankan tugas terjadwal sesuai aturan yang ditetapkan.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "AI Agent Workflow + Tool Calling + Webhook",
    architectureNote: "Terarah & dapat diaudit",
    highlights: [
      "Konfigurasi instruksi agen, basis pengetahuan usaha, dan batasan keamanan",
      "Koneksi ke saluran pesan, CRM, spreadsheet, atau API internal",
      "Alur eskalasi ke admin manusia saat pertanyaan butuh keputusan khusus",
      "Pengujian skenario nyata sebelum agen dijalankan di operasional harian",
    ],
    characterNote:
      "Tentukan tugas spesifik yang ingin ditangani AI Agent lalu diskusikan arsitekturnya bersama kami.",
    cameraPreset: { yaw: 24, pitch: 3, zoom: 1.12, haloX: 21, haloY: -5 },
  },
  {
    id: "mobile-app",
    title: "Mobile App",
    category: "Web & Sistem",
    tagline:
      "Aplikasi mobile lintas platform Android dan iOS yang terhubung rapi dengan backend serta website usaha Anda.",
    description:
      "Mengembangkan aplikasi mobile untuk kebutuhan operasional lapangan, keanggotaan pelanggan, pemesanan, maupun pendamping sistem SaaS/ERP yang sudah berjalan.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "React Native / Flutter + REST & Realtime API",
    architectureNote: "Android & iOS terintegrasi",
    highlights: [
      "Pengembangan aplikasi Android dan iOS dari satu basis kode terstruktur",
      "Sinkronisasi data langsung dengan backend web atau database ERP Anda",
      "Dukungan notifikasi, autentikasi akun, dan tata letak ramah jari",
      "Pendampingan persiapan rilis hingga pengujian perangkat fisik",
    ],
    characterNote:
      "Hubungi kami untuk memetakan fitur inti, platform target, dan integrasi backend aplikasi mobile Anda.",
    cameraPreset: { yaw: -10, pitch: -2, zoom: 1.06, haloX: 26, haloY: -6 },
  },
  {
    id: "automation",
    title: "Automation",
    category: "AI & Otomasi",
    tagline:
      "Otomatisasi tugas berulang antar aplikasi seperti notifikasi pesanan, sinkronisasi spreadsheet, dan alur kerja internal.",
    description:
      "Menghilangkan pekerjaan input ulang manual dengan menghubungkan formulir website, WhatsApp, email, database, dan alat kerja tim ke dalam alur otomasi yang berjalan konsisten.",
    pricingNote: "Disesuaikan ruang lingkup proyek",
    stack: "n8n / Webhook / Custom Worker Scripts",
    architectureNote: "Alur kerja otomatis & terpantau",
    highlights: [
      "Sinkronisasi otomatis data formulir, pesanan, dan laporan ke database atau sheet",
      "Pemicu notifikasi instan ke WhatsApp, email, atau kanal komunikasi tim",
      "Penjadwalan tugas rutin dan pencatatan log bila terjadi kegagalan",
      "Dirancang sederhana agar mudah dipantau dan diperluas oleh tim Anda",
    ],
    characterNote:
      "Ceritakan tugas berulang yang menyita waktu tim Anda untuk kita rancang alur otomasinya.",
    cameraPreset: { yaw: 18, pitch: 4, zoom: 1.09, haloX: 24, haloY: -3 },
  },
];

export interface WorkflowPhase {
  id: string;
  phaseLabel: string;
  duration: string;
  title: string;
  description: string;
  deliverable: string;
}

export const WORKFLOW_PHASES: WorkflowPhase[] = [
  {
    id: "diskusi",
    phaseLabel: "Tahap awal",
    duration: "Tahap 1",
    title: "Diskusi kebutuhan dan pemetaan ruang lingkup",
    description:
      "Kita membahas tujuan proyek, daftar fitur prioritas, integrasi yang diperlukan, serta menentukan solusi paling tepat sebelum menyepakati estimasi biaya dan waktu.",
    deliverable: "Ringkasan kebutuhan, ruang lingkup, dan proposal pengerjaan",
  },
  {
    id: "desain",
    phaseLabel: "Perancangan",
    duration: "Tahap 2",
    title: "Penyusunan arsitektur, desain UI, atau prototipe",
    description:
      "Kami menyiapkan struktur antarmuka, komponen desain, dan alur pengguna agar tampilan maupun logika sistem selaras sebelum masuk ke pengembangan penuh.",
    deliverable: "Pratinjau desain atau prototipe interaktif untuk ditinjau",
  },
  {
    id: "pengembangan",
    phaseLabel: "Implementasi",
    duration: "Tahap 3",
    title: "Pengembangan kode, integrasi AI, dan pengujian",
    description:
      "Tim membangun aplikasi, website, atau alur otomasi secara bertahap dan mengujinya di berbagai ukuran layar serta skenario pemakaian nyata.",
    deliverable: "Tautan uji coba langsung beserta catatan pengujian",
  },
  {
    id: "peluncuran",
    phaseLabel: "Serah terima",
    duration: "Tahap 4",
    title: "Peluncuran sistem dan panduan operasional",
    description:
      "Proyek diluncurkan ke lingkungan produksi lengkap dengan konfigurasi domain, keamanan dasar, dokumentasi singkat, dan pendampingan tim Anda.",
    deliverable: "Sistem aktif di produksi dan dukungan pasca-rilis",
  },
];

/**
 * Placeholder nomor WhatsApp studio. Ganti dengan nomor resmi sebelum produksi live.
 */
export const WHATSAPP_NUMBER = "6281234567890";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface AboutValueItem {
  id: string;
  title: string;
  description: string;
  cameraPreset: {
    yaw: number;
    pitch: number;
    zoom: number;
  };
}

export const ABOUT_PILLARS = [
  {
    label: "Layanan terpadu",
    value: "Web, Mobile & AI",
    detail:
      "Mulai dari website UMKM, SaaS & ERP custom, aplikasi mobile, hingga integrasi AI dan otomasi.",
  },
  {
    label: "Fondasi teknis",
    value: "Kode bersih & terstruktur",
    detail:
      "Dibangun dengan teknologi modern yang ringan diakses, aksesibel, dan mudah dikembangkan.",
  },
  {
    label: "Model kerja",
    value: "Estimasi sesuai lingkup",
    detail:
      "Biaya dan jadwal tidak dipukul rata, melainkan disesuaikan dengan kebutuhan nyata proyek Anda.",
  },
] as const;

export const ABOUT_VALUES: AboutValueItem[] = [
  {
    id: "kecepatan",
    title: "Ringan dan responsif di setiap perangkat",
    description:
      "Kami menghindari tumpukan skrip tidak perlu agar website maupun aplikasi internal tetap cepat dibuka di ponsel dan komputer kerja.",
    cameraPreset: { yaw: -16, pitch: 2, zoom: 1.06 },
  },
  {
    id: "minimalis",
    title: "Antarmuka teknis yang rapi dan jelas",
    description:
      "Dengan sistem komponen yang konsisten dan kontras teks terjaga, pengguna maupun staf operasional langsung memahami alur kerja tanpa kebingungan.",
    cameraPreset: { yaw: 20, pitch: -2, zoom: 1.1 },
  },
  {
    id: "pendampingan",
    title: "Diskusi terbuka sejak ruang lingkup awal",
    description:
      "Setiap proyek dimulai dari pemahaman masalah nyata di lapangan sehingga fitur yang dibangun benar-benar terpakai dan mudah dipelihara.",
    cameraPreset: { yaw: -8, pitch: 5, zoom: 1.04 },
  },
];

export interface PortfolioProject {
  id: string;
  serviceId: string;
  title: string;
  sector: string;
  category: "UMKM" | "Company Profile" | "Toko Online" | "SaaS & AI";
  statusLabel: string;
  summary: string;
  highlightFeature: string;
  architectureNote: string;
  stack: string[];
  surfaceTone: string;
  cameraPreset: {
    yaw: number;
    pitch: number;
    zoom: number;
  };
}

/**
 * Contoh konsep implementasi (placeholder portofolio sampai studi kasus klien resmi dimasukkan).
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "katalog-kuliner-roastery",
    serviceId: "website-umkm",
    title: "Katalog Produk & Order WhatsApp",
    sector: "Usaha Kuliner & Kopi",
    category: "UMKM",
    statusLabel: "Contoh Konsep",
    summary:
      "Katalog produk dengan filter kategori, pilihan kemasan, dan tombol pesan yang otomatis mengisi detail produk ke WhatsApp.",
    highlightFeature: "Filter instan + format order WA",
    architectureNote: "Website UMKM",
    stack: ["Next.js", "shadcn/ui", "SEO Lokal"],
    surfaceTone: "from-[#171915] to-[#101115]",
    cameraPreset: { yaw: -22, pitch: 3, zoom: 1.06 },
  },
  {
    id: "profil-studio-arsitektur",
    serviceId: "website-company-profile",
    title: "Company Profile & Galeri Proyek",
    sector: "Jasa Arsitektur & Konstruksi",
    category: "Company Profile",
    statusLabel: "Contoh Konsep",
    summary:
      "Profil firma jasa dengan penyajian daftar layanan, arsip proyek terstruktur, dan formulir permintaan konsultasi klien B2B.",
    highlightFeature: "Multi-halaman + formulir brief",
    architectureNote: "Company Profile",
    stack: ["Next.js", "shadcn/ui", "WebGL Ringan"],
    surfaceTone: "from-[#18191e] to-[#101115]",
    cameraPreset: { yaw: 24, pitch: -3, zoom: 1.08 },
  },
  {
    id: "toko-online-kriya",
    serviceId: "website-toko-online",
    title: "Toko Online & Checkout QRIS",
    sector: "Kerajinan & Produk Lokal",
    category: "Toko Online",
    statusLabel: "Contoh Konsep",
    summary:
      "Sistem toko online mandiri dengan pilihan varian, perhitungan ongkos kirim ekspedisi, dan pembayaran otomatis QRIS serta Virtual Account.",
    highlightFeature: "Keranjang, ongkir & QRIS otomatis",
    architectureNote: "Website Toko Online",
    stack: ["Next.js", "PostgreSQL", "QRIS / VA"],
    surfaceTone: "from-[#161a18] to-[#101115]",
    cameraPreset: { yaw: -12, pitch: 5, zoom: 1.05 },
  },
  {
    id: "erp-operasional-gudang",
    serviceId: "saas-erp-custom",
    title: "Dashboard ERP Inventori & Pengadaan",
    sector: "Distribusi & Operasional",
    category: "SaaS & AI",
    statusLabel: "Contoh Konsep",
    summary:
      "Sistem pencatatan stok multi-gudang, persetujuan pembelian, dan laporan arus barang dengan pembagian hak akses tim.",
    highlightFeature: "Multi-gudang + hak akses tim",
    architectureNote: "SaaS & ERP Custom",
    stack: ["Next.js", "PostgreSQL", "Role Access"],
    surfaceTone: "from-[#17191d] to-[#101115]",
    cameraPreset: { yaw: 14, pitch: 2, zoom: 1.04 },
  },
  {
    id: "asisten-ai-layanan",
    serviceId: "setup-ai-agent",
    title: "AI Agent Basis Pengetahuan & Otomasi",
    sector: "Layanan Pelanggan & Internal",
    category: "SaaS & AI",
    statusLabel: "Contoh Konsep",
    summary:
      "Agen AI yang membaca dokumentasi SOP dan katalog produk untuk membantu menjawab pertanyaan serta meneruskan tiket ke tim terkait.",
    highlightFeature: "Knowledge base + alur eskalasi",
    architectureNote: "Setup AI Agent & Automation",
    stack: ["LLM API", "RAG", "Webhook"],
    surfaceTone: "from-[#191815] to-[#101115]",
    cameraPreset: { yaw: -28, pitch: -2, zoom: 1.1 },
  },
  {
    id: "katalog-busana-lokal",
    serviceId: "desain-web",
    title: "Sistem Desain & Katalog Busana",
    sector: "Fashion & Busana Lokal",
    category: "UMKM",
    statusLabel: "Contoh Konsep",
    summary:
      "Katalog koleksi musiman dengan sistem komponen rapi, panduan ukuran yang mudah dibaca di ponsel, dan konfirmasi stok via WhatsApp.",
    highlightFeature: "Design system + panduan ukuran",
    architectureNote: "Desain Web & UMKM",
    stack: ["Design System", "Next.js", "shadcn/ui"],
    surfaceTone: "from-[#18181b] to-[#101115]",
    cameraPreset: { yaw: 18, pitch: 4, zoom: 1.06 },
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "website-umkm-cepat-dibuka-di-ponsel",
    title: "Cara menjaga website UMKM tetap cepat dibuka di ponsel",
    category: "Performa Web",
    date: "5 Desember 2026",
    readTime: "4 menit baca",
    excerpt:
      "Calon pembeli UMKM sering membuka tautan toko dari media sosial lewat koneksi seluler. Halaman yang lambat membuat mereka menutup tab sebelum produk terlihat.",
    sections: [
      {
        heading: "Kurangi beban aset sejak tampilan pertama",
        body: "Penyebab paling umum website terasa berat di ponsel adalah foto produk mentah berukuran besar dan skrip pihak ketiga yang langsung berjalan di awal. Mengonversi gambar ke format WebP, menentukan ukuran dimensi eksplisit, dan menunda skrip non-inti membantu halaman tampil jauh lebih cepat.",
      },
      {
        heading: "Pilih arsitektur statis untuk halaman katalog",
        body: "Halaman profil usaha dan katalog yang tidak berubah setiap detik sebaiknya dibangun sebagai halaman statis (SSG). Browser menerima HTML siap baca tanpa menunggu proses server berulang setiap kali pengunjung masuk.",
      },
      {
        heading: "Uji langsung di layar kecil sebelum rilis",
        body: "Sebelum tautan website dibagikan ke bio Instagram atau iklan, buka setiap halaman melalui ponsel. Pastikan teks nyaman dibaca tanpa perlu memperbesar layar dan tombol kontak mudah ditekan dengan ibu jari.",
      },
    ],
  },
  {
    slug: "desain-minimalis-shadcn-ui-untuk-bisnis",
    title: "Menyusun tampilan website minimalis agar informasi produk langsung terbaca",
    category: "Desain UI",
    date: "28 November 2026",
    readTime: "4 menit baca",
    excerpt:
      "Tampilan rapi membantu calon pembeli memahami layanan, keunggulan produk, dan cara menghubungi Anda tanpa harus menebak tombol mana yang perlu ditekan.",
    sections: [
      {
        heading: "Batasi warna dan jaga kontras teks",
        body: "Menggunakan terlalu banyak warna aksen justru menyamarkan tombol aksi utama. Cukup gunakan warna dasar netral, satu aksen pilihan untuk penanda penting, dan kontras teks yang terang agar mudah dibaca di dalam maupun luar ruangan.",
      },
      {
        heading: "Konsistensi komponen dengan shadcn/ui",
        body: "Memakai satu sistem komponen seperti shadcn/ui memastikan jarak antar bagian, ukuran tombol, bentuk formulir, dan daftar layanan tetap seragam dari halaman Beranda sampai halaman Kontak.",
      },
      {
        heading: "Arahkan setiap halaman ke satu langkah jelas",
        body: "Hindari menumpuk terlalu banyak ajakan berbeda dalam satu layar. Susun alur baca dari pengenalan layanan, contoh implementasi, hingga satu tombol kontak yang jelas.",
      },
    ],
  },
  {
    slug: "strategi-seo-lokal-google-untuk-umkm",
    title: "Dasar SEO lokal agar website usaha mudah ditemukan di Google",
    category: "SEO Lokal",
    date: "19 November 2026",
    readTime: "4 menit baca",
    excerpt:
      "Menyelaraskan struktur halaman website dengan profil Google Business membantu pelanggan di sekitar kota Anda menemukan layanan yang sedang mereka cari.",
    sections: [
      {
        heading: "Gunakan judul halaman yang spesifik",
        body: "Tulis judul dan deskripsi halaman yang menyebut jenis layanan dan cakupan area usaha Anda dengan bahasa sehari-hari. Hindari judul umum yang tidak menjelaskan apa yang Anda jual.",
      },
      {
        heading: "Pisahkan halaman berdasarkan tujuan pengunjung",
        body: "Struktur URL yang rapi seperti Tentang Kami, Layanan, Portofolio, Blog, dan Kontak memudahkan mesin pencari memahami isi situs sekaligus membantu pengunjung langsung menuju informasi yang dibutuhkan.",
      },
      {
        heading: "Samakan data kontak di seluruh kanal",
        body: "Pastikan nama usaha, nomor WhatsApp, jam layanan, dan tautan website di Google Business Profile sama persis dengan informasi yang tertera pada halaman Kontak.",
      },
    ],
  },
  {
    slug: "integrasi-ai-agent-dan-otomasi-operasional",
    title: "Kapan bisnis mulai membutuhkan AI Agent dan otomasi alur kerja",
    category: "AI & Otomasi",
    date: "10 November 2026",
    readTime: "4 menit baca",
    excerpt:
      "Tidak semua pekerjaan butuh AI. Mengenali tugas berulang mana yang cukup diotomasi lewat webhook dan mana yang cocok ditangani AI Agent membantu menghemat biaya pengembangan.",
    sections: [
      {
        heading: "Mulai dari tugas berulang yang punya pola jelas",
        body: "Memindahkan data formulir ke spreadsheet, mengirim notifikasi pesanan ke grup tim, atau menjadwalkan laporan harian cukup diselesaikan dengan otomasi berbasis aturan dan webhook tanpa perlu biaya token model AI.",
      },
      {
        heading: "Gunakan AI Agent untuk informasi yang tidak terstruktur",
        body: "Ketika tim sering menjawab pertanyaan yang merujuk ke banyak dokumen SOP, katalog produk, atau ringkasan catatan rapat, AI Agent yang terhubung ke basis pengetahuan internal dapat mempercepat respons sekaligus tetap menyediakan jalur eskalasi ke manusia.",
      },
    ],
  },
];

export const CONTACT_INFO = {
  email: "halo@ashasadhana.id",
  whatsappDisplay: "[Ganti dengan nomor WhatsApp resmi studio]",
  hours: "Senin - Sabtu, 09.00 - 18.00 WIB",
  location: "Indonesia (Layanan konsultasi online)",
};
