/* ==========================================================================
   EXTRAS — Tabel rekap kegiatan, Frame (iframe CV & peta), dan Tautan.
   ========================================================================== */
(function () {
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = window.I18N ? window.I18N.t : (k) => k;
  const catLabel = (c) => t("cat." + c);
  const photos = (key) => (D.gallery[key] ? D.gallery[key].photos.length : 0);

  /* ======================= TABEL REKAP ======================= */
  const CAT_ORDER = ["Organisasi", "Kepanitiaan", "Lomba", "Pelatihan", "Seminar", "Komunitas", "Project", "Akademik"];
  const cats = CAT_ORDER.filter((c) => D.recap.some((r) => r.cat === c));
  const sel = $("#tblCat"), search = $("#tblSearch"), body = $("#recapBody"), foot = $("#tblFoot"), empty = $("#tblEmpty");
  sel.innerHTML = `<option value="">${t("recap.allCats", { n: D.recap.length })}</option>` +
    cats.map((c) => `<option value="${esc(c)}">${esc(catLabel(c))} (${D.recap.filter((r) => r.cat === c).length})</option>`).join("");

  let sortKey = "sort", sortDir = -1; // default: terbaru di atas
  const norm = (s) => String(s || "").toLowerCase();

  function evidence(r) {
    const out = [];
    if (r.cert) out.push(`<button class="ev ev-cert" type="button" data-cert-id="${esc(r.cert)}">${icon("award")}${t("common.cert")}</button>`);
    if (r.gallery && photos(r.gallery)) out.push(`<button class="ev ev-photo" type="button" data-gallery="${esc(r.gallery)}">${icon("camera")}${t("common.photos", { n: photos(r.gallery) })}</button>`);
    if (r.project) out.push(`<a class="ev ev-proj" href="#/project/${esc(r.project)}">${icon("arrowUpRight")}${t("recap.detail")}</a>`);
    return `<span class="ev-wrap">${out.length ? out.join("") : `<span class="ev-none">—</span>`}</span>`;
  }
  function render() {
    const q = norm(search.value.trim()), cat = sel.value;
    let rows = D.recap.filter((r) => (!cat || r.cat === cat) &&
      (!q || [r.title, r.org, r.role, catLabel(r.cat), r.period].some((v) => norm(v).includes(q))));
    rows = rows.slice().sort((a, b) => {
      const val = (r) => norm(sortKey === "cat" ? catLabel(r.cat) : r[sortKey]);
      const x = val(a), y = val(b);
      return (x < y ? -1 : x > y ? 1 : 0) * sortDir || norm(a.title).localeCompare(norm(b.title));
    });
    body.innerHTML = rows.map((r, i) => `
      <tr style="--d:${Math.min(i, 12) * 25}ms">
        <td class="col-no" data-label="${t("recap.no")}">${i + 1}</td>
        <td data-label="${t("recap.activity")}"><b>${esc(r.title)}</b><span class="t-org">${esc(r.org)}</span></td>
        <td data-label="${t("recap.role")}">${esc(r.role)}</td>
        <td data-label="${t("recap.cat")}"><span class="cat-pill cat-${esc(norm(r.cat))}">${esc(catLabel(r.cat))}</span></td>
        <td data-label="${t("recap.period")}" class="t-period">${esc(r.period)}</td>
        <td data-label="${t("recap.proof")}" class="t-ev">${evidence(r)}</td>
      </tr>`).join("");
    empty.hidden = rows.length > 0;
    const certs = rows.filter((r) => r.cert).length, ph = rows.reduce((n, r) => n + (r.gallery ? photos(r.gallery) : 0), 0);
    foot.innerHTML = `<span>${t("recap.showing", { n: rows.length, total: D.recap.length })}</span><span>${icon("award")}${t("recap.certs", { n: certs })}</span><span>${icon("camera")}${t("recap.photos", { n: ph })}</span>`;
    $$("#recapTable th button").forEach((b) => {
      const on = b.dataset.sort === sortKey;
      b.closest("th").setAttribute("aria-sort", on ? (sortDir > 0 ? "ascending" : "descending") : "none");
      b.classList.toggle("on", on); b.classList.toggle("desc", on && sortDir < 0);
    });
  }
  $("#recapTable thead").addEventListener("click", (e) => {
    const b = e.target.closest("[data-sort]"); if (!b) return;
    const k = b.dataset.sort;
    if (k === sortKey) sortDir *= -1; else { sortKey = k; sortDir = k === "sort" ? -1 : 1; }
    render();
  });
  let qT; search.addEventListener("input", () => { clearTimeout(qT); qT = setTimeout(render, 120); });
  sel.addEventListener("change", render);
  $$("#recapTable th button").forEach((b) => b.insertAdjacentHTML("beforeend", `<i class="sort-ico" aria-hidden="true"></i>`));
  render();

  /* ======================= FRAME ======================= */
  const tabs = $("#frameTabs"), view = $("#frameView"), urlText = $("#frameUrl"), openA = $("#frameOpen"), fnote = $("#frameNote");
  const hasPdfViewer = navigator.pdfViewerEnabled !== false && !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const frames = D.frames.filter((f) => f.type !== "pdf" || D.profile.cv);
  tabs.innerHTML = frames.map((f, i) => `<button class="b-tab${i === 0 ? " on" : ""}" role="tab" aria-selected="${i === 0}" type="button" data-frame="${f.key}">${icon(f.icon)}<span>${esc(f.label)}</span></button>`).join("");
  openA.innerHTML = `${icon("arrowUpRight")}<span>${t("common.newTab")}</span>`;
  const loaded = {};
  function showFrame(key) {
    const f = frames.find((x) => x.key === key); if (!f) return;
    $$(".b-tab", tabs).forEach((b) => { const on = b.dataset.frame === key; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    const src = f.type === "pdf" ? `${D.profile.cv}#view=FitH` : f.url;
    const openUrl = f.open || (f.type === "pdf" ? D.profile.cv : f.url);
    urlText.textContent = f.type === "pdf" ? `${location.host || "portofolio"}/${D.profile.cv}` : openUrl.replace(/^https?:\/\//, "").split("?")[0] + "…";
    openA.href = openUrl;
    fnote.textContent = f.note;
    $$(".frame-pane", view).forEach((p) => (p.hidden = p.dataset.frame !== key));
    if (loaded[key]) return;
    loaded[key] = true;
    const pane = document.createElement("div");
    pane.className = "frame-pane"; pane.dataset.frame = key;
    if (f.type === "pdf" && !hasPdfViewer) {
      pane.innerHTML = `<div class="frame-fallback">${icon("file")}<b>${t("frames.noPdf")}</b><span>${t("frames.noPdfHint")}</span><a class="btn btn-primary" href="${esc(D.profile.cv)}" target="_blank" rel="noopener">${icon("eye")}${t("frames.openCv")}</a></div>`;
    } else {
      pane.innerHTML = `<div class="frame-loading"><span class="spin"></span>${t("frames.loading")}</div>
        <iframe src="${esc(src)}" title="${esc(f.label)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" ${f.type === "map" ? 'allowfullscreen' : ""}></iframe>`;
      $("iframe", pane).addEventListener("load", () => pane.classList.add("ready"));
      // cadangan kalau frame tidak bisa dimuat (jaringan lambat / diblokir)
      setTimeout(() => {
        if (pane.classList.contains("ready")) return;
        pane.insertAdjacentHTML("beforeend", `<div class="frame-fallback soft">${icon(f.icon)}<b>${t("frames.fail")}</b><span>${t("frames.failHint")}</span><a class="btn btn-primary" href="${esc(f.open || src)}" target="_blank" rel="noopener">${icon("arrowUpRight")}${t("common.newTab")}</a></div>`);
      }, 9000);
    }
    view.appendChild(pane);
  }
  tabs.addEventListener("click", (e) => { const b = e.target.closest("[data-frame]"); if (b) showFrame(b.dataset.frame); });
  // frame baru dimuat saat section-nya hampir terlihat (hemat bandwidth)
  if (frames.length) {
    new IntersectionObserver(([en], ob) => { if (en.isIntersecting) { ob.disconnect(); showFrame(frames[0].key); } }, { rootMargin: "300px 0px" }).observe(view);
  }

  /* ======================= TAUTAN ======================= */
  const host = (u) => u.startsWith("mailto:") ? "email" : u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  $("#linkGroups").innerHTML = D.linkGroups.map((g) => `
    <section class="link-group reveal" aria-label="${esc(g.title)}">
      <h3>${icon(g.icon)}${esc(g.title)}</h3>
      <ul>
        ${g.items.map((l) => `
          <li><a class="link-card spot" href="${esc(l.url)}" ${l.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'}>
            <span class="lc-ico">${icon(l.icon)}</span>
            <span class="lc-txt"><b>${esc(l.label)}</b><small>${esc(l.desc)}</small><em>${esc(host(l.url))}</em></span>
            <span class="lc-go">${icon("arrowUpRight")}</span>
          </a></li>`).join("")}
      </ul>
    </section>`).join("");
})();
