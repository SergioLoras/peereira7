/* Peereira7 · GTA IV — datos, barra de progreso y siguiente misión */

// ====== EDITA SOLO ESTO ======
// d = misiones hechas · t = misiones totales · o:1 = no cuenta para el porcentaje (tag = etiqueta que se muestra)
// m = nombres de las misiones del grupo
const GRUPOS = [
  { n: "Broker/Dukes · Roman, Michelle y Jacob", d: 8, t: 8, m: ["Los primos Bellic", "Tú decides", "Tres son multitud", "Primera cita", "Desangrado", "Carrera fácil", "Calor jamaicano", "Selva de asfalto"] },
  { n: "Broker/Dukes · Vlad, Roman y Faustin", d: 10, t: 10, m: ["Un toro en una cacharrería", "Dejado en la estacada", "Fuga limpia", "Iván, el no tan terrible", "El tío Vlad", "Crimen y castigo", "¿Tienes protección?", "Destino final", "Sin amor perdido", "Listo para estallar"] },
  { n: "Broker/Dukes · Jacob, Roman, Brucie y Dimitri", d: 6, t: 6, m: ["Sombra", "Conectándose", "Buscar y eliminar", "Tan fácil como parece", "El maestro y el cóctel molotov", "Revolución rusa"] },
  { n: "Bohan · Roman, Brucie, Manny y Elizabeta", d: 7, t: 7, m: ["La tristeza de Roman", "Fuera del armario", "El número uno", "La escuela de la calle", "Barrendero de la calle", "La suerte de los irlandeses", "Tapadera al descubierto"] },
  { n: "Algonquin · Francis, Manny y Elizabeta", d: 7, t: 7, m: ["Llamar y cobrar", "La conexión puertorriqueña", "La tormenta de nieve", "Ten corazón", "Entrevista final", "Noches en Holland", "Señuelo"] },
  { n: "Algonquin · Patrick y Gerald", d: 5, t: 5, m: ["Guardando rencor", "No desperdicies, no anudes", "Trébol de tres hojas", "Los hechos valen más que las palabras", "Necesito tu ropa, tus botas y tu moto"] },
  { n: "Alderney · Derrick y Ray (1)", d: 6, t: 6, m: ["Paliza", "Una larga caída", "Cuidando niños", "Túnel de la muerte", "Recogiendo la basura", "Colapso"] },
  { n: "Alderney · Derrick, Francis, Patrick, Gerald y Ray", d: 8, t: 8, m: ["Hermanos de sangre", "El enterrador", "Me la llevo", "Pieza de museo", "Sin salida en el metro", "Salida tardía", "Rescate", "Se queda conmigo"] },
  { n: "Alderney · Phil Bell y Jimmy Pegorino", d: 6, t: 6, m: ["Trapicheo con camión", "El orgullo de Pegorino", "Venganza", "Coger la ola", "Allanamiento", "Vivir y morir en Alderney"] },
  { n: "Playboy X", d: 3, t: 3, m: ["Deconstrucción para principiantes", "Sesión de fotos", "La jugada de Holland"] },
  { n: "Dwayne Forge", d: 2, t: 2, m: ["El jinete rudo", "Desnudar para matar"] },
  { n: "Mallorie y United Liberty Paper", d: 5, t: 5, m: ["Negociación hostil", "Lo malo es lo correcto", "Retrato de un asesino", "Evacuación", "El rastro del papel"] },
  { n: "Ray Boccino", d: 1, t: 1, m: ["Fin de semana en casa de Florian"] },
  { n: "Búsqueda de Darko", d: 9, t: 9, m: ["Odiando a los que odian", "La huelga sindical", "Boyas a la vista", "Los diamantes son los mejores amigos de una chica", "El séquito", "Cena fuera", "Liquidar los activos", "Electroencefalograma plano", "Control de plagas"] },
  { n: "Final", d: 2, t: 2, m: ["Esa persona especial", "Una última cosa"] },
  { n: "Final · Deal", d: 3, t: 3, m: ["El precio justo", "El señor y la señora Bellic", "La tragedia del vengador"] },
  { n: "Final · Revenge", d: 0, t: 3, o: 1, tag: "Alternativo", m: ["Un plato que se sirve frío", "El señor y la señora Bellic", "Fuera de servicio"] }
];
// =============================

const $ = (id) => document.getElementById(id);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Resumen en vídeo (YouTube) ----------
// Un vídeo por parte, en orden. Cambia el id (lo que va detrás de "v=" en el enlace) si hace falta.
const PARTES = [
  { id: "QW_CW4NIWAc", titulo: "GTA IV · Parte 1" },
  { id: "106U5pMncqs", titulo: "GTA IV · Parte 2" },
  { id: "J-2JfzFNjfM", titulo: "GTA IV · Parte 3" }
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

// ---------- Siguiente misión ----------
const pend = GRUPOS.find((g) => !g.o && g.d < g.t);
if (pend && pend.m && pend.m[pend.d]) {
  $("next-name").textContent = pend.m[pend.d];
  $("next").hidden = false;
}

// ---------- Lista de misiones (grupos cerrados al abrir; se despliegan al pulsar) ----------
const grid = $("grid");
GRUPOS.forEach((g, i) => {
  const det = document.createElement("details");
  det.className = "grp";
  det.style.setProperty("--i", i);

  const sum = document.createElement("summary");
  sum.innerHTML = '<span class="arr">▾</span><span class="name"></span>' +
    (g.o ? '<span class="opt"></span>' : "") + '<span class="n"></span>';
  sum.querySelector(".name").textContent = g.n;
  if (g.o) sum.querySelector(".opt").textContent = g.tag || "Opcional";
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
    const v = Math.round(pct * (1 - Math.pow(1 - p, 3)));
    if (String(v) !== $("pct").textContent) $("pct").textContent = v;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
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
const SPOTIFY_TRACK = "4VWmybjnJ0Oh0PEkNaH2f8";   // canción de esta página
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
        if (e.data && e.data.duration) $("player-bar").style.width = Math.min(100, (e.data.position / e.data.duration) * 100) + "%";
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
