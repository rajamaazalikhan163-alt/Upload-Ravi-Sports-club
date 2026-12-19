// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Gallery filter + lightbox
const filterBtns = document.querySelectorAll('[data-filter]');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  document.querySelectorAll('.g-item').forEach(item => {
    item.classList.toggle('hide', f !== 'all' && item.dataset.cat !== f);
  });
}));

const lightboxEl = document.getElementById('lightbox');
if (lightboxEl) {
  const modal = new bootstrap.Modal(lightboxEl);
  document.querySelectorAll('.g-link').forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    document.getElementById('lightboxImg').src = link.dataset.img;
    document.getElementById('lightboxImg').alt = link.dataset.cap;
    document.getElementById('lightboxCap').textContent = link.dataset.cap;
    modal.show();
  }));
}

// Contact form: validation and confirmation
const form = document.getElementById('contactForm');
if (form) {
  const sport = new URLSearchParams(location.search).get('sport');
  if (sport) form.sport.value = sport;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = form.checkValidity();
    form.classList.add('was-validated');
    if (!ok) return;
    const msg = document.getElementById('formSuccess');
    msg.textContent = 'Thanks ' + form.name.value.trim() + ', we received your message and will call you within one working day.';
    msg.classList.remove('d-none');
    form.reset();
    form.classList.remove('was-validated');
  });
}
