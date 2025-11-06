// Utilidades básicas
const qs = (s, ctx = document) => ctx.querySelector(s);
const qsa = (s, ctx = document) => [...ctx.querySelectorAll(s)];

// Año dinámico
qs('#year').textContent = new Date().getFullYear();

// Menú móvil
const burger = qs('#burger');
const nav = qs('#nav');
burger.addEventListener('click', () => {
  const open = nav.style.display === 'block';
  nav.style.display = open ? 'none' : 'block';
  burger.setAttribute('aria-expanded', String(!open));
});

// Animaciones on-scroll (simple)
const inView = (el) => {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight * 0.9;
};
const reveal = () => {
  qsa('.animate-up, .animate-fade').forEach(el => {
    if(!el.dataset.shown && inView(el)){
      el.dataset.shown = 'true';
      el.style.animationPlayState = 'running';
    }
  });
};
// pausa inicial de animación, luego control por JS
qsa('.animate-up, .animate-fade').forEach(el => el.style.animationPlayState = 'paused');
reveal();
addEventListener('scroll', reveal, {passive:true});
addEventListener('resize', reveal);

// Tema claro/oscuro con preferencia persistente
const applyTheme = (mode) => {
  if(mode === 'light') document.documentElement.classList.add('light');
  else document.documentElement.classList.remove('light');
  localStorage.setItem('theme', mode);
  qs('#themeToggle').setAttribute('aria-pressed', mode === 'light' ? 'true' : 'false');
};
const stored = localStorage.getItem('theme');
if(stored){ applyTheme(stored); }
else {
  // respeta preferencia del SO
  const prefersLight = matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(prefersLight ? 'light' : 'dark');
}
qs('#themeToggle').addEventListener('click', () => {
  const next = document.documentElement.classList.contains('light') ? 'dark' : 'light';
  applyTheme(next);
});

// Demo de formulario CTA
const form = qs('.cta__form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = form.querySelector('input[type="email"]').value.trim();
  if(!email){
    alert('Por favor, escribe tu correo.');
    return;
  }
  alert('¡Gracias! Te contactaremos pronto a ' + email);
  form.reset();
});
