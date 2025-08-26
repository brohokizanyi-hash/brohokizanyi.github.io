/* Mobile menu (hamburguesa) */
const burger = document.querySelector('.burger');
const nav = document.getElementById('primary-nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});

// Close menu on link click (mobile)
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* Hero slider (banner animado) */
const slides = document.querySelectorAll('.slide');
let current = 0;
function showSlide(i){
  slides.forEach((img, idx) => img.classList.toggle('current', idx === i));
}
setInterval(() => {
  current = (current + 1) % slides.length;
  showSlide(current);
}, 4500);

/* Year in footer */
document.getElementById('year').textContent = new Date().getFullYear();

/* Contact form using Fetch to Formspree (reemplaza el action con tu ID real) */
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = 'Enviando…';
  const data = new FormData(form);
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      form.reset();
      statusEl.textContent = '¡Gracias! Tu mensaje fue enviado correctamente.';
    } else {
      const err = await res.json();
      statusEl.textContent = err.errors ? err.errors.map(e => e.message).join(', ') : 'Ocurrió un error al enviar.';
    }
  } catch (err) {
    statusEl.textContent = 'No se pudo conectar. Intenta de nuevo más tarde.';
  }
});