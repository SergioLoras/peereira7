/* Peereira7 · GTA Saga Subathon — progreso, fondo líquido y detalles */

// ====== EDITA SOLO ESTO ======
// progreso: null = "PRÓXIMAMENTE" · 1–99 = "40%" · 100 = "✓ COMPLETADO"
// directo: true = etiqueta roja "EN DIRECTO · 92%" y resplandor detrás del logo
const JUEGOS = {
  sa: { progreso: 100, pagina: "sanandreas.html" },
  v:  { progreso: 100, pagina: "gtav.html" },
  iv: { progreso: 100, pagina: "gtaiv.html" },
  vi: { progreso: 100, pagina: "gtavi.html" }
};
// =============================

// ---------- Etiquetas de estado ----------
document.querySelectorAll(".game").forEach((fig) => {
  const p = fig.querySelector(".pill");
  const d = JUEGOS[fig.dataset.game] || {};
  const n = typeof d.progreso === "number" ? Math.min(100, Math.max(0, Math.round(d.progreso))) : null;
  if (d.directo) {
    fig.classList.add("live");
    p.classList.add("live");
    p.innerHTML = '<i class="live-dot" aria-hidden="true"></i>En directo' + (n !== null ? " · " + n + "%" : "");
  } else if (n === 100) {
    p.classList.add("done");
    p.textContent = "✓ Completado";
  } else if (n !== null && n > 0) {
    p.textContent = n + "%";
  } else {
    p.textContent = "Próximamente";
  }
});

// ---------- Imágenes que faltan: se usan respaldos ----------
function whenFailed(img, fn) {
  if (img.complete && img.naturalWidth === 0) fn();
  else img.addEventListener("error", fn, { once: true });
}
document.querySelectorAll(".game img").forEach((img) => whenFailed(img, () => img.remove()));
const char = document.getElementById("char");
const charImg = char.querySelector("img");
whenFailed(charImg, () => { charImg.src = "assets/images/hero.jpg"; char.classList.add("fb"); });

// ---------- Aviso legal ----------
const legal = document.getElementById("legal");
document.getElementById("legal-btn").addEventListener("click", () => {
  if (legal.showModal) legal.showModal(); else legal.setAttribute("open", "");
});
legal.addEventListener("click", (e) => { if (e.target === legal) legal.close(); });

// ---------- Movimiento con el ratón (una actualización por fotograma) ----------
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let mx = 0.5, my = 0.5;
if (!reduce) {
  let pending = false;
  addEventListener("pointermove", (e) => {
    mx = e.clientX / innerWidth; my = e.clientY / innerHeight;
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const r = document.documentElement.style;
      r.setProperty("--mx", ((mx - 0.5) * 2).toFixed(3));
      r.setProperty("--my", ((my - 0.5) * 2).toFixed(3));
    });
  }, { passive: true });
}

// ---------- Fondo líquido: cintas blancas que fluyen (ligero: ~30 fps y sin sombras costosas) ----------
(function () {
  const cv = document.getElementById("liquid");
  const ctx = cv.getContext("2d", { alpha: false });
  const S = 0.5;
  let W, H, t = 0, last = 0;
  const ribbons = Array.from({ length: 7 }, (_, i) => ({
    cy: 0.08 + (i / 6) * 0.84,
    ax: 0.10 + ((i * 37) % 7) / 60,
    ay: 0.14 + ((i * 53) % 9) / 45,
    w: 46 + ((i * 29) % 6) * 14,
    sp: 0.5 + ((i * 17) % 5) / 8,
    ph: i * 1.9,
    n: 6
  }));
  function resize() {
    W = cv.width = Math.ceil(innerWidth * S);
    H = cv.height = Math.ceil(innerHeight * S);
  }
  function draw(ts) {
    if (!reduce) requestAnimationFrame(draw);
    if (ts - last < 32) return;          // ~30 fps
    last = ts;
    t += 0.007;
    ctx.fillStyle = "#f1eef8";
    ctx.fillRect(0, 0, W, H);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ribbons.forEach((r) => {
      const pts = [];
      for (let k = 0; k < r.n; k++) {
        const u = k / (r.n - 1);
        pts.push([
          (u * 1.4 - 0.2) * W + Math.sin(t * r.sp * 3 + k * 1.7 + r.ph) * W * r.ax + (mx - 0.5) * W * 0.04 * (k % 2 ? 1 : -1),
          (r.cy + Math.cos(t * r.sp * 2.4 + k * 1.3 + r.ph * 1.3) * r.ay + (my - 0.5) * 0.04) * H
        ]);
      }
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < pts.length - 1; k++) {
        ctx.quadraticCurveTo(pts[k][0], pts[k][1], (pts[k][0] + pts[k + 1][0]) / 2, (pts[k][1] + pts[k + 1][1]) / 2);
      }
      ctx.lineTo(pts[r.n - 1][0], pts[r.n - 1][1]);
      ctx.strokeStyle = "rgba(120,105,185,.10)";   // sombra suave barata: trazo más ancho y muy transparente
      ctx.lineWidth = r.w * S * 1.45;
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.82)";
      ctx.lineWidth = r.w * S;
      ctx.stroke();
    });
  }
  addEventListener("resize", () => { resize(); if (reduce) draw(performance.now() + 100); });
  resize();
  requestAnimationFrame(draw);
})();

// ================= EFECTOS =================
(function () {
  if (reduce) return;
  const body = document.body;
  const COLORS = {
    sa: ["#14b36a", "#ffffff", "#ffd54a"],
    v:  ["#4f8f2f", "#9be15d", "#ffffff"],
    iv: ["#222222", "#ffffff", "#8a8aa0"],
    vi: ["#ff2a95", "#7d4dff", "#ffb347"],
    def: ["#7d4dff", "#ff2d96", "#ffffff"]
  };

  // Brillo que sigue al ratón
  const glow = document.createElement("div");
  glow.className = "glow";
  body.appendChild(glow);
  let gp = false, gx = 0, gy = 0;
  addEventListener("pointermove", (e) => {
    gx = e.clientX; gy = e.clientY;
    if (gp) return;
    gp = true;
    requestAnimationFrame(() => {
      gp = false;
      glow.classList.add("on");
      glow.style.setProperty("--gx", gx + "px");
      glow.style.setProperty("--gy", gy + "px");
    });
  }, { passive: true });

  // Polvo brillante que sube por la pantalla
  for (let i = 0; i < 12; i++) {
    const d = document.createElement("span");
    const s = 3 + Math.random() * 7;
    d.className = "dust";
    d.style.cssText = "left:" + (Math.random() * 100).toFixed(1) + "%;width:" + s.toFixed(1) + "px;height:" + s.toFixed(1) +
      "px;--dx:" + (Math.random() * 120 - 60).toFixed(0) + "px;animation-duration:" + (9 + Math.random() * 12).toFixed(1) +
      "s;animation-delay:-" + (Math.random() * 20).toFixed(1) + "s";
    body.appendChild(d);
  }

  // Confeti
  function burst(x, y, cols, n) {
    n = n || 18;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i");
      const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 120, sz = 6 + Math.random() * 7;
      p.className = "confetti";
      p.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + sz.toFixed(1) + "px;height:" + (sz * (Math.random() > 0.5 ? 1 : 0.45)).toFixed(1) +
        "px;background:" + cols[i % cols.length];
      body.appendChild(p);
      const dx = Math.cos(a) * v, dy = Math.sin(a) * v - 40;
      p.animate([
        { transform: "translate(-50%,-50%) rotate(0deg)", opacity: 1 },
        { transform: "translate(calc(-50% + " + dx + "px),calc(-50% + " + (dy + 90) + "px)) rotate(" + (Math.random() * 540 - 270) + "deg)", opacity: 0 }
      ], { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.15,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  // Inclinación 3D, confeti al pulsar y destellos en el juego completado
  document.querySelectorAll(".game").forEach((fig) => {
    fig.addEventListener("pointermove", (e) => {
      const r = fig.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 2 - 1;
      const py = ((e.clientY - r.top) / r.height) * 2 - 1;
      fig.style.setProperty("--rx", (px * 14).toFixed(1));
      fig.style.setProperty("--ry", (-py * 14).toFixed(1));
    });
    fig.addEventListener("pointerleave", () => {
      fig.style.setProperty("--rx", 0);
      fig.style.setProperty("--ry", 0);
    });
    fig.addEventListener("click", (e) => burst(e.clientX, e.clientY, COLORS[fig.dataset.game] || COLORS.def));

    if (fig.querySelector(".pill.done")) {
      for (let i = 0; i < 6; i++) {
        const s = document.createElement("span");
        s.className = "spark2";
        s.innerHTML = '<svg viewBox="0 0 24 24"><use href="#star"/></svg>';
        s.style.cssText = "left:" + (Math.random() * 110 - 5).toFixed(0) + "%;top:" + (Math.random() * 120 - 10).toFixed(0) +
          "%;--sz:" + (12 + Math.random() * 12).toFixed(0) + "px;animation-delay:" + (Math.random() * 2.5).toFixed(1) + "s";
        fig.appendChild(s);
      }
    }
  });

  // Explosión de celebración al entrar (juego completado)
  const donePill = document.querySelector(".pill.done");
  if (donePill) setTimeout(() => {
    const r = donePill.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, COLORS.sa, 26);
  }, 1500);

  // Título "SUBATHON GTA": las letras ondean
  const season = document.querySelector(".season");
  if (season) {
    const t = season.textContent;
    season.textContent = "";
    season.setAttribute("aria-label", t);
    [...t].forEach((ch, i) => {
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.setProperty("--i", i);
      s.setAttribute("aria-hidden", "true");
      season.appendChild(s);
    });
  }
})();


// ---------- Navegación: los juegos con página propia se abren al pulsar su logo ----------
document.querySelectorAll(".game").forEach((fig) => {
  const d = JUEGOS[fig.dataset.game] || {};
  if (!d.pagina) return;
  const alt = (fig.querySelector("img") || {}).alt || "Juego";
  fig.setAttribute("role", "link");
  fig.setAttribute("tabindex", "0");
  fig.setAttribute("aria-label", alt + ": ver misiones");
  const go = () => {
    document.body.classList.add("leaving");
    setTimeout(() => { location.href = d.pagina; }, reduce ? 0 : 380);
  };
  fig.addEventListener("click", go);
  fig.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); }
  });
});
