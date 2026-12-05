// Sticky header shadow
const header = document.querySelector('header.site');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

// Mobile menu
const btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); btn.setAttribute('aria-expanded', false);
}));

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), {threshold:.12, rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Contact form: opens the visitor's email app (swap for a form service when hosting)
document.getElementById('contact-form')?.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target;
  const body = `Name: ${f.name.value}\nEmail: ${f.email.value}\nPhone: ${f.phone.value}\n\n${f.message.value}`;
  location.href = `mailto:mailbox@newarkdentalcenter.com?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(body)}`;
  document.getElementById('form-ok').style.display = 'block';
});

// "Open now" badge, based on office time (Pacific)
try {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone:'America/Los_Angeles', weekday:'short', hour:'numeric', hourCycle:'h23'})
    .formatToParts(new Date()).map(p => [p.type, p.value]));
  const open = !['Sat','Sun'].includes(parts.weekday) && +parts.hour >= 9 && +parts.hour < 18;
  const b = document.getElementById('open-badge');
  if (!b) throw 0;
  b.textContent = open ? 'Open now' : 'Closed now';
  b.classList.toggle('is-open', open);
  b.hidden = false;
} catch (e) {}

// Star rating: draws 5 stars filled to match data-rating (e.g. 4.5)
document.querySelectorAll('.stars[data-rating]').forEach((el, n) => {
  const r = parseFloat(el.dataset.rating) || 0;
  const path = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z';
  el.innerHTML = [0, 1, 2, 3, 4].map(i => {
    const fill = Math.max(0, Math.min(1, r - i)) * 100, id = `s${n}-${i}`;
    return `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="${id}"><stop offset="${fill}%" stop-color="#f2a93b"/><stop offset="${fill}%" stop-color="#e3e8ee"/></linearGradient></defs><path d="${path}" fill="url(#${id})"/></svg>`;
  }).join('');
});

document.getElementById('yr').textContent = new Date().getFullYear();
