(() => {
  'use strict';
  const nav = document.getElementById('siteNav');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const progress = document.getElementById('progress');
  const links = [...nav.querySelectorAll('.nav__link')];
  const sections = links.map(a => document.querySelector(a.hash)).filter(Boolean);

  const setMenu = open => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  const isOpen = () => nav.classList.contains('is-open');

  toggle.addEventListener('click', () => setMenu(!isOpen()));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isOpen()) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', e => { if (isOpen() && !nav.contains(e.target)) setMenu(false); });
  nav.addEventListener('focusout', e => { if (e.relatedTarget && !nav.contains(e.relatedTarget)) setMenu(false); });
  matchMedia('(min-width: 961px)').addEventListener('change', () => setMenu(false));

  const setActive = id => {
    links.forEach(a => {
      const on = a.hash === '#' + id;
      a.classList.toggle('is-active', on);
      on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
    });
    sections.forEach(s => s.classList.toggle('is-current', s.id === id));
  };

  // A section is active while it crosses a thin band just above the middle of the screen.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-40% 0px -59% 0px' });
  sections.forEach(s => observer.observe(s));

  let queued = false;
  const onScroll = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('is-scrolled', scrollY > 10);
    progress.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    // The last section may be too short to reach the observer band.
    if (max > 0 && scrollY >= max - 2) setActive(sections[sections.length - 1].id);
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  onScroll();
})();
