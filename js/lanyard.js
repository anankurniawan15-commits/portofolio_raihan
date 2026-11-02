/* ==========================================================================
   LANYARD ID CARD — simulasi tali (verlet) + kartu yang bisa ditarik & diayun.
   Hemat performa:
   - loop berhenti total ("tidur") saat kartu sudah diam, bangun lagi saat disentuh
   - loop berhenti saat area tidak terlihat di layar / tab disembunyikan
   - canvas hanya membersihkan area tali (dirty rect), bukan seluruh layar
   ========================================================================== */
function createLanyard({ stage, visual, card, canvas, onInteract, onTap, text, strap = "#0e1026", textColor = "rgba(236,238,255,.85)", swing = 1.05, flip = true }) {
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SEG = 14;
  const STEP = 1 / 60;
  const GRAV = 2300;
  const DAMP = 0.984;
  const ITER = 14;
  const CLIP_GAP = 14;
  const TEXT = text || "RAIHAN • PORTFOLIO • ";

  let W = 0, H = 0, dpr = 1;
  const anchor = { x: 0, y: -12 };
  let segLen = 10, ropeLen = 160;
  let cw = 232, ch = 344, cDist = 186;
  let pts = [], center = null, drag = null;
  let started = false, ticking = false, visible = false, acc = 0, last = 0, still = 0;
  let flipped = false, lastTap = 0, downInfo = null;
  let dirty = null; // area canvas yang terakhir digambar
  let font = "", spacing = 8.6, mobile = false, damp = DAMP;

  const P = (x, y, w = 1) => ({ x, y, px: x, py: y, w });

  function measure() {
    const sr = stage.getBoundingClientRect();
    const vr = visual.getBoundingClientRect();
    W = sr.width; H = sr.height;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    dirty = null;
    cw = card.offsetWidth; ch = card.offsetHeight;
    cDist = CLIP_GAP + ch / 2;
    anchor.x = vr.left - sr.left + vr.width / 2;
    anchor.y = -12;
    mobile = W < 700;
    font = `600 ${mobile ? 7.5 : 8.5}px "JetBrains Mono", monospace`;
    spacing = mobile ? 7.5 : 8.6;
    const targetClipY = (vr.top - sr.top) + (window.innerWidth <= 900 ? 30 : 34);
    ropeLen = Math.max(90, targetClipY - anchor.y);
    segLen = ropeLen / SEG;
  }

  function build(drop) {
    pts = [];
    const ang = drop ? swing : 0;
    for (let i = 0; i <= SEG; i++) {
      const d = segLen * i;
      pts.push(P(anchor.x + Math.sin(ang) * d, anchor.y + Math.cos(ang) * d - (drop ? 60 : 0), i === 0 ? 0 : i === SEG ? 0.35 : 1));
    }
    const c = pts[SEG];
    center = P(c.x + Math.sin(ang) * cDist, c.y + Math.cos(ang) * cDist, 0.18);
    if (!drop) for (let i = 0; i < 200; i++) step();
  }

  function integrate(p) {
    if (p.w === 0) return;
    const vx = (p.x - p.px) * damp, vy = (p.y - p.py) * damp;
    p.px = p.x; p.py = p.y;
    p.x += vx; p.y += vy + GRAV * STEP * STEP;
  }
  function solve(a, b, len) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
    const wsum = a.w + b.w;
    if (wsum === 0) return;
    const diff = (dist - len) / dist;
    a.x += dx * diff * (a.w / wsum); a.y += dy * diff * (a.w / wsum);
    b.x -= dx * diff * (b.w / wsum); b.y -= dy * diff * (b.w / wsum);
  }
  function step() {
    for (let i = 0; i < pts.length; i++) integrate(pts[i]);
    integrate(center);
    if (drag) { center.x = drag.tx; center.y = drag.ty; }
    for (let k = 0; k < ITER; k++) {
      pts[0].x = anchor.x; pts[0].y = anchor.y;
      for (let i = 0; i < SEG; i++) {
        const a = pts[i], b = pts[i + 1];
        const dx = b.x - a.x, dy = b.y - a.y;
        if (dx * dx + dy * dy > segLen * segLen) solve(a, b, segLen); // tali tidak mulur, boleh mengendur
      }
      solve(pts[SEG], center, cDist);
      if (drag) { center.x = drag.tx; center.y = drag.ty; }
    }
  }

  function render() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // bersihkan hanya area tali sebelumnya
    if (dirty) ctx.clearRect(dirty[0], dirty[1], dirty[2] - dirty[0], dirty[3] - dirty[1]);
    else ctx.clearRect(0, 0, W, H);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of pts) { if (p.x < x0) x0 = p.x; if (p.x > x1) x1 = p.x; if (p.y < y0) y0 = p.y; if (p.y > y1) y1 = p.y; }
    dirty = [x0 - 16, y0 - 16, x1 + 16, y1 + 16];

    ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + pts[i + 1].x) / 2, (pts[i].y + pts[i + 1].y) / 2);
    }
    ctx.lineTo(pts[SEG].x, pts[SEG].y);
    ctx.strokeStyle = "rgba(0,0,0,.45)"; ctx.lineWidth = mobile ? 17 : 19; ctx.stroke();
    ctx.strokeStyle = strap; ctx.lineWidth = mobile ? 14 : 16; ctx.stroke();

    // teks di sepanjang tali
    ctx.fillStyle = textColor; ctx.font = font;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    let dist = 24, ci = 0, travelled = 0;
    for (let i = 0; i < SEG; i++) {
      const a = pts[i], b = pts[i + 1];
      const L = Math.hypot(b.x - a.x, b.y - a.y);
      if (L < 0.001) continue;
      const cos = (b.x - a.x) / L, sin = (b.y - a.y) / L;
      while (dist <= travelled + L) {
        const t = (dist - travelled) / L;
        const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t;
        if (y > 0 && dist < ropeLen - 10) {
          ctx.setTransform(cos * dpr, sin * dpr, -sin * dpr, cos * dpr, x * dpr, y * dpr);
          ctx.fillText(TEXT[ci % TEXT.length], 0, 0);
        }
        ci++; dist += spacing;
      }
      travelled += L;
    }

    // kartu
    const clip = pts[SEG];
    const rot = -Math.atan2(center.x - clip.x, center.y - clip.y);
    const tilt = Math.max(-38, Math.min(38, (center.x - center.px) * 2.2));
    card.style.transform = `translate3d(${(clip.x - cw / 2).toFixed(1)}px, ${(clip.y + CLIP_GAP).toFixed(1)}px, 0) rotate(${rot.toFixed(4)}rad) perspective(900px) rotateY(${tilt.toFixed(2)}deg)`;
    card.style.setProperty("--shine", `${(50 + tilt * 2 + rot * 80).toFixed(1)}%`);
  }

  function loop(t) {
    if (!started || !visible || document.hidden) { ticking = false; return; }
    const dt = Math.min(0.05, (t - (last || t)) / 1000);
    last = t; acc += dt;
    let n = 0;
    while (acc >= STEP && n < 4) { step(); acc -= STEP; n++; }
    render();
    // tidur kalau sudah diam
    let motion = Math.abs(center.x - center.px) + Math.abs(center.y - center.py);
    for (let i = 1; i <= SEG; i++) motion += Math.abs(pts[i].x - pts[i].px) * 0.1;
    // ayunan kecil diredam lebih kuat supaya cepat diam
    damp = drag ? DAMP : motion < 0.35 ? 0.9 : motion < 1.2 ? 0.965 : DAMP;
    still = (!drag && motion < 0.03) ? still + 1 : 0;
    if (still > 30) { ticking = false; damp = DAMP; return; }
    requestAnimationFrame(loop);
  }
  function wake() {
    still = 0; damp = DAMP;
    if (ticking || !started || !visible || document.hidden) return;
    ticking = true; last = 0; acc = 0;
    requestAnimationFrame(loop);
  }

  // ---------- interaksi ----------
  const local = (e) => { const r = stage.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  function clampTarget(x, y) {
    const max = ropeLen + cDist + 6;
    const dx = x - anchor.x, dy = y - anchor.y, d = Math.hypot(dx, dy);
    if (d > max) { x = anchor.x + dx / d * max; y = anchor.y + dy / d * max; }
    return { x, y };
  }
  card.addEventListener("pointerdown", (e) => {
    if (!started || (e.button !== undefined && e.button !== 0)) return;
    const p = local(e);
    drag = { ox: p.x - center.x, oy: p.y - center.y, tx: center.x, ty: center.y };
    downInfo = { x: e.clientX, y: e.clientY, t: performance.now() };
    card.setPointerCapture(e.pointerId);
    card.classList.add("dragging");
    onInteract && onInteract();
    wake();
  });
  card.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const p = local(e);
    const c = clampTarget(p.x - drag.ox, p.y - drag.oy);
    drag.tx = c.x; drag.ty = c.y;
    still = 0;
  });
  const end = (e) => {
    if (!drag) return;
    drag = null;
    card.classList.remove("dragging");
    if (downInfo && e.type === "pointerup") {
      const moved = Math.hypot(e.clientX - downInfo.x, e.clientY - downInfo.y);
      if (moved < 6 && performance.now() - downInfo.t < 350) {
        const now = performance.now();
        if (flip && now - lastTap < 380) { doFlip(); lastTap = 0; }
        else { lastTap = now; center.px -= 7; onTap && onTap(); }
      }
    }
    downInfo = null;
    wake();
  };
  card.addEventListener("pointerup", end);
  card.addEventListener("pointercancel", end);
  if (flip) card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); doFlip(); } });

  function doFlip() { flipped = !flipped; card.classList.toggle("flipped", flipped); }

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) wake(); }, { threshold: 0 }).observe(stage);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) wake(); });

  let rt;
  window.addEventListener("resize", () => {
    if (!started) return;
    clearTimeout(rt);
    rt = setTimeout(() => { measure(); build(false); render(); }, 150);
  });

  card.style.transformOrigin = `50% ${-CLIP_GAP}px`;
  return {
    start() {
      measure();
      build(!reduce);
      render();
      card.style.visibility = "visible";
      started = true;
      wake();
    },
    refresh() { if (!started) return; measure(); build(false); render(); },
    nudge(f = 10) { if (center && started) { center.px -= f; center.py += f * 0.3; wake(); } },
    flip: doFlip
  };
}
window.createLanyard = createLanyard;
