// Home: menù di OGGI (pranzo e cena) dai JPG del Ciliegio-Menu su GitHub. Nessun selettore: i due menù restano visibili tutto il giorno.
(function () {
  'use strict';
  var box = document.querySelector('[data-today]');
  if (!box) return;
  var lang = document.documentElement.lang === 'en' ? 'en' : 'it';
  var BASE = 'https://raw.githubusercontent.com/shopilciliegio-ship-it/Ciliegio-Menu/main/immagini-sito/';
  var T = {
    it: { days: ['Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'], lunch: 'Pranzo', dinner: 'Cena', zoom: 'tocca per ingrandire',
          months: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'] },
    en: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], lunch: 'Lunch', dinner: 'Dinner', zoom: 'tap to enlarge',
          months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] }
  }[lang];
  var NAMES = ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'];
  var now = new Date(), d = (now.getDay() + 6) % 7;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function url(s) { return BASE + encodeURIComponent(pad(2 + d * 2 + s) + '-' + NAMES[d] + '-' + (s ? 'cena' : 'pranzo') + (lang === 'en' ? '-en' : '') + '.jpg'); }
  var list = [url(0), url(1)];

  var dt = box.querySelector('[data-today-date]');
  if (dt) dt.textContent = T.days[d] + ' ' + now.getDate() + ' ' + T.months[now.getMonth()];

  // lightbox
  var lb = document.createElement('div');
  lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button type="button" class="x" aria-label="×">&times;</button><button type="button" class="p" aria-label="‹">&#8249;</button><img src="" alt=""><button type="button" class="n" aria-label="›">&#8250;</button>';
  document.body.appendChild(lb);
  var im = lb.querySelector('img'), cur = 0;
  function show(i) { cur = (i + 2) % 2; im.src = list[cur]; lb.classList.add('open'); }
  function hide() { lb.classList.remove('open'); im.removeAttribute('src'); }
  lb.querySelector('.x').addEventListener('click', hide);
  lb.querySelector('.p').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.n').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) hide(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') hide();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });

  var stage = box.querySelector('[data-today-stage]'), fail = 0;
  [0, 1].forEach(function (s) {
    var fig = document.createElement('figure'); fig.className = 'menu-fig';
    var cap = document.createElement('figcaption'); cap.textContent = s ? T.dinner : T.lunch;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'menu-img';
    b.setAttribute('aria-label', (s ? T.dinner : T.lunch) + ' (' + T.zoom + ')');
    var i = document.createElement('img'); i.alt = (s ? T.dinner : T.lunch); i.width = 650; i.height = 919;
    i.addEventListener('load', function () { box.hidden = false; });
    i.addEventListener('error', function () { fail++; fig.remove(); if (fail === 2) box.hidden = true; });
    i.src = list[s];
    b.appendChild(i); b.addEventListener('click', function () { show(s); });
    fig.appendChild(cap); fig.appendChild(b); stage.appendChild(fig);
  });
})();
