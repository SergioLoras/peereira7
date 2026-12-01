// ====== EDITA SOLO ESTO ======
const CONFIG = {
  tituloCancion: "Escucha la canción", // Pon aquí el nombre de la canción
  // Seguidores por plataforma (números). Actualízalos cuando quieras.
  seguidores: {
    twitch:    1900000,  // 1,9M
    youtube:   853000,   // 853K
    tiktok:    1200000,  // 1,2M
    instagram: 376000    // 376K
  },
  // Subathon: fecha y hora de inicio (hora de España). Cambia la hora si hace falta.
  subathonInicio: "2026-11-04T20:00:00+01:00",
  spotifyOyentes: 806000, // oyentes mensuales (no suma al total)
  links: {
    twitch:    "https://www.twitch.tv/peereira7",
    youtube:   "https://www.youtube.com/channel/UCOBtOqxsioUI-fFykO2I4BQ",
    tiktok:    "https://www.tiktok.com/@peereira7",
    instagram: "https://www.instagram.com/peereira7/",
    spotify:   "https://open.spotify.com/intl-es/artist/1PYrFqv06YjSh6G170C0uz", // perfil
    kick:      "https://kick.com/peereira7",
    cancion:   "https://open.spotify.com/intl-es/track/13DIKGeh9SBpYBRIBZOs6m"    // la nube
  }
};
// =============================

const $ = (id) => document.getElementById(id);
const L = CONFIG.links;
const fmt = (n) => n >= 1e6
  ? (n / 1e6).toFixed(1).replace(".", ",").replace(",0", "") + "M"
  : Math.round(n / 1e3) + "K";

$("year").textContent = new Date().getFullYear();
$("song-title").textContent = CONFIG.tituloCancion;

["twitch", "youtube", "tiktok", "instagram", "spotify"].forEach((k) => {
  $("soc-" + k).href = L[k];
});
$("spotify-link").href = L.cancion;

// Contadores por plataforma
Object.entries(CONFIG.seguidores).forEach(([k, n]) => { $("count-" + k).textContent = fmt(n); });
$("count-spotify").textContent = fmt(CONFIG.spotifyOyentes) + " oyentes";

// Total (suma) con animación de cuenta
const total = Object.values(CONFIG.seguidores).reduce((a, b) => a + b, 0);
const totalEl = $("total");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  totalEl.textContent = fmt(total);
} else {
  const t0 = performance.now(), dur = 1600;
  const tick = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    const txt = fmt(total * (1 - Math.pow(1 - p, 3)));
    if (txt !== totalEl.textContent) totalEl.textContent = txt;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Directo: aparece "EN DIRECTO" + el botón de Twitch (arriba a la derecha) desde la hora de inicio
$("live-twitch").href = L.twitch;
const start = new Date(CONFIG.subathonInicio).getTime();
function checkLive() {
  if (Date.now() >= start) { $("live-links").hidden = false; return true; }
  return false;
}
if (!checkLive()) {
  const timer = setInterval(() => { if (checkLive()) clearInterval(timer); }, 1000);
}

// Gangathon: el brillo recorre solo las letras (usa el propio PNG como máscara)
const gangImg = document.querySelector(".gang-img");
const gangShine = document.querySelector(".gang-shine");
function setShineMask() {
  const m = 'url("' + (gangImg.currentSrc || gangImg.src) + '")';
  gangShine.style.webkitMaskImage = m;
  gangShine.style.maskImage = m;
}
if (gangImg.complete) setShineMask(); else gangImg.addEventListener("load", setShineMask);

// Título: las letras suben una a una al cargar
const title = $("title");
const text = title.textContent;
title.textContent = "";
[...text].forEach((ch, i) => {
  const s = document.createElement("span");
  s.textContent = ch;
  s.style.setProperty("--i", i);
  s.setAttribute("aria-hidden", "true");
  title.appendChild(s);
});

// Movimiento suave de las columnas con el ratón (un solo bucle, sin recalcular estilos)
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && matchMedia("(hover: hover) and (min-width: 901px)").matches) {
  const cols = [...document.querySelectorAll(".col")];
  const dx = [10, -6, 12], dy = [6, -4, 7];
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => {
    cx += (tx - cx) * 0.09;
    cy += (ty - cy) * 0.09;
    cols.forEach((c, i) => { c.style.transform = "translate3d(" + (cx * dx[i]).toFixed(2) + "px," + (cy * dy[i]).toFixed(2) + "px,0)"; });
    raf = (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) ? requestAnimationFrame(loop) : 0;
  };
  addEventListener("pointermove", (e) => {
    tx = (e.clientX / innerWidth) * 2 - 1;
    ty = (e.clientY / innerHeight) * 2 - 1;
    if (!raf) raf = requestAnimationFrame(loop);
  }, { passive: true });
}

// Gangathon: al pulsar el logo se abre la página del Gangathon (funciona aunque el HTML no tenga el enlace)
const gangEl = $("gang");
if (gangEl && !gangEl.closest("a")) {
  const goGang = () => { window.location.href = "gangathon.html"; };
  gangEl.style.cursor = "pointer";
  gangEl.setAttribute("role", "link");
  gangEl.setAttribute("tabindex", "0");
  gangEl.setAttribute("aria-label", "Ver la web del Gangathon");
  gangEl.addEventListener("click", goGang);
  gangEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goGang(); }
  });
}
