/* Peereira7 · GTA VI — datos, barra de progreso y siguiente misión */

// ====== EDITA SOLO ESTO ======
// d = misiones hechas · t = misiones totales · o:1 = no cuenta para el porcentaje (tag = etiqueta que se muestra)
// m = nombres de las misiones del grupo
const GRUPOS = [
  { n: "Prólogo", d: 1, t: 1, m: ["Prólogo"] },
  { n: "Capítulo 1", d: 24, t: 24, m: ["A pescar", "Equípate", "Atención no deseada", "Trabajo de tuberías", "La cuota del laboratorio", "Solo un rasguño", "¡Hey Arnold!", "Sueños de isla", "Feng Shui", "Volviendo a casa", "Limpia lo de Donnie", "BuckMe", "Con los pies en la tierra", "Ingresa dinero en BuckMe", "Ahorra para el futuro", "Permiso de salida", "Cielos despejados", "Construyendo una vida", "Atrapados en el pantano", "Don desaparecido", "Recalibración", "Trampa para turistas", "Hogar, dulce hogar", "Hora del alta"] },
  { n: "Capítulo 1 · opcional", d: 0, t: 2, o: 1, m: ["Consigue el ron de Shirley", "Roba la moto"] },
  { n: "Capítulo 2", d: 18, t: 18, m: ["¿Qué hay en la bolsa?", "Caza-ambulancias", "Cuida de Jason", "Cargos de una noche", "Recién mudados", "Viaje de chicas", "Moses", "Nuevo look", "¿Qué tal estoy?", "Proveedor de calmantes", "El coche de cada día", "Atrasados con los pagos", "Canasta", "El desayuno", "Descanso para el café", "Prepárate para Vice City", "Delicia de tarde", "Haciendo el check-out"] },
  { n: "Capítulo 3", d: 31, t: 31, m: ["Bienvenidos a Vice City", "A elección del camello", "Conoce a los Heder", "Procedencia dudosa", "Mami sabe lo que hace", "Inmobiliaria del sur de Leonida", "Tyrone", "Aquí, gatito gatito", "Envía dinero a Lorena", "Disco duro cifrado", "Servicio de coches", "Envía más dinero a Lorena", "Cabeza de cartel", "La hora de Boobie", "Primeras impresiones", "Pitados desprevenidos", "Tráfico de punta a punta", "Revisión de crédito", "Roba el Zorrusso para Randy", "El próximo trabajo de Raúl", "Banco Nacional Sinforosa", "Experto en seguridad", "Planeando el golpe", "Hasta la muerte", "Propiedad de la empresa", "El eslabón perdido", "Palabra de seguridad", "Bichos", "Tapiados", "Cargos ocultos", "El golpe al cártel"] },
  { n: "Capítulo 4", d: 35, t: 35, m: ["Ocean Beach", "Otra vida", "Día de piscina", "Coches de empresa", "Busca un abogado", "¡Es una cita!", "A fiesta a tope", "Trabajo pesado", "Paga la cuota de Abe", "Sesión de fotos", "Ganando músculo", "Sangre, sudor y equipo", "Cuidado", "Llama a Nate", "Inyecciones de dinero", "La hora de los aficionados", "Trabajo sucio", "Nate se pondrá en contacto", "Demasiado equipaje", "Aventuras cuidando niños", "Rata", "Pruebas frescas", "Jugada de poder", "Un juego de niños", "Cabezas de cartel", "Vigilancia estrecha", "Método de entrega", "Trabajo en equipo", "Todo incluido", "El golpe, listo", "Derribo de la VCIA", "Atando cabos sueltos", "Devuelve la llamada a Valentina", "Atardecer", "Empezando de cero"] },
  { n: "Capítulo 5", d: 10, t: 10, m: ["Más vale pájaro en mano", "Tomándose libertades", "VC Baby", "Bolsa para las sobras", "Operación Gloria Salvaje", "Enmendando a Abe", "Asuntos pendientes", "Paga la cuota de Abe", "Custodia protectora", "El final del camino"] }
];
// =============================

const $ = (id) => document.getElementById(id);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Resumen en vídeo (YouTube) ----------
// Un vídeo por parte, en orden. Cambia el id (lo que va detrás de "v=" en el enlace) si hace falta.
const PARTES = [
  { id: "-zYPcLqowHA", titulo: "GTA VI · Parte 1" },
  { id: "vsdChvM29RI", titulo: "GTA VI · Parte 2" },
  { id: "rP4I3Uywcjc", titulo: "GTA VI · Parte 3" },
  { id: "C8ug7jhxpOw", titulo: "GTA VI · Parte 4" },
  { id: "ePT774YLkNY", titulo: "GTA VI · Parte 5" }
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
// Empieza cerrado: al pulsar la nota se abre y se carga el álbum.
const SPOTIFY_ID = "1V8Qu6CwkBfYucnCWxynq8";   // álbum de esta página
const player = $("player"), toggle = $("player-toggle"), mount = $("spotify-embed"), hint = $("player-hint");
let spLoaded = false, spStarted = false;

function plainEmbed() {   // respaldo si no carga la API de Spotify: reproductor normal, se pulsa ▶
  if (mount.querySelector("iframe")) return;
  const f = document.createElement("iframe");
  f.src = "https://open.spotify.com/embed/album/" + SPOTIFY_ID + "?utm_source=generator";
  f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  f.title = "Música en Spotify";
  f.loading = "eager";
  mount.replaceChildren(f);
  hint.hidden = false;
}
function loadSpotify() {
  if (spLoaded) return;
  spLoaded = true;
  window.onSpotifyIframeApiReady = (IFrameAPI) => {
    IFrameAPI.createController(mount, { uri: "spotify:album:" + SPOTIFY_ID, width: "100%", height: 152 }, (ctrl) => {
      ctrl.addListener("ready", () => {
        try { ctrl.play(); } catch (e) {}
        // si el navegador bloquea el inicio automático, se avisa de que hay que pulsar ▶
        setTimeout(() => { if (!spStarted) hint.hidden = false; }, 3500);
      });
      ctrl.addListener("playback_update", (e) => {
        const playing = !!(e.data && !e.data.isPaused);
        if (playing) { spStarted = true; hint.hidden = true; }
        player.classList.toggle("playing", playing);
      });
    });
  };
  const s = document.createElement("script");
  s.src = "https://open.spotify.com/embed/iframe-api/v1";
  s.async = true;
  s.onerror = plainEmbed;
  document.body.appendChild(s);
  setTimeout(() => { if (!mount.querySelector("iframe")) plainEmbed(); }, 4000);
}
function setPlayer(open) {
  player.classList.toggle("min", !open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar el reproductor" : "Abrir la música");
  if (open) loadSpotify();
}
toggle.addEventListener("click", () => setPlayer(player.classList.contains("min")));
addEventListener("keydown", (e) => { if (e.key === "Escape" && !player.classList.contains("min")) { setPlayer(false); toggle.focus(); } });
