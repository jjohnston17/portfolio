// Shared behavior for the professional pages
(function () {
  // Solid navbar after scrolling
  const nav = document.getElementById('mainNav');
  const onScroll = () => nav && nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Close the mobile menu after a link is tapped
  document.querySelectorAll('#navLinks .nav-link, #navLinks .btn').forEach((a) => {
    a.addEventListener('click', () => {
      const menu = document.getElementById('navLinks');
      if (menu && menu.classList.contains('show') && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Reveal on scroll + count-up stats
  const countUp = (el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '', prefix = el.dataset.prefix || '';
    const start = performance.now(), dur = 1200;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      el.textContent = prefix + Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      e.target.querySelectorAll('.progress-bar[data-width]').forEach((b) => (b.style.width = b.dataset.width));
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  // Typing effect in the hero
  const typed = document.getElementById('typed');
  if (typed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const words = ['clear decisions', 'sharper forecasts', 'winning pitches', 'better questions'];
    let w = 0, i = words[0].length, deleting = true;
    const step = () => {
      const word = words[w];
      typed.textContent = word.slice(0, i);
      if (deleting) {
        if (i-- === 0) { deleting = false; w = (w + 1) % words.length; i = 0; }
        setTimeout(step, 45);
      } else {
        if (i++ === words[w].length) { deleting = true; setTimeout(step, 1800); return; }
        setTimeout(step, 85);
      }
    };
    setTimeout(step, 2200);
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
