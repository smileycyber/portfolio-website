// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');
 
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', isOpen);
});
 
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});
 
document.addEventListener('click', (e) => {
  if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove('active');
  }
});
 
// ===== NAVBAR SCROLL STYLE =====
const navbar = document.getElementById('navbar');
 
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });
 
// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
 
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
 
sections.forEach(s => sectionObserver.observe(s));
 
// ===== CONTACT FORM (front-end only) =====
const form     = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
 
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name    = document.getElementById('name').value.trim();
  const email   = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
 
  if (!name || !email || !message) {
    formNote.textContent = 'Please fill in all fields.';
    formNote.style.color = '#ff6b6b';
    return;
  }
 
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formNote.textContent = 'Please enter a valid email.';
    formNote.style.color = '#ff6b6b';
    return;
  }
 
  formNote.textContent = "Message sent! I'll get back to you soon.";
  formNote.style.color = '#00d4aa';
  form.reset();
  setTimeout(() => { formNote.textContent = ''; }, 5000);
});