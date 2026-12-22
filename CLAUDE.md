# CLAUDE.md — STICK RECEIPT

Bitácora viva. **Leer primero, siempre, antes de tocar nada.**

## Fondo grafito STICK (UI SYSTEM v6, 2026-12-20) — manda sobre lo anterior
- **Regla del Señor Stick:** `#1E1F1F`, el fondo del logo de STICK INDUSTRIES, es el fondo de la app en oscuro **y el de su
  ícono**. Claro: `#F4F4F2`. Tarjetas de vidrio neutro con radio 14 px, en los dos modos. Sin luces ni masas en el fondo.
- **Publicado el 2026-12-20**, con su visto bueno, y revisado en línea.
- Service worker `stickreceipt-v1.3.0`. El acento `#15161b` de los documentos PDF no se tocó: es del documento, no de la app.

## v1.6.0 — vista de iPad y computador (UI SYSTEM §5.5, 2026-12-21) — publicada el 2026-12-21, con su visto bueno
Service worker `stickreceipt-v1.6.0`. Todo el CSS va en el bloque «v1.6.0» al final de `estilos.css`; en `js/app.js` solo
se envolvieron las piezas (`.nv-dos`, `.nv-principal`, `.nv-lateral`, `.hi-filtros`, `.hi-lista`, `.cl-lista`).
- **El celular no cambia.** Desde 768 px el contenido sube de 560 a 1440 px.
- **Inicio:** los cinco tipos en tres columnas (cinco desde 1280 px). Desde 1024 px los tipos van a la izquierda y los recientes
  a la derecha (7 y 5; 8 y 4 desde 1280). Entre 768 y 1023 px los recientes van debajo, en dos columnas.
- **Historial:** las cuatro cifras en una franja con divisores, la de «Por cobrar» más grande. El buscador y el filtro en una
  fila. Los documentos en tarjetas lado a lado (dos columnas, tres desde 1280 px). **No van en tabla** porque cada documento
  lleva sus acciones (pagado, convertir, duplicar, PDF).
- **Clientes:** tarjetas en dos columnas, tres desde 1024 px.
- El editor no cambia: ya tenía dos columnas con la vista previa del PDF desde 980 px.
- **Verificado** en local (`localhost:8732`) con 8 documentos y 4 clientes ficticios, borrados al terminar. Medido en 375, 768,
  820, 1024, 1180, 1440 y 1920 px, en las tres vistas: sin desborde horizontal ni errores de consola. Capturas en oscuro y claro.

## v1.5.0 — dock, riel, inicio y ajustes como BUDGETS (2026-12-21)
**Publicado el 2026-12-21** con el visto bueno del Señor Stick. Service worker `stickreceipt-v1.5.0`.
- **Dock:** píldora por recorte, sin rebote, a 16 px del borde (UI SYSTEM §8). El anterior rebotaba y era más ancho: es el que él notó «raro».
- **Riel lateral** desde 768 px (§9); el dock queda solo para el celular. Ambos salen de `montarNavegacion` (`js/ui.js`).
- **Inicio** con el símbolo de los cuatro cuadros.
- **Ajustes** en hoja inferior (`abrirHoja`, §11); los formularios siguen en `abrirPantalla`.
- La píldora se coloca una sola vez al arrancar, ya visible la app: antes un arranque aplazado podía devolverla a Inicio.
- Íconos de instalación aplanados a `#1E1F1F` y con dirección `?v=6` (esto sí está publicado).
- **Ícono para iOS (`?v=8`, publicado el 2026-12-21 con su visto bueno):** con los íconos del iPhone en modo oscuro, iOS cambiaba el grafito por su degradado casi negro (`#1E1E1E` → `#101010`). La `?v=7` (RGBA con filo) no lo resolvió. Ahora el fondo lleva una textura muy fina (±9 tonos, bloques de 2 px) hecha con `icono_ios.py` (STICK UI SYSTEM, `nucleo/marca`). Este dibujo se probó en la pantalla de inicio de su iPhone: el fondo queda en grafito parejo. **Si se regenera el ícono, volver a pasarlo por ahí.** Falta que él reinstale la app. Archivo: `apple-touch-icon.png`, desde `icon-512.png`.
- **Verificado** en local a 320, 375 y 1280 px, claro y oscuro, sin errores de consola. Falta un iPhone real.

## v1.4.0 — interfaz, conversión de documentos y respaldo en un toque (2026-12-21)
**Publicado el 2026-12-21.** Service worker `stickreceipt-v1.4.0`.
- **Datos por defecto:** la mudanza del 2026-12-17 cambió el origen y el `localStorage` no viaja entre direcciones; es la causa
  probable de que la app apareciera vacía. Si falta el emisor, el inicio ofrece **Cargar respaldo** (`privado/mis-datos.json`).
  Usa `importar(texto, 'completar')`: toma todo del respaldo sin perder lo emitido en ese equipo. Sigue sin haber datos en el sitio.
- **Inicio:** sin rótulo «STICK RECEIPT» ni subtítulos, tipos en dos columnas y los tres documentos recientes.
- **Editor:** cliente primero (resumido si ya está elegido), luego ítems y totales; número, fecha, estado, formato y color
  plegados al final; barra fija con el total y «Guardar y PDF».
- **Convertir** (`CONVERSIONES`, `convertirDoc`): cotización → cobro u orden; orden → cobro o acta; cobro → recibo. El recibo
  lleva el número de la cuenta como referencia y, si no queda saldo, la marca como pagada.
- **Ítems ya usados** (`itemsFrecuentes`) en un menú del editor, y días que lleva por cobrar cada cuenta.
- **Logo:** el Señor Stick eligió la opción A (recibo con borde dentado). De ella salen `LOGO.png` y los cuatro íconos. Fuente: `05. STICK INDUSTRIES/99. MARCA/08. PROPUESTAS/02. LOGOS RECEIPT/opcion-a.png`.
- **Verificado** en local con datos ficticios, en 375 px oscuro y 1280 px claro, sin errores de consola; pruebas de `tools/` en orden. Falta un iPhone real.

## Flecha en la cabecera (UI SYSTEM §6 y §7, 2026-12-21)
- La flecha de STICK INDUSTRIES va a la izquierda de la cabecera; los controles, a la derecha.
- **Publicado el 2026-12-21** con el visto bueno del Señor Stick.

## 1. Qué es

Herramienta del Señor Stick para emitir en PDF, cuando quiera y desde cualquier dispositivo, sus **cuentas de cobro, cotizaciones, recibos de pago, órdenes de servicio y actas de entrega**. Nació el 2026-09-29 porque una empresa cliente pidió una cuenta de cobro como soporte de un pago, y el Señor Stick pidió "algo completo, para no volver a pedírtelo".

Sitio estático, sin build, pensado para **GitHub Pages sirviendo `main` directo, sin workflows** (igual que STICK FIT y STICK QUANTITY).

## 2. Estado actual

**v1.0.0 — PUBLICADA el 2026-09-29** en https://zafirosad.github.io/STICK-RECEIPT/ (repo público `ZafiroSad/STICK-RECEIPT`, GitHub Pages sirviendo `main` desde la raíz, sin workflows). Nombre definitivo: STICK RECEIPT (renombrada el 2026-09-29 desde el nombre de trabajo STICK DOCS).

Verificado en vivo (navegador integrado, 375 px y 1280 px, oscuro y claro): flujo completo de emitir una cuenta de cobro con datos reales, guardado, consecutivos, historial, duplicar, las seis pantallas de ajustes sin scroll lateral ni errores de consola, respaldo (exportar, reemplazar, combinar, archivos inválidos), escape de HTML en nombres, validaciones. Los cinco PDF más un caso de 26 ítems (tres páginas) se generaron con `node tools/probar-pdf.mjs` y se revisaron como imagen. Dinero y valor en letras: 40 comprobaciones en `tools/probar-util.mjs`.

**Verificado en producción:** los 17 archivos responden 200 con el tipo correcto, `privado/` da 404, sin errores de consola, el service worker queda `activated` en el alcance del sitio con los 16 archivos en caché, y el PDF se genera desde el sitio publicado.

**Nota de pruebas:** el navegador integrado no pinta cuando está en segundo plano, así que las transiciones CSS no avanzan y `getComputedStyle` devuelve el color de partida. Para medir colores se apaga la transición un momento (`style.transition = 'none'`); no es un defecto de la aplicación.

**No verificado:** el arranque real sin conexión (solo se comprobó la caché), la vista previa del PDF con `view=FitH` (el visor del navegador integrado la ignora), compartir con `navigator.share` y todo en un iPhone real.

## 3. Decisiones — no re-litigar sin discusión explícita

1. **El sitio es público y no lleva un solo dato personal.** GitHub Pages es público aunque el repo sea privado (salvo planes de pago). Por eso cédula, NIT, firma, logo, clientes y teléfono viven **solo en el `localStorage` del navegador** y viajan con un respaldo JSON. Los datos del Señor Stick están en `privado/mis-datos.json`, **ignorado por Git**, y se cargan una vez con Ajustes → Respaldo. Los placeholders del código son genéricos a propósito.
2. **Cinco tipos de documento** (Cuenta de cobro, Cotización, Recibo de pago, Orden de servicio, Acta de entrega) sobre **un solo editor y un solo diseño de PDF**. El Señor Stick pidió "por lo menos 4"; el quinto casi no cuesta.
3. **Los ítems son la fuente del total en todos los tipos**, incluida la cuenta de cobro (una sola línea). Descuento, IVA y retención van detrás de un interruptor para no ensuciar el caso simple. La retención se llama como el usuario quiera ("Retención en la fuente", "ReteICA") y **resta** del total.
4. **El consecutivo solo avanza si el usuario dejó el número sugerido.** Un número escrito a mano no consume la secuencia. Los borradores sí consumen número.
5. **El cliente se guarda solo al emitir** (casilla activa por defecto) y cada documento guarda **una copia** de los datos del cliente: editar un cliente después no altera documentos ya emitidos.
6. **La vista previa es el PDF real**, no un espejo en HTML. En escritorio (≥ 980 px) va en dos columnas con regeneración a 700 ms; en teléfono, "Ver PDF" abre otra Pantalla. Evita mantener dos renderizadores que se desalineen.
7. **jsPDF vendorizado en `lib/`**, no por CDN: la regla 24 del sistema prohíbe CDN, y así funciona sin conexión. Fuente del PDF: Helvetica estándar (solo Latin-1); `limpio()` en `pdf.js` normaliza comillas, guiones largos y flechas para que no salga un símbolo roto.
8. **La declaración "no responsable de IVA" viene apagada por defecto en el código** y su texto es editable; no se cita artículo alguno. En los datos personales del Señor Stick va **encendida**, por lo que dice su RUT (detalle en `privado/NOTAS-PRIVADAS.md`, fuera de Git). Aun así, confirmar con un contador.
9. **Diseño: STICK UI SYSTEM v2, réplica en CSS puro** (como FIT, QUANTITY y DLI: los valores son los del sistema, no Tailwind). Header de dos controles (recargar y avatar), centro de ajustes en Pantalla con el orden de bloques de §11, dock de tres iconos sin texto, formularios en Pantalla, confirmaciones en el sitio, disco flotante de 56 px solo en Clientes, modo claro obligatorio, hover con puntero fino. **Sin fuentes externas, sin emojis.**
10. **Excepciones respecto al canon (§23):** sin `motion` ni `layoutId` (la píldora del dock viaja con CSS y `--px`/`--pw`, como FIT); sin gráficas, así que no aplican las reglas de dona ni de cifras que cuentan.
12. **Cuatro formatos de PDF para los cinco tipos** (`ESTILOS_PDF` en `almacen.js`, ramas por estilo en `pdf.js`): *clásico* (cajas grises, barra oscura), *minimalista* (solo filetes), *banda* (bloque de color a sangre con el logo sobre placa blanca) y *elegante* (Times, cabecera centrada, filete doble). El estilo va **guardado en cada documento** (`doc.estilo`); los anteriores a los estilos se abren como clásico. El por defecto vive en Ajustes → Valores por defecto. Pedido del Señor Stick: "que sea lo que sea que se emita tenga al menos 3 estilos".
13. **Montos con miles automáticos al teclear** (`formatoVivo` en `util.js`): solo entran dígitos y una coma decimal; el punto lo pone la función y el cursor se recoloca contando dígitos. Los campos de dinero llevan `data-dinero`. `dinero()` agrupa **a mano**: Intl en es-CO no agrupa los números de cuatro cifras (mostraba `$ 1000`).
14. **Icono propio.** `LOGO.png` es el icono de STICK RECEIPT (una hoja con líneas y la marca), distinto al de STICK FIT; de él salen `icon-512`, `icon-192`, `apple-touch-icon` y `favicon`.
15. **Menús desplegables en todo lo que tiene valores habituales** (pedido del Señor Stick): `comboHTML` en `ui.js` pone un menú delante del campo de texto real y «Otro…» lo descubre; el campo (`data-k`) sigue guardando el dato, así que ni el editor ni los ajustes se enteran. Las píldoras de selección (formato, filtro del historial, modo de importación) pasaron a menús. Los valores viven en `js/opciones.js`. Los porcentajes se pasan como texto del número (`'19'`) para que coincidan con la opción.
16. **Color y tamaño del logo son propios de cada documento** (`doc.acento`, `doc.logoEscala`): al crear un documento parten de lo configurado en Ajustes → Marca, y cambiarlos en uno no toca los demás. El PDF usa `doc.acento || emisor.acento`. El tamaño escala el logo en los cuatro estilos (40 a 220 %); el estilo *banda* agranda el bloque de color para que quepa.
17. **Interruptor encendido = verde, apagado = gris, también en modo claro.** El defecto era de especificidad: `html.light .interruptor .pista` (0,3,1) le ganaba a `.interruptor.on .pista` (0,3,0), y en claro el «sí» se veía gris. La regla `html.light .interruptor.on .pista` va justo después.
11. **`requestAnimationFrame` prohibido para mostrar el aviso.** Si la pestaña no pinta, rAF se pospone y el temporizador de salida corría antes que la entrada: el aviso quedaba pegado. Se usa reflow forzado.

## 4. Arquitectura

Ver `README.md` para el mapa de archivos. Lo que no está ahí:

- **Almacén** (`almacen.js`): clave `stickreceipt-v1` en `localStorage`; `mezclar()` completa con valores por defecto lo que falte, así que agregar un campo nuevo no rompe datos viejos. `borrarTodo()` e `importar()` **reasignan** el objeto de estado: quien guarde una referencia a `obtener()` durante mucho tiempo la deja obsoleta (las pantallas se cierran tras esas acciones).
- **Logo y firma** se reducen a 700 y 600 px y se guardan como data URL en el mismo `localStorage` (~5 MB de tope). Si se llena, `alFallar` avisa.
- **PDF** (`pdf.js`): A4, márgenes de 18 mm, cabecera con logo, dos cajas de partes, texto propio del tipo, tabla con salto de página que repite la cabecera, totales, datos de pago, firmas y pie con "Página X de Y". El límite inferior del contenido es `A4.h - M - 6`; el bloque de firma pide 27 mm. **Cada estilo tiene que dejar que una cuenta de cobro completa (dos cajas de datos con dirección y correo, pago y firma) quepa en una hoja**; el elegante lo consigue con una cabecera más baja.
- **Pruebas sin navegador:** `tools/probar-pdf.mjs` corre `pdf.js` en Node con un `window.jspdf` postizo y usa `privado/mis-datos.json` si existe, o datos de muestra si no.

## 5. Cómo se usa el archivo privado

`privado/generar-mis-datos.py` (ignorado por Git) lee el logo de `99. RECURSOS MARCA`, la firma de `01. PERSONAL` y escribe `privado/mis-datos.json` con el emisor completo, los métodos de pago (el primero es el que se propone), los clientes y los documentos ya emitidos, con el consecutivo al día. Se importa en Ajustes → Respaldo → *Reemplazar todo*. Hay que repetirlo en cada dispositivo nuevo (el JSON viaja por Drive o WhatsApp) y cuando se cambie la firma.

## 6. Pendientes y problemas conocidos

- [ ] Probar en un iPhone real: compartir el PDF, anti-zoom, safe areas, teclado.
- [ ] El visor de PDF de la vista previa no siempre ajusta al ancho (`view=FitH`); si en Chrome/Safari reales se ve cortado, cambiar por una vista rasterizada.
- [ ] Consultar con un contador el tratamiento tributario (actividad registrada en el RUT, retención en la fuente que practique el cliente) antes de usar la herramienta con regularidad. Detalle en `privado/NOTAS-PRIVADAS.md`.
- [ ] Ideas aparte, no pedidas: enviar el PDF por WhatsApp desde la herramienta; plantillas de conceptos frecuentes; contrato de prestación de servicios como sexto tipo.

## 7. Historial

- **2026-09-29 — publicada.** Repo público y Pages activados; el sitio tardó unos 45 s en responder. El logo de los PDF pasó a la versión de fondo blanco, recortada al contenido y más grande, y se quitó la leyenda repetida debajo. Al publicar cambios: subir `VERSION` en `service-worker.js`.
- **2026-09-29 — cuenta de cobro CC-001.** Primer uso real: se emitió la primera cuenta de cobro con `tools/emitir-pdf.mjs` (el mismo generador de la app, sin navegador). Ajuste de última hora: el bloque de firma se compactó de 36 a 30 mm para que una cuenta de cobro con las dos cajas de datos completas siga cabiendo en una hoja.
- **2026-09-29 — v1.0.0.** Construida en una tarde a partir de la petición de una cuenta de cobro. Se probó de punta a punta con datos reales en el navegador integrado y se dejó el navegador limpio al terminar. Hallazgos que costaron: los iconos SVG sin tamaño se expanden a todo el botón (regla `.btn-* svg`), el `requestAnimationFrame` pospuesto (decisión 11), y una firma escaneada de 4,4 MB que hubo que recortar y reducir a 180 KB.

## 7. Modo oscuro v3 «Negro puro» (2026-11-24)

El modo oscuro pasó al STICK UI SYSTEM v3; el claro («Campo y Vidrio», `html.light`) no se tocó. Cambios en
`estilos.css` (y `theme-color` de `index.html` a `#000000`):

- **Tokens de `:root`**: fondo `#000000`, rampa zinc neutra, tinta `#ffffff`, colores de sistema iOS,
  tarjeta opaca `--v-fondo:#1c1c1e` sin borde ni sombra, `--v-fondo-2:#2c2c2e`, `--v-blur:none`, masas/grano
  en 0. Como la app ya usaba `--sup`, `--sup-2` y `--campo-input`, esos tres pasan a `#2c2c2e`, `#3a3a3c` y
  `#2c2c2e` (foco `#3a3a3c`).
- **Claro**: el bloque `html.light` solo ganó `--v-fondo-2` y `--v-blur`, para conservar su vidrio.
- **Bloque final «OSCURO v3»**: piezas sueltas sobre la página (`.stat`, buscador, botones del header) =
  `#1c1c1e`; dentro de una tarjeta (`.card`, `.item`, `.it`, `.totales`, `.muestra`) = `#2c2c2e`; campos dentro
  de un ítem del editor = `#3a3a3c`. Dock translúcido `rgba(28,28,30,.72)`; insignias y avisos de error con los
  colores iOS.
- **No se tocó**: el diseño del PDF generado ni sus colores (`pdf.js`).
- **Pendiente (decisión)**: `manifest.json` conserva `background_color`/`theme_color` `#15161b`; cambiarlos a
  `#000000` afecta a la pantalla de arranque de la app instalada en ambos temas, por eso no se movieron.
- **Verificado** en servidor local, en oscuro: inicio, editor de cuenta de cobro (tarjetas, campos, ítem,
  totales, interruptores) y claro sin cambios por tokens. No se recorrieron Ajustes ni Historial.


## 2026-12-17 — Mudanza a stick-industries
El repo pasó a la organización `stick-industries` (orden del Señor Stick: todo lo de GitHub Pages va ahí). Dirección nueva: **https://stick-industries.github.io/STICK-RECEIPT/**; la vieja redirige desde un repo-aviso en ZafiroSad que no se borra. `origin` local: `https://github.com/stick-industries/STICK-RECEIPT.git`.
