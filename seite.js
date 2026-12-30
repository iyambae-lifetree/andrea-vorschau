(function () {
  'use strict';
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Menü am Handy
  var knopf = document.querySelector('.menueknopf');
  var menue = document.getElementById('menue');
  if (knopf && menue) {
    document.documentElement.classList.add('mit-js');
    knopf.hidden = false;
    var schalte = function (auf) {
      knopf.setAttribute('aria-expanded', String(auf));
      menue.classList.toggle('offen', auf);
    };
    knopf.addEventListener('click', function () {
      schalte(knopf.getAttribute('aria-expanded') !== 'true');
    });
    menue.addEventListener('click', function (e) { if (e.target.closest('a')) schalte(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && knopf.getAttribute('aria-expanded') === 'true') { schalte(false); knopf.focus(); }
    });
  }

  // Die Übung: alles bleibt im Arbeitsspeicher dieser Seite.
  var form = document.getElementById('uebung-form');
  if (!form) return;
  var feld = document.getElementById('satz');
  var liste = document.getElementById('zeilen');
  var herzen = document.getElementById('herzen');
  var stand = document.getElementById('stand');
  var nummer = document.getElementById('nummer');
  var anfangText = document.getElementById('satzanfang');
  var schreibzeile = form.querySelector('.schreibzeile');
  var saetze = { 'Ich bin': [], 'Ich will': [], 'Ich kann': [], 'Ich darf': [] };
  var NS = 'http://www.w3.org/2000/svg';

  for (var i = 0; i < 100; i++) {
    var svg = document.createElementNS(NS, 'svg');
    var use = document.createElementNS(NS, 'use');
    svg.setAttribute('viewBox', '0 0 24 22');
    use.setAttribute('href', '#herz');
    svg.appendChild(use);
    herzen.appendChild(svg);
  }

  function anfang() { return form.elements.anfang.value; }

  function zeige() {
    var a = anfang(), s = saetze[a];
    liste.textContent = '';
    s.forEach(function (text) {
      var li = document.createElement('li');
      var vorne = document.createElement('span');
      var hinten = document.createElement('span');
      vorne.textContent = a + ' ';
      hinten.textContent = text;
      hinten.className = 'geschrieben';
      li.append(vorne, hinten);
      liste.appendChild(li);
    });
    liste.scrollTop = liste.scrollHeight;
    if (s.length > 5) liste.tabIndex = 0; else liste.removeAttribute('tabindex');
    Array.prototype.forEach.call(herzen.children, function (h, n) { h.classList.toggle('voll', n < s.length); });
    anfangText.textContent = a;
    nummer.textContent = (s.length + 1) + '.';
    schreibzeile.hidden = s.length >= 100;
    var rest = 100 - s.length;
    stand.textContent = !s.length ? 'Noch 100 Zeilen Platz. Gespeichert wird nichts.'
      : rest === 0 ? 'HERZLICHEN GLÜCKWUNSCH!!! Alle hundert Zeilen sind voll.'
      : s.length + ' von 100. Noch Platz für ' + rest + (rest === 1 ? ' Zeile.' : ' Zeilen.');
  }

  function dazu(a, text) {
    text = text.trim();
    if (!text || saetze[a].length >= 100) return false;
    saetze[a].push(text);
    return true;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (dazu(anfang(), feld.value)) { feld.value = ''; zeige(); }
    else if (!feld.value.trim()) { stand.textContent = 'Die Zeile ist noch leer. Schreib das erste Wort, das dir einfällt.'; }
    feld.focus();
  });
  form.addEventListener('change', function (e) { if (e.target.name === 'anfang') zeige(); });
  zeige();

  // Oben geschriebener Satz wird die erste Zeile der Übung.
  var erster = document.getElementById('erster-satz');
  erster.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.isComposing || !dazu('Ich bin', erster.value)) return;
    e.preventDefault();
    form.elements.anfang.value = 'Ich bin';
    zeige();
    form.scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'center' });
    feld.focus({ preventScroll: true });
  });

  // Ein kurzer Anstoß auf der Linie, einmal, unter fünf Sekunden.
  if (!ruhig) {
    var worte = ['mehr als genug', 'ein Geschenk', 'wertvoll'], w = 0, b = 0, uhr;
    var tippe = function () {
      if (document.activeElement === erster || erster.value) { erster.placeholder = 'wertvoll'; return; }
      b++;
      erster.placeholder = worte[w].slice(0, b);
      if (b < worte[w].length) uhr = setTimeout(tippe, 55);
      else if (w < worte.length - 1) { w++; b = 0; uhr = setTimeout(tippe, 750); }
    };
    erster.addEventListener('focus', function () { clearTimeout(uhr); erster.placeholder = 'wertvoll'; });
    uhr = setTimeout(tippe, 500);
  }
})();
