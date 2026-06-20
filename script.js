// scroll reveal
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
reveals.forEach(el => io.observe(el));

// nav background on scroll
const navEl = document.querySelector('header.nav');
window.addEventListener('scroll', () => {
  if(window.scrollY > 40){ navEl.style.boxShadow = '0 2px 18px rgba(11,28,57,0.08)'; }
  else { navEl.style.boxShadow = 'none'; }
});
function toggleMenu() {
    document.getElementById("mobileMenu").classList.toggle("show");
}