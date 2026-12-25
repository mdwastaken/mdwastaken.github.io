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
// Serie urbana, por filas. a = ancho dividido entre alto; d = descripción
const CIUDAD = [
  [{ f: 'cafe', a: 1.426, d: 'Dos mujeres en la terraza de un café, con una cerveza y un cóctel en la mesa' },
   { f: 'anden', a: .706, d: 'Una persona con maleta espera en un andén azul y rosa junto al tren' },
   { f: 'escaleras', a: .706, d: 'Joven con capucha roja y mala cara en las escaleras del metro' }],
  [{ f: 'barra', a: .688, d: 'Dos personas se miran de reojo a los lados de la barra del vagón' },
   { f: 'bazar', a: 1.418, d: 'Tres personas de noche ante un bazar abierto 24 horas' },
   { f: 'vagon', a: 1.439, d: 'Mujer con auriculares en un vagón mientras una pareja charla detrás' }],
  [{ f: 'paseo', a: .7, d: 'Mujer pelirroja con gafas toma café en una calle de edificios amarillos' },
   { f: 'bano', a: .709, d: 'Joven dormido sobre la lavadora en un baño verde' },
   { f: 'gorra', a: 1.426, d: 'Joven con gorra se tapa el sol en una calle con coches y señales' }],
  [{ f: 'beso', a: 1.427, d: 'Una mujer besa en la mejilla a otra con gafas en un bar' },
   { f: 'siesta', a: 1.423, d: 'Joven dormida en la cama junto a unos auriculares y un cuaderno' },
   { f: 'mercado', a: .692, d: 'Joven rubio coge unos botes en el pasillo de una tienda' }],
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

// MD de la portada: cada letra va cambiando de recorte (r0…r7 en estilo.css), nunca las dos iguales
const LETRA_PEQUENA = 'Ilustración, cómic y manga. En la tableta, a tinta y en acuarela. Personajes, viñetas y retratos de línea. Lo humano y lo urbano. '.repeat(14);
const RECORTES = 8, letras = $$('#md .letra').map((el, i) => {
  const l = el.textContent.trim();
  el.innerHTML = Array.from({ length: RECORTES }, (_, k) => `<span class="rec r${k}${k === i * 3 ? ' on' : ''}" data-t="${LETRA_PEQUENA.slice(i * 40 + k * 23)}">${l}</span>`).join('');
  return { hijos: [...el.children], k: i * 3 };
});
let turno = 0;
setInterval(() => {
  if (quieto.matches || document.hidden || scrollY > innerHeight) return;
  const x = letras[turno++ % 2];
  x.hijos[x.k].classList.remove('on'); x.k = (x.k + 1) % RECORTES;
  if (x.k === letras[turno % 2].k) x.k = (x.k + 1) % RECORTES;
  x.hijos[x.k].classList.add('on');
}, 600);

$('#manga').innerHTML = TINTA.map(x =>
  `<button data-o="${x.f}" style="--c:${x.c};--m:${x.m};--a:${x.a};${x.o ? `--o:${x.o}` : ''}"><img loading="lazy" src="img/${x.f}.jpg" alt=""><span>${x.t}</span></button>`).join('');

$('#muro').innerHTML = CIUDAD.map(fila => `<div>${fila.map(x =>
  `<button data-o="urbano/${x.f}" class="${x.a > 1 ? 'ancha' : ''}" style="--a:${x.a}"><img loading="lazy" src="img/urbano/${x.f}_m.jpg" alt="${x.d}"></button>`).join('')}</div>`).join('');
const URBANO = CIUDAD.flat().map((x, i, l) => ({ f: 'urbano/' + x.f, t: `Lo humano y lo urbano, ${i + 1} de ${l.length}`, d: x.d }));

// Visor
const todas = [...URBANO, { f: 'urbano/carpa', t: 'Acuarela, 50 × 70 cm' }, ...OTRAS.slice(0, 4), ...TINTA, ...OTRAS.slice(4)], visor = $('#visor');
let n = 0;
const pon = i => {
  n = (i + todas.length) % todas.length;
  $('#grande').src = `img/${todas[n].f}.jpg`; $('#grande').alt = todas[n].d || todas[n].t; $('#leyenda').textContent = todas[n].t;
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
  { x: .5, y: .5, z: 0 },      // toda la escena
  { x: .43, y: .46, z: 2.3 },  // la huida
  { x: .83, y: .62, z: 2.6 },  // la policía
  { x: .5, y: .5, z: 0 },      // toda la escena otra vez
];
const IW = 2600, IH = 1845, camara = $('#camara'), viaje = $('.viaje'), proceso = $('.proceso'), capas = $$('.capa'), fases = $$('#fases button'), planos = $$('#planos button');
const avance = el => { const r = el.getBoundingClientRect(); return lim(-r.top / (r.height - innerHeight)); };
const encuadre = q => {
  const w = innerWidth, h = innerHeight, cubre = Math.max(w / IW, h / IH), entra = Math.min(w / IW, (h - 56) / IH);
  const s = q.z ? cubre * (w < h ? q.z * .62 : q.z * .72) : (w < h ? entra : cubre);
  const eje = (t, i, f) => t * s <= i ? (i - t * s) / 2 : lim(i / 2 - f * t * s, i - t * s, 0);
  return [s, eje(IW, w, q.x), eje(IH, h, q.y)];
};
let plano = -1, fase = -1, kv = null;
const pinta = () => {
  // El viaje
  // La cámara sigue al dedo o a la rueda con un poco de inercia
  const meta = quieto.matches ? 0 : avance(viaje) * 3;
  kv = kv === null || quieto.matches ? meta : kv + (meta - kv) * .16;
  if (Math.abs(meta - kv) < .001) kv = meta; else cuadro();
  const k = kv, i = Math.min(2, Math.floor(k)), u = suave(k - i);
  const A = encuadre(PLANOS[i]), B = encuadre(PLANOS[i + 1]);
  const s = A[0] * (B[0] / A[0]) ** u, v = Math.abs(B[0] - A[0]) < 1e-4 ? u : (s - A[0]) / (B[0] - A[0]);
  camara.style.transform = `translate(${A[1] + (B[1] - A[1]) * v}px,${A[2] + (B[2] - A[2]) * v}px) scale(${s})`;
  const np = Math.round(k) % 3;
  if (np !== plano) { plano = np; planos.forEach((b, j) => { b.classList.toggle('on', j === np); b.setAttribute('aria-pressed', j === np); }); }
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
planos.forEach((b, j) => b.addEventListener('click', () => scrollTo({ top: viaje.offsetTop + (viaje.offsetHeight - innerHeight) * j / 3, behavior: 'smooth' })));
addEventListener('scroll', cuadro, { passive: true }); addEventListener('resize', cuadro); pinta();
fases.forEach((b, j) => b.addEventListener('click', () => scrollTo({ top: proceso.offsetTop + (proceso.offsetHeight - innerHeight) * [0, .45, .95][j], behavior: quieto.matches ? 'auto' : 'smooth' })));

// Comisiones: prepara el mensaje, lo copia y enseña el enlace al chat
$('#hoja').addEventListener('submit', async e => {
  e.preventDefault();
  const d = new FormData(e.target), idea = $('#idea').value.trim();
  if (!idea) { $('#idea').value = ''; $('#idea').reportValidity(); return; }
  const m = `¡Hola, MD! Quiero encargarte ${d.get('que')} ${d.get('como')}. Mi idea: ${idea}`;
  $('#mensaje').textContent = m;
  let ok = true;
  try { await navigator.clipboard.writeText(m); } catch {
    // Navegadores sin permiso de portapapeles: copia desde un campo temporal
    const c = document.createElement('textarea');
    c.value = m; c.style.cssText = 'position:fixed;opacity:0'; document.body.append(c); c.select();
    ok = document.execCommand('copy'); c.remove();
  }
  $('#aviso').textContent = ok ? 'Mensaje copiado. Abre el chat, pégalo y envíalo.' : 'No se ha podido copiar solo. Selecciona este texto, cópialo y envíalo por el chat.';
  $('#listo').hidden = false; $('#listo').scrollIntoView({ block: 'nearest' });
});
$('#hoja').addEventListener('input', () => { $('#listo').hidden = true; });

// Sección actual en el menú
const enlaces = $$('nav a');
const mira = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) enlaces.forEach(a => a.classList.toggle('aqui', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50%' });
$$('section[id]').forEach(s => mira.observe(s));
}
