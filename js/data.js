/* ==========================================================================
   DATA PORTOFOLIO — satu sumber untuk website DAN chatbot.
   Ubah isi di sini, website & jawaban AI otomatis ikut berubah.
   Baris bertanda TODO sebaiknya kamu lengkapi sendiri.
   ========================================================================== */
const PORTFOLIO = {
  profile: {
    name: "Muhammad Raihan Akbar",
    shortName: "Raihan",
    initials: "MRA",
    role: "Mahasiswa Informatika",
    position: "Asisten Laboratorium Informatika",
    roles: ["Pengembang AI & Computer Vision", "Pengembang Front End", "Asisten Lab Informatika", "Penggiat IoT & Robotika"],
    university: "Universitas Gunadarma",
    location: "Depok, Jawa Barat",
    photo: "assets/foto-raihan.webp",
    cv: "assets/CV_Muhammad_Raihan_Akbar.pdf",
    tagline:
      "Mahasiswa Informatika Universitas Gunadarma dan Asisten Laboratorium Informatika yang fokus di Python, kecerdasan buatan, computer vision, dan IoT. Suka mengubah ide menjadi sistem yang bisa dipakai, dan senang berbagi ilmu lewat mengajar.",
    about: [
      "Saya mahasiswa aktif Informatika di Universitas Gunadarma dengan minat besar pada pemrograman dan teknologi informasi. Python adalah bahasa utama saya, terutama untuk pengolahan data, machine learning, dan NLP.",
      "Di luar kelas, saya aktif di Divisi Akademik Himpunan Mahasiswa Teknik Informatika dan terlibat di lima kepanitiaan, mulai dari koordinator lapangan DevLaunch 2026 sampai pengajar Python di Inspection Controlling. Di lomba, saya meraih Juara 3 AI Innovation KOMPRES 16 lewat ARMOR, Harapan 2 UG-GBIC Festival 2026 lewat JejakPangan, dan menjadi finalis CodeFest 4.0. Kini saya dipercaya menjadi Asisten Laboratorium Informatika dan sedang memperdalam robotika bersama tim UG-VORTEX."
    ],
    stats: [
      { value: "3.94", label: "IPK sementara" },
      { value: "5", label: "Kepanitiaan" },
      { value: "11", label: "Sertifikat" },
      { value: "3", label: "Prestasi lomba" }
    ]
  },

  links: {
    email: "raihan6027@gmail.com",
    linkedin: "https://www.linkedin.com/in/muhammad-raihan-akbar-56213b302",
    linkedinLabel: "Muhammad Raihan Akbar",
    github: "https://github.com/raihan6027",
    githubLabel: "raihan6027"
  },

  education: [
    {
      school: "Universitas Gunadarma",
      degree: "Sarjana Informatika",
      period: "Sep 2024 – Sekarang",
      note: "IPK sementara 3.94 / 4.00"
    }
  ],

  interests: [
    { icon: "cpu", label: "Natural Language Processing" },
    { icon: "chart", label: "Data Science" },
    { icon: "sparkles", label: "Kecerdasan Buatan" },
    { icon: "terminal", label: "Pemrograman Python" },
    { icon: "presentation", label: "Mengajar & Mentoring" },
    { icon: "network", label: "Jaringan Komputer" },
    { icon: "eye", label: "Computer Vision" },
    { icon: "cpu", label: "IoT & Robotika" }
  ],

  skillCategories: ["Pemrograman", "Data & AI", "Perangkat", "Jaringan", "Nonteknis", "Web", "IoT & Robotika"],
  skills: [
    { name: "Python", cat: "Pemrograman", icon: "terminal" },
    { name: "Natural Language Processing", cat: "Data & AI", icon: "cpu" },
    { name: "Machine Learning", cat: "Data & AI", icon: "sparkles" },
    { name: "Pra-pemrosesan Data", cat: "Data & AI", icon: "layers" },
    { name: "Data Science", cat: "Data & AI", icon: "chart" },
    { name: "Kecerdasan Buatan", cat: "Data & AI", icon: "bot" },
    { name: "Google Colab", cat: "Perangkat", icon: "notebook" },
    { name: "Jupyter Notebook", cat: "Perangkat", icon: "notebook" },
    { name: "Dasar Jaringan Internet", cat: "Jaringan", icon: "network" },
    { name: "Komunikasi Efektif", cat: "Nonteknis", icon: "message" },
    { name: "Kerja Sama Tim", cat: "Nonteknis", icon: "users" },
    { name: "Mengajar & Membimbing", cat: "Nonteknis", icon: "presentation" },
    { name: "Pemecahan Masalah", cat: "Nonteknis", icon: "lightbulb" },
    { name: "Manajemen Waktu", cat: "Nonteknis", icon: "clock" },
    { name: "Adaptasi", cat: "Nonteknis", icon: "refresh" },
    { name: "Computer Vision (InsightFace)", cat: "Data & AI", icon: "eye" },
    { name: "HTML & CSS", cat: "Web", icon: "code" },
    { name: "JavaScript", cat: "Web", icon: "code" },
    { name: "Three.js", cat: "Web", icon: "layers" },
    { name: "Aksesibilitas Web (WCAG)", cat: "Web", icon: "users" },
    { name: "ESP32 & Sensor", cat: "IoT & Robotika", icon: "cpu" },
    { name: "Simulasi Wokwi", cat: "IoT & Robotika", icon: "terminal" },
    { name: "Robot Line Follower", cat: "IoT & Robotika", icon: "bot" },
    { name: "Kepemimpinan Tim", cat: "Nonteknis", icon: "users" }
  ],

  projects: [
    {
      slug: "armor",
      category: "AI & Computer Vision",
      title: "ARMOR: AI-Aware Identity Protection",
      context: "KOMPRES 16 · Juara 3 AI Innovation",
      period: "Okt 2026",
      cover: "vision",
      summary:
        "AI Safety Gateway multimodal yang memeriksa permintaan ke layanan AI generatif sebelum konten dibuat, untuk mencegah penyalahgunaan wajah dan suara seseorang.",
      tags: ["Python", "InsightFace", "ArcFace", "Computer Vision", "FastAPI", "NLP"],
      repo: "",
      overview:
        "ARMOR (AI-Aware Identity Protection) adalah AI Safety Gateway multimodal untuk pelindungan wajah dan suara dari penyalahgunaan AI generatif. Proyek tim 4 orang ini meraih Juara 3 kategori AI Innovation di KOMPRES 16 Universitas Gunadarma. Saya berperan sebagai General Manager sekaligus pengembang sistem AI computer vision dan front end.",
      problem:
        "AI generatif memudahkan siapa pun membuat foto, video, dan suara realistis memakai identitas orang lain tanpa izin, misalnya video deepfake pejabat untuk penipuan. Solusi yang ada umumnya baru bekerja setelah konten dibuat dan tersebar.",
      solution:
        "ARMOR berdiri di depan layanan AI generatif. Setiap permintaan gambar, video, atau audio diperiksa lima komponen AI (Face AI, Voice AI, Text Identity Matcher, Intent AI, dan Risk AI), lalu policy engine deterministik memutuskan ALLOW, REVIEW, atau DENY beserta alasan dan saran perbaikan.",
      features: [
        "Face AI untuk gambar dan video: deteksi SCRFD dan embedding ArcFace (InsightFace), dicocokkan dengan cosine similarity",
        "Perlindungan dua lapis: perlindungan umum untuk semua orang dan perlindungan personal lewat Identity Lock",
        "Kotak consent, lingkaran tepercaya, dan mode wali bagi pemilik identitas",
        "Policy engine yang bisa diaudit dengan penjelasan keputusan (ARMOR Explain)",
        "Output Guard dan ARMOR Shield untuk menandai konten yang diizinkan",
        "Database biometrik opt-in sesuai UU Pelindungan Data Pribadi"
      ],
      process: [
        "Merumuskan masalah dan memimpin pembagian tugas tim sebagai General Manager",
        "Eksperimen awal pengenalan wajah dengan dataset publik",
        "Merevisi desain menjadi registry opt-in dengan pipeline enrollment dan inferensi yang sama",
        "Membangun Face AI dan antarmuka front end",
        "Uji fungsional, uji keamanan, dan penyusunan proposal"
      ],
      challenges: [
        "Akurasi rendah di kondisi nyata karena preprocessing galeri berbeda dari jalur inferensi",
        "Menyeimbangkan perlindungan identitas dengan prinsip pelindungan data pribadi",
        "Mengoordinasikan banyak komponen AI dalam satu alur keputusan"
      ],
      result:
        "Meraih Juara 3 kategori AI Innovation di KOMPRES 16 (Oktober 2026). Backend lulus 46 tes otomatis dengan pytest, termasuk tiga skenario end-to-end ALLOW, REVIEW, dan DENY."
    },
    {
      slug: "cekguard-edu",
      category: "Web App & Edukasi",
      title: "CekGuard Edu",
      context: "USB 2026 · Software Development",
      period: "Okt 2026",
      cover: "web",
      summary:
        "Ekosistem pembelajaran keamanan digital yang cerdas dan inklusif. Pelajar memeriksa komentar, pesan, tautan, video YouTube, atau transkrip telepon yang mencurigakan, lalu belajar dari kasus itu.",
      tags: ["HTML", "CSS", "JavaScript", "Three.js", "Web Speech API", "Claude API"],
      repo: "https://github.com/raihan6027-dotcom/cekguardedu",
      overview:
        "CekGuard Edu adalah aplikasi web untuk pelajar dan mahasiswa yang dibuat tim Colokan (3 orang) untuk lomba Software Development USB 2026. Setiap pemeriksaan mengikuti empat langkah: Deteksi, Jelaskan, Pelajari, Bertindak. Saya berperan sebagai pengembang front end dan UI/UX.",
      problem:
        "Pelajar setiap hari terpapar promosi judi online, phishing, dan penipuan digital. Pemblokiran hanya memberi label \"berbahaya\" tanpa penjelasan, sedangkan materi literasi digital bersifat teoretis dan tidak berasal dari konten yang benar-benar mereka temui.",
      solution:
        "Pengguna menempelkan konten yang mereka temui. Sistem menyorot indikator berisiko langsung di teks, menjelaskan alasannya dalam tiga tingkat bahasa, mengubah kasus itu menjadi soal latihan, lalu menyarankan tindakan aman dan kanal pelaporan resmi.",
      features: [
        "Pemeriksa komentar dan pesan (CekJudol dan penipuan) dengan normalisasi teks samaran",
        "CekLink: pemeriksa URL tanpa membuka tautannya",
        "Pemeriksa tautan video YouTube dan transkrip telepon",
        "Penjelasan tiga tingkat bahasa yang bisa dibacakan",
        "Modul, kuis dari kasus pengguna, dan AI Tutor dengan mode luring",
        "Dasbor guru dan institusi, serta fitur aksesibilitas lengkap"
      ],
      process: [
        "Membuat mockup antarmuka 13 panel",
        "Membangun antarmuka multi-layar dengan HTML, CSS, dan JavaScript tanpa framework",
        "Menambahkan grafis 3D (Three.js) serta suara dan pembaca teks (Web Audio dan Web Speech API)",
        "Mengintegrasikan AI Tutor berbasis Claude dengan bank jawaban lokal untuk mode luring",
        "Audit aksesibilitas dengan axe-core dan pengujian black-box dengan Playwright"
      ],
      challenges: [
        "Memenuhi rasio kontras WCAG tanpa mengorbankan tampilan",
        "Menjaga AI Tutor tetap berfungsi tanpa koneksi AI",
        "Membuat antarmuka tetap nyaman di layar ponsel 360 px"
      ],
      result:
        "Antarmuka lolos audit otomatis WCAG 2.2 AA tanpa pelanggaran di 7 halaman, dan 25 dari 25 skenario uji black-box lulus. Pemeriksa URL benar pada 28 dari 30 contoh tanpa satu pun salah tuduh pada situs resmi."
    },
    {
      slug: "jejakpangan",
      category: "IoT & Bisnis Digital",
      title: "JejakPangan",
      context: "UG-GBIC Festival 2026 · Harapan 2",
      period: "Okt 2026",
      cover: "iot",
      summary:
        "Sistem paspor digital dan transparansi keamanan pangan berbasis IoT untuk mencegah keracunan di dapur produksi makanan massal seperti katering.",
      tags: ["ESP32", "DS18B20", "SHT31", "Wokwi", "IoT", "QR Code"],
      repo: "",
      overview:
        "JejakPangan adalah ide bisnis tim Jaga Piring (4 orang) untuk UG-GBIC Festival 2026 kategori Produk Teknologi dan Bisnis Digital, dan meraih Harapan 2. Saya berperan sebagai CEO (Product & Business) dan ikut merancang node sensornya. Dari proyek inilah saya kembali tertarik pada robotika.",
      problem:
        "Kasus keracunan pangan massal terus berulang. Di dapur katering, suhu dan waktu masih dicatat manual, risiko setelah makanan dimasak tidak terpantau, dan sumber masalah sulit ditelusuri saat insiden terjadi.",
      solution:
        "Setiap batch bahan diberi paspor digital berbasis QR yang merekam riwayatnya di lima titik kontrol. Node sensor merekam suhu, kelembapan, dan pintu chiller secara otomatis, lalu risk engine menghitung paparan suhu dan waktu menjadi status Aman, Waspada, atau Tahan.",
      features: [
        "Paspor pangan QR per batch dari penerimaan bahan sampai diterima klien",
        "Node sensor ESP32 dengan DS18B20, SHT31, dan reed switch",
        "Risk engine berbasis prinsip HACCP dengan status Aman, Waspada, dan Tahan",
        "Timer masak sampai konsumsi yang melibatkan klien penerima",
        "Halaman transparansi untuk konsumen lewat scan QR"
      ],
      process: [
        "Riset masalah keracunan pangan dan kebutuhan dapur katering",
        "Merancang arsitektur tiga lapis: perangkat, cloud, dan transparansi",
        "Merancang node sensor ESP32 dan menyimulasikan rangkaiannya di Wokwi",
        "Menyusun model bisnis, analisis keuangan, dan rencana validasi ke katering",
        "Pitching di UG-GBIC Festival 2026"
      ],
      challenges: [
        "Perakitan fisik belum siap didemokan, sehingga rangkaian dibuktikan lewat simulasi Wokwi",
        "Menjaga beban kerja petugas dapur tetap ringan (hanya 3 kali scan per batch)",
        "Menyusun harga yang terjangkau tetapi tetap menguntungkan"
      ],
      result:
        "Meraih Harapan 2 kategori Produk Teknologi dan Bisnis Digital di UG-GBIC Festival 2026 (10 Oktober 2026)."
    },
    {
      slug: "nlp-kesehatan-reproduksi",
      category: "Natural Language Processing",
      title: "Prediksi Kesehatan Reproduksi Wanita",
      context: "Tax Center 2026",
      period: "Apr – Agu 2026",
      cover: "nlp",
      summary:
        "Model NLP yang membaca data teks untuk membantu prediksi terkait kesehatan reproduksi wanita, mulai dari preprocessing hingga pemodelan machine learning.",
      tags: ["Python", "NLP", "Machine Learning", "Google Colab"],
      repo: "", // TODO: isi link repo GitHub kalau ada
      overview:
        "Proyek ini dikerjakan di Tax Center 2026. Tujuannya membangun model Natural Language Processing yang dapat memberikan prediksi terkait kesehatan reproduksi wanita berdasarkan data teks.",
      problem:
        "Informasi kesehatan reproduksi sering berbentuk teks bebas yang tidak terstruktur, sehingga sulit dianalisis secara langsung tanpa proses pembersihan dan representasi yang tepat.",
      solution:
        "Membangun pipeline NLP di Python: data teks dibersihkan dan diproses terlebih dahulu, lalu diubah menjadi representasi numerik dan dipakai untuk melatih model machine learning yang menghasilkan prediksi.",
      features: [
        "Pra-pemrosesan teks: pembersihan data, normalisasi, dan tokenisasi",
        "Representasi teks menjadi fitur numerik untuk model",
        "Pelatihan dan evaluasi model machine learning",
        "Prediksi otomatis dari input teks baru"
      ],
      process: [
        "Memahami kebutuhan dan konteks data kesehatan reproduksi",
        "Eksplorasi dan pembersihan dataset teks",
        "Ekstraksi fitur dan pemilihan model",
        "Pelatihan, evaluasi, dan perbaikan model",
        "Dokumentasi hasil dan presentasi"
      ],
      challenges: [
        "Teks bebas yang beragam dan tidak konsisten sehingga preprocessing harus teliti",
        "Menjaga sensitivitas topik kesehatan dalam pengolahan data",
        "Memilih representasi teks yang seimbang antara akurasi dan kesederhanaan"
      ],
      result:
        "Pipeline NLP end-to-end yang mampu menghasilkan prediksi dari data teks, sekaligus menjadi pengalaman langsung menerapkan machine learning pada masalah nyata di bidang kesehatan." // TODO: tambahkan metrik (akurasi, F1, dll.) kalau ada
    },
    {
      slug: "raihan-ai-assistant",
      category: "Chatbot AI",
      title: "Asisten AI Raihan",
      context: "Proyek pribadi",
      period: "2026",
      cover: "chat",
      summary:
        "Chatbot AI di pojok website ini. Ia menjawab pertanyaan tentang skill, project, dan pengalaman saya dengan berpegang pada data portofolio, bukan karangan.",
      tags: ["JavaScript", "LLM API", "Prompt Engineering", "Serverless"],
      repo: "",
      overview:
        "Asisten virtual yang tertanam di portofolio ini. Pengunjung, terutama perekrut, bisa bertanya langsung tanpa harus membaca seluruh halaman.",
      problem:
        "Perekrut punya waktu terbatas. Portofolio statis memaksa mereka mencari sendiri informasi yang dibutuhkan.",
      solution:
        "Widget chat ringan di frontend yang memanggil serverless function. Function ini menyusun system prompt dari data portofolio (grounding) lalu meneruskannya ke model bahasa, sehingga API key tetap aman di server.",
      features: [
        "Jawaban berbasis data portofolio yang sama dengan isi website",
        "Saran pertanyaan cepat untuk perekrut",
        "Mode cadangan berbasis kata kunci saat API tidak tersedia",
        "API key disimpan di server, tidak pernah terkirim ke browser"
      ],
      process: [
        "Merancang alur percakapan dan pertanyaan yang sering muncul",
        "Membuat UI chat bubble yang responsif",
        "Menulis serverless function dan system prompt",
        "Menambahkan fallback offline dan batasan panjang pesan"
      ],
      challenges: [
        "Mencegah model mengarang informasi di luar data",
        "Menjaga jawaban tetap singkat dan relevan",
        "Mengamankan API key di website statis"
      ],
      result:
        "Pengunjung bisa mendapat jawaban tentang saya dalam hitungan detik, dan chatbot ini sekaligus menjadi demo langsung kemampuan saya di bidang AI."
    },
    {
      slug: "robot-line-follower",
      category: "Robotika",
      title: "Robot Line Follower",
      context: "Proyek robotika SMA (kelas 12)",
      period: "2024",
      cover: "robot",
      summary:
        "Robot yang bergerak mengikuti garis di lintasan. Saya mengerjakan seluruh tahapnya, dari perakitan dan pemrograman sampai pengujian.",
      tags: ["Robotika", "Sensor Garis", "Mikrokontroler", "Motor DC"],
      repo: "",
      overview:
        "Proyek robotika pertama saya saat kelas 12 SMA dan sempat dibawa ke lomba line follower. Pengalaman inilah yang membuat saya tertarik pada robotika sejak awal.",
      problem:
        "Robot harus bisa membaca garis di lintasan lalu mengatur gerak motornya sendiri supaya tetap berada di jalur, termasuk saat melewati tikungan.",
      solution:
        "Membaca posisi garis dengan sensor di bagian bawah robot, lalu mengatur kecepatan motor kiri dan kanan berdasarkan hasil pembacaan itu.",
      features: [
        "Membaca posisi garis dengan sensor",
        "Mengatur kecepatan motor kiri dan kanan untuk berbelok",
        "Diuji langsung di lintasan lomba"
      ],
      process: [
        "Merakit badan robot, sensor, dan motor",
        "Memprogram logika membaca sensor dan menggerakkan motor",
        "Menguji dan menyetel robot di lintasan"
      ],
      challenges: [
        "Menjaga robot tetap di garis saat melewati tikungan tajam",
        "Menyeimbangkan kecepatan dengan kestabilan"
      ],
      result:
        "Pengalaman langsung membangun robot dari nol, yang kini menjadi bekal saya bergabung dengan tim robotika UG-VORTEX."
    }
  ],

  experience: [
    {
      period: "Sep 2024 – Sekarang",
      title: "Mahasiswa Sarjana Informatika",
      org: "Universitas Gunadarma",
      icon: "graduation",
      desc: "Menempuh studi Informatika dengan IPK sementara 3.94/4.00, berfokus pada pemrograman, data, dan kecerdasan buatan.",
      tags: ["Informatika", "IPK 3.94"]
    },
    {
      period: "Okt 2025 – Agu 2026",
      title: "Anggota Divisi Akademik",
      org: "Himpunan Mahasiswa Teknik Informatika (HIMTI) · Periode 2025/2026",
      icon: "users",
      desc: "Berpartisipasi dalam perencanaan dan pelaksanaan kegiatan akademik mahasiswa, mendukung pengembangan kompetensi, dan terlibat aktif dalam koordinasi kegiatan internal himpunan.",
      tags: ["Organisasi", "Akademik", "Koordinasi"],
      gallery: "himti",
      link: "#organization"
    },
    {
      period: "Apr – Agu 2026",
      title: "Pengembang Proyek NLP",
      org: "Tax Center 2026",
      icon: "cpu",
      desc: "Mengembangkan model NLP untuk prediksi terkait kesehatan reproduksi wanita, termasuk preprocessing data dan penerapan machine learning.",
      tags: ["NLP", "Machine Learning", "Python"]
    },
    {
      period: "Okt 2026 – Sekarang",
      title: "Asisten Laboratorium Informatika",
      org: "Universitas Gunadarma",
      icon: "terminal",
      desc: "Mengampu praktikum sebagai Penanggung Jawab (PJ) bagi mahasiswa tingkat 1–4 program studi Informatika, Teknik Elektro, dan Agroteknologi, termasuk menyusun materi ajar, soal ACT, LA, dan ujian, serta mengelola nilai. Sebagai asisten, saya mendampingi PJ di kelas dan membantu praktikan mengatasi kendala pemrograman.",
      tags: ["Asisten Lab", "Praktikum", "Mentoring"],
      gallery: "asisten-lab"
    },
    {
      period: "Sep 2026",
      title: "Anggota Komunita & Peserta Kick-Off Economic Championship",
      org: "Komunita (Komunitas #UangKita) · Kementerian Keuangan RI",
      icon: "landmark",
      desc: "Mengikuti Kick-Off Komunita Economic Championship 2026 bertema \"The Future Asset Manager: Enlightening & Optimizing Asset to Empower Fiscal\" di Kantor Pusat Lembaga Manajemen Aset Negara (LMAN), 24 September 2026.",
      tags: ["Komunitas", "Ekonomi & Fiskal", "Kemenkeu"],
      gallery: "komunita",
      cert: "komunita-kickoff"
    },
    {
      period: "Okt 2026",
      title: "General Manager · ARMOR",
      org: "KOMPRES 16 · Laboratorium Informatika Universitas Gunadarma",
      icon: "trophy",
      desc: "Memimpin tim 4 orang membangun ARMOR, AI Safety Gateway multimodal pencegah penyalahgunaan wajah dan suara oleh AI generatif, sekaligus mengembangkan Face AI dan front end. Meraih Juara 3 kategori AI Innovation.",
      tags: ["Computer Vision", "Kepemimpinan", "Juara 3"],
      link: "#/project/armor",
      cert: "lomba-kompres-16"
    },
    {
      period: "Okt 2026",
      title: "Pengembang Front End & UI/UX · CekGuard Edu",
      org: "USB 2026 · Software Development",
      icon: "code",
      desc: "Membangun antarmuka CekGuard Edu (pemeriksa komentar dan pesan, CekLink, tautan YouTube, transkrip telepon, modul, dan kuis), mengintegrasikan AI Tutor berbasis Claude, dan menerapkan aksesibilitas WCAG 2.2 AA.",
      tags: ["Front End", "Three.js", "Aksesibilitas"],
      link: "#/project/cekguard-edu",
      cert: "lomba-usb-2026"
    },
    {
      period: "Okt 2026",
      title: "CEO (Product & Business) · JejakPangan",
      org: "UG-GBIC Festival 2026 · UGPreneurs",
      icon: "cpu",
      desc: "Memimpin tim Jaga Piring merancang sistem paspor digital keamanan pangan berbasis IoT, ikut merancang node sensor ESP32 lewat simulasi Wokwi, serta menyusun model bisnis dan pitching. Meraih Harapan 2.",
      tags: ["IoT", "ESP32", "Bisnis Digital", "Harapan 2"],
      link: "#/project/jejakpangan",
      cert: "lomba-ugbic-2026"
    }
  ],

  /* ---------- ORGANISASI & KEPANITIAAN ---------- */
  organizations: [
    {
      key: "himti", short: "HIMTI", icon: "users",
      name: "Himpunan Mahasiswa Teknik Informatika",
      role: "Anggota Divisi Akademik", place: "Universitas Gunadarma", period: "Periode 2025/2026",
      desc: "Di himpunan, saya terlibat dalam kegiatan akademik mahasiswa dan lima kepanitiaan: dua kali menjadi koordinator lapangan DevLaunch 2026, dua kali mengajar, dan sekali di divisi perlengkapan.",
      facts: ["5 kepanitiaan", "2 sertifikat panitia", "Koordinator lapangan"],
      gallery: "himti", withCommittees: true,
      activities: [
        { title: "Anggota Divisi Akademik HIMTI", role: "Anggota", period: "Okt 2025 – Agu 2026", place: "Universitas Gunadarma",
          desc: "Merencanakan dan melaksanakan kegiatan akademik mahasiswa, mendukung pengembangan kompetensi, dan ikut berkoordinasi dalam kegiatan internal himpunan.",
          gallery: "himti" }
      ]
    },
    {
      key: "aslab", short: "Asisten Lab", icon: "terminal",
      name: "Laboratorium Informatika",
      role: "Asisten Laboratorium Informatika", place: "Universitas Gunadarma", period: "Okt 2026 – Sekarang",
      desc: "Dipercaya menjadi Asisten Laboratorium Informatika dengan dua peran: Penanggung Jawab (PJ) yang mengampu praktikum, dan asisten yang mendampingi PJ di kelas.",
      facts: ["Penanggung Jawab praktikum", "Tingkat 1–4", "Informatika, Elektro, Agroteknologi"],
      gallery: "asisten-lab",
      activities: [
        { title: "Asisten Laboratorium Informatika", role: "Penanggung Jawab & Asisten Praktikum", period: "Okt 2026 – Sekarang", place: "Laboratorium Informatika, Universitas Gunadarma",
          desc: "Menjadi bagian dari tim asisten Laboratorium Informatika 2026.",
          points: ["Mengampu praktikum sebagai Penanggung Jawab (PJ) bagi mahasiswa tingkat 1–4 program studi Informatika, Teknik Elektro, dan Agroteknologi", "Menyusun materi ajar serta soal ACT, LA, dan ujian", "Merekap dan menginput nilai praktikan", "Sebagai asisten, mendampingi PJ di kelas dan membantu praktikan mengatasi kendala pemrograman", "Menilai ACT dan LA"],
          gallery: "asisten-lab" }
      ]
    },
    {
      key: "komunita", short: "Komunita", icon: "landmark",
      name: "Komunita · Komunitas #UangKita",
      role: "Anggota Komunita", place: "Kementerian Keuangan RI", period: "2026",
      desc: "Komunitas edukasi keuangan negara dari Kementerian Keuangan RI. Saya mengikuti Kick-Off Komunita Economic Championship 2026 bertema \"The Future Asset Manager\" di Kantor Pusat Lembaga Manajemen Aset Negara (LMAN) pada 24 September 2026.",
      facts: ["Kick-Off Economic Championship 2026", "Kantor Pusat LMAN", "Sertifikat peserta"],
      gallery: "komunita", cert: "komunita-kickoff",
      activities: [
        { title: "Kick-Off Komunita Economic Championship 2026", role: "Peserta", period: "24 Sep 2026", place: "Kantor Pusat Lembaga Manajemen Aset Negara (LMAN)",
          theme: "\"The Future Asset Manager: Enlightening & Optimizing Asset to Empower Fiscal\"",
          desc: "Mengikuti kick-off kompetisi ekonomi Komunita bersama peserta lain di Kantor Pusat LMAN, Kementerian Keuangan RI.",
          gallery: "komunita", cert: "komunita-kickoff" },
        { title: "Anggota Komunita", role: "Anggota", period: "2026", place: "Kementerian Keuangan RI",
          desc: "Terdaftar sebagai anggota Komunitas #UangKita, komunitas edukasi keuangan negara. E-card keanggotaan ini menjadi syarat untuk mengikuti kegiatan Komunita.",
          coverImg: "assets/kartu/komunita.webp" }
      ]
    }
  ],
  committees: [
    {
      slug: "devlaunch-educamp",
      event: "DevLaunch 2026 · EduCamp",
      theme: "Webinar & Bootcamp \"From Data to Prediction: Supervised Learning Path\"",
      role: "Koordinator Lapangan",
      period: "18 – 26 Mei 2026",
      place: "Daring via Zoom",
      desc: "Mengoordinasikan pelaksanaan webinar dan bootcamp data science: mengatur alur acara, peserta, panitia, dan kebutuhan teknis selama sesi daring berlangsung.",
      cert: "kepanitiaan-devlaunch-educamp",
      gallery: "educamp"
    },
    {
      slug: "devlaunch-cp",
      event: "DevLaunch 2026 · Competitive Programming",
      theme: "\"Data Science: Start Your Coding Future with Competitive Programming\"",
      role: "Koordinator Lapangan",
      period: "4 Juli 2026",
      place: "Kampus J6 Universitas Gunadarma",
      desc: "Memimpin koordinasi lapangan saat kompetisi: mengawasi peserta, panitia, dan kesiapan teknis agar acara berjalan sesuai jadwal dan ketentuan.",
      cert: "kepanitiaan-devlaunch-cp",
      gallery: "devlaunch-cp"
    },
    {
      slug: "inspection-controlling",
      event: "Inspection Controlling 2025",
      theme: "Program akademik HIMTI",
      role: "Penanggung Jawab Akademik (Pengajar)",
      period: "Des 2025",
      place: "Universitas Gunadarma",
      desc: "Menyampaikan materi Python kepada peserta, mendampingi mereka saat praktik langsung, dan mengevaluasi pemahaman peserta terhadap materi.",
      gallery: "inspection-controlling"
    },
    {
      slug: "ti-peduli",
      event: "Teknik Informatika Peduli",
      theme: "Program pengabdian HIMTI",
      role: "Pengajar",
      period: "Periode 2025/2026",
      place: "Kegiatan sosial HIMTI",
      desc: "Ikut mengajar dan berbagi ilmu bersama adik-adik peserta dalam program pengabdian masyarakat himpunan.",
      gallery: "ti-peduli"
    },
    {
      slug: "himticup",
      event: "HIMTICUP",
      theme: "Turnamen antar mahasiswa HIMTI",
      role: "Divisi Perlengkapan",
      period: "Periode 2025/2026",
      place: "Universitas Gunadarma",
      desc: "Menyiapkan dan mengelola kebutuhan perlengkapan turnamen, dari persiapan sampai acara selesai.",
      gallery: "himticup"
    }
  ],

  /* Kartu identitas yang digantung (lanyard) di section Organisasi */
  idCards: [
    { org: "himti", img: "assets/kartu/himti.webp", w: 632, h: 1037, strap: "#1f3fb4", strapText: "HIMTI • 2025/2026 • ", textColor: "#ffffff",
      title: "HIMTI 2025/2026", role: "Anggota Divisi Akademik", note: "Himpunan Mahasiswa Teknik Informatika, Universitas Gunadarma" },
    { org: "aslab", img: "assets/kartu/aslab-depan.webp", back: "assets/kartu/aslab-belakang.webp", w: 880, h: 1276, strap: "#16a5d6", strapText: "ASISTEN LAB • 2026 • ", textColor: "#ffffff",
      title: "Asisten Lab", role: "Asisten Laboratorium Informatika", note: "Laboratorium Informatika, Universitas Gunadarma" },
    { org: "komunita", img: "assets/kartu/komunita.webp", w: 942, h: 1364, strap: "#f6c814", strapText: "KOMUNITA • #UANGKITA • ", textColor: "#1b2a7a",
      title: "Komunita", role: "Anggota Komunitas #UangKita", note: "Komunitas edukasi keuangan negara, Kementerian Keuangan RI" }
  ],

  /* ---------- PRESTASI / LOMBA ---------- */
  awards: [
    {
      title: "Juara 3 Kategori AI Innovation",
      badge: "Juara 3",
      event: "KOMPRES 16 · Okt 2026",
      org: "Laboratorium Informatika Universitas Gunadarma",
      icon: "trophy",
      desc: "Bersama tim ARMOR, meraih Juara 3 Kompetisi Kreativitas Pembuatan Software (KOMPRES 16) lewat AI Safety Gateway untuk melindungi wajah dan suara dari penyalahgunaan AI generatif. Saya menjadi General Manager tim.",
      cert: "lomba-kompres-16"
    },
    {
      title: "Harapan 2 Produk Teknologi dan Bisnis Digital",
      badge: "Harapan 2",
      event: "UG-GBIC Festival 2026 · 10 Okt 2026",
      org: "UGPreneurs Universitas Gunadarma",
      icon: "trophy",
      desc: "Bersama Tim Jaga Piring, meraih Harapan 2 lewat JejakPangan, sistem paspor digital dan transparansi keamanan pangan berbasis IoT. Saya berperan sebagai CEO (Product & Business).",
      cert: "lomba-ugbic-2026"
    },
    {
      title: "Finalis Programming Competition",
      event: "CodeFest 4.0 · 2025/2026",
      org: "Gunadarma I/O",
      icon: "trophy",
      desc: "Berhasil masuk babak final kompetisi pemrograman CodeFest 4.0 yang diselenggarakan oleh Gunadarma I/O, bersaing menyelesaikan soal algoritma dan pemrograman.",
      cert: "lomba-codefest-4"
    }
  ],

  /* ---------- SERTIFIKAT (dipisah per kategori) ---------- */
  certCategories: [
    { key: "pelatihan", label: "Pelatihan" },
    { key: "kepanitiaan", label: "Kepanitiaan" },
    { key: "lomba", label: "Lomba" },
    { key: "seminar", label: "Seminar" },
    { key: "komunitas", label: "Komunitas" }
  ],
  certificates: [
    { id: "pelatihan-fundamental-python", cat: "pelatihan", title: "Fundamental of Python", local: "Dasar Pemrograman Python", issuer: "Universitas Gunadarma", date: "17 Feb – 1 Mar 2025", no: "No. 008676", topic: "Python",
      subjects: ["Penggunaan bahasa pemrograman Python", "Aturan penulisan pernyataan Python", "Variabel, tipe data, dan operator", "Struktur urutan, kondisi, dan perulangan", "Website dan framework, dasar Flask", "Database MySQL dengan XAMPP", "Menghubungkan Flask ke MySQL dan operasi CRUD"] },
    { id: "pelatihan-fundamental-data-science", cat: "pelatihan", title: "Fundamental of Data Science", local: "Pengantar Ilmu Data", issuer: "Universitas Gunadarma", date: "16 – 21 Jun 2025", no: "No. 790871", topic: "Data Science",
      subjects: ["Pengantar, elemen, dan operasi matriks", "Variabel, objek, dan kelas", "Bekerja dengan data di Python", "Library NumPy dan Pandas", "Persiapan SDM dan tools pengembangan AI", "Penerapan dan tantangan AI", "Metodologi dan langkah pengembangan data science"] },
    { id: "pelatihan-data-understanding-python", cat: "pelatihan", title: "Data Understanding using Python", local: "Pemahaman Data dengan Python", issuer: "Universitas Gunadarma", date: "22 – 27 Sep 2025", no: "No. 012575", topic: "Python · Data",
      subjects: ["Perangkat pada proyek sains data", "Koleksi data", "Telaah data dengan metode statistika", "Telaah data dengan visualisasi"] },
    { id: "kepanitiaan-devlaunch-educamp", cat: "kepanitiaan", title: "Panitia Bootcamp DevLaunch 2026", local: "Sertifikat Apresiasi", issuer: "HIMTI Universitas Gunadarma", date: "18 – 26 Mei 2026", topic: "EduCamp",
      desc: "Apresiasi atas kontribusi dalam penyelenggaraan Bootcamp \"From Data to Prediction: Supervised Learning Path\" rangkaian Developer Launching 2026." },
    { id: "kepanitiaan-devlaunch-cp", cat: "kepanitiaan", title: "Koordinator Lapangan Competitive Programming", local: "Sertifikat Apresiasi", issuer: "HIMTI Universitas Gunadarma", date: "4 Jul 2026", topic: "DevLaunch 2026",
      desc: "Apresiasi sebagai Koordinator Lapangan Competitive Programming Developer Launching 2026 di Kampus J6 Universitas Gunadarma." },
    { id: "lomba-codefest-4", cat: "lomba", title: "Finalis · Programming Competition", local: "CodeFest 4.0 – 2025/2026", issuer: "Gunadarma I/O", date: "2025/2026", topic: "CodeFest 4.0",
      desc: "Sertifikat finalis kompetisi pemrograman CodeFest 4.0." },
    { id: "lomba-kompres-16", cat: "lomba", title: "Juara 3 · AI Innovation", local: "KOMPRES 16", issuer: "Program Studi Informatika & Laboratorium Informatika Universitas Gunadarma", date: "13 Okt 2026", topic: "KOMPRES 16",
      desc: "Juara 3 kategori AI Innovation, Kompetisi Kreativitas Pembuatan Software (KOMPRES 16), dengan proyek ARMOR." },
    { id: "lomba-ugbic-2026", cat: "lomba", title: "Harapan 2 · Produk Teknologi dan Bisnis Digital", local: "UG-GBIC Festival 2026", issuer: "UGPreneurs Universitas Gunadarma", date: "10 Okt 2026", no: "015/SRT/HRP/UGP-GBIC/X/2026", topic: "UG-GBIC 2026",
      desc: "Sertifikat penghargaan Tim Jaga Piring dengan ide bisnis JejakPangan. NPM anggota tim lain disamarkan." },
    { id: "lomba-usb-2026", cat: "lomba", title: "Peserta · Pengembangan Perangkat Lunak", local: "USB 2026", issuer: "Fakultas Ilmu Komputer & Teknologi Informasi Universitas Gunadarma", date: "2026", topic: "USB 2026",
      desc: "Peserta kategori lomba Pengembangan Perangkat Lunak USB 2026 bertema \"Ekosistem Digital Cerdas untuk Masa Depan Indonesia yang Inklusif dan Berkelanjutan\", dengan proyek CekGuard Edu." },
    { id: "seminar-lsp-gunadarma", cat: "seminar", title: "Seminar SDM Kompeten di Era Industri 4.0", local: "Sertifikat Kehadiran Peserta", issuer: "Lembaga Sertifikasi Profesi Universitas Gunadarma", date: "26 Sep 2024", topic: "Industri 4.0",
      desc: "Peserta seminar \"Membangun SDM Kompeten Berdaya Saing Tinggi di Era Industri 4.0\"." },
    { id: "komunita-kickoff", cat: "komunitas", title: "Kick-Off Komunita Economic Championship 2026", local: "Sertifikat Penghargaan · Peserta", issuer: "Kementerian Keuangan RI", date: "24 Sep 2026", no: "SERT-1200/IX/2026", topic: "Komunita",
      desc: "Peserta kegiatan bertema \"The Future Asset Manager: Enlightening & Optimizing Asset to Empower Fiscal\" di Kantor Pusat LMAN." }
  ],

  /* ---------- REKAP KEGIATAN (tabel) ----------
     sort = kunci urutan tanggal (YYYY-MM). Untuk periode tanpa bulan pasti,
     dipakai awal periodenya; teks yang tampil tetap kolom "period". */
  recap: [
    { title: "Mahasiswa Sarjana Informatika", org: "Universitas Gunadarma", role: "Mahasiswa", cat: "Akademik", period: "Sep 2024 – Sekarang", sort: "2024-09" },
    { title: "Seminar SDM Kompeten di Era Industri 4.0", org: "LSP Universitas Gunadarma", role: "Peserta", cat: "Seminar", period: "26 Sep 2024", sort: "2024-09", cert: "seminar-lsp-gunadarma" },
    { title: "Fundamental of Python", org: "Universitas Gunadarma", role: "Peserta pelatihan", cat: "Pelatihan", period: "17 Feb – 1 Mar 2025", sort: "2025-02", cert: "pelatihan-fundamental-python" },
    { title: "Fundamental of Data Science", org: "Universitas Gunadarma", role: "Peserta pelatihan", cat: "Pelatihan", period: "16 – 21 Jun 2025", sort: "2025-06", cert: "pelatihan-fundamental-data-science" },
    { title: "Data Understanding using Python", org: "Universitas Gunadarma", role: "Peserta pelatihan", cat: "Pelatihan", period: "22 – 27 Sep 2025", sort: "2025-09", cert: "pelatihan-data-understanding-python" },
    { title: "Anggota Divisi Akademik", org: "HIMTI Universitas Gunadarma", role: "Anggota", cat: "Organisasi", period: "Okt 2025 – Agu 2026", sort: "2025-10", gallery: "himti" },
    { title: "Teknik Informatika Peduli", org: "HIMTI Universitas Gunadarma", role: "Pengajar", cat: "Kepanitiaan", period: "Periode 2025/2026", sort: "2025-10", gallery: "ti-peduli" },
    { title: "HIMTICUP", org: "HIMTI Universitas Gunadarma", role: "Divisi Perlengkapan", cat: "Kepanitiaan", period: "Periode 2025/2026", sort: "2025-10", gallery: "himticup" },
    { title: "CodeFest 4.0 · Programming Competition", org: "Gunadarma I/O", role: "Finalis", cat: "Lomba", period: "2025/2026", sort: "2025-10", cert: "lomba-codefest-4" },
    { title: "Inspection Controlling 2025", org: "HIMTI Universitas Gunadarma", role: "Pengajar Python", cat: "Kepanitiaan", period: "Des 2025", sort: "2025-12", gallery: "inspection-controlling" },
    { title: "Asisten Laboratorium Informatika", org: "Laboratorium Informatika, Universitas Gunadarma", role: "Penanggung Jawab & Asisten", cat: "Organisasi", period: "Okt 2026 – Sekarang", sort: "2026-10", gallery: "asisten-lab" },
    { title: "Prediksi Kesehatan Reproduksi Wanita (NLP)", org: "Tax Center 2026", role: "Pengembang NLP", cat: "Project", period: "Apr – Agu 2026", sort: "2026-04", project: "nlp-kesehatan-reproduksi" },
    { title: "DevLaunch 2026 · EduCamp", org: "HIMTI Universitas Gunadarma", role: "Koordinator Lapangan", cat: "Kepanitiaan", period: "18 – 26 Mei 2026", sort: "2026-05", cert: "kepanitiaan-devlaunch-educamp", gallery: "educamp" },
    { title: "DevLaunch 2026 · Competitive Programming", org: "HIMTI Universitas Gunadarma", role: "Koordinator Lapangan", cat: "Kepanitiaan", period: "4 Jul 2026", sort: "2026-07", cert: "kepanitiaan-devlaunch-cp", gallery: "devlaunch-cp" },
    { title: "Anggota Komunita (#UangKita)", org: "Kementerian Keuangan RI", role: "Anggota", cat: "Komunitas", period: "2026", sort: "2026-09" },
    { title: "Kick-Off Komunita Economic Championship 2026", org: "Kementerian Keuangan RI · LMAN", role: "Peserta", cat: "Komunitas", period: "24 Sep 2026", sort: "2026-09", cert: "komunita-kickoff", gallery: "komunita" },
    { title: "Robot Line Follower", org: "Proyek SMA", role: "Perakit & pemrogram", cat: "Project", period: "2024", sort: "2024-01", project: "robot-line-follower" },
    { title: "ARMOR · KOMPRES 16", org: "Laboratorium Informatika Universitas Gunadarma", role: "General Manager · Juara 3", cat: "Lomba", period: "Okt 2026", sort: "2026-10", cert: "lomba-kompres-16", project: "armor" },
    { title: "CekGuard Edu · USB 2026", org: "FIKTI Universitas Gunadarma", role: "Pengembang Front End & UI/UX", cat: "Lomba", period: "Okt 2026", sort: "2026-10", cert: "lomba-usb-2026", project: "cekguard-edu" },
    { title: "JejakPangan · UG-GBIC Festival 2026", org: "UGPreneurs Universitas Gunadarma", role: "CEO · Harapan 2", cat: "Lomba", period: "10 Okt 2026", sort: "2026-10", cert: "lomba-ugbic-2026", project: "jejakpangan" }
  ],

  /* ---------- FRAME (iframe) ---------- */
  frames: [
    { key: "cv", label: "CV (PDF)", icon: "file", type: "pdf", url: "assets/CV_Muhammad_Raihan_Akbar.pdf",
      note: "CV ditampilkan langsung di dalam frame. Kalau browser-mu tidak bisa menampilkan PDF, buka di tab baru." },
    { key: "map", label: "Lokasi Kampus", icon: "mapPin", type: "map",
      url: "https://maps.google.com/maps?q=Universitas%20Gunadarma%20Kampus%20D%2C%20Depok&z=15&output=embed",
      open: "https://www.google.com/maps/search/?api=1&query=Universitas+Gunadarma+Kampus+D+Depok",
      note: "Universitas Gunadarma Kampus D, Depok, tempat saya kuliah dan menjadi asisten laboratorium." }
  ],

  /* ---------- LINK PENTING ---------- */
  linkGroups: [
    { title: "Profil saya", icon: "users", items: [
      { label: "GitHub", url: "https://github.com/raihan6027", desc: "Kode project dan eksperimen saya", icon: "github" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-raihan-akbar-56213b302", desc: "Profil profesional dan pengalaman", icon: "linkedin" },
      { label: "Repo portofolio ini", url: "https://github.com/raihan6027/portofolio_raihan", desc: "Source code website yang sedang kamu buka", icon: "code" },
      { label: "Email", url: "mailto:raihan6027@gmail.com", desc: "raihan6027@gmail.com", icon: "mail" }
    ] },
    { title: "Kampus & laboratorium", icon: "graduation", items: [
      { label: "Universitas Gunadarma", url: "https://www.gunadarma.ac.id/", desc: "Situs resmi kampus", icon: "graduation" },
      { label: "Laboratorium Teknik Informatika", url: "https://iflab.gunadarma.ac.id/", desc: "Lab tempat saya menjadi asisten", icon: "terminal" },
      { label: "Studentsite Gunadarma", url: "https://studentsite.gunadarma.ac.id/", desc: "Portal akademik mahasiswa", icon: "notebook" },
      { label: "HIMTI Gunadarma", url: "https://x.com/ug_himti", desc: "Akun resmi himpunan di X", icon: "users" }
    ] },
    { title: "Komunitas", icon: "landmark", items: [
      { label: "Komunita Kemenkeu", url: "https://komunita.kemenkeu.go.id/", desc: "Komunitas #UangKita, Kementerian Keuangan", icon: "landmark" },
      { label: "LMAN", url: "https://lman.kemenkeu.go.id/", desc: "Lembaga Manajemen Aset Negara, lokasi Kick-Off", icon: "landmark" }
    ] },
    { title: "Belajar & tools", icon: "lightbulb", items: [
      { label: "Dokumentasi Python", url: "https://docs.python.org/3/", desc: "Referensi resmi bahasa Python", icon: "terminal" },
      { label: "Google Colab", url: "https://colab.research.google.com/", desc: "Notebook Python di cloud", icon: "notebook" },
      { label: "Jupyter", url: "https://jupyter.org/", desc: "Notebook untuk eksperimen data", icon: "notebook" },
      { label: "Kaggle", url: "https://www.kaggle.com/", desc: "Dataset dan kompetisi data science", icon: "chart" }
    ] }
  ],

  /* ---------- DOKUMENTASI FOTO ----------
     File ada di assets/dokumentasi/<kunci>/<nomor>.webp (+ -thumb.webp) */
  gallery: {
    "asisten-lab": { title: "Asisten Laboratorium Informatika", photos: [["01", "Asisten Laboratorium Informatika 2026"]] },
    "himti": { title: "HIMTI 2025/2026", photos: [["01", "Foto bersama seluruh pengurus HIMTI 2025/2026"], ["02", "Bersama Bidang 1 HIMTI"]] },
    "educamp": { title: "DevLaunch · EduCamp", photos: [["01", "Webinar EduCamp: Technical Skills in Demand"], ["02", "Bootcamp: Exploratory Data Analysis (EDA)"], ["03", "Bootcamp: metodologi CRISP-DM"], ["04", "Bootcamp: algoritma klasifikasi Logistic Regression"]] },
    "devlaunch-cp": { title: "DevLaunch · Competitive Programming", photos: [["01", "Foto bersama panitia dan peserta Competitive Programming"], ["02", "Panitia Developer Launching 2026"], ["03", "Mengawal jalannya acara di Kampus J6"], ["04", "Koordinasi panitia di lokasi"], ["05", "Suasana ruang kompetisi"], ["06", "Koordinasi teknis antar panitia"], ["07", "Foto bersama setelah acara"]] },
    "inspection-controlling": { title: "Inspection Controlling 2025", photos: [["01", "Tim pengajar Inspection Controlling"], ["02", "Mendampingi peserta saat praktik"], ["03", "Sesi materi bersama peserta"], ["04", "Peserta praktik langsung di laptop"], ["05", "Suasana kelas"], ["06", "Membantu peserta saat coding"], ["07", "Tim pengajar di sela sesi"]] },
    "ti-peduli": { title: "Teknik Informatika Peduli", photos: [["01", "Foto bersama panitia HIMTI dan adik-adik peserta (wajah anak disamarkan)"], ["02", "Mengajar adik-adik peserta Teknik Informatika Peduli"]] },
    "himticup": { title: "HIMTICUP", photos: [["01", "Foto bersama panitia dan peserta HIMTICUP"]] },
    "komunita": { title: "Komunita Kemenkeu", photos: [["01", "Kick-Off Komunita Economic Championship 2026 di Kantor Pusat LMAN"], ["02", "Di Kantor Pusat Lembaga Manajemen Aset Negara"], ["03", "Bersama peserta Komunita"]] }
  }
};

if (typeof window !== "undefined") window.PORTFOLIO = PORTFOLIO;
if (typeof module !== "undefined" && module.exports) module.exports = PORTFOLIO;
