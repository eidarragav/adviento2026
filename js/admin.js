// ============================================================
//  CREDENCIALES DEL PANEL — cámbialas aquí
// ============================================================
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'Santa2026!';
// AVISO: estas credenciales son visibles para cualquiera que vea el código
// fuente. Sirven solo para evitar accesos por descuido, no son seguridad real.
// ============================================================

(function () {
  'use strict';
  var BORRADOR = 'adviento-borrador';
  var SESION = 'adviento-admin';
  var ENCABEZADO = '// Regalos del calendario de Adviento.\n// Archivo generado desde admin.html. Reemplaza js/regalos.js con este archivo.\nconst REGALOS = ';
  var TIPOS = { carta: 'Carta o mensaje', foto: 'Fotografía', audio: 'Audio', video: 'Video', enlace: 'Enlace externo', cupon: 'Cupón o vale' };
  var AYUDA = {
    carta: 'Escribe el texto. Los saltos de línea se respetan.',
    foto: 'Ruta relativa a la imagen, por ejemplo: assets/images/dia06.jpg',
    audio: 'Ruta relativa al audio, por ejemplo: assets/audio/dia07.mp3',
    video: 'Ruta relativa al video, por ejemplo: assets/video/dia08.mp4',
    enlace: 'URL completa, por ejemplo: https://www.youtube.com/...',
    cupon: 'La primera línea es el encabezado del vale; el resto, la descripción.'
  };
  var CAMPOS = ['dia', 'titulo', 'tipo', 'contenido', 'mensaje', 'fecha'];
  var $ = function (id) { return document.getElementById(id); };
  var originales = clonar(REGALOS);
  var regalos, actual = 0, hayBorrador = false;

  function clonar(x) { return JSON.parse(JSON.stringify(x)); }
  function normalizar(arr) {
    var out = [];
    for (var d = 1; d <= 24; d++) {
      var r = (arr || []).filter(function (x) { return x.dia === d; })[0] || {};
      out.push({ dia: d, titulo: r.titulo || 'Día ' + d, tipo: TIPOS[r.tipo] ? r.tipo : 'carta', contenido: r.contenido || '', mensaje: r.mensaje || '', fecha: r.fecha || '2026-12-' + String(d).padStart(2, '0') });
    }
    return out;
  }
  function cargar() {
    try {
      var b = JSON.parse(localStorage.getItem(BORRADOR));
      if (Array.isArray(b)) { hayBorrador = true; return normalizar(b); }
    } catch (e) {}
    return normalizar(originales);
  }
  function guardarBorrador() {
    try { localStorage.setItem(BORRADOR, JSON.stringify(regalos)); hayBorrador = true; } catch (e) {}
    estado('Cambios guardados como borrador en este navegador. Descarga regalos.js para publicarlos.');
  }
  function estado(t) { $('estado').textContent = t; }

  function lista() {
    $('lista').innerHTML = '';
    regalos.forEach(function (r, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.className = i === actual ? 'sel' : '';
      b.innerHTML = '<b>' + r.dia + '</b> <span></span><em></em>';
      b.querySelector('span').textContent = r.titulo;
      b.querySelector('em').textContent = TIPOS[r.tipo];
      b.addEventListener('click', function () { actual = i; lista(); formulario(); });
      li.appendChild(b); $('lista').appendChild(li);
    });
  }
  function formulario() {
    var r = regalos[actual];
    $('editTitulo').textContent = 'Día ' + r.dia;
    $('fTitulo').value = r.titulo; $('fTipo').value = r.tipo; $('fContenido').value = r.contenido;
    $('fMensaje').value = r.mensaje; $('fFecha').value = r.fecha; $('ayuda').textContent = AYUDA[r.tipo];
  }
  function leer() {
    var r = regalos[actual];
    r.titulo = $('fTitulo').value; r.tipo = $('fTipo').value; r.contenido = $('fContenido').value;
    r.mensaje = $('fMensaje').value; r.fecha = $('fFecha').value || r.fecha;
    $('ayuda').textContent = AYUDA[r.tipo];
    guardarBorrador(); lista();
  }
  function descargar() {
    var out = regalos.map(function (r) { var o = {}; CAMPOS.forEach(function (k) { o[k] = r[k]; }); return o; });
    var blob = new Blob([ENCABEZADO + JSON.stringify(out, null, 2) + ';\n'], { type: 'text/javascript;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'regalos.js';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    estado('Descargado. Sube ese regalos.js a la carpeta js/ de tu repositorio de GitHub.');
  }
  function iniciar() {
    $('login').hidden = true; $('app').hidden = false;
    Object.keys(TIPOS).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = TIPOS[k]; $('fTipo').appendChild(o); });
    regalos = cargar(); lista(); formulario();
    if (hayBorrador) estado('Estás viendo tu borrador local. Descarga regalos.js para publicarlo.');
    ['fTitulo', 'fTipo', 'fContenido', 'fMensaje', 'fFecha'].forEach(function (id) { $(id).addEventListener('input', leer); });
    $('descargar').addEventListener('click', descargar);
    $('restaurar').addEventListener('click', function () {
      regalos[actual] = normalizar(originales)[actual]; guardarBorrador(); lista(); formulario();
    });
    $('descartar').addEventListener('click', function () {
      if (!confirm('¿Descartar el borrador y volver a lo que hay en regalos.js?')) return;
      try { localStorage.removeItem(BORRADOR); } catch (e) {}
      regalos = normalizar(originales); hayBorrador = false; lista(); formulario(); estado('Borrador descartado.');
    });
    $('salir').addEventListener('click', function () { sessionStorage.removeItem(SESION); location.reload(); });
  }

  $('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if ($('usr').value === ADMIN_USER && $('pwd').value === ADMIN_PASS) {
      try { sessionStorage.setItem(SESION, '1'); } catch (x) {}
      iniciar();
    } else { $('loginError').hidden = false; }
  });
  try { if (sessionStorage.getItem(SESION) === '1') iniciar(); } catch (e) {}
})();
