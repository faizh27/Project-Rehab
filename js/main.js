/* Stride Kinetics - small progressive enhancements. Site works without JS. */
(function () {
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // mobile menu
  var mb = $('.mb'), nav = $('#nav');
  if (mb && nav) {
    mb.addEventListener('click', function () {
      var o = mb.getAttribute('aria-expanded') !== 'true';
      mb.setAttribute('aria-expanded', o); nav.classList.toggle('open', o);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { mb.click(); mb.focus(); }
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { if (nav.classList.contains('open')) mb.click(); }); });
  }

  // scroll reveal (content is never hidden without JS)
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    $$('.rv').forEach(function (el) { io.observe(el); });

    // stat counters
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; co.unobserve(e.target);
        if (rm) return;
        var n = +e.target.dataset.n, s = e.target.dataset.s || '', t0 = performance.now();
        (function f(t) {
          var p = Math.min(1, (t - t0) / 900);
          e.target.textContent = Math.round(n * p) + (p >= 1 ? s : '');
          if (p < 1) requestAnimationFrame(f);
        })(t0);
      });
    }, { threshold: 0.6 });
    $$('.num').forEach(function (el) { co.observe(el); });
  } else { $$('.rv').forEach(function (el) { el.classList.add('in'); }); }

  // service cards (tap or keyboard toggles; hover also works on desktop via CSS)
  $$('.sc:not(.static)').forEach(function (c) {
    var b = $('h3 button', c); if (!b) return;
    b.addEventListener('click', function () {
      var o = !c.classList.contains('open'); c.classList.toggle('open', o); b.setAttribute('aria-expanded', o);
    });
  });

  // hero parallax (hero only, gentle) and sticky bar
  var hero = $('.hero'), bg = $('.hero-bg'), bar = $('#bar'), tk = false;
  function onScroll() {
    tk = false; var y = window.scrollY, hh = hero ? hero.offsetHeight : 240;
    if (bg && !rm && y < hh) bg.style.setProperty('--py', (y * 0.15) + 'px');
    if (bar) bar.classList.toggle('on', y > hh - 60);
  }
  addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // testimonial slider (slow auto advance, pausable)
  var sl = $$('.slide');
  if (sl.length) {
    var i = 0, paused = rm, hov = false, box = $('.slider');
    var show = function (k) { sl[i].classList.remove('on'); i = (k + sl.length) % sl.length; sl[i].classList.add('on'); };
    var pp = $('#pp'); pp.textContent = paused ? 'Play' : 'Pause';
    $('#nx').addEventListener('click', function () { show(i + 1); });
    $('#pv').addEventListener('click', function () { show(i - 1); });
    pp.addEventListener('click', function () { paused = !paused; pp.textContent = paused ? 'Play' : 'Pause'; });
    box.addEventListener('mouseenter', function () { hov = true; });
    box.addEventListener('mouseleave', function () { hov = false; });
    setInterval(function () { if (!paused && !hov && !box.contains(document.activeElement)) show(i + 1); }, 7000);
  }

  // contact form: no handler supplied yet
  var cf = $('#cf');
  if (cf) cf.addEventListener('submit', function (e) {
    e.preventDefault();
    $('#fm').textContent = 'Form is not connected yet. [FORM HANDLER - TO SUPPLY]';
  });
})();
