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
    roles: ["Pengembang Python", "Penggiat NLP", "Asisten Lab Informatika", "Pembelajar Data Science"],
    university: "Universitas Gunadarma",
    location: "Depok, Jawa Barat",
    photo: "assets/foto-raihan.webp",
    cv: "assets/CV_Muhammad_Raihan_Akbar.pdf",
    tagline:
      "Mahasiswa Informatika Universitas Gunadarma dan Asisten Laboratorium Informatika yang fokus di Python, data science, dan Natural Language Processing. Suka mengubah data mentah jadi model yang berguna, dan senang berbagi ilmu lewat mengajar.",
    about: [
      "Saya mahasiswa aktif Informatika di Universitas Gunadarma dengan minat besar pada pemrograman dan teknologi informasi. Python adalah bahasa utama saya, terutama untuk pengolahan data, machine learning, dan NLP.",
      "Di luar kelas, saya aktif di Divisi Akademik Himpunan Mahasiswa Teknik Informatika dan terlibat di lima kepanitiaan, mulai dari koordinator lapangan DevLaunch 2026 sampai pengajar Python di Inspection Controlling. Saya juga finalis Programming Competition CodeFest 4.0, anggota Komunita Kementerian Keuangan, dan kini dipercaya menjadi Asisten Laboratorium Informatika."
    ],
    stats: [
      { value: "3.94", label: "IPK sementara" },
      { value: "5", label: "Kepanitiaan" },
      { value: "8", label: "Sertifikat" },
      { value: "1", label: "Finalis lomba" }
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
    { icon: "network", label: "Jaringan Komputer" }
  ],

  skillCategories: ["Pemrograman", "Data & AI", "Perangkat", "Jaringan", "Nonteknis"],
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
    { name: "Adaptasi", cat: "Nonteknis", icon: "refresh" }
  ],

  projects: [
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
      period: "2026 – Sekarang",
      title: "Asisten Laboratorium Informatika",
      org: "Universitas Gunadarma",
      icon: "terminal",
      desc: "Membantu mahasiswa memahami materi dan menjalankan praktikum di Laboratorium Informatika, sekaligus mendampingi mereka saat mengerjakan tugas praktikum.",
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
      role: "Asisten Laboratorium Informatika", place: "Universitas Gunadarma", period: "2026 – Sekarang",
      desc: "Dipercaya menjadi Asisten Laboratorium Informatika. Saya mendampingi mahasiswa saat praktikum, membantu mereka memahami materi, dan menemani mereka mengerjakan tugas praktikum.",
      facts: ["Peran aktif", "Mendampingi praktikum", "Mentoring mahasiswa"],
      gallery: "asisten-lab",
      activities: [
        { title: "Asisten Laboratorium Informatika", role: "Asisten", period: "2026 – Sekarang", place: "Laboratorium Informatika, Universitas Gunadarma",
          desc: "Menjadi bagian dari tim asisten Laboratorium Informatika 2026.",
          points: ["Mendampingi mahasiswa selama praktikum berlangsung", "Membantu mahasiswa memahami materi praktikum", "Menemani mahasiswa saat mengerjakan tugas praktikum"],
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
    { title: "Asisten Laboratorium Informatika", org: "Laboratorium Informatika, Universitas Gunadarma", role: "Asisten", cat: "Organisasi", period: "2026 – Sekarang", sort: "2026-01", gallery: "asisten-lab" },
    { title: "Prediksi Kesehatan Reproduksi Wanita (NLP)", org: "Tax Center 2026", role: "Pengembang NLP", cat: "Project", period: "Apr – Agu 2026", sort: "2026-04", project: "nlp-kesehatan-reproduksi" },
    { title: "DevLaunch 2026 · EduCamp", org: "HIMTI Universitas Gunadarma", role: "Koordinator Lapangan", cat: "Kepanitiaan", period: "18 – 26 Mei 2026", sort: "2026-05", cert: "kepanitiaan-devlaunch-educamp", gallery: "educamp" },
    { title: "DevLaunch 2026 · Competitive Programming", org: "HIMTI Universitas Gunadarma", role: "Koordinator Lapangan", cat: "Kepanitiaan", period: "4 Jul 2026", sort: "2026-07", cert: "kepanitiaan-devlaunch-cp", gallery: "devlaunch-cp" },
    { title: "Anggota Komunita (#UangKita)", org: "Kementerian Keuangan RI", role: "Anggota", cat: "Komunitas", period: "2026", sort: "2026-09" },
    { title: "Kick-Off Komunita Economic Championship 2026", org: "Kementerian Keuangan RI · LMAN", role: "Peserta", cat: "Komunitas", period: "24 Sep 2026", sort: "2026-09", cert: "komunita-kickoff", gallery: "komunita" }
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
