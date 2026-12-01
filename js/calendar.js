(function () {
  'use strict';
  var KEY = 'adviento-abiertos';
  var ICONOS = { carta: '💌', foto: '📷', audio: '🎵', video: '🎬', enlace: '🔗', cupon: '🎟️' };
  var regalos = (typeof REGALOS !== 'undefined' && Array.isArray(REGALOS)) ? REGALOS.slice().sort(function (a, b) { return a.dia - b.dia; }) : [];
  var abiertos = [];
  try { abiertos = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { abiertos = []; }

  function hoy() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function disponible(r) { return hoy() >= r.fecha; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fechaBonita(f) { return new Date(f + 'T00:00:00').toLocaleDateString('es', { day: 'numeric', month: 'long' }); }
  function guardar() { try { localStorage.setItem(KEY, JSON.stringify(abiertos)); } catch (e) {} }

  var grid = document.getElementById('calendario');
  var modal = document.getElementById('modal');
  var body = document.getElementById('modalBody');

  function progreso() {
    var n = regalos.filter(function (r) { return abiertos.indexOf(r.dia) > -1; }).length;
    document.getElementById('barra').style.width = (regalos.length ? n / regalos.length * 100 : 0) + '%';
    document.getElementById('progresoTxt').textContent = n + ' de ' + regalos.length + ' sorpresas abiertas';
  }

  function pintar() {
    grid.innerHTML = '';
    regalos.forEach(function (r) {
      var b = document.createElement('button');
      var ok = disponible(r), abierto = abiertos.indexOf(r.dia) > -1;
      b.className = 'dia' + (r.dia === 24 ? ' especial' : '') + (!ok ? ' bloqueado' : '') + (abierto ? ' abierto' : '');
      b.innerHTML = '<span class="num">' + r.dia + '</span><span class="ico">' + (!ok ? '🔒' : abierto ? (ICONOS[r.tipo] || '❤️') : (r.dia === 24 ? '🎅' : '❤️')) + '</span>';
      b.setAttribute('aria-label', 'Día ' + r.dia + (ok ? (abierto ? ', abierto' : ', disponible') : ', se abre el ' + fechaBonita(r.fecha)));
      b.addEventListener('click', function () {
        if (!ok) {
          b.classList.remove('sacude'); void b.offsetWidth; b.classList.add('sacude');
          toast('Este se abre el ' + fechaBonita(r.fecha) + ' 🔒');
          return;
        }
        abrir(r);
      });
      grid.appendChild(b);
    });
    progreso();
  }

  function contenido(r) {
    var c = r.contenido || '', t = r.tipo;
    if (t === 'foto') return '<img class="foto" src="' + esc(c) + '" alt="' + esc(r.titulo) + '" onerror="this.outerHTML=\'<p class=nota>Aquí irá una foto 📷</p>\'">';
    if (t === 'audio') return '<audio controls preload="none" src="' + esc(c) + '"></audio>';
    if (t === 'video') return '<video controls playsinline preload="metadata" src="' + esc(c) + '"></video>';
    if (t === 'enlace') return /^https?:\/\//i.test(c) ? '<a class="btn" href="' + esc(c) + '" target="_blank" rel="noopener">Abrir mi sorpresa</a>' : '<p class="nota">Enlace pendiente</p>';
    if (t === 'cupon') {
      var l = c.split('\n'), cab = l.shift();
      return '<div class="cupon"><strong>' + esc(cab) + '</strong><p>' + esc(l.join('\n')) + '</p></div>';
    }
    return '<p class="carta">' + esc(c) + '</p>';
  }

  function abrir(r) {
    var primera = abiertos.indexOf(r.dia) === -1;
    if (primera) { abiertos.push(r.dia); guardar(); }
    body.innerHTML = '<p class="fecha-modal">Día ' + r.dia + '</p><h2>' + esc(r.titulo) + '</h2>' + contenido(r) + (r.mensaje ? '<p class="extra">' + esc(r.mensaje) + '</p>' : '');
    modal.classList.toggle('especial', r.dia === 24);
    modal.hidden = false;
    document.getElementById('cerrar').focus();
    if (primera) estallido();
    pintar();
  }

  function cerrar() {
    modal.hidden = true;
    body.querySelectorAll('audio,video').forEach(function (m) { m.pause(); });
    body.innerHTML = '';
  }

  function estallido() {
    var card = modal.querySelector('.modal-card');
    var simbolos = ['❤️', '✨', '💗', '❄️', '⭐'];
    for (var i = 0; i < 18; i++) {
      var s = document.createElement('span');
      s.className = 'chispa';
      s.textContent = simbolos[i % simbolos.length];
      s.style.setProperty('--dx', (Math.random() * 300 - 150) + 'px');
      s.style.setProperty('--dy', (-60 - Math.random() * 220) + 'px');
      s.style.animationDelay = (Math.random() * 0.2) + 's';
      card.appendChild(s);
      setTimeout(function (el) { el.remove(); }, 1600, s);
    }
  }

  var tt;
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('ver');
    clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('ver'); }, 2200);
  }

  document.getElementById('cerrar').addEventListener('click', cerrar);
  modal.addEventListener('click', function (e) { if (e.target === modal) cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) cerrar(); });

  var nieve = document.getElementById('nieve');
  for (var i = 0; i < 22; i++) {
    var c = document.createElement('span');
    c.textContent = i % 5 === 0 ? '❤' : '❄';
    c.style.left = (Math.random() * 100) + '%';
    c.style.fontSize = (10 + Math.random() * 14) + 'px';
    c.style.animationDuration = (9 + Math.random() * 10) + 's';
    c.style.animationDelay = (-Math.random() * 15) + 's';
    nieve.appendChild(c);
  }

  if (!regalos.length) grid.innerHTML = '<p class="nota">No se encontraron regalos. Revisa js/regalos.js</p>';
  pintar();
})();
