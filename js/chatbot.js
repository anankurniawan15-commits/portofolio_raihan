/* ==========================================================================
   RAIHAN AI — chatbot bubble.
   1) Mencoba memanggil /api/chat (serverless function, pakai Gemini/Claude).
   2) Kalau API tidak tersedia (dibuka lokal, belum ada API key, dll.),
      otomatis pakai mesin jawaban lokal dari data.js.
   ========================================================================== */
(function () {
  const D = window.PORTFOLIO;
  const API_URL = "/api/chat";
  const I = window.I18N || { lang: "id", t: (k) => k };
  const LANG = I.lang === "en" ? "en" : "id", t = I.t;

  /* teks percakapan per bahasa */
  const TXT = {
    id: {
      suggestions: ["Raihan itu siapa?", "Keahlian apa saja yang dikuasai?", "Ceritakan proyek NLP-nya", "Kepanitiaan apa saja?", "Pernah ikut lomba?", "Bagaimana cara menghubungi?"],
      greet: (name) => `Halo! Aku **Raihan AI**, asisten virtual ${name}. Tanya apa saja soal keahlian, proyek, pengalaman, atau cara menghubungi Raihan.`,
      follow: {
        skills: ["Ceritakan proyek NLP-nya", "Sertifikat apa saja?", "Pengalaman mengajar?"],
        projects: ["Perangkat apa yang dipakai?", "Bagaimana chatbot ini dibuat?", "Pengalaman organisasi?"],
        nlp: ["Keahlian apa saja yang dikuasai?", "Bagaimana chatbot ini dibuat?", "Cara menghubungi?"],
        experience: ["Ceritakan DevLaunch 2026", "Kepanitiaan apa saja?", "Pernah ikut lomba?"],
        committee: ["Ceritakan DevLaunch 2026", "Pengalaman mengajar?", "Apa yang dilakukan di Komunita?"],
        award: ["Sertifikat apa saja?", "Kepanitiaan apa saja?", "Keahlian apa saja?"],
        contact: ["Boleh lihat CV-nya?", "Keahlian apa saja?", "Proyek apa saja?"],
        _: ["Keahlian apa saja yang dikuasai?", "Proyek apa saja?", "Ceritakan soal peran asisten lab"]
      }
    },
    en: {
      suggestions: ["Who is Raihan?", "What are his skills?", "Tell me about the NLP project", "Which committees has he joined?", "Any competitions?", "How can I contact him?"],
      greet: (name) => `Hi! I'm **Raihan AI**, ${name}'s virtual assistant. Ask me anything about his skills, projects, experience, or how to reach Raihan.`,
      follow: {
        skills: ["Tell me about the NLP project", "Which certificates does he have?", "Any teaching experience?"],
        projects: ["Which tools does he use?", "How was this chatbot built?", "Organization experience?"],
        nlp: ["What are his skills?", "How was this chatbot built?", "How can I contact him?"],
        experience: ["Tell me about DevLaunch 2026", "Which committees has he joined?", "Any competitions?"],
        committee: ["Tell me about DevLaunch 2026", "Any teaching experience?", "What did he do at Komunita?"],
        award: ["Which certificates does he have?", "Which committees has he joined?", "What are his skills?"],
        contact: ["Can I see his CV?", "What are his skills?", "Which projects has he built?"],
        _: ["What are his skills?", "Which projects has he built?", "Tell me about his lab assistant role"]
      }
    }
  }[LANG];

  const $ = (id) => document.getElementById(id);
  const chat = $("chat"), panel = $("chatPanel"), body = $("chatBody"), form = $("chatForm"),
        input = $("chatText"), sendBtn = $("chatSend"), fab = $("chatFab"), suggest = $("chatSuggest"),
        teaser = $("chatTeaser"), status = $("chatStatus"), foot = $("chatFoot");

  let history = [];          // {role: "user"|"assistant", content}
  let busy = false;
  let apiAvailable = !/^file:/.test(location.protocol);
  let greeted = false;

  // ---------- render ----------
  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function md(text) {
    const lines = esc(text.trim()).split(/\n/);
    let html = "", list = false;
    const inline = (s) => s
      .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|#[\w/-]+|mailto:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
    for (const raw of lines) {
      const l = raw.trim();
      const m = l.match(/^(?:[-*•]|\d+[.)])\s+(.*)/);
      if (m) { if (!list) { html += "<ul>"; list = true; } html += `<li>${inline(m[1])}</li>`; continue; }
      if (list) { html += "</ul>"; list = false; }
      if (l) html += `<p>${inline(l)}</p>`;
    }
    if (list) html += "</ul>";
    return html.replace(/<a href="#/g, '<a data-internal href="#');
  }
  function bubble(role, html) {
    const el = document.createElement("div");
    el.className = `msg ${role === "user" ? "user" : "bot"}`;
    el.innerHTML = html;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
    el.querySelectorAll("a[data-internal]").forEach((a) => {
      a.removeAttribute("target");
      a.addEventListener("click", () => { if (window.innerWidth <= 560) close(); });
    });
    return el;
  }
  function typing() {
    const el = document.createElement("div");
    el.className = "msg bot typing";
    el.innerHTML = "<i></i><i></i><i></i>";
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
    return el;
  }
  async function typeOut(el, text) {
    // efek mengetik: tampilkan per kata
    const words = text.split(/(\s+)/);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || words.length > 260) { el.innerHTML = md(text); return; }
    let shown = "";
    for (let i = 0; i < words.length; i++) {
      shown += words[i];
      if (i % 3 === 0 || i === words.length - 1) {
        el.innerHTML = md(shown);
        body.scrollTop = body.scrollHeight;
        await new Promise((r) => setTimeout(r, 16));
      }
    }
  }
  function renderSuggest(list) {
    suggest.innerHTML = "";
    list.forEach((q) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = q;
      b.addEventListener("click", () => send(q));
      suggest.appendChild(b);
    });
  }

  // ---------- open / close ----------
  function open(prefill) {
    panel.hidden = false;
    teaser.hidden = true;
    chat.classList.add("open");
    fab.setAttribute("aria-expanded", "true");
    $("fabIco").innerHTML = icon("x");
    if (!greeted) greet();
    setTimeout(() => input.focus({ preventScroll: true }), 250);
    if (prefill) send(prefill);
  }
  function close() {
    panel.hidden = true;
    chat.classList.remove("open");
    fab.setAttribute("aria-expanded", "false");
    $("fabIco").innerHTML = icon("message");
  }
  function greet() {
    greeted = true;
    bubble("bot", md(TXT.greet(D.profile.name)));
    renderSuggest(TXT.suggestions);
  }
  function reset() {
    history = []; body.innerHTML = ""; greeted = false; greet();
  }

  // ---------- kirim ----------
  async function send(text) {
    text = (text || "").trim().slice(0, 500);
    if (!text || busy) return;
    busy = true; sendBtn.disabled = true;
    input.value = ""; autosize();
    bubble("user", md(text));
    history.push({ role: "user", content: text });
    const t = typing();
    let reply = null;
    if (apiAvailable) reply = await askApi();
    if (!reply) {
      await new Promise((r) => setTimeout(r, 450 + Math.random() * 400));
      reply = LocalBrain.answer(text);
    }
    t.remove();
    const el = bubble("bot", "");
    await typeOut(el, reply);
    history.push({ role: "assistant", content: reply });
    renderSuggest(followUps(text));
    busy = false; sendBtn.disabled = !input.value.trim();
  }

  async function askApi() {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 25000);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-12), lang: LANG }),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if ([404, 405, 501, 503].includes(res.status)) { goOffline(); return null; }
      if (!res.ok) { try { const d = await res.json(); return d.reply || null; } catch (e) { return null; } }
      const data = await res.json();
      return data && typeof data.reply === "string" && data.reply.trim() ? data.reply.trim() : null;
    } catch (e) {
      clearTimeout(timer);
      goOffline();
      return null;
    }
  }
  function goOffline() {
    apiAvailable = false;
    status.textContent = t("chat.statusOffline");
    foot.textContent = t("chat.footOffline");
  }

  function followUps(q) {
    const k = LocalBrain.intent(q);
    return TXT.follow[k] || TXT.follow._;
  }

  // ---------- input ----------
  function autosize() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 110) + "px";
    sendBtn.disabled = !input.value.trim() || busy;
  }
  input.addEventListener("input", autosize);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(input.value); }
  });
  form.addEventListener("submit", (e) => { e.preventDefault(); send(input.value); });
  fab.addEventListener("click", () => (panel.hidden ? open() : close()));
  $("chatClose").addEventListener("click", close);
  $("chatReset").addEventListener("click", reset);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) close(); });
  teaser.addEventListener("click", (e) => { if (e.target.closest("#chatTeaserX")) { teaser.hidden = true; return; } open(); });

  // ikon & avatar
  $("fabIco").innerHTML = icon("message");
  $("chatClose").innerHTML = icon("x");
  $("chatReset").innerHTML = icon("reset");
  $("chatTeaserX").innerHTML = icon("x");
  sendBtn.innerHTML = icon("send");
  sendBtn.disabled = true;
  const av = $("chatAvatar");
  av.src = D.profile.photo;
  av.onerror = () => { av.remove(); };

  // teaser muncul setelah beberapa detik
  setTimeout(() => {
    if (!panel.hidden || greeted) return;
    teaser.hidden = false;
    setTimeout(() => { teaser.hidden = true; }, 9000);
  }, 6000);

  window.RaihanChat = { open, close, send };

  /* ======================================================================
     LOCAL BRAIN — jawaban cadangan berbasis kata kunci (tanpa internet)
     ====================================================================== */
  const LocalBrain = (() => {
    const P = D.profile, L = D.links;
    const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9\s.+#]/g, " ");
    const INTENTS = [
      ["greet", /\b(halo|hai|hi|hello|hey|pagi|siang|sore|malam|assalamualaikum|permisi)\b/],
      ["thanks", /\b(makasih|terima kasih|thanks|thank you|thx|mantap|keren)\b/],
      ["chatbot", /\b(chatbot|bot ini|this bot|kamu (dibuat|siapa)|who are you|cara (kerja|buat) (chat|bot)|ai ini|this ai|website ini|this website|dibuat pakai|dibuat dengan|built|made)\b/],
      ["award", /(lomba|kompetisi|competition|codefest|prestasi|juara|finalis|award|penghargaan)/],
      ["komunita", /(komunita|kemenkeu|keuangan|lman|uangkita|aset negara)/],
      ["gallery", /(foto|dokumentasi|galeri|gallery|gambar|photo|picture)/],
      ["nlp", /\b(nlp|natural language|kesehatan|reproduksi|tax center|prediksi|model|health|reproductive|prediction)\b/],
      ["devlaunch", /\b(devlaunch|koordinator|korlap|coordinator|event|acara|bootcamp|webinar|competitive)\b/],
      ["teach", /(mengajar|pengajar|ngajar|teach|mentor|instructor|inspection|bimbing|peduli)/],
      ["committee", /(panitia|kepanitiaan|committee|proker|himticup|perlengkapan)/],
      ["lab", /\b(asisten|aslab|assistant|lab|laboratorium|laboratory|cocok|kenapa (harus|pilih)|why|hire|rekrut|kelebihan|strength)\b/],
      ["cert", /(sertifika|certific|kursus|course)/],
      ["edu", /\b(kuliah|kampus|campus|universitas|university|gunadarma|ipk|gpa|jurusan|major|degree|pendidikan|education|study|semester|angkatan|nilai)\b/],
      ["experience", /(pengalaman|organisasi|organi[sz]ation|himpunan|himti|experience|kegiatan|activit|divisi)/],
      ["projects", /\b(project|proyek|projek|portfolio|portofolio|karya|bikin apa|buat apa)\b/],
      ["tools", /\b(tools|tool|colab|jupyter|notebook|library|framework|pakai apa)\b/],
      ["skills", /(skill|kemampuan|abilit|bisa apa|keahlian|kuasa|bahasa pemrograman|python|stack|teknologi|technolog)/],
      ["contact", /(kontak|contact|hubung|email|e mail|linkedin|github|whatsapp|telepon|nomor|reach)/],
      ["cv", /\b(cv|resume|curriculum)\b/],
      ["location", /\b(tinggal|domisili|lokasi|location|dimana|di mana|where|live|kota|city|depok)\b/],
      ["interest", /\b(minat|tertarik|interests?|hobi|hobby|hobbies|passion|suka)\b/],
      ["who", /\b(siapa|who|tentang|about|perkenalkan|introduce|kenalan|profil|profile|raihan)\b/]
    ];
    function intent(q) {
      const s = norm(q);
      for (const [k, re] of INTENTS) if (re.test(s)) return k === "nlp" && /\b(projects?|proyek)\b/.test(s) && !/nlp|kesehatan|reproduksi/.test(s) ? "projects" : k;
      return "unknown";
    }
    const nlp = D.projects.find((p) => p.slug === "nlp-kesehatan-reproduksi") || D.projects[0];
    const SOFT = D.skillCategories[D.skillCategories.length - 1];
    const photoCount = () => Object.values(D.gallery).reduce((n, g) => n + g.photos.length, 0);
    const isTeacher = (c) => /Pengajar|Instructor/.test(c.role);
    const ID = {
      greet: () => `Halo! Senang kamu mampir. Aku bisa ceritakan soal **keahlian**, **proyek**, **pengalaman**, atau **kontak** Raihan. Mau mulai dari mana?`,
      thanks: () => `Sama-sama! Kalau ada yang ingin didiskusikan langsung, Raihan bisa dihubungi lewat email **${L.email}**.`,
      who: () => `${P.name} adalah mahasiswa Informatika di **${P.university}** (angkatan 2024, IPK sementara **3.94**). Fokusnya di **Python, data science, dan NLP**.\n\nIa aktif di Divisi Akademik himpunan, pernah jadi koordinator lapangan DevLaunch 2026, dan mengajar Python. Saat ini Raihan menjadi **Asisten Laboratorium Informatika**.`,
      skills: () => {
        const tech = D.skills.filter((s) => s.cat !== SOFT).map((s) => s.name);
        const soft = D.skills.filter((s) => s.cat === SOFT).map((s) => s.name);
        return `**Teknis:**\n${tech.map((x) => `- ${x}`).join("\n")}\n\n**Nonteknis:** ${soft.join(", ")}.\n\nBahasa utamanya Python, terutama untuk pengolahan data dan machine learning.`;
      },
      tools: () => `Untuk eksperimen data dan model, Raihan biasa memakai **Google Colab** dan **Jupyter Notebook** dengan **Python**. Lihat juga bagian [Keahlian](#skills).`,
      projects: () => `Proyek yang ada di portofolio:\n${D.projects.map((p) => `- **${p.title}** (${p.context}, ${p.period}): ${p.summary}`).join("\n")}\n\nDetailnya bisa dibuka di bagian [Proyek](#projects).`,
      nlp: () => `**${nlp.title}** dikerjakan di ${nlp.context} (${nlp.period}).\n\n${nlp.overview}\n\nTahapannya:\n${nlp.features.map((f) => `- ${f}`).join("\n")}\n\nTeknologi: ${nlp.tags.join(", ")}. [Lihat detail proyek](#/project/${nlp.slug}).`,
      chatbot: () => `Aku dibuat Raihan sebagai bagian dari portofolio ini. Widget chat di browser mengirim pertanyaan ke **serverless function**, yang menyusun konteks dari data portofolio lalu meneruskannya ke model bahasa (LLM). API key tersimpan aman di server.\n\nKalau API sedang tidak tersedia, aku menjawab dari data portofolio secara langsung seperti sekarang. [Lihat detail proyek](#/project/raihan-ai-assistant).`,
      experience: () => `Pengalaman Raihan:\n${D.experience.filter((e) => e.icon !== "graduation").map((e) => `- **${e.title}**, ${e.org} (${e.period})`).join("\n")}\n\nLinimasa lengkapnya ada di bagian [Pengalaman](#experience).`,
      devlaunch: () => `Di **DevLaunch 2026** (Developer Launching, HIMTI) Raihan menjadi **Koordinator Lapangan** untuk dua rangkaian acara:\n${D.committees.filter((c) => /DevLaunch/.test(c.event)).map((c) => `- **${c.event.replace("DevLaunch 2026 · ", "")}** (${c.period}, ${c.place}): ${c.desc}`).join("\n")}\n\nKeduanya punya sertifikat kepanitiaan. Dokumentasinya bisa dilihat dengan klik kartu HIMTI di bagian [Organisasi](#organization).`,
      teach: () => `Pengalaman mengajar Raihan:\n${D.committees.filter(isTeacher).map((c) => `- **${c.event}** (${c.period}) sebagai ${c.role}: ${c.desc}`).join("\n")}\n- **Asisten Laboratorium Informatika** (2026 – sekarang): mendampingi mahasiswa saat praktikum.`,
      committee: () => `Kepanitiaan yang pernah Raihan jalani di HIMTI:\n${D.committees.map((c) => `- **${c.event}**: ${c.role} (${c.period})`).join("\n")}\n\nKlik kartu HIMTI di bagian [Organisasi](#organization) untuk melihat dokumentasi tiap kegiatan.`,
      award: () => `Prestasi Raihan:\n${D.awards.map((a) => `- **${a.title}** di **${a.event}** (${a.org})`).join("\n")}\n\nSertifikatnya bisa dilihat di bagian [Prestasi](#awards).`,
      komunita: () => { const e = D.experience.find((x) => /Komunita/.test(x.org)); return `Raihan adalah anggota **Komunita** (Komunitas #UangKita) dari Kementerian Keuangan RI. ${e.desc}`; },
      gallery: () => `Ada **${photoCount()} foto dokumentasi** dari kegiatan organisasi, kepanitiaan, asisten lab, dan Komunita. Klik kartu HIMTI, Asisten Lab, atau Komunita di bagian [Organisasi](#organization) untuk melihatnya.`,
      lab: () => `Saat ini Raihan sudah menjadi **Asisten Laboratorium Informatika**. Bekal yang membuatnya cocok di peran ini:\n- IPK sementara **3.94/4.00**\n- Menguasai **Python** dan sudah menerapkannya di proyek NLP\n- Pernah **mengajar Python** dan mengevaluasi pemahaman peserta\n- Terbiasa berkoordinasi lewat Divisi Akademik dan DevLaunch 2026\n- Komunikatif, bertanggung jawab, dan mau terus belajar`,
      cert: () => `Sertifikat Raihan, dikelompokkan per jenis:\n${D.certCategories.map((k) => { const l = D.certificates.filter((c) => c.cat === k.key); return l.length ? `- **${k.label}:** ${l.map((c) => c.title).join("; ")}` : ""; }).filter(Boolean).join("\n")}\n\nLihat di bagian [Sertifikat](#certificates).`,
      edu: () => { const e = D.education[0]; return `Raihan kuliah **${e.degree}** di **${e.school}** sejak ${e.period.split(" – ")[0]}, dengan ${e.note}.`; },
      contact: () => `Raihan bisa dihubungi lewat:\n- Email: **${L.email}**\n- LinkedIn: ${L.linkedin}${/github\.com\/.+/.test(L.github) ? `\n- GitHub: ${L.github}` : ""}\n\nAtau isi formulir di bagian [Kontak](#contact).`,
      cv: () => `CV Raihan bisa dilihat langsung di bagian [CV & Lokasi](#frames), atau diunduh lewat tombol **Unduh CV** di bagian atas halaman.`,
      location: () => `Raihan berdomisili di **${P.location}**, dekat kampus ${P.university}.`,
      interest: () => `Minat Raihan: ${D.interests.map((i) => i.label).join(", ")}.`,
      unknown: () => `Hmm, untuk pertanyaan itu aku belum punya jawabannya. Aku paling paham soal **keahlian**, **proyek**, **pengalaman**, **pendidikan**, dan **kontak** Raihan.\n\nKalau penting, tanyakan langsung ke Raihan di **${L.email}**.`
    };
    const EN = {
      greet: () => `Hi, glad you stopped by! I can tell you about Raihan's **skills**, **projects**, **experience**, or **contact details**. Where would you like to start?`,
      thanks: () => `You're welcome! If you'd like to discuss something directly, you can reach Raihan by email at **${L.email}**.`,
      who: () => `${P.name} is an Informatics student at **${P.university}** (class of 2024, current GPA **3.94**). He focuses on **Python, data science, and NLP**.\n\nHe is active in the association's Academic Division, served as a field coordinator at DevLaunch 2026, and has taught Python. Raihan is currently an **Informatics Lab Assistant**.`,
      skills: () => {
        const tech = D.skills.filter((s) => s.cat !== SOFT).map((s) => s.name);
        const soft = D.skills.filter((s) => s.cat === SOFT).map((s) => s.name);
        return `**Technical:**\n${tech.map((x) => `- ${x}`).join("\n")}\n\n**Soft skills:** ${soft.join(", ")}.\n\nHis main language is Python, especially for data processing and machine learning.`;
      },
      tools: () => `For data and model experiments, Raihan usually works with **Google Colab** and **Jupyter Notebook** using **Python**. See also the [Skills](#skills) section.`,
      projects: () => `Projects in the portfolio:\n${D.projects.map((p) => `- **${p.title}** (${p.context}, ${p.period}): ${p.summary}`).join("\n")}\n\nYou can open the details in the [Projects](#projects) section.`,
      nlp: () => `**${nlp.title}** was built at ${nlp.context} (${nlp.period}).\n\n${nlp.overview}\n\nWhat it covers:\n${nlp.features.map((f) => `- ${f}`).join("\n")}\n\nTechnologies: ${nlp.tags.join(", ")}. [View project details](#/project/${nlp.slug}).`,
      chatbot: () => `Raihan built me as part of this portfolio. The chat widget in your browser sends questions to a **serverless function**, which builds context from the portfolio data and forwards it to a language model (LLM). The API key stays safely on the server.\n\nWhen the API is unavailable, I answer straight from the portfolio data, like right now. [View project details](#/project/raihan-ai-assistant).`,
      experience: () => `Raihan's experience:\n${D.experience.filter((e) => e.icon !== "graduation").map((e) => `- **${e.title}**, ${e.org} (${e.period})`).join("\n")}\n\nThe full timeline is in the [Experience](#experience) section.`,
      devlaunch: () => `At **DevLaunch 2026** (Developer Launching, HIMTI) Raihan was the **Field Coordinator** for two events:\n${D.committees.filter((c) => /DevLaunch/.test(c.event)).map((c) => `- **${c.event.replace("DevLaunch 2026 · ", "")}** (${c.period}, ${c.place}): ${c.desc}`).join("\n")}\n\nBoth come with committee certificates. Click the HIMTI card in the [Organization](#organization) section to see the photos.`,
      teach: () => `Raihan's teaching experience:\n${D.committees.filter(isTeacher).map((c) => `- **${c.event}** (${c.period}) as ${c.role}: ${c.desc}`).join("\n")}\n- **Informatics Lab Assistant** (2026 – present): supporting students during practicum sessions.`,
      committee: () => `Committees Raihan has served on at HIMTI:\n${D.committees.map((c) => `- **${c.event}**: ${c.role} (${c.period})`).join("\n")}\n\nClick the HIMTI card in the [Organization](#organization) section to see photos of each event.`,
      award: () => `Raihan's achievements:\n${D.awards.map((a) => `- **${a.title}** at **${a.event}** (${a.org})`).join("\n")}\n\nThe certificates are in the [Awards](#awards) section.`,
      komunita: () => { const e = D.experience.find((x) => /Komunita/.test(x.org)); return `Raihan is a member of **Komunita** (the #UangKita Community) run by the Ministry of Finance of Indonesia. ${e.desc}`; },
      gallery: () => `There are **${photoCount()} documentation photos** from organization, committee, lab assistant, and Komunita activities. Click the HIMTI, Lab Assistant, or Komunita card in the [Organization](#organization) section to see them.`,
      lab: () => `Raihan is currently an **Informatics Lab Assistant**. What makes him a good fit for the role:\n- Current GPA of **3.94/4.00**\n- Strong in **Python** and has applied it in an NLP project\n- Has **taught Python** and evaluated participants' understanding\n- Used to coordinating through the Academic Division and DevLaunch 2026\n- Communicative, responsible, and always eager to learn`,
      cert: () => `Raihan's certificates, grouped by type:\n${D.certCategories.map((k) => { const l = D.certificates.filter((c) => c.cat === k.key); return l.length ? `- **${k.label}:** ${l.map((c) => c.title).join("; ")}` : ""; }).filter(Boolean).join("\n")}\n\nSee them in the [Certificates](#certificates) section.`,
      edu: () => { const e = D.education[0]; return `Raihan has been studying for a **${e.degree}** at **${e.school}** since ${e.period.split(" – ")[0]}, with a ${e.note.replace(/^Current GPA/, "current GPA of")}.`; },
      contact: () => `You can reach Raihan via:\n- Email: **${L.email}**\n- LinkedIn: ${L.linkedin}${/github\.com\/.+/.test(L.github) ? `\n- GitHub: ${L.github}` : ""}\n\nOr fill in the form in the [Contact](#contact) section.`,
      cv: () => `You can view Raihan's CV right in the [CV & Location](#frames) section, or download it with the **Download CV** button at the top of the page.`,
      location: () => `Raihan lives in **${P.location}**, close to the ${P.university} campus.`,
      interest: () => `Raihan's interests: ${D.interests.map((i) => i.label).join(", ")}.`,
      unknown: () => `Hmm, I don't have an answer for that yet. I know the most about Raihan's **skills**, **projects**, **experience**, **education**, and **contact details**.\n\nIf it's important, ask Raihan directly at **${L.email}**.`
    };
    const A = LANG === "en" ? EN : ID;
    return { intent, answer: (q) => A[intent(q)]() };
  })();
  window.RaihanChat.local = LocalBrain;
})();
