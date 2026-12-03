/* =========================================================
   Adesh Vadekar — Portfolio interactions
   ========================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle ---------- */
  var themeToggle = document.getElementById('themeToggle');
  themeToggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    document.querySelector('meta[name="theme-color"]').setAttribute('content', next === 'light' ? '#f5f5f3' : '#050505');
    try { localStorage.setItem('av-theme', next); } catch (e) {}
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  function closeMenu() {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
  }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- Header state + active link ---------- */
  var header = document.getElementById('header');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = links.map(function (l) { return document.querySelector(l.getAttribute('href')); }).filter(Boolean);

  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
    var pos = window.scrollY + window.innerHeight * 0.35;
    var current = sections[0];
    sections.forEach(function (s) { if (s.offsetTop <= pos) current = s; });
    links.forEach(function (l) { l.classList.toggle('is-active', l.getAttribute('href') === '#' + current.id); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Role flip notebook ---------- */
  var roles = [
    { label: 'Creative Developer', tag: '✦' },
    { label: 'Web Developer', tag: '</>' },
    { label: 'Python Developer', tag: '>_' },
    { label: 'Digital Marketer', tag: '↗' }
  ];
  var INTERVAL = 3200;
  var flipbook = document.getElementById('flipbook');
  var flipText = document.getElementById('flipText');
  var flipTag = document.getElementById('flipTag');
  var flap = document.getElementById('flipFlap');
  var flapText = flap.querySelector('.flipbook__text');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.role-tab'));
  var dotsWrap = document.getElementById('flipDots');
  var current = 0;
  var timer = null;
  var paused = false;

  root.style.setProperty('--flip-interval', INTERVAL + 'ms');

  var dots = roles.map(function (r, i) {
    var d = document.createElement('button');
    d.type = 'button';
    d.className = 'flipbook__dot';
    d.setAttribute('role', 'tab');
    d.setAttribute('aria-label', 'Show ' + r.label);
    d.addEventListener('click', function () { goTo(i, true); });
    dotsWrap.appendChild(d);
    return d;
  });

  function restartDot() {
    dots.forEach(function (d) { d.classList.remove('is-active'); });
    void dotsWrap.offsetWidth; // restart CSS progress animation
    dots[current].classList.add('is-active');
  }

  function render(index, animate) {
    var prev = flipText.textContent;
    current = index;

    if (animate && !reduceMotion) {
      flapText.textContent = prev;
      flap.classList.remove('is-flipping');
      void flap.offsetWidth;
      flap.classList.add('is-flipping');
      flipText.classList.remove('is-in');
      void flipText.offsetWidth;
      flipText.classList.add('is-in');
    }

    flipText.textContent = roles[index].label;
    flipTag.textContent = roles[index].tag;

    tabs.forEach(function (t, i) {
      var on = i === index;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    restartDot();
  }

  flap.addEventListener('animationend', function () { flap.classList.remove('is-flipping'); });

  function schedule() {
    clearInterval(timer);
    if (paused) return;
    timer = setInterval(function () { render((current + 1) % roles.length, true); }, INTERVAL);
  }

  function goTo(i, user) {
    if (i !== current) render(i, true);
    else restartDot();
    if (user) schedule();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { goTo(i, true); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        var n = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[n].focus();
        goTo(n, true);
      }
    });
  });

  function setPaused(p) {
    paused = p;
    dotsWrap.classList.toggle('is-paused', p);
    if (p) clearInterval(timer);
    else { restartDot(); schedule(); }
  }
  if (window.matchMedia('(hover: hover)').matches) {
    flipbook.addEventListener('mouseenter', function () { setPaused(true); });
    flipbook.addEventListener('mouseleave', function () { setPaused(false); });
  }
  flipbook.addEventListener('click', function () { goTo((current + 1) % roles.length, true); });
  document.addEventListener('visibilitychange', function () { setPaused(document.hidden); });

  // Swipe on touch devices
  var touchX = null;
  flipbook.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  flipbook.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) goTo((current + (dx < 0 ? 1 : -1) + roles.length) % roles.length, true);
    touchX = null;
  });

  render(0, false);
  schedule();

  /* ---------- Motto highlight ---------- */
  var motto = document.querySelectorAll('.motto li');
  var m = 0;
  if (motto.length) {
    motto[0].classList.add('is-lit');
    setInterval(function () {
      motto[m].classList.remove('is-lit');
      m = (m + 1) % motto.length;
      motto[m].classList.add('is-lit');
    }, 1800);
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.style.transitionDelay = Math.min(siblings, 6) * 70 + 'ms';
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Skill bars ---------- */
  var bars = document.querySelectorAll('.bar');
  bars.forEach(function (b) { b.querySelector('span').setAttribute('data-pct', b.dataset.level + '%'); });
  if ('IntersectionObserver' in window) {
    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.querySelector('i').style.width = entry.target.dataset.level + '%';
        barIO.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    bars.forEach(function (b) { barIO.observe(b); });
  } else {
    bars.forEach(function (b) { b.querySelector('i').style.width = b.dataset.level + '%'; });
  }

  /* ---------- Stat counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function countUp(el) {
    var target = parseInt(el.dataset.count, 10);
    if (reduceMotion) { el.textContent = target; return; }
    var start = performance.now();
    var dur = 1400;
    (function step(now) {
      var p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }
  if ('IntersectionObserver' in window) {
    var cIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        countUp(entry.target);
        cIO.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { cIO.observe(c); });
  } else {
    counters.forEach(countUp);
  }

  /* ---------- Project filters ---------- */
  var filters = document.querySelectorAll('.filter');
  var projects = document.querySelectorAll('.project');
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      filters.forEach(function (x) { x.classList.toggle('is-active', x === f); });
      var cat = f.dataset.filter;
      projects.forEach(function (p) {
        var show = cat === 'all' || p.dataset.cat === cat;
        p.classList.toggle('is-hidden', !show);
        if (show) {
          p.classList.remove('is-visible');
          void p.offsetWidth;
          p.classList.add('is-visible');
        }
      });
    });
  });

  /* ---------- Card tilt (pointer devices) ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion) {
    document.querySelectorAll('.tilt').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateX(' + (-y * 6) + 'deg) rotateY(' + (x * 8) + 'deg) translateY(-4px)';
      });
      card.addEventListener('mouseleave', function () { card.style.transform = ''; });
    });

    var glow = document.querySelector('.cursor-glow');
    window.addEventListener('mousemove', function (e) {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, { passive: true });
  }

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 4000);
  }

  /* ---------- Contact form ----------
     On Netlify the form is handled by Netlify Forms.
     On hosts without form handling (e.g. GitHub Pages) it falls back to the visitor's email app. */
  var form = document.getElementById('contactForm');
  var statusEl = document.getElementById('formStatus');
  var email = document.getElementById('contactEmail').textContent.trim();

  function mailtoFallback(data) {
    var subject = data.get('subject') || 'Hello from your portfolio';
    var body = data.get('message') + '\n\n— ' + data.get('name') + ' (' + data.get('email') + ')';
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.querySelector('.btn__label');
    var data = new FormData(form);
    btn.disabled = true;
    label.textContent = 'Sending…';
    statusEl.classList.remove('is-error');
    statusEl.textContent = '';

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString()
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Form endpoint unavailable');
        form.reset();
        statusEl.textContent = 'Thanks! Your message is on its way.';
        showToast('Message sent — I’ll be in touch soon ✦');
      })
      .catch(function () {
        statusEl.textContent = 'Opening your email app to send the message…';
        mailtoFallback(data);
      })
      .finally(function () {
        btn.disabled = false;
        label.textContent = 'Send message';
      });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
