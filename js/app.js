/* ==========================================================================
   APP — merender semua section dari data.js + interaksi halaman
   ========================================================================== */
(function () {
  document.documentElement.classList.add("js");
  const D = window.PORTFOLIO, P = D.profile, L = D.links;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGithub = /github\.com\/[^/\s]+/.test(L.github || "");
  const ext = 'target="_blank" rel="noopener"';
  const t = window.I18N ? window.I18N.t : (k) => k;

  /* ---------- toast ---------- */
  let toastEl, toastT;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast(t("contact.copied", { text })); }
    catch (e) { toast(text); }
  }

  /* ---------- HERO ---------- */
  $("#heroName").textContent = P.name;
  $("#heroDesc").textContent = P.tagline;
  const cvBtn = P.cv
    ? `<a class="btn btn-primary" href="${esc(P.cv)}" download>${icon("download")}${t("hero.cv")}</a>`
    : `<button class="btn btn-primary" type="button" data-nocv>${icon("download")}${t("hero.cv")}</button>`;
  $("#heroActions").innerHTML = [
    cvBtn,
    hasGithub ? `<a class="btn btn-ghost" href="${esc(L.github)}" ${ext}>${icon("github")}GitHub</a>` : "",
    `<a class="btn btn-ghost" href="${esc(L.linkedin)}" ${ext}>${icon("linkedin")}LinkedIn</a>`,
    `<a class="btn btn-text" href="#contact">${icon("mail")}${t("hero.contact")}</a>`
  ].join("");
  $("[data-nocv]")?.addEventListener("click", () => toast(t("hero.noCv")));
  $("#dragHint").innerHTML = `${icon("move")}${t("hero.drag")}`;

  // ID card
  const photo = $("#idcPhoto"), initials = $("#idcInitials");
  initials.textContent = P.initials;
  if (P.photo) {
    photo.src = P.photo;
    photo.onload = () => { initials.hidden = true; };
    photo.onerror = () => { photo.hidden = true; initials.hidden = false; };
  } else { photo.hidden = true; }
  $("#idcBackList").innerHTML = [
    `<li>${icon("mail")}${esc(L.email)}</li>`,
    `<li>${icon("linkedin")}in/muhammad-raihan-akbar</li>`,
    `<li>${icon("mapPin")}${esc(P.location)}</li>`
  ].join("");
  $("#idcard").tabIndex = 0;

  // efek ketik peran
  (function typeRoles() {
    const el = $("#roleText"), roles = P.roles;
    if (reduce) { el.textContent = roles[0]; return; }
    let i = 0, j = 0, del = false;
    (function tick() {
      const word = roles[i];
      el.textContent = word.slice(0, j);
      if (!del && j < word.length) j++;
      else if (!del) { del = true; return setTimeout(tick, 1700); }
      else if (j > 0) j--;
      else { del = false; i = (i + 1) % roles.length; }
      setTimeout(tick, del ? 38 : 75);
    })();
  })();

  /* ---------- ABOUT ---------- */
  $("#aboutText").innerHTML = P.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#eduList").innerHTML = D.education.map((e) => `
    <div class="card spot edu"><div class="edu-ico">${icon("graduation")}</div>
      <div><b>${esc(e.school)}</b><span>${esc(e.degree)} · ${esc(e.period)} · ${esc(e.note)}</span></div></div>`).join("");
  $("#stats").innerHTML = P.stats.map((s) => `<div class="card spot stat"><b data-count="${esc(s.value)}">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
  $("#interestGrid").innerHTML = D.interests.map((i) => `<div class="card spot interest">${icon(i.icon)}<span>${esc(i.label)}</span></div>`).join("");

  /* ---------- SKILLS ---------- */
  const ALL = "__all";
  const cats = [ALL, ...D.skillCategories];
  const filters = $("#skillFilters");
  filters.innerHTML = `<span class="filter-pill" aria-hidden="true"></span>` + cats.map((c, i) =>
    `<button class="filter${i === 0 ? " active" : ""}" role="tab" aria-selected="${i === 0}" data-cat="${esc(c)}">${esc(c === ALL ? t("skills.all") : c)}</button>`).join("");
  $("#skillGrid").innerHTML = D.skills.map((s) => `
    <div class="card spot skill" data-cat="${esc(s.cat)}"><div class="skill-ico">${icon(s.icon)}</div><b>${esc(s.name)}</b><span>${esc(s.cat)}</span></div>`).join("");
  const pill = $(".filter-pill", filters);
  function movePill() {
    const a = $(".filter.active", filters);
    if (!a) return;
    Object.assign(pill.style, { left: a.offsetLeft + "px", top: a.offsetTop + "px", width: a.offsetWidth + "px", height: a.offsetHeight + "px" });
  }
  filters.addEventListener("click", (e) => {
    const b = e.target.closest(".filter"); if (!b) return;
    $$(".filter", filters).forEach((f) => { f.classList.toggle("active", f === b); f.setAttribute("aria-selected", f === b); });
    movePill();
    const cat = b.dataset.cat; let n = 0;
    $$(".skill").forEach((s) => {
      const show = cat === ALL || s.dataset.cat === cat;
      s.classList.toggle("hide", !show);
      s.classList.remove("pop");
      if (show) { void s.offsetWidth; s.style.animationDelay = (n++ * 40) + "ms"; s.classList.add("pop"); }
    });
  });
  window.addEventListener("resize", movePill);

  /* ---------- PROJECT COVERS (SVG) ---------- */
  let uid = 0;
  function cover(type) {
    const id = "c" + (++uid);
    if (type === "nlp") {
      const lines = [[70, 120, "#9a8aff"], [70, 90, "#3fd9e6"], [90, 170, "#6c7199"], [90, 130, "#6c7199"], [70, 60, "#ff7ab8"], [90, 150, "#6c7199"], [90, 110, "#4d88ff"], [70, 80, "#3fd9e6"], [90, 160, "#6c7199"]];
      const bars = [64, 102, 82, 138, 118];
      return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#191f5e"/><stop offset="1" stop-color="#090b24"/></linearGradient>
        <radialGradient id="${id}b" cx=".85" cy=".1" r=".7"><stop offset="0" stop-color="#3fd9e6" stop-opacity=".32"/><stop offset="1" stop-color="#3fd9e6" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}c" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#7d6bff"/><stop offset="1" stop-color="#3fd9e6"/></linearGradient></defs>
        <rect width="640" height="400" fill="url(#${id}a)"/><rect width="640" height="400" fill="url(#${id}b)"/>
        <g opacity=".9"><rect x="36" y="46" width="330" height="310" rx="14" fill="#0b0e2b" stroke="#2a2f6b"/>
        <circle cx="58" cy="68" r="5" fill="#ff6b8b"/><circle cx="74" cy="68" r="5" fill="#ffc65c"/><circle cx="90" cy="68" r="5" fill="#3fe0a0"/>
        <text x="112" y="72" font-family="JetBrains Mono, monospace" font-size="12" fill="#8a90c0">nlp_model.ipynb</text>
        <line x1="36" y1="88" x2="366" y2="88" stroke="#2a2f6b"/>
        <text x="52" y="116" font-family="JetBrains Mono, monospace" font-size="10" fill="#6c7199">In [1]</text>
        ${lines.map((l, i) => `<rect x="${l[0]}" y="${130 + i * 22}" width="${l[1]}" height="8" rx="4" fill="${l[2]}" opacity=".85"/>`).join("")}
        <rect x="52" y="${130 + lines.length * 22 - 4}" width="2" height="14" fill="#3fd9e6"/></g>
        ${t("cover.tokens").split("|").map((t, i) => `<g transform="translate(${400 + (i % 2) * 22},${70 + i * 40})"><rect width="${t.length * 10 + 30}" height="28" rx="14" fill="${i === 3 ? "#7d6bff" : "#141a4a"}" stroke="${i === 3 ? "#9a8aff" : "#2f3577"}"/><text x="15" y="18.5" font-family="JetBrains Mono, monospace" font-size="12" fill="#e9ebff">${t}</text></g>`).join("")}
        ${[0, 1, 2].map((i) => `<path d="M${420 + (i % 2) * 22 + 10} ${100 + i * 40} v10" stroke="#6c7199" stroke-width="1.5" stroke-dasharray="2 3"/>`).join("")}
        <g transform="translate(404,262)"><line x1="0" y1="96" x2="200" y2="96" stroke="#2f3577"/>
        ${bars.map((h, i) => `<rect x="${10 + i * 38}" y="${96 - h * 0.62}" width="24" height="${h * 0.62}" rx="5" fill="url(#${id}c)" opacity="${0.55 + i * 0.1}"/>`).join("")}</g>
      </svg>`;
    }
    if (type === "chat") {
      return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22175e"/><stop offset="1" stop-color="#090b24"/></linearGradient>
        <radialGradient id="${id}b" cx=".2" cy=".9" r=".7"><stop offset="0" stop-color="#7d6bff" stop-opacity=".4"/><stop offset="1" stop-color="#7d6bff" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7d6bff"/><stop offset="1" stop-color="#5a6dff"/></linearGradient></defs>
        <rect width="640" height="400" fill="url(#${id}a)"/><rect width="640" height="400" fill="url(#${id}b)"/>
        <rect x="170" y="36" width="300" height="330" rx="22" fill="#0c0f2c" stroke="#2f3577"/>
        <circle cx="204" cy="72" r="14" fill="#1f8fb0"/><circle cx="214" cy="82" r="4" fill="#3fe0a0" stroke="#0c0f2c" stroke-width="2"/>
        <text x="228" y="70" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="13" fill="#eceeff">Raihan AI</text>
        <text x="228" y="86" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#6d729c">online</text>
        <line x1="170" y1="104" x2="470" y2="104" stroke="#2a2f6b"/>
        <rect x="188" y="122" width="190" height="44" rx="14" fill="#171c4d"/><rect x="202" y="136" width="150" height="7" rx="3.5" fill="#a6abd3"/><rect x="202" y="150" width="96" height="7" rx="3.5" fill="#6d729c"/>
        <rect x="290" y="180" width="162" height="32" rx="14" fill="url(#${id}c)"/><rect x="306" y="192" width="120" height="7" rx="3.5" fill="#ffffff" opacity=".9"/>
        <rect x="188" y="226" width="220" height="62" rx="14" fill="#171c4d"/><rect x="202" y="240" width="170" height="7" rx="3.5" fill="#a6abd3"/><rect x="202" y="254" width="186" height="7" rx="3.5" fill="#6d729c"/><rect x="202" y="268" width="120" height="7" rx="3.5" fill="#6d729c"/>
        <rect x="186" y="314" width="268" height="36" rx="12" fill="#070920" stroke="#2f3577"/><rect x="200" y="329" width="110" height="6" rx="3" fill="#3a3f78"/>
        <rect x="420" y="319" width="26" height="26" rx="8" fill="url(#${id}c)"/>
        <g transform="translate(520,96)" fill="#3fd9e6"><path d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" opacity=".85"/></g>
        <g transform="translate(110,300) scale(.6)" fill="#9a8aff"><path d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" opacity=".7"/></g>
      </svg>`;
    }
    const bg = (c1, glow, gx, gy) => `<defs><linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="#090b24"/></linearGradient>
        <radialGradient id="${id}b" cx="${gx}" cy="${gy}" r=".7"><stop offset="0" stop-color="${glow}" stop-opacity=".35"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient></defs>
        <rect width="640" height="400" fill="url(#${id}a)"/><rect width="640" height="400" fill="url(#${id}b)"/>`;
    const mono = 'font-family="JetBrains Mono, monospace"';
    if (type === "vision") {
      return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg("#1a1550", "#3fd9e6", ".8", ".15")}
        <rect x="60" y="50" width="300" height="300" rx="18" fill="#0b0e2b" stroke="#2a2f6b"/>
        <circle cx="210" cy="175" r="62" fill="#1b2160"/><rect x="138" y="244" width="144" height="80" rx="40" fill="#1b2160"/>
        <path d="M130 100 h26 M130 100 v26 M290 100 h-26 M290 100 v26 M130 262 h26 M130 262 v-26 M290 262 h-26 M290 262 v-26" stroke="#3fd9e6" stroke-width="4" fill="none" stroke-linecap="round"/>
        ${[[184, 162], [236, 162], [210, 190], [192, 212], [228, 212]].map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#9a8aff"/>`).join("")}
        <rect x="132" y="66" width="86" height="22" rx="6" fill="#3fd9e6"/><text x="142" y="81" ${mono} font-size="11" fill="#090b24">SELF 0.92</text>
        ${[["Face AI", "#3fd9e6"], ["Voice AI", "#9a8aff"], ["Intent AI", "#ff7ab8"], ["Risk AI", "#ffc65c"]].map((m, i) => `<g transform="translate(400,${72 + i * 46})"><rect width="180" height="32" rx="10" fill="#141a4a" stroke="#2f3577"/><circle cx="18" cy="16" r="5" fill="${m[1]}"/><text x="32" y="20.5" ${mono} font-size="12" fill="#e9ebff">${m[0]}</text></g>`).join("")}
        <g transform="translate(400,272)"><rect width="180" height="40" rx="12" fill="#0e3a2f" stroke="#3fe0a0"/><text x="90" y="25" text-anchor="middle" ${mono} font-weight="700" font-size="14" fill="#3fe0a0">ALLOW · REVIEW · DENY</text></g>
      </svg>`;
    }
    if (type === "web") {
      return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg("#12204f", "#7d6bff", ".15", ".1")}
        <rect x="50" y="44" width="540" height="312" rx="16" fill="#0b0e2b" stroke="#2a2f6b"/>
        <circle cx="74" cy="66" r="5" fill="#ff6b8b"/><circle cx="90" cy="66" r="5" fill="#ffc65c"/><circle cx="106" cy="66" r="5" fill="#3fe0a0"/>
        <rect x="130" y="58" width="300" height="16" rx="8" fill="#141a4a"/><text x="142" y="70" ${mono} font-size="10" fill="#8a90c0">cekguard.edu/scan</text>
        <line x1="50" y1="88" x2="590" y2="88" stroke="#2a2f6b"/>
        <rect x="74" y="108" width="300" height="120" rx="12" fill="#141a4a"/>
        <rect x="90" y="126" width="180" height="8" rx="4" fill="#a6abd3"/><rect x="90" y="144" width="90" height="12" rx="4" fill="#ff7ab8" opacity=".85"/><rect x="186" y="146" width="120" height="8" rx="4" fill="#6d729c"/>
        <rect x="90" y="166" width="70" height="12" rx="4" fill="#ffc65c" opacity=".85"/><rect x="166" y="168" width="150" height="8" rx="4" fill="#6d729c"/>
        <rect x="90" y="196" width="96" height="22" rx="8" fill="#7d6bff"/><text x="104" y="211" ${mono} font-size="11" fill="#fff">Analisis</text>
        <g transform="translate(400,108)"><rect width="166" height="120" rx="12" fill="#141a4a"/><circle cx="83" cy="58" r="36" fill="none" stroke="#2f3577" stroke-width="10"/>
        <circle cx="83" cy="58" r="36" fill="none" stroke="#ff6b8b" stroke-width="10" stroke-dasharray="170 230" transform="rotate(-90 83 58)"/><text x="83" y="64" text-anchor="middle" ${mono} font-weight="700" font-size="18" fill="#e9ebff">78</text><text x="83" y="110" text-anchor="middle" ${mono} font-size="11" fill="#ff6b8b">BAHAYA</text></g>
        ${["Teks", "CekLink", "YouTube", "Kuis", "AI Tutor"].map((l, i) => `<g transform="translate(${74 + i * 100},252)"><rect width="88" height="30" rx="15" fill="${i === 1 ? "#7d6bff" : "#141a4a"}" stroke="#2f3577"/><text x="44" y="19.5" text-anchor="middle" ${mono} font-size="11" fill="#e9ebff">${l}</text></g>`).join("")}
        <rect x="74" y="300" width="492" height="34" rx="10" fill="#0e3a2f" opacity=".7"/><text x="90" y="321" ${mono} font-size="11" fill="#3fe0a0">WCAG 2.2 AA · 0 pelanggaran</text>
      </svg>`;
    }
    if (type === "iot") {
      return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg("#0f2a3f", "#3fe0a0", ".85", ".85")}
        <rect x="60" y="120" width="150" height="110" rx="12" fill="#0b0e2b" stroke="#2a2f6b"/><text x="135" y="134" text-anchor="middle" ${mono} font-size="11" fill="#8a90c0">ESP32</text>
        <rect x="96" y="156" width="78" height="50" rx="6" fill="#141a4a" stroke="#3fd9e6"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${100 + i * 12}" y="210" width="4" height="12" fill="#6c7199"/><rect x="${100 + i * 12}" y="140" width="4" height="12" fill="#6c7199"/>`).join("")}
        ${[["DS18B20", 70], ["SHT31", 200], ["Reed", 300]].map((m, i) => `<g transform="translate(${m[1] - 10},300)"><rect width="96" height="30" rx="8" fill="#141a4a" stroke="#2f3577"/><text x="48" y="19.5" text-anchor="middle" ${mono} font-size="11" fill="#e9ebff">${m[0]}</text></g><path d="M${m[1] + 38} 300 L135 232" stroke="#3fd9e6" stroke-width="1.5" stroke-dasharray="3 4"/>`).join("")}
        <path d="M212 170 C 270 170, 270 110, 330 110" stroke="#3fe0a0" stroke-width="2" fill="none" stroke-dasharray="5 5"/>
        <g transform="translate(330,60)"><rect width="250" height="190" rx="14" fill="#0b0e2b" stroke="#2a2f6b"/>
        <text x="18" y="30" ${mono} font-size="11" fill="#8a90c0">Paspor batch · Ayam #A12</text>
        <polyline points="18,140 58,128 98,134 138,96 178,88 218,70" fill="none" stroke="#ffc65c" stroke-width="3"/>
        <line x1="18" y1="110" x2="232" y2="110" stroke="#ff6b8b" stroke-dasharray="4 4"/><text x="200" y="104" ${mono} font-size="9" fill="#ff6b8b">5°C</text>
        ${[["Aman", "#3fe0a0"], ["Waspada", "#ffc65c"], ["Tahan", "#ff6b8b"]].map((m, i) => `<g transform="translate(${18 + i * 76},156)"><rect width="68" height="22" rx="11" fill="${m[1]}" opacity="${i === 1 ? 1 : 0.3}"/><text x="34" y="15" text-anchor="middle" ${mono} font-size="10" fill="#090b24">${m[0]}</text></g>`).join("")}</g>
        <g transform="translate(470,280)"><rect width="70" height="70" rx="8" fill="#e9ebff"/>${[[8, 8], [42, 8], [8, 42]].map((p) => `<rect x="${p[0]}" y="${p[1]}" width="20" height="20" fill="#090b24"/>`).join("")}<rect x="44" y="44" width="8" height="8" fill="#090b24"/><rect x="56" y="54" width="8" height="8" fill="#090b24"/></g>
      </svg>`;
    }
    if (type === "robot") {
      return `<svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${bg("#1d1a4a", "#ffc65c", ".5", ".95")}
        <path d="M40 330 C 160 330, 160 120, 300 120 S 480 300, 600 160" stroke="#e9ebff" stroke-width="18" fill="none" stroke-linecap="round" opacity=".9"/>
        <g transform="translate(262,86) rotate(8)"><rect width="120" height="80" rx="14" fill="#141a4a" stroke="#9a8aff" stroke-width="2"/>
        <rect x="-10" y="6" width="16" height="30" rx="4" fill="#2f3577"/><rect x="-10" y="44" width="16" height="30" rx="4" fill="#2f3577"/><rect x="114" y="6" width="16" height="30" rx="4" fill="#2f3577"/><rect x="114" y="44" width="16" height="30" rx="4" fill="#2f3577"/>
        <rect x="30" y="20" width="60" height="40" rx="6" fill="#0b0e2b" stroke="#3fd9e6"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${20 + i * 20}" cy="88" r="5" fill="${i === 2 ? "#ff6b8b" : "#3fe0a0"}"/>`).join("")}</g>
        <g transform="translate(420,300)"><rect width="170" height="34" rx="10" fill="#141a4a" stroke="#2f3577"/><text x="14" y="22" ${mono} font-size="12" fill="#e9ebff">sensor → motor</text></g>
      </svg>`;
    }
    return "";
  }

  /* ---------- PROJECTS ---------- */
  $("#projectGrid").innerHTML = D.projects.map((p) => `
    <a class="card spot project reveal" href="#/project/${esc(p.slug)}" aria-label="${esc(t("projects.viewAria", { title: p.title }))}">
      <div class="project-cover">${cover(p.cover)}<span class="project-cat">${esc(p.category)}</span></div>
      <div class="project-body">
        <div class="project-meta">${esc(p.context)} · ${esc(p.period)}</div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="project-foot"><span>${t("projects.view")}</span>${icon("arrowUpRight")}</div>
      </div>
    </a>`).join("") + `
    <div class="card project soon reveal"><div class="soon-ico">${icon("plus")}</div><h3>${t("projects.soonTitle")}</h3><p>${t("projects.soonText")}</p></div>`;

  /* ---------- DETAIL PROJECT ---------- */
  function renderDetail(slug) {
    const i = D.projects.findIndex((p) => p.slug === slug);
    if (i < 0) return false;
    const p = D.projects[i], next = D.projects[(i + 1) % D.projects.length];
    $("#detail").innerHTML = `
      <div class="container">
        <a href="#projects" class="back-link">${icon("arrowLeft")}${t("detail.back")}</a>
        <div class="detail-head">
          <div>
            <p class="eyebrow">${esc(p.category)}</p>
            <h1>${esc(p.title)}</h1>
            <div class="detail-meta"><span>${icon("briefcase")}${esc(p.context)}</span><span>${icon("calendar")}${esc(p.period)}</span></div>
            <p class="lead">${esc(p.summary)}</p>
            <div class="detail-actions">
              ${p.repo ? `<a class="btn btn-primary" href="${esc(p.repo)}" ${ext}>${icon("github")}${t("detail.code")}</a>` : ""}
              <button class="btn ${p.repo ? "btn-ghost" : "btn-primary"}" type="button" data-ask>${icon("bot")}${t("detail.ask")}</button>
            </div>
          </div>
          <div class="detail-cover">${cover(p.cover)}</div>
        </div>
        <div class="d-trio">
          <div class="card spot d-card reveal"><h3>${icon("eye")}${t("detail.overview")}</h3><p>${esc(p.overview)}</p></div>
          <div class="card spot d-card reveal"><h3>${icon("target")}${t("detail.problem")}</h3><p>${esc(p.problem)}</p></div>
          <div class="card spot d-card reveal"><h3>${icon("lightbulb")}${t("detail.solution")}</h3><p>${esc(p.solution)}</p></div>
        </div>
        <div class="d-two">
          <div class="card spot d-card reveal"><h3>${icon("sparkles")}${t("detail.features")}</h3><ul class="d-list">${p.features.map((f) => `<li>${icon("check")}<span>${esc(f)}</span></li>`).join("")}</ul></div>
          <div class="card spot d-card reveal"><h3>${icon("layers")}${t("detail.stack")}</h3><div class="tags" style="margin-bottom:22px">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            <h3>${icon("code")}${t("detail.process")}</h3><ol class="d-steps">${p.process.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></div>
        </div>
        <div class="card spot d-card alert reveal"><h3>${icon("alert")}${t("detail.challenges")}</h3><div class="d-chal">${p.challenges.map((c) => `<div>${esc(c)}</div>`).join("")}</div></div>
        <div class="card d-card d-result reveal"><h3>${icon("award")}${t("detail.result")}</h3><p>${esc(p.result)}</p></div>
        <div class="d-next">
          <a href="#projects" class="btn btn-ghost">${icon("arrowLeft")}${t("detail.all")}</a>
          ${next.slug !== p.slug ? `<a href="#/project/${esc(next.slug)}" class="btn btn-ghost">${esc(t("detail.next", { title: next.title }))}${icon("arrowUpRight")}</a>` : ""}
        </div>
      </div>`;
    $("[data-ask]", $("#detail")).addEventListener("click", () => window.RaihanChat && window.RaihanChat.open(t("detail.askPrompt", { title: p.title })));
    observeReveal($("#detail"));
    return true;
  }

  /* ---------- EXPERIENCE ---------- */
  $("#timeline").insertAdjacentHTML("beforeend", D.experience.map((e) => `
    <div class="tl-item">
      <div class="tl-dot">${icon(e.icon)}</div>
      <article class="card spot tl-card reveal">
        <div class="tl-period">${esc(e.period)}</div>
        <h3>${esc(e.title)}</h3>
        <p class="tl-org">${esc(e.org)}</p>
        <p class="tl-desc">${esc(e.desc)}</p>
        <div class="tags">${e.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        ${e.gallery || e.cert ? `<div class="tl-actions">
          ${e.gallery ? `<button class="mini-btn" type="button" data-gallery="${esc(e.gallery)}">${icon("camera")}${t("common.docs")} <span>${(D.gallery[e.gallery] || { photos: [] }).photos.length}</span></button>` : ""}
          ${e.cert ? `<button class="mini-btn" type="button" data-cert-id="${esc(e.cert)}">${icon("award")}${t("common.cert")}</button>` : ""}
        </div>` : ""}
      </article>
    </div>`).join(""));

  /* ---------- CONTACT ---------- */
  $("#contactCards").innerHTML = [
    `<div class="card spot c-card"><div class="c-ico">${icon("mail")}</div><div class="c-txt"><span>${t("contact.email")}</span><b>${esc(L.email)}</b></div>
      <button class="c-act" type="button" data-copy="${esc(L.email)}" aria-label="${t("contact.copyEmail")}">${icon("copy")}</button></div>`,
    `<a class="card spot c-card" href="${esc(L.linkedin)}" ${ext}><div class="c-ico">${icon("linkedin")}</div><div class="c-txt"><span>LinkedIn</span><b>${esc(L.linkedinLabel)}</b></div><span class="c-act">${icon("arrowUpRight")}</span></a>`,
    hasGithub ? `<a class="card spot c-card" href="${esc(L.github)}" ${ext}><div class="c-ico">${icon("github")}</div><div class="c-txt"><span>GitHub</span><b>${esc(L.githubLabel)}</b></div><span class="c-act">${icon("arrowUpRight")}</span></a>` : "",
    `<div class="card spot c-card"><div class="c-ico">${icon("mapPin")}</div><div class="c-txt"><span>${t("contact.location")}</span><b>${esc(P.location)}</b></div></div>`,
    `<button class="card spot c-card" type="button" data-openchat style="text-align:left;width:100%"><div class="c-ico">${icon("bot")}</div><div class="c-txt"><span>${t("contact.quick")}</span><b>${t("contact.askAi")}</b></div><span class="c-act">${icon("message")}</span></button>`
  ].join("");
  $("#contactCards").addEventListener("click", (e) => {
    const c = e.target.closest("[data-copy]"); if (c) copy(c.dataset.copy);
    if (e.target.closest("[data-openchat]")) window.RaihanChat && window.RaihanChat.open();
  });
  $("#cf-submit").innerHTML = `${icon("send")}${t("form.send")}`;
  const form = $("#contactForm"), note = $("#formNote"), counter = $("#cfCount");
  const rules = {
    name: (f) => f.name.value.trim().length >= 2,
    email: (f) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()),
    topic: (f) => !!f.topic.value,
    message: (f) => f.message.value.trim().length >= 10,
    agree: (f) => f.agree.checked
  };
  const markField = (k, ok) => { const el = form[k].closest(".field, .check"); el && el.classList.toggle("err", !ok); form[k].setAttribute("aria-invalid", !ok); };
  // validasi langsung setelah kolom pernah disentuh
  Object.keys(rules).forEach((k) => {
    const el = form[k];
    el.addEventListener("blur", () => { if (el.value || k === "agree") markField(k, rules[k](form)); });
    el.addEventListener(el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input", () => {
      if (el.closest(".err")) markField(k, rules[k](form));
    });
  });
  form.message.addEventListener("input", () => {
    const n = form.message.value.length;
    counter.textContent = `${n} / 500`; counter.classList.toggle("warn", n > 450);
  });
  form.addEventListener("reset", () => {
    setTimeout(() => { $$(".err", form).forEach((x) => x.classList.remove("err")); counter.textContent = "0 / 500"; note.className = "form-note"; note.textContent = ""; }, 0);
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let ok = true, first = null;
    Object.keys(rules).forEach((k) => { const v = rules[k](form); markField(k, v); if (!v) { ok = false; first = first || form[k]; } });
    note.className = "form-note";
    if (!ok) { note.textContent = t("form.fix"); note.classList.add("bad"); first && first.focus(); return; }
    const data = {
      name: form.name.value.trim(), email: form.email.value.trim(), org: form.org.value.trim(),
      topic: form.topic.value, reply: form.reply.value, message: form.message.value.trim()
    };
    if (L.formEndpoint) {
      try {
        const r = await fetch(L.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw 0;
        note.textContent = t("form.sent"); note.classList.add("ok"); form.reset(); return;
      } catch (err) { /* lanjut ke mailto */ }
    }
    const replyLabel = form.querySelector('input[name="reply"]:checked').nextElementSibling.textContent;
    const subject = encodeURIComponent(t("form.subject", { topic: data.topic, name: data.name }));
    const bodyTxt = encodeURIComponent(t("form.body", { ...data, reply: replyLabel, org: data.org ? t("form.bodyOrg", { org: data.org }) : "" }));
    window.location.href = `mailto:${L.email}?subject=${subject}&body=${bodyTxt}`;
    note.innerHTML = t("form.mailto", { email: esc(L.email) });
    note.classList.add("ok");
  });

  /* ---------- FOOTER ---------- */
  $("#footerCopy").textContent = `© ${new Date().getFullYear()} ${P.name}. ${t("footer.rights")}`;
  $("#footerSocial").innerHTML = [
    hasGithub ? `<a href="${esc(L.github)}" ${ext} aria-label="GitHub">${icon("github")}</a>` : "",
    `<a href="${esc(L.linkedin)}" ${ext} aria-label="LinkedIn">${icon("linkedin")}</a>`,
    `<a href="mailto:${esc(L.email)}" aria-label="Email">${icon("mail")}</a>`
  ].join("");
  $("#toTop").innerHTML = icon("chevronUp");

  /* ---------- NAV ---------- */
  const nav = $("#nav"), toggle = $("#navToggle");
  toggle.innerHTML = icon("menu");
  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.innerHTML = icon(open ? "x" : "menu");
    toggle.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
  });
  function closeMenu() { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", t("nav.open")); toggle.innerHTML = icon("menu"); }
  function setActive(id) { $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + id)); }

  /* ---------- ROUTING ---------- */
  const main = $("#main"), detail = $("#detail"), loader = $("#loader");
  let inDetail = false;
  function flashLoader() {
    if (reduce) return Promise.resolve();
    loader.classList.remove("done"); loader.classList.add("again");
    const bar = $(".loader-bar i", loader); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
    return new Promise((r) => setTimeout(() => { loader.classList.add("done"); r(); }, 480));
  }
  function pushHash(h) { try { history.pushState(null, "", h); } catch (e) { /* frame tanpa history */ } }
  async function go(hash, push = true) {
    closeMenu();
    const m = hash.match(/^#\/project\/([\w-]+)/);
    if (m) {
      if (!D.projects.some((p) => p.slug === m[1])) return;
      const t = flashLoader();
      setTimeout(() => {
        renderDetail(m[1]);
        main.hidden = true; detail.hidden = false; inDetail = true;
        window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
        setActive("projects");
      }, reduce ? 0 : 200);
      await t;
      if (push) pushHash(hash);
      return;
    }
    const id = (hash || "#home").slice(1) || "home";
    const target = document.getElementById(id);
    if (inDetail) {
      await flashLoader();
      detail.hidden = true; main.hidden = false; inDetail = false;
      lanyard && lanyard.refresh();
      movePill();
      window.dispatchEvent(new Event("mainshown"));
      target && target.scrollIntoView({ behavior: "auto" });
    } else if (target) {
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
    if (push) pushHash(hash);
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    const h = a.getAttribute("href");
    if (h.length < 2) return;
    e.preventDefault();
    go(h);
  });
  window.addEventListener("popstate", () => go(location.hash || "#home", false));

  /* ---------- SCROLL EFFECTS (dibatasi 1x per frame) ---------- */
  const prog = $("#scrollProgress"), tl = $("#timeline"), tlFill = $("#tlFill");
  const tlItems = $$(".tl-item", tl);
  let scrollQueued = false, navScrolled = null;
  function onScroll() {
    scrollQueued = false;
    const y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    const sc = y > 20;
    if (sc !== navScrolled) { nav.classList.toggle("scrolled", sc); navScrolled = sc; }
    prog.style.transform = `scaleX(${h > 0 ? (y / h).toFixed(4) : 0})`;
    if (!inDetail) {
      const r = tl.getBoundingClientRect(), mid = innerHeight * 0.6;
      if (r.top < innerHeight && r.bottom > 0) {
        const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
        tlFill.style.transform = `scaleY(${p.toFixed(4)})`;
        tlItems.forEach((it) => { const d = it.firstElementChild.getBoundingClientRect(); it.classList.toggle("lit", d.top + 20 < mid); });
      }
    }
  }
  window.addEventListener("scroll", () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(onScroll); } }, { passive: true });

  const io = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => io.observe(s));

  const rio = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); rio.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  function observeReveal(root = document) {
    $$(".reveal:not(.in)", root).forEach((el) => rio.observe(el));
  }
  observeReveal();
  // pengaman: semua konten tetap tampil walau observer tidak jalan
  setTimeout(() => $$(".reveal").forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add("in"); }), 1600);

  // sorotan kartu mengikuti kursor + glow latar (dibatasi 1x per frame, hanya mouse)
  const glow = $(".glow");
  let lastPE = null, peQueued = false;
  function applyPointer() {
    peQueued = false;
    const e = lastPE; if (!e) return;
    const s = e.target.closest && e.target.closest(".spot");
    if (s) { const r = s.getBoundingClientRect(); s.style.setProperty("--x", (e.clientX - r.left) + "px"); s.style.setProperty("--y", (e.clientY - r.top) + "px"); }
    glow.style.transform = `translate3d(${e.clientX - 280}px, ${e.clientY - 280}px, 0)`;
  }
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", (e) => { lastPE = e; if (!peQueued) { peQueued = true; requestAnimationFrame(applyPointer); } }, { passive: true });
  } else glow.remove();

  /* ---------- LANGIT BERBINTANG (digambar sekali, tanpa animasi per frame) ---------- */
  (function sky() {
    const c = $("#sky"), ctx = c.getContext("2d");
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    let lastW = 0;
    function draw() {
      const w = innerWidth, h = innerHeight;
      if (Math.abs(w - lastW) < 2 && c.height) return; // abaikan resize kecil (mis. address bar HP)
      lastW = w;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#cfd4ff";
      const n = Math.round(w * h / 9000);
      for (let i = 0; i < n; i++) {
        ctx.globalAlpha = Math.random() * 0.55 + 0.12;
        ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.1 + 0.2, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    draw();
    let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(draw, 200); });
  })();

  /* ---------- LANYARD + LOADER ---------- */
  let lanyard = null;
  const hint = $("#dragHint");
  lanyard = createLanyard({
    stage: $(".hero"), visual: $("#heroVisual"), card: $("#idcard"), canvas: $("#strap"),
    onInteract: () => hint.classList.add("hide")
  });
  let booted = false;
  function boot() {
    if (booted) return;
    booted = true;
    loader.classList.add("done");
    lanyard.start();
    movePill();
    const R = window.I18N && window.I18N.restore;
    if (R && !/^#\/project\//.test(location.hash)) {
      // habis ganti bahasa: kembali ke section yang sedang dibaca
      const el = document.getElementById(R.id);
      if (el) {
        $$(".reveal", el).forEach((x) => x.classList.add("in"));
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - R.off, behavior: "instant" in window ? "instant" : "auto" });
      }
    } else if (location.hash && location.hash.length > 1) go(location.hash, false);
    onScroll();
    if (R) setTimeout(() => toast(t("lang.switched")), 250);
  }
  const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
  const bootDelay = reduce ? 0 : (window.I18N && window.I18N.justSwitched ? 250 : 1050);
  Promise.all([fontsReady, new Promise((r) => setTimeout(r, bootDelay))]).then(boot);
  setTimeout(boot, 4000);
})();
