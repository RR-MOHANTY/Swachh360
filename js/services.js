/* =============================================
   SWACHH360 - SERVICES.JS
   Service filtering, expand details, book
   button confirmation using vanilla JS.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // ========== 1. CREATE FILTER BAR IF NOT PRESENT ==========
  const servicesSection = document.querySelector('.services');
  if (servicesSection && !document.querySelector('.service-filter-bar')) {
    const filterDiv = document.createElement('div');
    filterDiv.className = 'service-filter-bar';
    filterDiv.style.cssText = 'max-width:400px; margin:0 auto 2rem; display:flex; gap:0.5rem; justify-content:center;';
    filterDiv.innerHTML = `
      <input type="text" id="serviceSearch" placeholder="Search services..." 
             style="flex:1; padding:0.7rem 1rem; border:1px solid #E2E8F0; border-radius:50px; font-size:0.95rem; outline:none;">
      <button id="serviceFilterBtn" class="btn btn-outline" style="border-radius:50px;">
        <i class="fas fa-filter"></i> Filter
      </button>
    `;
    const container = servicesSection.querySelector('.container');
    if (container) {
      const title = container.querySelector('h2');
      if (title) title.insertAdjacentElement('afterend', filterDiv);
      else container.prepend(filterDiv);
    }

    // Filter logic
    const searchInput = document.getElementById('serviceSearch');
    const serviceCards = document.querySelectorAll('.service-card');

    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      serviceCards.forEach(card => {
        const title = card.querySelector('h3')?.textContent || '';
        const desc = card.querySelector('p')?.textContent || '';
        card.style.display = (title.toLowerCase().includes(query) || desc.toLowerCase().includes(query)) ? '' : 'none';
      });
    });
  }

  // ========== 2. EXPAND SERVICE DETAILS (TOGGLE) ==========
  const allCards = document.querySelectorAll('.service-card');
  allCards.forEach(card => {
    // Add a click area to toggle expanded (excluding buttons)
    card.addEventListener('click', (e) => {
      // Ignore if the click came from a button or link
      if (e.target.closest('a') || e.target.closest('button')) return;
      card.classList.toggle('expanded');
    });

    // Also add expand indicator if not present
    if (!card.querySelector('.expand-indicator')) {
      const indicator = document.createElement('span');
      indicator.className = 'expand-indicator';
      indicator.innerHTML = '<i class="fas fa-chevron-down"></i>';
      indicator.style.cssText = 'float:right; cursor:pointer; color:var(--text-muted);';
      const heading = card.querySelector('h3');
      if (heading) heading.appendChild(indicator);
    }
  });

  // ========== 3. BOOK SERVICE BUTTON CONFIRMATION ==========
  const bookButtons = document.querySelectorAll('.service-card .btn-primary, .service-card a[href]');
  bookButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const serviceName = btn.closest('.service-card')?.querySelector('h3')?.textContent || 'this service';
      const targetUrl = btn.getAttribute('href');

      // Prevent immediate navigation
      e.preventDefault();

      // Custom confirmation modal (inline, since no external modal library)
      const confirmed = confirm(`Do you want to proceed to book "${serviceName}"?`);
      if (confirmed && targetUrl) {
        window.location.href = targetUrl;
      }
    });
  });
});