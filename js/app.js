/* =============================================
   SWACHH360 - APP.JS
   Core vanilla JS: smooth scrolling, animated
   counters, scroll-to-top button, section reveal,
   active navbar link.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  initSmoothScrolling();
  initActiveNavLink();
  initAnimatedCounters();
  initScrollToTopButton();
  initSectionReveal();
});

// ---------- 1. SMOOTH SCROLLING FOR ANCHOR LINKS ----------
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ---------- 2. ACTIVE NAVBAR LINK (BASED ON CURRENT PAGE) ----------
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-menu a');

  navLinks.forEach(link => {
    link.classList.remove('active');
    const linkHref = link.getAttribute('href');
    if (linkHref) {
      const linkPage = linkHref.split('/').pop();
      if (linkPage === currentPath) {
        link.classList.add('active');
      }
    }
  });

  // Home page fallback if root path
  if (currentPath === '' || currentPath === '/') {
    const homeLink = document.querySelector('.nav-menu a[href="index.html"]');
    if (homeLink) homeLink.classList.add('active');
  }
}

// ---------- 3. ANIMATED COUNTERS (STATS SECTION) ----------
function initAnimatedCounters() {
  const statNumbers = document.querySelectorAll('.stat-item h3');

  const animateCounter = (el) => {
    const text = el.innerText.trim();
    const suffix = text.replace(/[\d.,]/g, '');
    let num = parseFloat(text.replace(/[^0-9.]/g, ''));
    if (isNaN(num)) return;

    if (text.toLowerCase().includes('k')) num *= 1000;
    if (text.toLowerCase().includes('m')) num *= 1000000;

    const duration = 2000;
    const steps = 60;
    const increment = num / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(increment * step, num);
      let display;
      if (text.toLowerCase().includes('m')) {
        display = (current / 1000000).toFixed(1) + 'M+';
      } else if (text.toLowerCase().includes('k')) {
        display = (current / 1000).toFixed(1) + 'K+';
      } else {
        display = Math.floor(current).toLocaleString() + suffix;
      }
      el.innerText = display;
      if (step >= steps) {
        clearInterval(timer);
        el.innerText = text;
      }
    }, duration / steps);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
}

// ---------- 4. SCROLL-TO-TOP BUTTON ----------
function initScrollToTopButton() {
  const btn = document.createElement('button');
  btn.id = 'scrollToTopBtn';
  btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
  btn.setAttribute('aria-label', 'Scroll to top');

  Object.assign(btn.style, {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    backgroundColor: '#22C55E',
    color: '#fff',
    border: 'none',
    fontSize: '1.2rem',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(34,197,94,0.4)',
    zIndex: '999',
    opacity: '0',
    visibility: 'hidden',
    transition: 'opacity 0.3s ease, visibility 0.3s ease',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  });

  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      btn.style.opacity = '1';
      btn.style.visibility = 'visible';
    } else {
      btn.style.opacity = '0';
      btn.style.visibility = 'hidden';
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---------- 5. SECTION REVEAL ANIMATIONS (INTERSECTION OBSERVER) ----------
function initSectionReveal() {
  document.querySelectorAll('section').forEach(section => {
    section.classList.add('reveal-section');
  });

  const style = document.createElement('style');
  style.textContent = `
    .reveal-section {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .reveal-section.revealed {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el));
}