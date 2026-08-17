const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('open', !open);
    document.body.classList.toggle('menu-open', !open);
  });
  nav.addEventListener('click', e => { if (e.target.matches('a')) { toggle.setAttribute('aria-expanded','false'); nav.classList.remove('open'); document.body.classList.remove('menu-open'); } });
}

const form = document.querySelector('#inquiry-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  const status = form.querySelector('.form-status');
  status.textContent = 'Thanks—this demo form is ready for a future backend. To schedule now, please call 239-455-3312.';
  status.focus?.();
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('has-motion');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){ entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
