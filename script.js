// Navbar becomes solid on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));

// Mobile menu
const toggle = document.getElementById('toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
  menu.classList.toggle('open');
  toggle.classList.toggle('open');
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open'); toggle.classList.remove('open');
}));

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Testimonial slider (auto + dots)
const track = document.getElementById('track');
const slides = track.children.length;
const dotsBox = document.getElementById('dots');
let i = 0;
for (let d = 0; d < slides; d++) {
  const b = document.createElement('button');
  if (d === 0) b.classList.add('active');
  b.addEventListener('click', () => go(d));
  dotsBox.appendChild(b);
}
const dots = dotsBox.children;
function go(n) {
  i = (n + slides) % slides;
  track.style.transform = `translateX(-${i * 100}%)`;
  [...dots].forEach((d, k) => d.classList.toggle('active', k === i));
}
setInterval(() => go(i + 1), 5500);
