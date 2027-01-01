{
// Para añadir una obra: guarda la imagen en img/ y añade una línea aquí con su ancho y su alto.
// Cada fila ocupa todo el ancho y ninguna imagen se recorta: el alto sale solo de sus proporciones.
// Los dibujos van siempre con su fondo original. ancha = en el móvil ocupa las dos columnas
const TINTA = [
  [{ titulo: 'Blanco <b>y negro</b>', texto: 'Mis personajes, viñetas y retratos de línea. <b>Toca cualquiera para ampliarla.</b>', w: 100, h: 100 },
   { f: 'nieve', t: 'En la nieve', w: 1700, h: 1700 }, { f: 'caida', t: 'La caída', w: 1080, h: 1440, ancha: 1 }],
  [{ f: 'en_guardia', t: 'En guardia', w: 1200, h: 1600 }, { f: 'codo_con_codo', t: 'Codo con codo', w: 1186, h: 1600 },
   { f: 'law', t: 'Trafalgar Law', w: 1080, h: 1440 }],
  [{ f: 'dos_vinetas', t: 'Dos viñetas', w: 1112, h: 1440 }, { f: 'capa', t: 'La capa', w: 1080, h: 1440 },
   { f: 'retrato_colgante', t: 'Retrato con colgante', w: 1440, h: 1440 }, { f: 'retrato_movil', t: 'Frente al espejo', w: 1080, h: 1440 }],
];
// Serie urbana. d = descripción
const CIUDAD = [
  [{ titulo: 'Lo humano <b>y lo urbano</b>', texto: 'Mi serie en <b>acuarela y tinta</b> sobre el humano en relación con lo urbano.', w: 125, h: 100 },
   { f: 'cafe', w: 990, h: 694, d: 'Dos mujeres en la terraza de un café, con una cerveza y un cóctel en la mesa' },
   { f: 'anden', w: 699, h: 990, d: 'Una persona con maleta espera en un andén azul y rosa junto al tren' }],
  [{ f: 'escaleras', w: 699, h: 990, d: 'Joven con capucha roja y mala cara en las escaleras del metro' },
   { f: 'bazar', w: 990, h: 697, d: 'Tres personas de noche ante un bazar abierto 24 horas' },
   { f: 'barra', w: 681, h: 990, d: 'Dos personas se miran de reojo a los lados de la barra del vagón' }],
  [{ f: 'vagon', w: 990, h: 688, d: 'Mujer con auriculares en un vagón mientras una pareja charla detrás' },
   { f: 'paseo', w: 693, h: 990, d: 'Mujer pelirroja con gafas toma café en una calle de edificios amarillos' },
   { f: 'bano', w: 701, h: 990, d: 'Joven dormido sobre la lavadora en un baño verde' }],
  [{ f: 'mercado', w: 685, h: 990, d: 'Joven rubio coge unos botes en el pasillo de una tienda' },
   { f: 'gorra', w: 990, h: 694, d: 'Joven con gorra se tapa el sol en una calle con coches y señales' }],
  [{ f: 'beso', w: 990, h: 693, d: 'Una mujer besa en la mejilla a otra con gafas en un bar' },
   { f: 'siesta', w: 990, h: 695, d: 'Joven dormida en la cama junto a unos auriculares y un cuaderno' }],
];
const SUELTAS = [
  { f: 'persecucion', t: 'La persecución' }, { f: 'puck_lapiz', t: 'Puck y el Behelit: boceto' }, { f: 'puck_tinta', t: 'Puck y el Behelit: entintado' },
  { f: 'puck_acuarela', t: 'Puck y el Behelit: color' },
];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');

// MD de la portada: cada letra va cambiando de recorte (r0…r15 en estilo.css: 0-7 papel, 8-15 dibujos), nunca las dos iguales
const LETRA_PEQUENA = 'Ilustración, cómic y manga. En la tableta, a tinta y en acuarela. Personajes, viñetas y retratos de línea. Lo humano y lo urbano. '.repeat(14);
const ORDEN = [0, 8, 1, 9, 2, 10, 3, 11, 4, 12, 5, 13, 6, 14, 7, 15], RECORTES = ORDEN.length, letras = $$('#md .letra').map((el, i) => {
  const l = el.textContent.trim();
  el.innerHTML = ORDEN.map((r, k) => `<span class="rec r${r}${k === i * 6 ? ' on' : ''}" data-t="${LETRA_PEQUENA.slice(i * 40 + k * 23)}">${l}</span>`).join('');
  return { hijos: [...el.children], k: i * 6 };
});
let turno = 0;
setInterval(() => {
  if (quieto.matches || document.hidden || scrollY > innerHeight) return;
  const x = letras[turno++ % 2];
  x.hijos[x.k].classList.remove('on'); x.k = (x.k + 1) % RECORTES;
  if (x.k === letras[turno % 2].k) x.k = (x.k + 1) % RECORTES;
  x.hijos[x.k].classList.add('on');
}, 600);

// Muros de viñetas
const vineta = x => {
  const est = `style="--a:${(x.w / x.h).toFixed(4)}"`, cl = x.ancha || x.w >= x.h ? ' ancha' : '';
  if (x.titulo) return `<div class="celda rotulo${cl}" ${est}><div><h2>${x.titulo}</h2><p>${x.texto}</p></div></div>`;
  const src = x.t ? `img/${x.f}.jpg` : `img/urbano/${x.f}_m.jpg`;
  return `<button class="celda${cl}" ${est} data-o="${x.t ? '' : 'urbano/'}${x.f}"><img loading="lazy" src="${src}" width="${x.w}" height="${x.h}" alt="${x.d || x.t}"></button>`;
};
const muro = filas => filas.map(f => `<div class="fila">${f.map(vineta).join('')}</div>`).join('');
$('#manga').innerHTML = muro(TINTA);
$('#muro').innerHTML = muro(CIUDAD);
const obras = l => l.flat().filter(x => x.f);
const URBANO = obras(CIUDAD).map((x, i, l) => ({ f: 'urbano/' + x.f, t: `Lo humano y lo urbano, ${i + 1} de ${l.length}`, d: x.d }));

// Menú de letras recortadas: cada letra lleva una de seis formas (l0…l5 en estilo.css)
$$('[data-p5]').forEach((el, k) => {
  const txt = el.textContent;
  el.setAttribute('aria-label', txt); el.setAttribute('role', 'text');
  el.innerHTML = [...txt].map((c, i) => `<span class="l${(i * 5 + k * 2 + (i >> 1)) % 6}" aria-hidden="true">${(i + k) % 4 === 2 ? c.toLowerCase() : c.toUpperCase()}</span>`).join('');
});
$$('.menu5').forEach(m => {
  const as = [...m.querySelectorAll('a')], marca = a => as.forEach(x => x.classList.toggle('on', x === a));
  marca(as[0]);
  as.forEach((a, i) => {
    a.addEventListener('pointerenter', () => marca(a)); a.addEventListener('focus', () => marca(a));
    a.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); as[(i + d + as.length) % as.length].focus(); } });
  });
});

// Visor
const todas = [...SUELTAS, ...URBANO, { f: 'urbano/carpa', t: 'Acuarela, 50 × 70 cm' }, { f: 'futbol', t: 'España 2, Francia 0' }, ...obras(TINTA), { f: 'dream_pagina', t: 'Marty Supreme' }, { f: 'iron_boceto', t: 'Iron Man: boceto' }, { f: 'iron_tinta', t: 'Iron Man: entintado' }, { f: 'iron_man', t: 'Iron Man: primeros colores' }, { f: 'iron_color', t: 'Iron Man: color' }], visor = $('#visor');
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

// Puck y Iron Man: el dibujo pasa por sus fases al bajar. Cada .capa tapa a la anterior
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const procesos = $$('.pasos').map(el => {
  const capas = [...el.querySelectorAll('.capa')], fases = [...el.querySelectorAll('.fases button')], n = capas.length;
  const p = { el, capas, fases, n, fase: -1 };
  // La capa i se descubre entre ini(i) e ini(i) + .6/n; entre una y otra el dibujo se queda quieto
  p.ini = i => .1 + i * .8 / n;
  fases.forEach((b, i) => b.addEventListener('click', () => scrollTo({
    top: el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * (i ? p.ini(i - 1) + .65 / n : 0), behavior: quieto.matches ? 'auto' : 'smooth' })));
  return p;
});
let pide = 0;
const pinta = () => {
  pide = 0;
  procesos.forEach(p => {
    const r = p.el.getBoundingClientRect(), q = lim(-r.top / (r.height - innerHeight));
    let nf = 0;
    p.capas.forEach((c, i) => { const v = lim((q - p.ini(i)) / (.6 / p.n)); c.style.setProperty('--r', v * 100 + '%'); if (v > .5) nf = i + 1; });
    if (nf !== p.fase) { p.fase = nf; p.fases.forEach((b, i) => { b.classList.toggle('on', i === nf); b.setAttribute('aria-pressed', i === nf); }); }
  });
};
const cuadro = () => { if (!pide) pide = requestAnimationFrame(pinta); };
addEventListener('scroll', cuadro, { passive: true }); addEventListener('resize', cuadro); pinta();

// Las piezas entran desde su lado al llegar a ellas
const entra = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ya'); entra.unobserve(e.target); } }), { rootMargin: '0px 0px -12%' });
$$('.entra').forEach(e => entra.observe(e));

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
const enlaces = $$('#barra nav a');
const mira = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) enlaces.forEach(a => a.classList.toggle('aqui', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50%' });
$$('section[id]').forEach(s => mira.observe(s));
}
