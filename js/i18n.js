/* ==========================================================================
   I18N — fitur pilih bahasa (Indonesia / English).
   1) Menentukan bahasa aktif: ?lang= di URL → localStorage → bawaan "id".
   2) Menggabungkan data.en.js ke data.js bila bahasa = English.
   3) Mengisi teks statis HTML lewat atribut data-i18n.
   4) Menyediakan t("kunci", {var}) untuk teks yang dibuat lewat JavaScript.
   ========================================================================== */
(function () {
  const SUPPORTED = ["id", "en"];
  const STORE_KEY = "raihan-lang";

  /* ---------- 1. bahasa aktif ---------- */
  function readStored() { try { return localStorage.getItem(STORE_KEY); } catch (e) { return null; } }
  const fromUrl = new URLSearchParams(location.search).get("lang");
  let lang = SUPPORTED.includes(fromUrl) ? fromUrl : readStored();
  if (!SUPPORTED.includes(lang)) lang = "id";
  document.documentElement.lang = lang;

  /* ---------- 2. kamus teks antarmuka ---------- */
  const DICT = {
    id: {
      "meta.title": "Muhammad Raihan Akbar | Portofolio",
      "meta.desc": "Portofolio Muhammad Raihan Akbar, mahasiswa Informatika Universitas Gunadarma yang fokus di Python, AI & computer vision, front end, dan IoT.",
      "lang.label": "Pilih bahasa", "lang.switched": "Bahasa diganti ke Indonesia",

      "nav.aria": "Navigasi utama", "nav.open": "Buka menu", "nav.close": "Tutup menu",
      "nav.about": "Tentang", "nav.skills": "Keahlian", "nav.projects": "Proyek", "nav.experience": "Pengalaman",
      "nav.organization": "Organisasi", "nav.awards": "Prestasi", "nav.certificates": "Sertifikat", "nav.recap": "Rekap",
      "nav.cv": "CV", "nav.links": "Tautan", "nav.contact": "Kontak",

      "hero.eyebrow": "Selamat datang di portofolio saya", "hero.hi": "Halo, saya",
      "hero.status": "Asisten Laboratorium Informatika · Universitas Gunadarma",
      "hero.cv": "Unduh CV", "hero.contact": "Hubungi Saya", "hero.noCv": "File CV belum dipasang di versi ini.",
      "hero.drag": "Tarik kartunya · ketuk 2× untuk membalik",
      "idc.aria": "Kartu identitas Muhammad Raihan Akbar. Bisa ditarik dan diayun.",
      "idc.tag": "ASISTEN LAB", "idc.backTag": "KONTAK", "idc.hi": "Halo!",
      "idc.text": "Terima kasih sudah mampir. Mau ngobrol soal AI, IoT, robotika, atau kolaborasi?",
      "idc.flip": "Ketuk 2× untuk membalik", "idc.uni": "UNIVERSITAS<br>GUNADARMA",

      "about.eyebrow": "Kenali saya lebih dekat", "about.title": "Tentang Saya",
      "about.sub": "Sedikit cerita tentang latar belakang dan minat saya di dunia teknologi.", "about.interests": "Minat",

      "skills.eyebrow": "Yang saya kuasai", "skills.title": "Keahlian & Teknologi",
      "skills.sub": "Bahasa, perangkat, dan kemampuan yang saya pelajari dan gunakan.",
      "skills.aria": "Filter kategori keahlian", "skills.all": "Semua",

      "projects.eyebrow": "Karya pilihan", "projects.title": "Proyek",
      "projects.sub": "Proyek yang sudah saya kerjakan, dari AI computer vision dan aplikasi web sampai IoT dan robot line follower.",
      "projects.view": "Lihat detail", "projects.viewAria": "Lihat detail {title}",
      "projects.soonTitle": "Proyek berikutnya", "projects.soonText": "Sedang dikerjakan. Pantau terus, atau ajak saya berkolaborasi.",
      "detail.back": "Kembali ke Proyek", "detail.code": "Lihat Kode", "detail.ask": "Tanya AI soal proyek ini",
      "detail.askPrompt": "Ceritakan lebih detail tentang proyek {title}",
      "detail.overview": "Ringkasan", "detail.problem": "Masalah", "detail.solution": "Solusi", "detail.features": "Fitur",
      "detail.stack": "Teknologi yang Dipakai", "detail.process": "Proses Pengembangan", "detail.challenges": "Tantangan",
      "detail.result": "Hasil", "detail.all": "Semua proyek", "detail.next": "Proyek berikutnya: {title}",
      "cover.tokens": "teks|token|vektor|prediksi",

      "exp.eyebrow": "Perjalanan saya sejauh ini", "exp.title": "Linimasa Perjalanan",
      "exp.sub": "Pendidikan, organisasi, dan pengalaman yang membentuk kemampuan saya saat ini.",
      "common.docs": "Dokumentasi", "common.cert": "Sertifikat", "common.photos": "{n} foto", "common.view": "Lihat",
      "common.close": "Tutup", "common.newTab": "Buka di tab baru",

      "org.eyebrow": "Organisasi & Komunitas", "org.title": "Organisasi & Kegiatan",
      "org.sub": "Himpunan, laboratorium, dan komunitas tempat saya berkembang. Klik kartunya untuk melihat apa saja yang saya lakukan di sana.",
      "org.stageAria": "Kartu organisasi: tarik untuk mengayun, klik untuk melihat kegiatan",
      "org.tabsAria": "Pilih organisasi", "org.hint": "Tarik kartunya untuk mengayun · klik kartu untuk melihat kegiatan",
      "org.open": "Lihat yang saya lakukan", "org.cardAria": "Kartu {title}: lihat yang saya lakukan",
      "org.cardAlt": "Kartu {title}", "org.did": "Yang saya lakukan", "org.committeeTag": "Kepanitiaan",
      "org.coverAria": "Lihat {n} foto {title}", "org.others": "Organisasi lain", "org.sheetAria": "Panel kegiatan organisasi",

      "awards.eyebrow": "Pencapaian", "awards.title": "Prestasi & Lomba",
      "awards.sub": "Kompetisi yang saya ikuti, dari AI dan pemrograman sampai bisnis digital.",
      "awards.badge": "Finalis", "awards.by": "Diselenggarakan oleh {org}", "awards.viewCert": "Lihat sertifikat",
      "awards.certAria": "Lihat sertifikat {title}", "awards.certAlt": "Sertifikat {title} {event}",

      "certs.eyebrow": "Bukti belajar", "certs.title": "Sertifikat",
      "certs.sub": "Sertifikat dikelompokkan per jenis: pelatihan, kepanitiaan, lomba, seminar, dan komunitas.",
      "certs.aria": "Kategori sertifikat", "certs.issuer": "Penerbit", "certs.date": "Tanggal", "certs.no": "Nomor",
      "certs.subjects": "Materi pelatihan",

      "recap.eyebrow": "Tabel data", "recap.title": "Rekap Kegiatan",
      "recap.sub": "Semua kegiatan, peran, dan buktinya dalam satu tabel. Cari, saring per kategori, atau klik judul kolom untuk mengurutkan.",
      "recap.searchLabel": "Cari kegiatan", "recap.search": "Cari kegiatan, peran, atau penyelenggara…",
      "recap.filterLabel": "Filter kategori", "recap.caption": "Rekap kegiatan, peran, kategori, periode, dan bukti Muhammad Raihan Akbar",
      "recap.no": "No", "recap.activity": "Kegiatan", "recap.role": "Peran", "recap.cat": "Kategori", "recap.period": "Periode", "recap.proof": "Bukti",
      "recap.empty": "Tidak ada kegiatan yang cocok. Coba kata kunci lain.",
      "recap.allCats": "Semua kategori ({n})", "recap.detail": "Detail",
      "recap.showing": "Menampilkan <b>{n}</b> dari {total} kegiatan", "recap.certs": "{n} sertifikat", "recap.photos": "{n} foto dokumentasi",
      "cat.Organisasi": "Organisasi", "cat.Kepanitiaan": "Kepanitiaan", "cat.Lomba": "Lomba", "cat.Pelatihan": "Pelatihan",
      "cat.Seminar": "Seminar", "cat.Komunitas": "Komunitas", "cat.Project": "Proyek", "cat.Akademik": "Akademik",

      "frames.eyebrow": "Bingkai tertanam", "frames.title": "CV & Lokasi",
      "frames.sub": "Lihat CV saya dan lokasi kampus langsung dari halaman ini, tanpa pindah tab.",
      "frames.tabs": "Pilih frame", "frames.loading": "Memuat…",
      "frames.noPdf": "Pratinjau PDF tidak didukung di perangkat ini", "frames.noPdfHint": "Buka CV langsung untuk melihatnya.", "frames.openCv": "Buka CV",
      "frames.fail": "Frame belum bisa dimuat", "frames.failHint": "Koneksi mungkin lambat atau situs ini diblokir jaringanmu.",

      "links.eyebrow": "Tautan berguna", "links.title": "Tautan",
      "links.sub": "Profil saya, kampus dan lab, komunitas, serta perangkat yang saya pakai untuk belajar data science.",

      "contact.eyebrow": "Mari terhubung", "contact.title": "Hubungi Saya",
      "contact.sub": "Punya proyek, pertanyaan, atau ingin berkolaborasi? Jangan ragu untuk menghubungi saya.",
      "contact.email": "Email", "contact.copyEmail": "Salin email", "contact.location": "Lokasi",
      "contact.quick": "Butuh jawaban cepat?", "contact.askAi": "Tanya Raihan AI", "contact.copied": "Disalin: {text}",
      "form.name": "Nama", "form.namePh": "Nama lengkap kamu", "form.nameErr": "Isi nama minimal 2 huruf.",
      "form.email": "Email", "form.emailPh": "email@contoh.com", "form.emailErr": "Format email belum benar.",
      "form.org": "Instansi", "form.optional": "(opsional)", "form.orgPh": "Kampus, perusahaan, atau komunitas",
      "form.topic": "Keperluan", "form.topicPh": "Pilih keperluan…", "form.topicErr": "Pilih salah satu keperluan.",
      "form.t1": "Kolaborasi proyek", "form.t2": "Tawaran magang / pekerjaan", "form.t3": "Tanya seputar praktikum",
      "form.t4": "Undangan acara / pembicara", "form.t5": "Lainnya",
      "form.reply": "Balas lewat", "form.any": "Mana saja",
      "form.msg": "Pesan", "form.msgPh": "Ceritakan tentang proyek atau pertanyaanmu…", "form.msgErr": "Tulis pesan minimal 10 karakter.",
      "form.agree": "Saya setuju data ini hanya dipakai untuk membalas pesan saya.",
      "form.reset": "Kosongkan", "form.send": "Kirim Pesan",
      "form.fix": "Masih ada kolom yang perlu diperbaiki.", "form.sent": "Pesan terkirim. Terima kasih, saya akan segera membalas.",
      "form.mailto": "Aplikasi email kamu akan terbuka dengan pesan yang sudah terisi. Kalau tidak terbuka, kirim langsung ke <b>{email}</b>.",
      "form.subject": "[{topic}] Pesan dari {name} via portofolio",
      "form.body": "{message}\n\n—\nNama: {name}\nEmail: {email}{org}\nKeperluan: {topic}\nBalas lewat: {reply}", "form.bodyOrg": "\nInstansi: {org}",

      "footer.rights": "Hak cipta dilindungi.", "footer.top": "Kembali ke atas",

      "lb.aria": "Dokumentasi foto", "lb.play": "Putar slideshow", "lb.pause": "Jeda slideshow",
      "lb.prev": "Foto sebelumnya", "lb.next": "Foto berikutnya", "lb.photo": "Foto {n}",

      "chat.teaser": "<b>Hai!</b> Mau tahu tentang Raihan dengan cepat? Tanya aku aja.", "chat.hide": "Sembunyikan",
      "chat.aria": "Chat dengan Raihan AI", "chat.status": "Online · asisten virtual Raihan",
      "chat.statusOffline": "Online · mode jawaban cepat", "chat.reset": "Mulai ulang percakapan", "chat.resetShort": "Mulai ulang",
      "chat.close": "Tutup chat", "chat.inputLabel": "Tulis pertanyaan", "chat.placeholder": "Tanya soal keahlian, proyek, pengalaman…",
      "chat.send": "Kirim", "chat.foot": "AI bisa keliru. Info resmi ada di CV Raihan.",
      "chat.footOffline": "Mode jawaban cepat dari data portofolio. Info resmi ada di CV Raihan.",
      "chat.fab": "Buka chat dengan Raihan AI"
    },

    en: {
      "meta.title": "Muhammad Raihan Akbar | Portfolio",
      "meta.desc": "Portfolio of Muhammad Raihan Akbar, an Informatics student at Gunadarma University focused on Python, AI & computer vision, front end, and IoT.",
      "lang.label": "Choose language", "lang.switched": "Language switched to English",

      "nav.aria": "Main navigation", "nav.open": "Open menu", "nav.close": "Close menu",
      "nav.about": "About", "nav.skills": "Skills", "nav.projects": "Projects", "nav.experience": "Experience",
      "nav.organization": "Organization", "nav.awards": "Awards", "nav.certificates": "Certificates", "nav.recap": "Recap",
      "nav.cv": "CV", "nav.links": "Links", "nav.contact": "Contact",

      "hero.eyebrow": "Welcome to my portfolio", "hero.hi": "Hi, I'm",
      "hero.status": "Informatics Lab Assistant · Gunadarma University",
      "hero.cv": "Download CV", "hero.contact": "Contact Me", "hero.noCv": "The CV file isn't included in this version.",
      "hero.drag": "Drag the card · double-tap to flip",
      "idc.aria": "Muhammad Raihan Akbar's ID card. You can drag and swing it.",
      "idc.tag": "LAB ASSISTANT", "idc.backTag": "CONTACT", "idc.hi": "Hello!",
      "idc.text": "Thanks for stopping by. Want to talk about AI, IoT, robotics, or a collaboration?",
      "idc.flip": "Double-tap to flip", "idc.uni": "GUNADARMA<br>UNIVERSITY",

      "about.eyebrow": "Get to know me", "about.title": "About Me",
      "about.sub": "A little about my background and my interests in technology.", "about.interests": "Interests",

      "skills.eyebrow": "What I work with", "skills.title": "Skills & Technologies",
      "skills.sub": "Languages, tools, and abilities I have learned and use.",
      "skills.aria": "Skill category filter", "skills.all": "All",

      "projects.eyebrow": "Selected work", "projects.title": "Projects",
      "projects.sub": "Projects I have worked on, from AI computer vision and web apps to IoT and a line follower robot.",
      "projects.view": "View details", "projects.viewAria": "View details of {title}",
      "projects.soonTitle": "Next project", "projects.soonText": "Work in progress. Stay tuned, or invite me to collaborate.",
      "detail.back": "Back to Projects", "detail.code": "View Code", "detail.ask": "Ask the AI about this project",
      "detail.askPrompt": "Tell me more about the {title} project",
      "detail.overview": "Overview", "detail.problem": "Problem", "detail.solution": "Solution", "detail.features": "Features",
      "detail.stack": "Technology Stack", "detail.process": "Development Process", "detail.challenges": "Challenges",
      "detail.result": "Result", "detail.all": "All projects", "detail.next": "Next project: {title}",
      "cover.tokens": "text|token|vector|predict",

      "exp.eyebrow": "My path so far", "exp.title": "Journey Timeline",
      "exp.sub": "The education, organizations, and experience that shaped my skills today.",
      "common.docs": "Photos", "common.cert": "Certificate", "common.photos": "{n} photos", "common.view": "View",
      "common.close": "Close", "common.newTab": "Open in new tab",

      "org.eyebrow": "Organization & Community", "org.title": "Organizations & Activities",
      "org.sub": "The association, laboratory, and community where I grow. Click a card to see what I do there.",
      "org.stageAria": "Organization cards: drag to swing, click to see activities",
      "org.tabsAria": "Choose an organization", "org.hint": "Drag a card to swing it · click a card to see activities",
      "org.open": "See what I do", "org.cardAria": "{title} card: see what I do",
      "org.cardAlt": "{title} card", "org.did": "What I do", "org.committeeTag": "Committee",
      "org.coverAria": "View {n} photos of {title}", "org.others": "Other organizations", "org.sheetAria": "Organization activities panel",

      "awards.eyebrow": "Achievements", "awards.title": "Awards & Competitions",
      "awards.sub": "Competitions I have joined, from AI and programming to digital business.",
      "awards.badge": "Finalist", "awards.by": "Organised by {org}", "awards.viewCert": "View certificate",
      "awards.certAria": "View the {title} certificate", "awards.certAlt": "{title} certificate, {event}",

      "certs.eyebrow": "Proof of learning", "certs.title": "Certificates",
      "certs.sub": "Certificates grouped by type: training, committee, competition, seminar, and community.",
      "certs.aria": "Certificate categories", "certs.issuer": "Issuer", "certs.date": "Date", "certs.no": "Number",
      "certs.subjects": "Training topics",

      "recap.eyebrow": "Data table", "recap.title": "Activity Recap",
      "recap.sub": "Every activity, role, and piece of evidence in one table. Search, filter by category, or click a column header to sort.",
      "recap.searchLabel": "Search activities", "recap.search": "Search activities, roles, or organisers…",
      "recap.filterLabel": "Filter by category", "recap.caption": "Recap of Muhammad Raihan Akbar's activities, roles, categories, periods, and evidence",
      "recap.no": "No", "recap.activity": "Activity", "recap.role": "Role", "recap.cat": "Category", "recap.period": "Period", "recap.proof": "Evidence",
      "recap.empty": "No matching activities. Try another keyword.",
      "recap.allCats": "All categories ({n})", "recap.detail": "Details",
      "recap.showing": "Showing <b>{n}</b> of {total} activities", "recap.certs": "{n} certificates", "recap.photos": "{n} documentation photos",
      "cat.Organisasi": "Organization", "cat.Kepanitiaan": "Committee", "cat.Lomba": "Competition", "cat.Pelatihan": "Training",
      "cat.Seminar": "Seminar", "cat.Komunitas": "Community", "cat.Project": "Project", "cat.Akademik": "Academic",

      "frames.eyebrow": "Embedded frame", "frames.title": "CV & Location",
      "frames.sub": "View my CV and campus location right on this page, without switching tabs.",
      "frames.tabs": "Choose a frame", "frames.loading": "Loading…",
      "frames.noPdf": "PDF preview isn't supported on this device", "frames.noPdfHint": "Open the CV directly to view it.", "frames.openCv": "Open CV",
      "frames.fail": "The frame couldn't load yet", "frames.failHint": "Your connection may be slow, or your network blocks this site.",

      "links.eyebrow": "Useful links", "links.title": "Links",
      "links.sub": "My profiles, campus and lab, community, and the tools I use to learn data science.",

      "contact.eyebrow": "Let's connect", "contact.title": "Contact Me",
      "contact.sub": "Have a project, a question, or want to collaborate? Feel free to reach out.",
      "contact.email": "Email", "contact.copyEmail": "Copy email", "contact.location": "Location",
      "contact.quick": "Need a quick answer?", "contact.askAi": "Ask Raihan AI", "contact.copied": "Copied: {text}",
      "form.name": "Name", "form.namePh": "Your full name", "form.nameErr": "Enter a name of at least 2 letters.",
      "form.email": "Email", "form.emailPh": "email@example.com", "form.emailErr": "The email format isn't valid yet.",
      "form.org": "Organization", "form.optional": "(optional)", "form.orgPh": "Campus, company, or community",
      "form.topic": "Purpose", "form.topicPh": "Choose a purpose…", "form.topicErr": "Please choose a purpose.",
      "form.t1": "Project collaboration", "form.t2": "Internship / job offer", "form.t3": "Question about a lab session",
      "form.t4": "Event / speaker invitation", "form.t5": "Other",
      "form.reply": "Reply via", "form.any": "Either",
      "form.msg": "Message", "form.msgPh": "Tell me about your project or question…", "form.msgErr": "Write a message of at least 10 characters.",
      "form.agree": "I agree that this data is only used to reply to my message.",
      "form.reset": "Clear", "form.send": "Send Message",
      "form.fix": "Some fields still need fixing.", "form.sent": "Message sent. Thank you, I'll reply soon.",
      "form.mailto": "Your email app will open with the message filled in. If it doesn't, send it directly to <b>{email}</b>.",
      "form.subject": "[{topic}] Message from {name} via portfolio",
      "form.body": "{message}\n\n—\nName: {name}\nEmail: {email}{org}\nPurpose: {topic}\nReply via: {reply}", "form.bodyOrg": "\nOrganization: {org}",

      "footer.rights": "All rights reserved.", "footer.top": "Back to top",

      "lb.aria": "Photo documentation", "lb.play": "Play slideshow", "lb.pause": "Pause slideshow",
      "lb.prev": "Previous photo", "lb.next": "Next photo", "lb.photo": "Photo {n}",

      "chat.teaser": "<b>Hi!</b> Want to get to know Raihan quickly? Just ask me.", "chat.hide": "Hide",
      "chat.aria": "Chat with Raihan AI", "chat.status": "Online · Raihan's virtual assistant",
      "chat.statusOffline": "Online · quick answer mode", "chat.reset": "Restart conversation", "chat.resetShort": "Restart",
      "chat.close": "Close chat", "chat.inputLabel": "Type a question", "chat.placeholder": "Ask about skills, projects, experience…",
      "chat.send": "Send", "chat.foot": "AI can make mistakes. Official info is in Raihan's CV.",
      "chat.footOffline": "Quick answer mode from portfolio data. Official info is in Raihan's CV.",
      "chat.fab": "Open chat with Raihan AI"
    }
  };

  /* ---------- 3. t(): ambil teks + isi variabel {nama} ---------- */
  function t(key, vars) {
    let s = DICT[lang][key];
    if (s === undefined) s = DICT.id[key];
    if (s === undefined) return key;
    return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : s;
  }

  /* ---------- 4. gabungkan isi data sesuai bahasa ---------- */
  if (lang !== "id" && window.PORTFOLIO_EN && window.mergePortfolio) {
    window.PORTFOLIO = window.mergePortfolio(window.PORTFOLIO, window.PORTFOLIO_EN);
  }

  /* ---------- 5. isi teks statis di HTML ---------- */
  function applyStatic(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    root.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    root.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    document.title = t("meta.title");
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = t("meta.desc");
  }
  applyStatic();

  /* ---------- 6. tombol ID | EN ---------- */
  function setLang(next) {
    if (!SUPPORTED.includes(next) || next === lang) return;
    try { localStorage.setItem(STORE_KEY, next); } catch (e) { /* mode privat */ }
    // ingat posisi section yang sedang dibaca supaya tidak loncat ke atas
    try {
      const secs = [...document.querySelectorAll("main section[id]")];
      const cur = secs.filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.35).pop();
      sessionStorage.setItem("raihan-restore", JSON.stringify({ id: cur ? cur.id : "home", off: cur ? cur.getBoundingClientRect().top : 0, hash: location.hash }));
    } catch (e) { /* abaikan */ }
    const url = new URL(location.href);
    url.searchParams.delete("lang");
    // animasi: thumb meluncur dulu → halaman memudar → muat ulang dengan bahasa baru
    document.querySelectorAll(".lang-switch").forEach((sw) => {
      sw.dataset.active = next;
      sw.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === next));
    });
    setTimeout(() => document.documentElement.classList.add("lang-leaving"), 180);
    setTimeout(() => location.replace(url.pathname + url.search + url.hash), 500);
  }
  function mountSwitch() {
    document.querySelectorAll(".lang-switch").forEach((sw) => {
      sw.dataset.active = lang;
      sw.setAttribute("aria-label", t("lang.label"));
      sw.querySelectorAll("[data-lang]").forEach((b) => {
        const on = b.dataset.lang === lang;
        b.setAttribute("aria-pressed", on);
        b.addEventListener("click", () => setLang(b.dataset.lang));
      });
    });
  }
  mountSwitch();

  /* ---------- 7. kembalikan posisi scroll setelah ganti bahasa ---------- */
  let restore = null;
  try { restore = JSON.parse(sessionStorage.getItem("raihan-restore") || "null"); sessionStorage.removeItem("raihan-restore"); } catch (e) { restore = null; }

  window.I18N = {
    lang, t, setLang, applyStatic,
    restore,              // dipakai app.js setelah semua section dirender
    justSwitched: !!restore
  };
  window.t = t;
})();
