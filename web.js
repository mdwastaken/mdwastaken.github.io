{
// Para añadir una obra: guarda la imagen en img/ y añade una línea aquí.
// c = ancho en ordenador (de 12), m = ancho en móvil (de 12), a = proporción, o = qué parte se ve.
const TINTA = [
  { f: 'nieve', t: 'En la nieve', c: 7, m: 12, a: '7/5', o: '50% 22%' },
  { f: 'caida', t: 'La caída', c: 5, m: 12, a: '5/5.04', o: '50% 32%' },
  { f: 'law', t: 'Trafalgar Law', c: 4, m: 6, a: '3/4', o: '60% 20%' },
  { f: 'capa', t: 'La capa', c: 4, m: 6, a: '3/4' },
  { f: 'dos_vinetas', t: 'Dos viñetas', c: 4, m: 12, a: '3/4', o: '50% 50%' },
  { f: 'retrato_colgante', t: 'Retrato con colgante', c: 7, m: 6, a: '7/5', o: '50% 30%' },
  { f: 'retrato_movil', t: 'Frente al espejo', c: 5, m: 6, a: '5/5.04', o: '50% 30%' },
];
const OTRAS = [
  { f: 'futbol', t: 'España 2, Francia 0' }, { f: 'futbol_camiseta', t: 'España 2, Francia 0: la camiseta' },
  { f: 'futbol_bota', t: 'España 2, Francia 0: la bota' }, { f: 'futbol_balon', t: 'España 2, Francia 0: el balón' },
  { f: 'dream_pagina', t: 'Dream Big' }, { f: 'dream_perfil', t: 'Dream Big: detalle' },
];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = t => t * t * (3 - 2 * t);

$('#manga').innerHTML = TINTA.map(x =>
  `<button data-o="${x.f}" style="--c:${x.c};--m:${x.m};--a:${x.a};${x.o ? `--o:${x.o}` : ''}"><img loading="lazy" src="img/${x.f}.jpg" alt=""><span>${x.t}</span></button>`).join('');

// Visor
const todas = [...OTRAS.slice(0, 4), ...TINTA, ...OTRAS.slice(4)], visor = $('#visor');
let n = 0;
const pon = i => {
  n = (i + todas.length) % todas.length;
  $('#grande').src = `img/${todas[n].f}.jpg`; $('#grande').alt = todas[n].t; $('#leyenda').textContent = todas[n].t;
};
$$('[data-o]').forEach(b => b.addEventListener('click', () => { pon(todas.findIndex(x => x.f === b.dataset.o)); visor.showModal(); }));
$('#cierra').addEventListener('click', () => visor.close());
$('#ant').addEventListener('click', () => pon(n - 1));
$('#sig').addEventListener('click', () => pon(n + 1));
visor.addEventListener('click', e => { if (e.target.tagName === 'FIGURE') visor.close(); });
visor.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') pon(n - 1); if (e.key === 'ArrowRight') pon(n + 1); });
let x0 = null;
visor.addEventListener('pointerdown', e => { x0 = e.clientX; });
visor.addEventListener('pointerup', e => { const d = e.clientX - x0; if (x0 !== null && Math.abs(d) > 60) pon(n + (d < 0 ? 1 : -1)); x0 = null; });

// Cámara que recorre la ilustración: x, y = punto que mira; z = acercamiento
const PLANOS = [
  { x: .1, y: .25, z: 2.3, p: 'Una señal de 35 abre la escena.' },
  { x: .32, y: .46, z: 2.5, p: 'Al volante, alguien que no piensa frenar.' },
  { x: .83, y: .6, z: 2.6, p: 'Detrás, la policía les pisa los talones.' },
  { x: .5, y: .5, z: 0, p: 'Propuesta para el concurso #artify35k de Cuadernos Artify. Agosto de 2026.' },
];
const IW = 2600, IH = 1845, camara = $('#camara'), viaje = $('.viaje'), proceso = $('.proceso'), capas = $$('.capa'), fases = $$('#fases button');
const avance = el => { const r = el.getBoundingClientRect(); return lim(-r.top / (r.height - innerHeight)); };
const encuadre = q => {
  const w = innerWidth, h = innerHeight, cubre = Math.max(w / IW, h / IH), entra = Math.min(w / IW, (h - 56) / IH);
  const s = q.z ? cubre * (w < h ? q.z * .62 : q.z * .72) : (w < h ? entra : cubre);
  const eje = (t, i, f) => t * s <= i ? (i - t * s) / 2 : lim(i / 2 - f * t * s, i - t * s, 0);
  return [s, eje(IW, w, q.x), eje(IH, h, q.y)];
};
let pie = -1, fase = -1;
const pinta = () => {
  // El viaje
  let k = quieto.matches ? 3 : avance(viaje) * 1.12 * 3; k = lim(k, 0, 3);
  const i = Math.min(2, Math.floor(k)), u = suave(lim((k - i - .3) / .7));
  const A = encuadre(PLANOS[i]), B = encuadre(PLANOS[i + 1]);
  const s = A[0] * (B[0] / A[0]) ** u, v = Math.abs(B[0] - A[0]) < 1e-4 ? u : (s - A[0]) / (B[0] - A[0]);
  camara.style.transform = `translate(${A[1] + (B[1] - A[1]) * v}px,${A[2] + (B[2] - A[2]) * v}px) scale(${s})`;
  const np = u > .5 ? i + 1 : i;
  if (np !== pie) { pie = np; $('#pie').textContent = PLANOS[np].p; }
  // Lápiz, tinta, color
  const q = avance(proceso);
  capas[0].style.setProperty('--r', lim((q - .12) / .28) * 100 + '%');
  capas[1].style.setProperty('--r', lim((q - .52) / .34) * 100 + '%');
  const nf = q < .3 ? 0 : q < .72 ? 1 : 2;
  if (nf !== fase) { fase = nf; fases.forEach((b, j) => { b.classList.toggle('on', j === nf); b.setAttribute('aria-pressed', j === nf); }); }
  // Profundidad de las viñetas de portada
  if (!quieto.matches && scrollY < innerHeight * 1.2) $$('#pagina image').forEach(m => m.setAttribute('transform', `translate(0 ${lim(scrollY * m.dataset.p, -40, 40)})`));
};
let pide = 0;
const cuadro = () => { if (!pide) pide = requestAnimationFrame(() => { pide = 0; pinta(); }); };
addEventListener('scroll', cuadro, { passive: true }); addEventListener('resize', cuadro); pinta();
fases.forEach((b, j) => b.addEventListener('click', () => scrollTo({ top: proceso.offsetTop + (proceso.offsetHeight - innerHeight) * [0, .45, .95][j], behavior: quieto.matches ? 'auto' : 'smooth' })));

// Sección actual en el menú
const enlaces = $$('nav a');
const mira = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) enlaces.forEach(a => a.classList.toggle('aqui', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50%' });
$$('section[id]').forEach(s => mira.observe(s));
}
