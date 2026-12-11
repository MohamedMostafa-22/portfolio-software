(function () {
  // current year in footer
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // reveal on scroll
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // highlight nav link for the section in view
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var hero = document.querySelector('.hero');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (hero && window.scrollY < hero.offsetHeight - 240) {
          navLinks.forEach(function (a) { a.classList.remove('active'); });
          return;
        }
        navLinks.forEach(function (a, i) {
          a.classList.toggle('active', sections[i] === entry.target);
        });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach(function (s) { if (s) spy.observe(s); });
    window.addEventListener('scroll', function () {
      if (hero && window.scrollY < hero.offsetHeight - 240) {
        navLinks.forEach(function (a) { a.classList.remove('active'); });
      }
    }, { passive: true });
  }

  // click to copy the email address
  var copyBtn = document.querySelector('.copy-email');
  if (copyBtn) {
    var copyTimer;
    var announce = function (ok) {
      var state = copyBtn.querySelector('.copy-state');
      if (state) state.textContent = ok ? 'Copied' : 'Press Ctrl+C';
      copyBtn.classList.add('copied');
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () { copyBtn.classList.remove('copied'); }, 1800);
    };
    copyBtn.addEventListener('click', function () {
      var value = copyBtn.getAttribute('data-copy') || '';
      var fallback = function () {
        var ok = false;
        try {
          var ta = document.createElement('textarea');
          ta.value = value;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-1000px';
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (err) { ok = false; }
        announce(ok);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(function () { announce(true); }, fallback);
      } else {
        fallback();
      }
    });
  }
})();
