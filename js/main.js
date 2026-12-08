/* Stride Kinetics - small progressive enhancements. Site works without JS. */
(function () {
  var rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  // success pulse (restartable)
  function pulse(el) {
    if (!el || rm) return;
    el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse');
    el.addEventListener('animationend', function () { el.classList.remove('pulse'); }, { once: true });
  }

  // mobile menu
  var mb = $('.mb'), nav = $('#nav');
  if (mb && nav) {
    mb.addEventListener('click', function () {
      var o = mb.getAttribute('aria-expanded') !== 'true';
      mb.setAttribute('aria-expanded', o); nav.classList.toggle('open', o);
      document.body.classList.toggle('nav-open', o);
    });
    // tap the dimmed page to close
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !e.target.closest('.hd')) mb.click();
    });
    var wide = matchMedia('(min-width: 901px)');
    var onWide = function () { if (wide.matches && nav.classList.contains('open')) mb.click(); };
    wide.addEventListener ? wide.addEventListener('change', onWide) : wide.addListener(onWide);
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

  // contact form: opens the visitor's email app with the details filled in (no third-party service)
  var cf = $('#cf');
  if (cf) cf.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = $('button[type=submit]', cf), fm = $('#fm');
    if (btn.getAttribute('aria-busy') === 'true') return;
    var f = cf.elements, g = function (n) { return (f[n] && f[n].value || '').trim(); };
    if (g('_honey')) return;
    var label = btn.textContent;
    btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Sending…'; fm.textContent = '';
    fetch('https://formsubmit.co/ajax/faraz@stridekinetics.ca', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        _subject: 'Call request: ' + (g('team') || g('name')),
        _template: 'table', _captcha: 'false', _replyto: g('contact').indexOf('@') > -1 ? g('contact') : undefined,
        Name: g('name'), Contact: g('contact'), 'Team/Club': g('team'), Sport: g('sport'), 'Roster size': g('roster'), Message: g('message')
      })
    }).then(function (r) { return r.json().then(function (d) { if (!r.ok || String(d.success) !== 'true') throw 0; }); })
      .then(function () {
        cf.reset(); btn.textContent = 'Sent'; fm.textContent = 'Thanks, we got it. We typically respond within one business day.';
        pulse(btn); setTimeout(function () { btn.textContent = label; }, 3000);
      })
      .catch(function () {
        btn.textContent = label;
        fm.innerHTML = 'That didn&rsquo;t send. Try again, or email <a href="mailto:faraz@stridekinetics.ca">faraz@stridekinetics.ca</a>.';
      })
      .then(function () { btn.removeAttribute('aria-busy'); });
  });})();
