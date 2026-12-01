/* Peereira7 · San Andreas — datos, barra de progreso y fondo líquido */

// ====== EDITA SOLO ESTO ======
// d = misiones hechas · t = misiones totales · o:1 = opcional (no cuenta para el porcentaje)
// m = nombres de las misiones del grupo
const GRUPOS = [
  { n: "Los Santos · Inicio", d: 4, t: 4, m: ["Al principio", "Big Smoke", "Sweet y Kendl", "Ryder"] },
  { n: "Los Santos · Sweet", d: 6, t: 6, m: ["Marcando territorio", "Limpiando el barrio", "Comida para llevar", "Nueve milímetros y AK's", "Tiroteo desde el coche", "La chica de Sweet"] },
  { n: "Los Santos · Cesar", d: 1, t: 1, m: ["Cesar Vialpando"] },
  { n: "Los Santos · Big Smoke", d: 4, t: 4, m: ["OG Loc", "El corredor", "El lado equivocado de las vías", "Esto son negocios"] },
  { n: "Los Santos · Ryder", d: 3, t: 3, m: ["Allanamiento de morada", "Catalizador", "Robando al Tío Sam"] },
  { n: "Los Santos · Cesar (2)", d: 1, t: 1, m: ["Altas apuestas, coche bajo"] },
  { n: "Los Santos · OG Loc", d: 4, t: 4, m: ["La vida en una playa", "Las rimas de Madd Dogg", "Problemas de representación", "Fiesta en casa"] },
  { n: "Los Santos · C.R.A.S.H.", d: 2, t: 2, m: ["Deseo ardiente", "Importaciones Gray"] },
  { n: "Los Santos · Sweet (2)", d: 4, t: 4, m: ["Doberman", "Los Sepulcros", "Reuniendo a las familias", "El Sable Verde"] },
  { n: "Campo · Catalina, Truth y C.R.A.S.H.", d: 14, t: 14, m: ["Tierras baldías", "Primera cita", "Comandante del camión cisterna", "Cosecha de cadáveres", "Rey en el exilio", "Primera base", "La tienda de licores", "Cortejando", "Contra todo pronóstico", "Hecho en el cielo", "El banco del pueblo", "Wu Zi Mu", "Adiós, mi amor...", "¿Vas a San Fierro?"] },
  { n: "San Fierro · CJ y C.R.A.S.H.", d: 3, t: 3, m: ["Lleva flores en el pelo", "555 We Tip", "Deconstrucción"] },
  { n: "San Fierro · Zero", d: 3, t: 3, o: 1, m: ["Ataque aéreo", "Líneas de suministro...", "El ejército de nuevo modelo"] },
  { n: "San Fierro · Autoescuela", d: 1, t: 1, o: 1, m: ["Vuelta al colegio"] },
  { n: "San Fierro · Cesar y Loco Syndicate", d: 4, t: 4, m: ["Oportunidad fotográfica", "Jizzy", "T-Bone Mendez", "Mike Toreno"] },
  { n: "San Fierro · Woozie", d: 5, t: 5, m: ["Los Mountain Cloud", "Ran Fa Li", "El refugio", "Asalto anfibio", "El asunto de Da Nang"] },
  { n: "San Fierro · Loco Syndicate, C.R.A.S.H. y Triadas", d: 6, t: 6, m: ["Outrider", "El rastro del caracol", "Asesino de sangre fría", "Muelle 69", "El último vuelo de Toreno", "Yay Ka-Boom-Boom"] },
  { n: "San Fierro · Wang Cars", d: 4, t: 4, o: 1, m: ["Apuntando al blanco", "Prueba de conducción", "Vía rápida en aduanas", "Heridas punzantes"] },
  { n: "Desierto · Mystery, Toreno y Truth", d: 9, t: 9, m: ["Monstruo", "Secuestro aéreo", "Interdicción", "Verdant Meadows", "Aprendiendo a volar", "N.O.E.", "Polizón", "Proyecto negro", "Baba verde"] },
  { n: "Las Venturas · Woozie y Truth", d: 4, t: 4, m: ["Ketchup de guardabarros", "Situación explosiva", "Se acabó lo que se daba", "Don Peyote"] },
  { n: "Las Venturas · Preparativos del atraco", d: 5, t: 5, o: 1, m: ["Espionaje arquitectónico", "La llave de su corazón", "La presa y las explosiones", "Ruedas de policía", "¡Arriba, arriba y lejos!"] },
  { n: "Las Venturas · Ken, Woozie, Madd Dogg y Salvatore", d: 8, t: 8, m: ["Cuidados intensivos", "El negocio de la carne", "Como pez en un barril", "Madd Dogg", "Caída libre", "Malversación", "Duelo al mediodía", "El bistró de Saint Mark"] },
  { n: "Las Venturas · Atraco al casino", d: 1, t: 1, o: 1, m: ["Rompiendo la banca de Caligula's"] },
  { n: "Las Venturas · Woozie (2)", d: 1, t: 1, m: ["Una casa en las colinas"] },
  { n: "Vuelta a Los Santos", d: 8, t: 8, m: ["Pájaro vertical", "El regreso a casa", "Negocio sangriento", "Paliza a B Dup", "Grove por vida", "Disturbios", "Los Desperados", "El final del camino"] }
];
// =============================

const $ = (id) => document.getElementById(id);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Resumen en vídeo (YouTube) ----------
// Un vídeo por parte, en orden. Cambia el id (lo que va detrás de "v=" en el enlace) si hace falta.
const PARTES = [
  { id: "WWJWQximkzA", titulo: "Parte 1 · PEEREIRA JUEGA GTA SAN ANDREAS por PRIMERA VEZ" },
  { id: "svBcXc2pC-U", titulo: "Parte 2 · TUVE una CITA CON MI NOVIA" },
  { id: "U07E7jzHlMA", titulo: "Parte 3 · Me METÍ en el NEGOCIO más TURBIO" },
  { id: "MGbaAqFi_yA", titulo: "Parte 4 · PERDÍ TODO en el CASINO" },
  { id: "eq2yajhahJE", titulo: "Parte 5 · ME PASÉ el GTA SAN ANDREAS" }
];
(function () {
  const tabs = document.getElementById("tabs"), box = document.getElementById("video");
  const btns = PARTES.map((p, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "tab"; b.id = "tab-" + i;
    b.setAttribute("role", "tab");
    b.textContent = "Parte " + (i + 1);
    b.addEventListener("click", () => select(i, true));
    b.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        select((i + (e.key === "ArrowRight" ? 1 : PARTES.length - 1)) % PARTES.length, true);
      }
    });
    tabs.appendChild(b);
    return b;
  });
  const PLAY = '<svg viewBox="0 0 68 48" aria-hidden="true"><rect width="68" height="48" rx="13" fill="#ff0033"/><path d="M27 14v20l18-10z" fill="#fff"/></svg>';

  function poster(i) {
    const id = PARTES[i].id;
    const wrap = document.createElement("div");
    wrap.className = "yt";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "yt-poster";
    btn.setAttribute("aria-label", "Reproducir: " + PARTES[i].titulo);

    const img = document.createElement("img");
    img.alt = "";
    img.decoding = "async";
    const hq = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
    img.onload = () => { if (img.naturalWidth <= 120 && !img.dataset.fb) { img.dataset.fb = "1"; img.src = hq; } };
    img.onerror = () => { if (!img.dataset.fb) { img.dataset.fb = "1"; img.src = hq; } else img.remove(); };
    img.src = "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg";

    const play = document.createElement("span");
    play.className = "yt-play";
    play.innerHTML = PLAY;
    btn.append(img, play);
    btn.addEventListener("click", () => start(i));

    const link = document.createElement("a");
    link.className = "yt-link";
    link.href = "https://www.youtube.com/watch?v=" + id;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Ver en YouTube";

    wrap.append(btn, link);
    return wrap;
  }

  function start(i) {
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + PARTES[i].id + "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
    f.title = PARTES[i].titulo;
    f.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    box.replaceChildren(f);
  }

  function select(i, focus) {
    btns.forEach((b, k) => { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    if (focus) btns[i].focus();
    box.setAttribute("aria-labelledby", "tab-" + i);
    box.replaceChildren(poster(i));
  }
  select(0, false);
})();

// ---------- Cuentas ----------
const req = GRUPOS.filter((g) => !g.o).reduce((a, g) => a + g.t, 0);
const done = GRUPOS.filter((g) => !g.o).reduce((a, g) => a + g.d, 0);
const pct = req ? Math.round((done / req) * 100) : 0;
$("total").textContent = req;
$("req").textContent = req;
$("done").textContent = done;

// ---------- Lista de misiones (grupos cerrados al abrir; se despliegan al pulsar) ----------
const grid = $("grid");
GRUPOS.forEach((g, i) => {
  const det = document.createElement("details");
  det.className = "grp";
  det.open = false;
  det.style.setProperty("--i", i);

  const sum = document.createElement("summary");
  sum.innerHTML = '<span class="arr">▾</span><span class="name"></span>' +
    (g.o ? '<span class="opt">Opcional</span>' : "") + '<span class="n"></span>';
  sum.querySelector(".name").textContent = g.n;
  sum.querySelector(".n").textContent = g.d + "/" + g.t;
  det.appendChild(sum);

  const list = document.createElement("div");
  list.className = "mlist";
  for (let k = 0; k < g.t; k++) {
    const row = document.createElement("div");
    row.className = "mrow" + (k < g.d ? " ok" : "");
    const box = document.createElement("span");
    box.className = "box";
    box.innerHTML = k < g.d ? '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.4 6.3l2.3 2.3 4.9-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' : "";
    const nm = document.createElement("span");
    nm.className = "mname";
    nm.textContent = (g.m && g.m[k]) || "Misión " + (k + 1);
    row.appendChild(box);
    row.appendChild(nm);
    list.appendChild(row);
  }
  det.appendChild(list);
  grid.appendChild(det);
});

// ---------- Porcentaje y barra con segmentos ----------
const bar = $("bar");
bar.setAttribute("aria-valuenow", pct);
const segs = [...bar.querySelectorAll(".seg b")];
function paintBar(p) {
  segs.forEach((b, k) => {
    const w = Math.min(1, Math.max(0, (p - k * 25) / 25)) * 100;
    b.style.setProperty("--w", w + "%");
    b.style.transitionDelay = k * 0.22 + "s";
    b.style.width = w + "%";
  });
}
if (reduce) { $("pct").textContent = pct; paintBar(pct); }
else {
  setTimeout(() => paintBar(pct), 600);
  const t0 = performance.now() + 500, dur = 1700;
  const tick = (t) => {
    const p = Math.min(Math.max((t - t0) / dur, 0), 1);
    $("pct").textContent = Math.round(pct * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ---------- Confeti cuando está al 100 % ----------
function burst(x, y, cols, n) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i");
    const a = Math.random() * Math.PI * 2, v = 70 + Math.random() * 150, sz = 6 + Math.random() * 7;
    p.className = "confetti";
    p.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + sz.toFixed(1) + "px;height:" + (sz * (Math.random() > 0.5 ? 1 : 0.45)).toFixed(1) + "px;background:" + cols[i % cols.length];
    document.body.appendChild(p);
    const dx = Math.cos(a) * v, dy = Math.sin(a) * v - 50;
    p.animate([
      { transform: "translate(-50%,-50%) rotate(0deg)", opacity: 1 },
      { transform: "translate(calc(-50% + " + dx + "px),calc(-50% + " + (dy + 100) + "px)) rotate(" + (Math.random() * 540 - 270) + "deg)", opacity: 0 }
    ], { duration: 1000 + Math.random() * 600, easing: "cubic-bezier(.15,.7,.3,1)" }).onfinish = () => p.remove();
  }
}
if (!reduce && pct >= 100) {
  setTimeout(() => {
    const r = document.querySelector(".percent").getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, ["#0b8f5b", "#18ad70", "#ffffff", "#ffd54a"], 34);
  }, 2000);
}

// ---------- Fondo: se mueve un poco con el ratón (un solo bucle ligero) ----------
if (!reduce && matchMedia("(hover: hover)").matches) {
  const art = document.querySelector(".art");
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => {
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
    art.style.transform = "translate3d(" + (cx * -12).toFixed(2) + "px," + (cy * -8).toFixed(2) + "px,0) scale(1.05)";
    raf = (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) ? requestAnimationFrame(loop) : 0;
  };
  addEventListener("pointermove", (e) => {
    tx = (e.clientX / innerWidth) * 2 - 1;
    ty = (e.clientY / innerHeight) * 2 - 1;
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
}

// ---------- Música: reproductor oficial de Spotify (abajo a la derecha) ----------
// Empieza cerrado: al pulsar la nota se abre y se carga la canción.
const SPOTIFY_TRACK = "724X0Tdkai2En19Vi1HGUH";   // canción de esta página
const player = $("player"), toggle = $("player-toggle"), mount = $("spotify-embed");
let spLoaded = false;

function plainEmbed() {   // respaldo si no carga la API de Spotify
  if (mount.querySelector("iframe")) return;
  const f = document.createElement("iframe");
  f.src = "https://open.spotify.com/embed/track/" + SPOTIFY_TRACK + "?utm_source=generator";
  f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  f.title = "Canción en Spotify";
  mount.replaceChildren(f);
}
function loadSpotify() {
  if (spLoaded) return;
  spLoaded = true;
  window.onSpotifyIframeApiReady = (IFrameAPI) => {
    IFrameAPI.createController(mount, { uri: "spotify:track:" + SPOTIFY_TRACK, width: "100%", height: 80 }, (ctrl) => {
      ctrl.addListener("ready", () => { try { ctrl.play(); } catch (e) {} });
      ctrl.addListener("playback_update", (e) => {
        player.classList.toggle("playing", !!(e.data && !e.data.isPaused));
      });
    });
  };
  const s = document.createElement("script");
  s.src = "https://open.spotify.com/embed/iframe-api/v1";
  s.async = true;
  s.onerror = plainEmbed;
  document.body.appendChild(s);
  setTimeout(() => { if (!document.querySelector("#player iframe")) plainEmbed(); }, 4000);
}
function setPlayer(open) {
  player.classList.toggle("min", !open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar el reproductor" : "Abrir la música");
  if (open) loadSpotify();
}
toggle.addEventListener("click", () => setPlayer(player.classList.contains("min")));
addEventListener("keydown", (e) => { if (e.key === "Escape" && !player.classList.contains("min")) { setPlayer(false); toggle.focus(); } });
