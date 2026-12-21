/* STICK RECEIPT — arranque y las tres vistas: Emitir, Historial y Clientes.
   El sitio no lleva datos personales: todo se guarda en el navegador de quien lo usa. */

import * as A from './almacen.js';
import {esc, dinero, fechaCorta, hoyISO, iniciales, descargar} from './util.js';
import {ICONOS, aplicarTema, aviso, montarNavegacion, abrirPantalla, confirmarEn, comboHTML} from './ui.js';
import {CIUDADES} from './opciones.js';
import {abrirEditor} from './editor.js';
import {abrirAjustes} from './ajustes.js';
import {blobDePdf, nombreDePdf} from './pdf.js';

const $ = (s, r = document) => r.querySelector(s);

const INFO_TIPO = {
  cc: ICONOS.cobro,
  cot: ICONOS.cotizacion,
  rec: ICONOS.recibo,
  os: ICONOS.orden,
  ent: ICONOS.entrega,
};

const filtro = {tipo: 'todos', texto: ''};
let vistaActual = 'nuevo';
let dock = null;

/* ── Arranque ── */
const iniciar = () => {
  A.cargar();
  A.alFallar((m) => aviso(m, true));
  let tema = 'oscuro';
  try { tema = localStorage.getItem('stick:tema') === 'claro' ? 'claro' : A.obtener().prefs.tema || 'oscuro'; } catch (e) { /* sin almacenamiento */ }
  aplicarTema(tema);

  $('[data-recargar]').innerHTML = ICONOS.recargar;
  $('[data-recargar]').addEventListener('click', () => window.location.reload());
  $('[data-avatar]').addEventListener('click', () => abrirAjustes(refrescar));
  $('.fab').innerHTML = ICONOS.mas;
  $('.fab').addEventListener('click', () => abrirFormularioCliente(A.clienteVacio(), true));

  dock = montarNavegacion({
    dock: $('nav.dock'),
    riel: $('nav.riel'),
    secciones: [
      {id: 'nuevo', texto: 'Inicio', icono: ICONOS.inicio},
      {id: 'historial', texto: 'Historial', icono: ICONOS.historial},
      {id: 'clientes', texto: 'Clientes', icono: ICONOS.clientes},
    ],
    alElegir: (id) => cambiarVista(id),
    alAjustes: () => abrirAjustes(refrescar),
  });
  if (document.fonts?.ready) document.fonts.ready.then(() => dock.elegir(vistaActual, true));

  pintarAvatar();
  cambiarVista('nuevo', true);
  $('#app').hidden = false;
  $('#carga').remove();
  dock.elegir(vistaActual, true); // ya visible: se puede medir
  registrarSW();
};

/* ── Avatar y señal de pendiente ── */
const pintarAvatar = () => {
  const e = A.obtener().emisor;
  const pendiente = !(e.nombre && e.numDoc);
  const av = $('[data-avatar]');
  av.innerHTML = `${e.logo ? `<img alt="" src="${e.logo}">` : esc(iniciales(e.nombre || e.comercial))}${pendiente ? '<span class="punto" aria-label="Faltan datos"></span>' : ''}`;
};

const refrescar = () => {
  pintarAvatar();
  pintarVista(vistaActual);
};

/* ── Vistas ── */
const cambiarVista = (id, silencioso) => {
  vistaActual = id;
  document.querySelectorAll('.vista').forEach((v) => v.classList.toggle('on', v.id === `v-${id}`));
  $('.fab').hidden = id !== 'clientes';
  if (!silencioso) window.scrollTo(0, 0);
  pintarVista(id);
};

const pintarVista = (id) => {
  if (id === 'nuevo') pintarNuevo();
  else if (id === 'historial') pintarHistorial();
  else if (id === 'clientes') pintarClientes();
};

/* ── Emitir ── */
const pintarNuevo = () => {
  const st = A.obtener();
  const faltan = !(st.emisor.nombre && st.emisor.numDoc);
  const recientes = [...st.docs].sort((a, b) => b.editado - a.editado).slice(0, 3);
  $('#v-nuevo').innerHTML = `
    <div class="vista-cab animate-page"><h1 class="h1">Nuevo documento</h1></div>
    <div class="nv-dos"><div class="nv-principal">
    ${faltan ? `<div class="card pad arranque"><b>Faltan sus datos</b>
      <p class="sub">Cargue su respaldo y quedan listos sus datos, cuentas, logo, firma y clientes.</p>
      <div class="btn-fila"><button class="btn-primary" data-cargar>${ICONOS.subir} Cargar respaldo</button>
        <button class="btn-secondary" data-ajustes>Escribirlos</button></div>
      <input type="file" accept="application/json,.json" data-archivo hidden></div>` : ''}
    <div class="tipos reveal">${Object.entries(A.TIPOS_DOC).map(([k, t]) => `
      <button class="tipo" data-tipo="${k}"><span class="ico">${INFO_TIPO[k]}</span>
        <span class="tx"><b>${esc(t.nombre)}</b><span class="num">${esc(A.proximoNumero(k))}</span></span></button>`).join('')}</div>
    </div><div class="nv-lateral">
    ${recientes.length ? `<div class="seccion"><p class="rotulo">Recientes</p><div class="lista">${recientes.map(itemDoc).join('')}</div></div>` : ''}
    </div></div>`;
  $('#v-nuevo').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.ajustes !== undefined) abrirAjustes(refrescar);
    else if (b.dataset.cargar !== undefined) $('#v-nuevo [data-archivo]').click();
    else if (b.dataset.tipo) abrirEditor(A.docVacio(b.dataset.tipo, hoyISO()), {nuevo: true, alCerrar: refrescar});
    else accionDoc(b);
  };
  $('#v-nuevo').onchange = async (e) => {
    const f = e.target.matches('[data-archivo]') && e.target.files[0];
    if (!f) return;
    try { A.importar(await f.text(), 'completar'); aviso('Datos cargados'); refrescar(); }
    catch (err) { aviso(err.message || 'No se pudo cargar', true); }
  };
};

/* Botones de una fila de documento; los comparten Emitir e Historial. */
const accionDoc = (b) => {
  const st = A.obtener();
  const doc = st.docs.find((d) => d.id === b.dataset.id);
  if (!doc) return;
  const acc = b.dataset.acc;
  if (acc === 'abrir') abrirEditor(doc, {alCerrar: refrescar});
  else if (acc === 'pdf') {
    try { descargar(blobDePdf(st, doc), nombreDePdf(doc, st.emisor)); aviso('PDF descargado'); }
    catch (err) { aviso('No se pudo generar el PDF: ' + err.message, true); }
  } else if (acc === 'dup' || acc === 'conv') {
    const c = acc === 'dup' ? A.duplicarDoc(doc.id, hoyISO()) : A.convertirDoc(doc.id, b.dataset.destino, hoyISO());
    if (c) abrirEditor(c, {nuevo: true, alCerrar: refrescar});
  } else if (acc === 'pagado') {
    doc.estado = 'pagado';
    A.guardarDoc(doc);
    aviso('Marcado como pagado');
    refrescar();
  }
};

/* ── Historial ── */
const totalDoc = (d) => A.calcular(d).total;

const pintarHistorial = () => {
  const st = A.obtener();
  const docs = [...st.docs].sort((a, b) => b.editado - a.editado);
  const suma = (fn) => docs.filter(fn).reduce((s, d) => s + totalDoc(d), 0);
  const porCobrar = suma((d) => d.tipo === 'cc' && d.estado === 'emitido');
  const cobrado = suma((d) => d.tipo === 'cc' && d.estado === 'pagado');
  const cotizado = suma((d) => d.tipo === 'cot' && d.estado !== 'anulado');
  const t = filtro.texto.trim().toLowerCase();
  const visibles = docs.filter((d) =>
    (filtro.tipo === 'todos' || d.tipo === filtro.tipo) &&
    (!t || `${d.num} ${d.cliente.nombre} ${d.concepto}`.toLowerCase().includes(t)));

  $('#v-historial').innerHTML = `
    <div class="vista-cab animate-page"><h1 class="h1">Historial</h1></div>
    <div class="stat-grid reveal">
      <div class="stat"><div class="sv num">${esc(dinero(porCobrar))}</div><div class="sl">Por cobrar</div></div>
      <div class="stat"><div class="sv num">${esc(dinero(cobrado))}</div><div class="sl">Cobrado</div></div>
      <div class="stat"><div class="sv num">${esc(dinero(cotizado))}</div><div class="sl">Cotizado</div></div>
      <div class="stat"><div class="sv num">${docs.length}</div><div class="sl">Documentos</div></div>
    </div>
    <div class="seccion">
      <div class="hi-filtros">
      <div class="buscador"><input type="search" data-buscar placeholder="Buscar por número, cliente o concepto" value="${esc(filtro.texto)}" aria-label="Buscar documentos"></div>
      <div class="field"><label>Mostrar</label><select data-filtro>
        <option value="todos"${filtro.tipo === 'todos' ? ' selected' : ''}>Todos los documentos</option>
        ${Object.entries(A.TIPOS_DOC).map(([k, x]) => `<option value="${k}"${filtro.tipo === k ? ' selected' : ''}>${esc(x.nombre)}</option>`).join('')}
      </select></div>
      </div>
      <div class="lista hi-lista reveal" data-lista>${visibles.map(itemDoc).join('') ||
        `<div class="vacio"><div class="ei">${ICONOS.historial}</div>${docs.length ? 'Ningún documento coincide con el filtro.' : 'Todavía no ha emitido ningún documento.'}</div>`}</div>
    </div>`;
  const cont = $('#v-historial');
  cont.oninput = (e) => {
    if (!e.target.matches('[data-buscar]')) return;
    filtro.texto = e.target.value;
    const t2 = filtro.texto.trim().toLowerCase();
    const lista = docs.filter((d) => (filtro.tipo === 'todos' || d.tipo === filtro.tipo) && (!t2 || `${d.num} ${d.cliente.nombre} ${d.concepto}`.toLowerCase().includes(t2)));
    $('[data-lista]').innerHTML = lista.map(itemDoc).join('') || `<div class="vacio"><div class="ei">${ICONOS.historial}</div>Ningún documento coincide.</div>`;
  };
  cont.onchange = (e) => {
    if (e.target.matches('[data-filtro]')) { filtro.tipo = e.target.value; pintarHistorial(); }
  };
  cont.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    accionDoc(b);
  };
};

const diasDesde = (iso) => Math.round((new Date(hoyISO() + 'T00:00') - new Date(iso + 'T00:00')) / 864e5);

const itemDoc = (d) => {
  const t = A.TIPOS_DOC[d.tipo];
  const id = esc(d.id);
  const abierto = d.estado !== 'pagado' && d.estado !== 'anulado';
  const dias = d.tipo === 'cc' && d.estado === 'emitido' ? diasDesde(d.fecha) : 0;
  const pasos = d.estado === 'anulado' ? [] : A.CONVERSIONES[d.tipo] || [];
  return `
    <div class="item">
      <button class="item-abrir" data-acc="abrir" data-id="${id}" aria-label="Abrir ${esc(t.corto)} ${esc(d.num)}">
        <span class="r1"><b class="trunca">${esc(d.cliente.nombre || 'Sin cliente')}</b><span class="badge ${esc(d.estado)}">${esc(A.ESTADOS[d.estado] || d.estado)}</span></span>
        <span class="r2"><span class="trunca">${dias > 0 ? `${esc(d.num)} · hace ${dias} ${dias === 1 ? 'día' : 'días'}` : `${esc(t.corto)} ${esc(d.num)} · ${esc(fechaCorta(d.fecha))}`}</span>${d.tipo !== 'ent' ? `<span class="tot num">${esc(dinero(totalDoc(d)))}</span>` : ''}</span>
      </button>
      <div class="acc">
        ${d.tipo === 'cc' && abierto ? `<button class="btn-secondary" data-acc="pagado" data-id="${id}">${ICONOS.cheque} Pagado</button>` : ''}
        ${pasos.map(([k, n]) => `<button class="btn-secondary" data-acc="conv" data-destino="${k}" data-id="${id}">${INFO_TIPO[k]} ${esc(n)}</button>`).join('')}
        <span class="der-acc"><button class="icon-btn chico" data-acc="dup" data-id="${id}" aria-label="Duplicar" title="Duplicar">${ICONOS.copiar}</button>
        <button class="icon-btn chico" data-acc="pdf" data-id="${id}" aria-label="Descargar PDF" title="Descargar PDF">${ICONOS.pdf}</button></span>
      </div>
    </div>`;
};

/* ── Clientes ── */
const pintarClientes = () => {
  const cl = A.obtener().clientes;
  $('#v-clientes').innerHTML = `
    <div class="vista-cab animate-page"><h1 class="h1">Clientes</h1></div>
    <div class="lista cl-lista reveal">${cl.map((c) => `
      <button class="item" data-c="${esc(c.id)}"><div class="r1"><b class="trunca">${esc(c.nombre)}</b></div>
        <div class="r2"><span class="trunca">${esc([c.doc ? `${c.tipoDoc} ${c.doc}` : '', c.ciudad].filter(Boolean).join(' · ') || 'Sin más datos')}</span></div></button>`).join('') ||
      `<div class="vacio"><div class="ei">${ICONOS.clientes}</div>Todavía no hay clientes guardados.<br>Se guardan solos al emitir un documento, o con el botón +.</div>`}</div>`;
  $('#v-clientes').onclick = (e) => {
    const b = e.target.closest('[data-c]');
    if (!b) return;
    const c = A.obtener().clientes.find((x) => x.id === b.dataset.c);
    if (c) abrirFormularioCliente(c, false);
  };
};

const abrirFormularioCliente = (cliente, nuevo) => {
  const c = {...cliente};
  const p = abrirPantalla({titulo: nuevo ? 'Nuevo cliente' : 'Editar cliente', contenido: ''});
  const campo = (k, label, extra = '') => `<div class="field"><label>${label}</label><input data-k="${k}" value="${esc(c[k] || '')}" ${extra} autocomplete="off"></div>`;
  p.cuerpo.innerHTML = `<div class="card pad">
    ${campo('nombre', 'Nombre o razón social')}
    <div class="row2">
      <div class="field"><label>Documento</label><select data-k="tipoDoc">${['NIT', 'CC', 'CE', 'Pasaporte'].map((t) => `<option${t === c.tipoDoc ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
      ${campo('doc', 'Número')}
    </div>
    ${campo('contacto', 'Contacto')}
    ${campo('direccion', 'Dirección')}
    <div class="row2">${comboHTML({k: 'ciudad', label: 'Ciudad', opciones: CIUDADES, valor: c.ciudad})}${campo('telefono', 'Teléfono', 'inputmode="tel"')}</div>
    ${campo('correo', 'Correo', 'type="email"')}
    <button class="btn-primary" data-guardar style="width:100%">Guardar</button>
    ${nuevo ? '' : `<button class="btn-danger" data-borrar style="width:100%;margin-top:10px">${ICONOS.basura} Eliminar</button><div data-conf style="margin-top:10px"></div>`}
  </div>`;
  const alEscribir = (e) => { if (e.target.dataset?.k) c[e.target.dataset.k] = e.target.value; };
  p.cuerpo.addEventListener('input', alEscribir);
  p.cuerpo.addEventListener('change', alEscribir);
  p.cuerpo.querySelector('[data-guardar]').onclick = () => {
    if (!c.nombre.trim()) { aviso('Falta el nombre del cliente', true); return; }
    c.nombre = c.nombre.trim();
    if (A.guardarCliente(c)) { aviso('Cliente guardado'); p.cerrar(); pintarClientes(); }
  };
  p.cuerpo.querySelector('[data-borrar]')?.addEventListener('click', async () => {
    if (await confirmarEn(p.cuerpo.querySelector('[data-conf]'), 'Se eliminará este cliente. Los documentos que ya emitió no se tocan.', 'Eliminar')) {
      A.borrarCliente(c.id); p.cerrar(); pintarClientes(); aviso('Cliente eliminado');
    }
  });
};

/* ── Sin conexión ── */
const registrarSW = () => {
  if (!('serviceWorker' in navigator)) return;
  if (!(location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) return;
  navigator.serviceWorker.register('./service-worker.js').catch((e) => console.warn('Service worker no registrado', e));
};

iniciar();
