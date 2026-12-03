// Tüm sayfalarda ortak: yıl, mobil menü, koyu/açık tema
(function () {
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

  // Mobil menü
  var nav = document.getElementById('nav'), menuBtn = document.getElementById('menuBtn');
  if (nav && menuBtn) {
    menuBtn.addEventListener('click', function () { nav.classList.toggle('show'); });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('show'); });
    });
  }

  // Tema
  var root = document.documentElement, d = document.getElementById('t-dark'), l = document.getElementById('t-light');
  function setTheme(t) {
    root.setAttribute('data-theme', t);
    if (d) d.classList.toggle('on', t === 'dark');
    if (l) l.classList.toggle('on', t === 'light');
    try { localStorage.setItem('theme', t); } catch (e) {}
  }
  try { var saved = localStorage.getItem('theme'); if (saved) setTheme(saved); } catch (e) {}
  if (d) d.addEventListener('click', function () { setTheme('dark'); });
  if (l) l.addEventListener('click', function () { setTheme('light'); });
})();
