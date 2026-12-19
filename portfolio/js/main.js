(() => {
  'use strict';
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  reveals.forEach(el => io.observe(el));

  const box = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const title = document.getElementById('lightbox-title');
  const download = document.getElementById('lightbox-download');
  let opener = null;

  document.querySelectorAll('[data-cert]').forEach(button => button.addEventListener('click', () => {
    const { cert, file, title: name } = button.dataset;
    opener = button;
    img.src = cert;
    img.alt = `${name}, full certificate`;
    title.textContent = name;
    download.href = file;
    download.setAttribute('download', 'Kowsik_S_' + file.split('/').pop());
    box.showModal();
    document.body.style.overflow = 'hidden';
  }));
  document.getElementById('lightbox-close').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  box.addEventListener('close', () => { document.body.style.overflow = ''; opener?.focus(); });
})();
