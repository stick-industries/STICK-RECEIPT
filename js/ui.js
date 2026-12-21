/* Piezas de interfaz comunes: iconos, Pantalla (shell de todo formulario), toast, dock y tema. */

import {esc} from './util.js';

const I = (d, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;

export const ICONOS = {
  recargar: I('<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>'),
  volver: I('<path d="M15 18l-6-6 6-6"/>'),
  mas: I('<path d="M12 5v14M5 12h14"/>'),
  cerrar: I('<path d="M18 6L6 18M6 6l12 12"/>'),
  // Símbolo de inicio de la familia STICK: los cuatro cuadros del dock de STICK SHELL (§8).
  inicio: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="7.9" height="7.9" rx="2.4"/><rect x="13.1" y="3" width="7.9" height="7.9" rx="2.4"/><rect x="3" y="13.1" width="7.9" height="7.9" rx="2.4"/><rect x="13.1" y="13.1" width="7.9" height="7.9" rx="2.4"/></svg>',
  menos: I('<path d="M5 12h14"/>'),
  nuevo: I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 12v6M9 15h6"/>'),
  historial: I('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 8v4l3 2"/>'),
  clientes: I('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>'),
  cobro: I('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v.01M17.5 14.5v.01"/>'),
  cotizacion: I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
  recibo: I('<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
  orden: I('<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>'),
  entrega: I('<path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>'),
  pdf: I('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 18v-6M9.5 15.5L12 18l2.5-2.5"/>'),
  ojo: I('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>'),
  copiar: I('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
  editar: I('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  basura: I('<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>'),
  compartir: I('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>'),
  sol: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  luna: I('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  usuario: I('<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>'),
  marca: I('<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.4 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'),
  tarjeta: I('<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>'),
  lista: I('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
  ajustes: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  numero: I('<path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/>'),
  respaldo: I('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>'),
  subir: I('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>'),
  cheque: I('<path d="M20 6L9 17l-5-5"/>'),
  sliders: I('<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>'),
};

/* ── Tema ── */
export const aplicarTema = (tema) => {
  document.documentElement.classList.toggle('light', tema === 'claro');
  try { localStorage.setItem('stick:tema', tema === 'claro' ? 'claro' : 'oscuro'); } catch (e) { /* sin almacenamiento */ }
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.content = tema === 'claro' ? '#f4f4f2' : '#1e1f1f';
};
export const temaActual = () => (document.documentElement.classList.contains('light') ? 'claro' : 'oscuro');

/* ── Toast ── */
let toastEl = null;
let toastT = 0;
export const aviso = (texto, error = false) => {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    document.body.appendChild(toastEl);
  }
  toastEl.className = 'toast' + (error ? ' error' : '');
  toastEl.innerHTML = `<span class="tdot"></span><span></span>`;
  toastEl.lastChild.textContent = texto;
  // Reflow forzado en vez de requestAnimationFrame: si la pestaña no pinta, rAF se pospone y el
  // temporizador de salida podía correr antes que la entrada, dejando el aviso pegado en pantalla.
  void toastEl.offsetWidth;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
};

/* ── Pantalla ──
   Todo formulario de crear o editar es una pantalla completa, montada en <body> como hermana
   del .lienzo (nunca hija), con bloqueo de scroll del fondo y Escape para cerrar. */
const pila = [];
const actualizarBloqueo = () => {
  document.body.classList.toggle('bloqueado', pila.length > 0);
  // La hoja deja el dock debajo del velo; solo una Pantalla lo aparta.
  document.body.classList.toggle('pantalla-abierta', pila.some((x) => x.classList.contains('pantalla')));
};

export const abrirPantalla = ({titulo, ancha = false, contenido, alCerrar}) => {
  const el = document.createElement('div');
  el.className = 'pantalla';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.setAttribute('aria-label', titulo);
  el.innerHTML = `
    <div class="pantalla-in${ancha ? ' ancha' : ''}">
      <div class="pantalla-cab">
        <button class="icon-btn btn-volver" data-volver aria-label="Volver" title="Volver">${ICONOS.volver}</button>
        <h1 class="trunca"></h1>
      </div>
      <div data-cuerpo></div>
    </div>`;
  el.querySelector('h1').textContent = titulo;
  const cuerpo = el.querySelector('[data-cuerpo]');
  if (typeof contenido === 'string') cuerpo.innerHTML = contenido;
  else if (contenido) cuerpo.appendChild(contenido);
  document.body.appendChild(el);
  pila.push(el);
  actualizarBloqueo();

  let cerrada = false;
  const cerrar = (silencioso = false) => {
    if (cerrada) return;
    cerrada = true;
    document.removeEventListener('keydown', tecla);
    el.classList.add('saliendo');
    const fin = () => {
      el.remove();
      const i = pila.indexOf(el);
      if (i >= 0) pila.splice(i, 1);
      actualizarBloqueo();
      if (!silencioso && alCerrar) alCerrar();
    };
    const t = setTimeout(fin, 320);
    el.addEventListener('animationend', () => { clearTimeout(t); fin(); }, {once: true});
  };
  const tecla = (e) => {
    if (e.key === 'Escape' && pila[pila.length - 1] === el) cerrar();
  };
  document.addEventListener('keydown', tecla);
  el.querySelector('[data-volver]').addEventListener('click', () => cerrar());
  return {el, cuerpo, cerrar, titulo: (t) => { el.querySelector('h1').textContent = t; }};
};

/* ── Hoja inferior (§11) ──
   Sube sobre la app oscurecida. Se cierra con la X, tocando fuera, Escape o bajándola del tirador. */
export const abrirHoja = ({titulo}) => {
  const previo = document.activeElement;
  const el = document.createElement('div');
  el.className = 'hoja-fondo';
  el.innerHTML = `<div class="hoja" role="dialog" aria-modal="true" tabindex="-1">
      <div class="hoja-cabeza"><span class="hoja-tirador"></span>
        <div class="hoja-linea"><h2 class="hoja-titulo"></h2><button class="hoja-cerrar" aria-label="Cerrar">${ICONOS.cerrar}</button></div></div>
      <div class="hoja-cuerpo"></div></div>`;
  const hoja = el.firstElementChild;
  const cabeza = el.querySelector('.hoja-cabeza');
  hoja.setAttribute('aria-label', titulo);
  el.querySelector('.hoja-titulo').textContent = titulo;
  document.body.appendChild(el);
  pila.push(el);
  actualizarBloqueo();
  hoja.focus({preventScroll: true});

  let cerrada = false;
  const cerrar = () => {
    if (cerrada) return;
    cerrada = true;
    document.removeEventListener('keydown', tecla);
    el.classList.add('saliendo');
    pila.splice(pila.indexOf(el), 1);
    actualizarBloqueo();
    setTimeout(() => el.remove(), 230);
    previo?.focus?.({preventScroll: true});
  };
  const tecla = (e) => { if (e.key === 'Escape' && pila[pila.length - 1] === el) cerrar(); };
  document.addEventListener('keydown', tecla);
  el.addEventListener('click', (e) => { if (e.target === el) cerrar(); });
  el.querySelector('.hoja-cerrar').addEventListener('click', cerrar);

  // Bajarla desde el tirador: sigue al dedo y, pasados 90 px, se cierra.
  let y0 = null;
  let baja = 0;
  cabeza.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    y0 = e.clientY;
    baja = 0;
    hoja.style.animation = 'none';
    hoja.style.transition = 'none';
    cabeza.setPointerCapture(e.pointerId);
  });
  cabeza.addEventListener('pointermove', (e) => {
    if (y0 === null) return;
    baja = Math.max(0, e.clientY - y0);
    hoja.style.transform = `translateY(${baja}px)`;
  });
  const soltar = () => {
    if (y0 === null) return;
    y0 = null;
    if (baja > 90) { hoja.style.setProperty('--baja', `${baja}px`); hoja.style.animation = ''; cerrar(); return; }
    hoja.style.transition = 'transform var(--t-panel) var(--salida)';
    hoja.style.transform = 'none';
  };
  cabeza.addEventListener('pointerup', soltar);
  cabeza.addEventListener('pointercancel', soltar);
  return {el, cuerpo: el.querySelector('.hoja-cuerpo'), cerrar};
};

export const cerrarTodas = () => {
  [...pila].reverse().forEach((el) => (el.querySelector('[data-volver]') || el.querySelector('.hoja-cerrar'))?.click());
};


/* ── Menús desplegables ──────────────────────────────────────────────────
   Todo lo que tiene un conjunto habitual de valores se elige de un menú; si el valor que se necesita no
   está, «Otro…» descubre un campo para escribirlo. El campo (`data-k`) sigue siendo el que guarda el dato,
   así que el resto de la aplicación no se entera de que hay un menú delante. */
export const comboHTML = ({k, label, opciones, valor = '', modo = '', ph = '', otro = 'Otro…', tipo = 'text'}) => {
  const v = String(valor ?? '');
  const coincide = opciones.some((o) => String(o) === v);
  const sel = coincide ? v : v === '' ? '' : '__otro';
  const lista = opciones.map((o) => `<option value="${esc(o)}"${String(o) === sel ? ' selected' : ''}>${esc(o)}</option>`).join('');
  return `<div class="field combo"><label>${esc(label)}</label>
    <select data-combo aria-label="${esc(label)}">${sel === '' ? '<option value="" selected disabled>Elegir…</option>' : ''}${lista}<option value="__otro"${sel === '__otro' ? ' selected' : ''}>${esc(otro)}</option></select>
    <input class="combo-otro" data-k="${esc(k)}" type="${tipo}" value="${esc(v)}" placeholder="${esc(ph)}" ${modo ? `inputmode="${modo}"` : ''} ${sel === '__otro' ? '' : 'hidden'} autocomplete="off"></div>`;
};

/** Selector de color: menú con la paleta y «Personalizado…», que muestra el selector libre. */
export const colorHTML = ({k, label, valor, paleta}) => {
  const v = String(valor || '').toLowerCase();
  const enPaleta = paleta.some((c) => c.color.toLowerCase() === v);
  const opciones = paleta.map((c) => `<option value="${esc(c.color)}"${c.color.toLowerCase() === v ? ' selected' : ''}>${esc(c.nombre)}</option>`).join('');
  return `<div class="field combo"><label>${esc(label)}</label>
    <div class="color-fila"><span class="color-muestra" style="background:${esc(v || '#15161b')}"></span>
      <select data-color-sel aria-label="${esc(label)}">${opciones}<option value="__otro"${enPaleta ? '' : ' selected'}>Personalizado…</option></select></div>
    <input class="color-libre" data-k="${esc(k)}" type="color" value="${esc(v || '#15161b')}" ${enPaleta ? 'hidden' : ''} aria-label="${esc(label)} personalizado"></div>`;
};

/** Deslizador con su valor a la vista (por ejemplo, el tamaño del logo). */
export const rangoHTML = ({k, label, valor, min, max, paso = 5, sufijo = '%'}) =>
  `<div class="field"><label>${esc(label)} <b class="rango-valor" data-rango-valor>${esc(valor)}${esc(sufijo)}</b></label>
    <input class="rango" data-rango data-sufijo="${esc(sufijo)}" data-k="${esc(k)}" type="range" min="${min}" max="${max}" step="${paso}" value="${esc(valor)}"></div>`;

// Un solo oyente para todos los menús y deslizadores de la aplicación.
document.addEventListener('change', (e) => {
  const t = e.target;
  if (!t.matches) return;
  if (t.matches('select[data-combo]')) {
    const campo = t.parentElement.querySelector('input[data-k]');
    if (t.value === '__otro') {
      campo.hidden = false;
      campo.focus();
    } else {
      campo.hidden = true;
      campo.value = t.value;
      campo.dispatchEvent(new Event('input', {bubbles: true}));
      campo.dispatchEvent(new Event('change', {bubbles: true}));
    }
  } else if (t.matches('select[data-color-sel]')) {
    const campo = t.closest('.field').querySelector('input[type=color]');
    const muestra = t.closest('.field').querySelector('.color-muestra');
    if (t.value === '__otro') campo.hidden = false;
    else {
      campo.hidden = true;
      campo.value = t.value;
      if (muestra) muestra.style.background = t.value;
      campo.dispatchEvent(new Event('input', {bubbles: true}));
      campo.dispatchEvent(new Event('change', {bubbles: true}));
    }
  }
});
document.addEventListener('input', (e) => {
  const t = e.target;
  if (!t.matches) return;
  if (t.matches('input[data-rango]')) {
    const salida = t.closest('.field').querySelector('[data-rango-valor]');
    if (salida) salida.textContent = t.value + (t.dataset.sufijo || '');
  } else if (t.matches('input[type=color]')) {
    const muestra = t.closest('.field')?.querySelector('.color-muestra');
    if (muestra) muestra.style.background = t.value;
  }
});

/* ── Navegación: dock en el celular y riel desde 768px, con las mismas secciones ──
   Se construyen una sola vez; después solo se mueven las píldoras. */
export const montarNavegacion = ({dock, riel, secciones, alElegir, alAjustes}) => {
  dock.innerHTML = secciones.map((s) => `<button class="dock-btn" data-vista="${s.id}" aria-label="${s.texto}" title="${s.texto}">${s.icono}</button>`).join('')
    + `<div class="dock-capa quieta" aria-hidden="true">${secciones.map((s) => `<span>${s.icono}</span>`).join('')}</div>`;
  riel.innerHTML = '<span class="riel-pildora" aria-hidden="true"></span>'
    + secciones.map((s) => `<button class="riel-boton" data-vista="${s.id}" aria-label="${s.texto}">${s.icono}<span class="riel-rotulo">${s.texto}</span></button>`).join('')
    + `<span class="riel-sep"></span><button class="riel-boton" data-mando aria-label="Ajustes">${ICONOS.ajustes}<span class="riel-rotulo">Ajustes</span></button>`;
  const capa = dock.querySelector('.dock-capa');
  const pildora = riel.querySelector('.riel-pildora');
  let actual = secciones[0].id;
  const marcar = (raiz) => {
    let activo = null;
    raiz.querySelectorAll('[data-vista]').forEach((b) => {
      const on = b.dataset.vista === actual;
      b.classList.toggle('on', on);
      if (on) { b.setAttribute('aria-current', 'page'); activo = b; } else b.removeAttribute('aria-current');
    });
    return activo;
  };
  const mover = (inmediato) => {
    const r = marcar(riel);
    if (r && r.offsetWidth) pildora.style.setProperty('--py', `${r.offsetTop}px`);
    const b = marcar(dock);
    if (!b || !b.offsetWidth) return; // oculto: no se puede medir
    const izq = b.offsetLeft;
    const antes = parseFloat(capa.style.getPropertyValue('--dl'));
    const quieto = inmediato || Number.isNaN(antes);
    capa.classList.toggle('quieta', quieto);
    if (!quieto) {
      // El borde de adelante llega primero y el de atrás lo sigue.
      capa.style.setProperty('--tl', izq > antes ? '.55s' : '.36s');
      capa.style.setProperty('--tr', izq > antes ? '.36s' : '.55s');
    }
    capa.style.setProperty('--dl', `${izq}px`);
    capa.style.setProperty('--dr', `${dock.clientWidth - izq - b.offsetWidth}px`);
  };
  const elegir = (id, silencioso) => {
    if (!silencioso && id === actual) return;
    actual = id;
    mover(silencioso);
    if (!silencioso) alElegir(id);
  };
  [dock, riel].forEach((n) => n.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b?.dataset.vista) elegir(b.dataset.vista);
    else if (b) alAjustes();
  }));
  window.addEventListener('resize', () => mover(true), {passive: true});
  return {elegir};
};

/** Confirmación en el sitio: sustituye a un modal. Devuelve una promesa. */
export const confirmarEn = (contenedor, texto, etiqueta = 'Confirmar') =>
  new Promise((resolve) => {
    const d = document.createElement('div');
    d.className = 'confirma';
    d.innerHTML = `<p></p><div class="btn-fila"><button class="btn-secondary" data-no>Cancelar</button><button class="btn-danger" data-si></button></div>`;
    d.querySelector('p').textContent = texto;
    d.querySelector('[data-si]').textContent = etiqueta;
    contenedor.prepend(d);
    d.querySelector('[data-no]').onclick = () => { d.remove(); resolve(false); };
    d.querySelector('[data-si]').onclick = () => { d.remove(); resolve(true); };
  });
