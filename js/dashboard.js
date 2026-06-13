/* =============================================
   SWACHH360 - DASHBOARD.JS
   Sidebar toggle, active nav, stats animation,
   recent activity rendering, quick actions.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // ---------- 1. SIDEBAR TOGGLE (mobile) ----------
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    // Create toggle button and insert into topbar
    const topbar = document.querySelector('.dashboard-topbar');
    if (topbar) {
      const toggleBtn = document.createElement('button');
      toggleBtn.id = 'sidebarToggle';
      toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
      toggleBtn.setAttribute('aria-label', 'Toggle sidebar');
      // Inline styling for professional look
      Object.assign(toggleBtn.style, {
        background: 'transparent',
        border: 'none',
        fontSize: '1.5rem',
        color: 'var(--text-dark)',
        cursor: 'pointer',
        padding: '0.5rem',
        marginRight: '1rem',
        display: 'none'        // hidden on desktop, visible via media query (handled by CSS or we can use responsive class)
      });
      // Insert after logo
      const logo = topbar.querySelector('.logo');
      if (logo) {
        logo.insertAdjacentElement('afterend', toggleBtn);
      } else {
        topbar.prepend(toggleBtn);
      }

      // Toggle sidebar class on click
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
      });

      // Show toggle button on small screens using matchMedia
      const mediaQuery = window.matchMedia('(max-width: 992px)');
      function handleScreenChange(e) {
        toggleBtn.style.display = e.matches ? 'inline-flex' : 'none';
      }
      mediaQuery.addEventListener('change', handleScreenChange);
      handleScreenChange(mediaQuery); // initial check
    }
  }

  // ---------- 2. ACTIVE NAVIGATION STATE ----------
  const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
  const navLinks = document.querySelectorAll('.sidebar nav ul li a');
  navLinks.forEach(link => {
    link.classList.remove('active');
    const hrefPage = link.getAttribute('href')?.split('/').pop();
    if (hrefPage === currentPage) {
      link.classList.add('active');
    }
  });

  // ---------- 3. STATISTICS COUNTER ANIMATION ----------
  const statCards = document.querySelectorAll('.stat-card h3');
  if (statCards.length > 0) {
    const animateStat = (element) => {
      const text = element.textContent.trim();
      // Extract numeric part (remove commas, handle decimals)
      const numberMatch = text.match(/[\d,.]+/);
      if (!numberMatch) return;
      let numericString = numberMatch[0].replace(/,/g, '');
      const target = parseFloat(numericString);
      if (isNaN(target)) return;
      const suffix = text.replace(numberMatch[0], '');
      const duration = 1500;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      let step = 0;
      const timer = setInterval(() => {
        step++;
        current = Math.min(increment * step, target);
        element.textContent = Math.floor(current).toLocaleString('en-IN') + suffix;
        if (step >= steps) {
          clearInterval(timer);
          element.textContent = text; // set final exact original
        }
      }, duration / steps);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStat(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statCards.forEach(el => observer.observe(el));
  }

  // ---------- 4. RECENT ACTIVITY RENDERING ----------
  const recentPickupData = [
    { type: 'Plastic', date: '12 Oct 2026', status: 'Completed' },
    { type: 'Paper',    date: '08 Oct 2026', status: 'Completed' },
    { type: 'E‑Waste',  date: '05 Oct 2026', status: 'Scheduled' }
  ];

  const recentScrapData = [
    { material: 'Copper Wire',   amount: '₹2,400', status: 'Paid' },
    { material: 'Old Newspaper', amount: '₹180',   status: 'Paid' }
  ];

  const allTables = document.querySelectorAll('.dashboard-main table');
  if (allTables.length >= 2) {
    renderDynamicTable(allTables[0], recentPickupData, ['type', 'date', 'status']);
    renderDynamicTable(allTables[1], recentScrapData, ['material', 'amount', 'status']);
  }

  function renderDynamicTable(table, data, columns) {
    let tbody = table.querySelector('tbody');
    if (!tbody) {
      tbody = document.createElement('tbody');
      table.appendChild(tbody);
    }
    tbody.innerHTML = '';
    data.forEach(row => {
      const tr = document.createElement('tr');
      columns.forEach(col => {
        const td = document.createElement('td');
        td.textContent = row[col];
        // Status coloring
        if (col === 'status') {
          td.classList.add(
            row[col] === 'Completed' || row[col] === 'Paid' ? 'status-completed' :
            row[col] === 'Scheduled' ? 'status-scheduled' : ''
          );
        }
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  // ---------- 5. QUICK ACTION HANDLING ----------
  const quickActionButtons = document.querySelectorAll('.quick-actions .btn');
  quickActionButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Optional: track action or show a subtle animation
      console.log(`Quick action clicked: ${btn.textContent.trim()}`);
      // The link will navigate normally; no preventDefault.
    });
  });
});