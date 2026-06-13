/* =============================================
   SWACHH360 - NAVBAR.JS
   Mobile hamburger toggle, sticky navbar
   shadow on scroll, and active link highlight.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('nav-menu');

  // ---------- Mobile Menu Toggle ----------
  if (hamburger && navbar) {
    hamburger.addEventListener('click', () => {
      navbar.classList.toggle('active');
      // Toggle hamburger icon
      const icon = hamburger.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
      }
    });
  }

  // Close mobile menu when a nav link is clicked (optional)
  if (navMenu) {
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (navbar.classList.contains('active')) {
          navbar.classList.remove('active');
          const icon = hamburger?.querySelector('i');
          if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
          }
        }
      });
    });
  }

  // ---------- Sticky Navbar Shadow on Scroll ----------
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
      } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
      }
    }
  });
});