/* ==========================================================================
   SECTIONS — Organisasi (kartu lanyard + panel kegiatan), Prestasi,
   Sertifikat per kategori, dan Lightbox dokumentasi.
   ========================================================================== */
(function () {
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t = window.I18N ? window.I18N.t : (k) => k;
  const ASSET = (window.ASSET_BASE || "");
  const photo = (key, f, thumb) => `${ASSET}assets/dokumentasi/${key}/${f}${thumb ? "-thumb" : ""}.webp`;
  const certSrc = (id, thumb) => `${ASSET}assets/sertifikat/${id}${thumb ? "-thumb" : ""}.webp`;
  const certById = (id) => D.certificates.find((c) => c.id === id);
  const listOf = (key) => (D.gallery[key] ? D.gallery[key].photos.map(([f, cap]) => ({ key, f, cap, title: D.gallery[key].title })) : []);

  /* ======================= ORGANISASI ======================= */
  const ORGS = D.organizations;
  const activitiesOf = (o) => [
    ...(o.activities || []),
    ...(o.withCommittees ? D.committees.map((c) => ({ title: c.event, theme: c.theme, role: c.role, period: c.period, place: c.place, desc: c.desc, gallery: c.gallery, cert: c.cert, tag: t("org.committeeTag") })) : [])
  ];
  $("#orgCopy").innerHTML = `
    <div class="org-tabs" role="tablist" aria-label="${t("org.tabsAria")}">
      ${ORGS.map((o, i) => `<button class="org-tab${i === 0 ? " active" : ""}" role="tab" aria-selected="${i === 0}" data-org="${o.key}">${icon(o.icon)}<span>${esc(o.short)}</span></button>`).join("")}
    </div>
    <div class="org-panel" id="orgPanel" role="tabpanel"></div>
    <p class="org-hint">${icon("move")}${t("org.hint")}</p>`;
  function orgPanel(o) {
    const acts = activitiesOf(o);
    return `
      <p class="org-kicker">${icon(o.icon)}${esc(o.short)} · ${esc(o.period)}</p>
      <h3 class="org-name">${esc(o.name)}</h3>
      <p class="org-role">${esc(o.role)} · ${esc(o.place)}</p>
      <p class="org-desc">${esc(o.desc)}</p>
      <div class="org-facts">${o.facts.map((f) => `<span>${icon("check")}${esc(f)}</span>`).join("")}</div>
      <div class="org-actions">
        <button class="btn btn-primary" type="button" data-open-org="${o.key}">${icon("eye")}${t("org.open")} <span class="count">${acts.length}</span></button>
      </div>`;
  }
  let currentOrg = null;
  function selectOrg(key, fromCard) {
    if (key === currentOrg) return;
    currentOrg = key;
    $$(".org-tab").forEach((t) => { const on = t.dataset.org === key; t.classList.toggle("active", on); t.setAttribute("aria-selected", on); });
    const panel = $("#orgPanel");
    panel.classList.remove("in"); void panel.offsetWidth;
    panel.innerHTML = orgPanel(ORGS.find((x) => x.key === key)); panel.classList.add("in");
    cards.forEach((c, i) => {
      const on = D.idCards[i].org === key;
      c.classList.toggle("focus", on); c.classList.toggle("dim", !on);
      if (on && !fromCard && cardsStarted) lanyards[i].nudge(12);
    });
  }
  $(".org-tabs").addEventListener("click", (e) => { const t = e.target.closest(".org-tab"); if (t) selectOrg(t.dataset.org); });

  // kartu bergantung (HIMTI, Asisten Lab, Komunita)
  const stage = $("#cardStage");
  const lanyards = [], cards = [];
  const nCards = D.idCards.length;
  const SWING = [0.9, 0.35, -0.9];
  D.idCards.forEach((c, i) => {
    const slot = document.createElement("div");
    slot.className = "card-slot"; slot.style.left = (nCards === 1 ? 50 : 17 + i * (66 / (nCards - 1))) + "%";
    const cv = document.createElement("canvas"); cv.className = "lanyard-strap";
    const card = document.createElement("button");
    card.type = "button";
    card.className = "idcard idcard--img";
    card.style.setProperty("--ar", `${c.w} / ${c.h}`);
    card.setAttribute("aria-label", t("org.cardAria", { title: c.title }));
    card.innerHTML = `
      <span class="idcard-clip"><i></i></span>
      <span class="idcard-inner"><span class="idc-face idc-front idc-img"><img src="${ASSET}${esc(c.img)}" alt="" draggable="false" decoding="async"></span></span>
      <span class="idc-open">${icon("eye")}${t("common.view")}</span>`;
    stage.append(slot, cv, card);
    cards.push(card);
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectOrg(c.org, true); openSheet(c.org); } });
    lanyards.push(createLanyard({
      stage, visual: slot, card, canvas: cv, text: c.strapText, strap: c.strap, textColor: c.textColor, swing: SWING[i] || 0.6, flip: false,
      onInteract: () => $(".org-hint") && $(".org-hint").classList.add("dim"),
      onTap: () => { selectOrg(c.org, true); openSheet(c.org); }
    }));
  });
  let cardsStarted = false;
  selectOrg(ORGS[0].key);
  new IntersectionObserver(([en], ob) => {
    if (en.isIntersecting && !cardsStarted && !$("#main").hidden) {
      cardsStarted = true; ob.disconnect();
      lanyards.forEach((l, i) => setTimeout(() => l.start(), i * 220));
    }
  }, { threshold: 0.35 }).observe(stage);

  /* ======================= PANEL "YANG SAYA LAKUKAN" ======================= */
  const sheet = $("#orgSheet"), sheetBody = $("#sheetBody");
  $(".sheet-x", sheet).innerHTML = icon("x");
  let sheetTimer = null, sheetFocus = null;
  function cover(a) {
    const ph = a.gallery ? listOf(a.gallery) : [];
    if (!ph.length) return `<div class="act-cover act-cover--card"><img src="${ASSET}${esc(a.coverImg || "")}" alt="" loading="lazy" decoding="async"></div>`;
    return `<button class="act-cover" type="button" data-gallery="${esc(a.gallery)}" aria-label="${esc(t("org.coverAria", { n: ph.length, title: a.title }))}">
      ${ph.map((p, i) => `<img src="${photo(p.key, p.f, true)}" alt="" loading="lazy" decoding="async" class="${i === 0 ? "on" : ""}">`).join("")}
      <span class="act-count">${icon("camera")}${t("common.photos", { n: ph.length })}</span>
      ${ph.length > 1 ? `<span class="act-dots">${ph.map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}</span>` : ""}
    </button>`;
  }
  function renderSheet(o) {
    const card = D.idCards.find((c) => c.org === o.key);
    const acts = activitiesOf(o);
    const i = ORGS.indexOf(o), prev = ORGS[(i - 1 + ORGS.length) % ORGS.length], next = ORGS[(i + 1) % ORGS.length];
    sheetBody.innerHTML = `
      <header class="sh-head" style="--accent:${esc(card.strap)}">
        <div class="sh-card"><img src="${ASSET}${esc(card.img)}" alt="${esc(t("org.cardAlt", { title: card.title }))}" decoding="async"></div>
        <div class="sh-info">
          <p class="org-kicker">${icon(o.icon)}${esc(o.short)} · ${esc(o.period)}</p>
          <h2 id="sheetTitle">${esc(o.name)}</h2>
          <p class="org-role">${esc(o.role)} · ${esc(o.place)}</p>
          <p class="org-desc">${esc(o.desc)}</p>
          <div class="org-facts">${o.facts.map((f) => `<span>${icon("check")}${esc(f)}</span>`).join("")}</div>
        </div>
      </header>
      <h3 class="sh-title">${t("org.did")} <span>${acts.length}</span></h3>
      <div class="acts">
        ${acts.map((a, k) => `
          <article class="act" style="--d:${k * 60}ms">
            ${cover(a)}
            <div class="act-body">
              <div class="act-tags"><span class="act-role">${esc(a.role)}</span>${a.tag ? `<span class="act-tag">${esc(a.tag)}</span>` : ""}</div>
              <h4>${esc(a.title)}</h4>
              ${a.theme ? `<p class="act-theme">${esc(a.theme)}</p>` : ""}
              <div class="act-meta"><span>${icon("calendar")}${esc(a.period)}</span><span>${icon("mapPin")}${esc(a.place)}</span></div>
              <p class="act-desc">${esc(a.desc)}</p>
              ${a.points ? `<ul class="act-points">${a.points.map((p) => `<li>${icon("check")}${esc(p)}</li>`).join("")}</ul>` : ""}
              <div class="act-actions">
                ${a.gallery ? `<button class="mini-btn" type="button" data-gallery="${esc(a.gallery)}">${icon("image")}${t("common.docs")} <span>${listOf(a.gallery).length}</span></button>` : ""}
                ${a.cert ? `<button class="mini-btn gold" type="button" data-cert-id="${esc(a.cert)}">${icon("award")}${t("common.cert")}</button>` : ""}
              </div>
            </div>
          </article>`).join("")}
      </div>
      <nav class="sh-nav" aria-label="${t("org.others")}">
        <button class="btn btn-ghost" type="button" data-open-org="${prev.key}">${icon("arrowLeft")}${esc(prev.short)}</button>
        <button class="btn btn-ghost" type="button" data-open-org="${next.key}">${esc(next.short)}${icon("arrowUpRight")}</button>
      </nav>`;
    sheetBody.scrollTop = 0;
    $(".sheet-panel", sheet).scrollTop = 0;
    startCovers();
  }
  // satu timer untuk semua slideshow di panel (hanya jalan saat panel terbuka)
  function startCovers() {
    clearInterval(sheetTimer);
    if (reduce) return;
    let tick = 0;
    sheetTimer = setInterval(() => {
      if (document.hidden || !lb.hidden) return;
      tick++;
      $$(".act-cover", sheetBody).forEach((cov, k) => {
        if ((tick + k) % 2) return;
        const imgs = $$("img", cov); if (imgs.length < 2) return;
        const dots = $$(".act-dots i", cov);
        const i = imgs.findIndex((im) => im.classList.contains("on"));
        const n = (i + 1) % imgs.length;
        imgs[i].classList.remove("on"); imgs[n].classList.add("on");
        if (dots.length) { dots[i].classList.remove("on"); dots[n].classList.add("on"); }
      });
    }, 1900);
  }
  function openSheet(key) {
    const o = ORGS.find((x) => x.key === key); if (!o) return;
    if (sheet.hidden) {
      sheetFocus = document.activeElement;
      sheet.hidden = false; document.body.style.overflow = "hidden";
      requestAnimationFrame(() => sheet.classList.add("open"));
    } else {
      sheetBody.classList.remove("swap"); void sheetBody.offsetWidth; sheetBody.classList.add("swap");
    }
    selectOrg(key, true);
    renderSheet(o);
    $(".sheet-x", sheet).focus({ preventScroll: true });
  }
  function closeSheet() {
    clearInterval(sheetTimer);
    sheet.classList.remove("open");
    setTimeout(() => { sheet.hidden = true; sheetBody.innerHTML = ""; }, reduce ? 0 : 320);
    document.body.style.overflow = "";
    sheetFocus && sheetFocus.focus({ preventScroll: true });
  }
  sheet.addEventListener("click", (e) => { if (e.target.closest("[data-sheetclose]")) closeSheet(); });

  /* ======================= PRESTASI ======================= */
  $("#awardList").innerHTML = D.awards.map((a) => `
    <article class="award reveal">
      <button class="award-art" type="button" data-cert-id="${esc(a.cert)}" aria-label="${esc(t("awards.certAria", { title: a.title }))}">
        <img src="${certSrc(a.cert, false)}" alt="${esc(t("awards.certAlt", { title: a.title, event: a.event }))}" loading="lazy">
        <span class="award-shine"></span>
      </button>
      <div class="award-body">
        <span class="award-badge">${icon("trophy")}${esc(a.badge || t("awards.badge"))}</span>
        <h3>${esc(a.title)}</h3>
        <p class="award-event">${esc(a.event)}</p>
        <p class="award-org">${esc(t("awards.by", { org: a.org }))}</p>
        <p class="award-desc">${esc(a.desc)}</p>
        <button class="btn btn-ghost" type="button" data-cert-id="${esc(a.cert)}">${icon("award")}${t("awards.viewCert")}</button>
      </div>
      <div class="confetti" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
    </article>`).join("");
  // tilt 3D pada gambar sertifikat lomba
  $$(".award-art").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 12}deg) scale(1.02)`;
      el.style.setProperty("--sx", (x + 0.5) * 100 + "%");
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });

  /* ======================= SERTIFIKAT ======================= */
  const tabs = $("#certTabs");
  const cats = D.certCategories.filter((c) => D.certificates.some((x) => x.cat === c.key));
  tabs.innerHTML = `<span class="filter-pill" aria-hidden="true"></span>` + cats.map((c, i) =>
    `<button class="filter${i === 0 ? " active" : ""}" role="tab" aria-selected="${i === 0}" data-cat="${c.key}">${esc(c.label)} <small>${D.certificates.filter((x) => x.cat === c.key).length}</small></button>`).join("");
  const LABEL = Object.fromEntries(D.certCategories.map((c) => [c.key, c.label]));
  function renderCerts(cat) {
    const grid = $("#certGrid");
    const items = D.certificates.filter((c) => c.cat === cat);
    grid.dataset.count = items.length;
    grid.innerHTML = items.map((c, i) => `
      <button class="card spot cert pop" style="animation-delay:${i * 70}ms" type="button" data-cert-id="${esc(c.id)}" aria-label="${esc(t("awards.certAria", { title: c.title }))}">
        <div class="cert-art"><img src="${certSrc(c.id, true)}" alt="" loading="lazy"><span class="cert-cat">${esc(LABEL[c.cat])}</span></div>
        <div class="cert-body">
          <span class="cert-year">${icon("calendar")}${esc(c.date)}</span>
          <b>${esc(c.title)}</b>
          <span class="cert-issuer">${esc(c.issuer)}</span>
        </div>
      </button>`).join("");
  }
  const pillMove = (wrap) => {
    const a = $(".filter.active", wrap), pill = $(".filter-pill", wrap);
    if (a && pill) Object.assign(pill.style, { left: a.offsetLeft + "px", top: a.offsetTop + "px", width: a.offsetWidth + "px", height: a.offsetHeight + "px" });
  };
  function tabbing(wrap, onPick) {
    wrap.addEventListener("click", (e) => {
      const b = e.target.closest(".filter"); if (!b) return;
      $$(".filter", wrap).forEach((f) => { f.classList.toggle("active", f === b); f.setAttribute("aria-selected", f === b); });
      pillMove(wrap); onPick(b.dataset.cat);
    });
  }
  tabbing(tabs, renderCerts);
  renderCerts(cats[0].key);

  // modal sertifikat
  const modal = $("#certModal");
  let lastFocus = null;
  function openCert(id) {
    const c = certById(id); if (!c) return;
    $("#certModalBody").innerHTML = `
      <div class="cm-art"><img src="${certSrc(c.id, false)}" alt="${esc(t("awards.certAria", { title: c.title }))}"></div>
      <div class="modal-info">
        <span class="cert-cat static">${esc(LABEL[c.cat])}</span>
        <h3 id="certModalTitle">${esc(c.title)}</h3>
        <p class="cm-local">${esc(c.local || "")}</p>
        <dl class="cm-meta">
          <div><dt>${t("certs.issuer")}</dt><dd>${esc(c.issuer)}</dd></div>
          <div><dt>${t("certs.date")}</dt><dd>${esc(c.date)}</dd></div>
          ${c.no ? `<div><dt>${t("certs.no")}</dt><dd>${esc(c.no)}</dd></div>` : ""}
        </dl>
        ${c.desc ? `<p>${esc(c.desc)}</p>` : ""}
        ${c.subjects ? `<p class="cm-sub">${t("certs.subjects")}</p><ul class="cm-list">${c.subjects.map((s) => `<li>${icon("check")}${esc(s)}</li>`).join("")}</ul>` : ""}
      </div>`;
    lastFocus = document.activeElement;
    modal.hidden = false; document.body.style.overflow = "hidden";
    $(".modal-x", modal).focus();
  }
  function closeCert() { modal.hidden = true; if ($("#orgSheet").hidden) document.body.style.overflow = ""; lastFocus && lastFocus.focus({ preventScroll: true }); }
  $(".modal-x", modal).innerHTML = icon("x");
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeCert(); });

  /* ======================= LIGHTBOX ======================= */
  const lb = $("#lightbox"), lbStage = $("#lbStage"), thumbs = $("#lbThumbs");
  let L = [], idx = 0, playing = false, timer = null, lbFocus = null;
  $("#lbPrev").innerHTML = icon("chevronLeft");
  $("#lbNext").innerHTML = icon("chevronRight");
  $$("[data-lbclose].lb-btn", lb).forEach((b) => (b.innerHTML = icon("x")));
  const playBtn = $("#lbPlay");
  const setPlayIcon = () => { playBtn.innerHTML = icon(playing ? "pause" : "play"); playBtn.setAttribute("aria-label", t(playing ? "lb.pause" : "lb.play")); };
  setPlayIcon();

  function openLightbox(list, i) {
    if (!list.length) return;
    L = list; idx = i; lbFocus = document.activeElement;
    thumbs.innerHTML = L.map((p, k) => `<button type="button" data-k="${k}" aria-label="${t("lb.photo", { n: k + 1 })}"><img src="${photo(p.key, p.f, true)}" alt="" loading="lazy"></button>`).join("");
    thumbs.hidden = L.length < 2; $("#lbPrev").hidden = $("#lbNext").hidden = L.length < 2; playBtn.hidden = L.length < 2;
    lbStage.innerHTML = "";
    lb.hidden = false; document.body.style.overflow = "hidden";
    requestAnimationFrame(() => lb.classList.add("open"));
    show(idx, 0);
    $("[data-lbclose].lb-btn", lb).focus();
  }
  function closeLightbox() {
    stop(); lb.classList.remove("open");
    setTimeout(() => { lb.hidden = true; lbStage.innerHTML = ""; }, reduce ? 0 : 260);
    if ($("#orgSheet").hidden) document.body.style.overflow = ""; lbFocus && lbFocus.focus({ preventScroll: true });
  }
  function show(n, dir) {
    idx = (n + L.length) % L.length;
    const p = L[idx];
    const old = $$(".lb-img", lbStage);
    const fig = document.createElement("div");
    fig.className = "lb-img enter" + (dir > 0 ? " from-right" : dir < 0 ? " from-left" : " from-zoom");
    fig.innerHTML = `<img src="${photo(p.key, p.f, false)}" alt="${esc(p.cap)}">`;
    lbStage.appendChild(fig);
    requestAnimationFrame(() => requestAnimationFrame(() => fig.classList.remove("enter")));
    old.forEach((o) => { o.classList.add("leave", dir < 0 ? "to-right" : "to-left"); setTimeout(() => o.remove(), 600); });
    $("#lbTitle").textContent = p.title;
    $("#lbCount").textContent = `${idx + 1} / ${L.length}`;
    const cap = $("#lbCap"); cap.classList.remove("in"); void cap.offsetWidth; cap.textContent = p.cap; cap.classList.add("in");
    $$("button", thumbs).forEach((b, k) => b.classList.toggle("on", k === idx));
    const on = $("button.on", thumbs); on && on.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
    const nx = L[(idx + 1) % L.length]; if (nx) { const im = new Image(); im.src = photo(nx.key, nx.f, false); }
    if (playing) restartProgress();
  }
  const next = () => show(idx + 1, 1), prev = () => show(idx - 1, -1);
  function restartProgress() {
    const bar = $("#lbProg"); bar.style.transition = "none"; bar.style.width = "0";
    void bar.offsetWidth; bar.style.transition = "width 4s linear"; bar.style.width = "100%";
    clearTimeout(timer); timer = setTimeout(next, 4000);
  }
  function play() { playing = true; setPlayIcon(); restartProgress(); }
  function stop() { playing = false; setPlayIcon(); clearTimeout(timer); const bar = $("#lbProg"); bar.style.transition = "none"; bar.style.width = "0"; }
  playBtn.addEventListener("click", () => (playing ? stop() : play()));
  $("#lbNext").addEventListener("click", () => { next(); });
  $("#lbPrev").addEventListener("click", () => { prev(); });
  thumbs.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b) { const k = +b.dataset.k; show(k, k > idx ? 1 : -1); } });
  lb.addEventListener("click", (e) => { if (e.target.closest("[data-lbclose]")) closeLightbox(); });
  // geser (swipe)
  let sx = null;
  lbStage.addEventListener("pointerdown", (e) => { sx = e.clientX; });
  lbStage.addEventListener("pointerup", (e) => { if (sx === null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 45) (dx < 0 ? next : prev)(); });

  /* ======================= GLOBAL ======================= */
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-gallery]");
    if (g) { e.preventDefault(); openLightbox(listOf(g.dataset.gallery), 0); return; }
    const c = e.target.closest("[data-cert-id]");
    if (c) { e.preventDefault(); openCert(c.dataset.certId); return; }
    const o = e.target.closest("[data-open-org]");
    if (o) { e.preventDefault(); openSheet(o.dataset.openOrg); }
  });
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === " " && L.length > 1) { e.preventDefault(); playing ? stop() : play(); }
      return;
    }
    if (!modal.hidden) { if (e.key === "Escape") closeCert(); return; }
    if (!sheet.hidden && e.key === "Escape") closeSheet();
  });
  const repill = () => pillMove(tabs);
  window.addEventListener("resize", repill);
  window.addEventListener("mainshown", () => { repill(); if (cardsStarted) lanyards.forEach((l) => l.refresh()); });
  if (document.fonts) document.fonts.ready.then(repill);
  setTimeout(repill, 1200);

  // jeda animasi dekoratif saat tidak terlihat (hemat CPU/GPU)
  const pauseIO = new IntersectionObserver((ens) => ens.forEach((en) => en.target.classList.toggle("paused", !en.isIntersecting)));
  $$(".award").forEach((el) => pauseIO.observe(el));

  window.RaihanGallery = { open: openLightbox, openCert, openOrg: openSheet };
})();
