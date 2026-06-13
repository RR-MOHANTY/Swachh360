/* =============================================
   SWACHH360 - MARKETPLACE.JS (UPGRADED)
   Product search, category filtering, sorting
   by price/rating, dynamic rendering from JSON.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // ---------- Sample Product Data ----------
  const products = [
    { id: 1, title: 'PET Bottle Bales', category: 'plastic', price: 25, unit: '/kg', rating: 4.5, location: 'Mumbai, MH', image: '../assets/images/product-placeholder.jpg' },
    { id: 2, title: 'Copper Wire Scrap', category: 'metal', price: 480, unit: '/kg', rating: 5.0, location: 'Delhi, DL', image: '../assets/images/product-placeholder.jpg' },
    { id: 3, title: 'Old Newspapers', category: 'paper', price: 12, unit: '/kg', rating: 4.3, location: 'Bengaluru, KA', image: '../assets/images/product-placeholder.jpg' },
    { id: 4, title: 'Used Smartphones', category: 'ewaste', price: 800, unit: '/piece', rating: 3.8, location: 'Jaipur, RJ', image: '../assets/images/product-placeholder.jpg' },
    { id: 5, title: 'Recycled Plastic Chair', category: 'recycled', price: 1499, unit: '', rating: 5.0, location: 'Ahmedabad, GJ', image: '../assets/images/product-placeholder.jpg' },
    { id: 6, title: 'Glass Bottles Lot', category: 'recycled', price: 150, unit: '/dozen', rating: 4.1, location: 'Chennai, TN', image: '../assets/images/product-placeholder.jpg' },
    { id: 7, title: 'Aluminium Cans', category: 'metal', price: 90, unit: '/kg', rating: 4.2, location: 'Hyderabad, TS', image: '../assets/images/product-placeholder.jpg' },
    { id: 8, title: 'Cardboard Boxes', category: 'paper', price: 8, unit: '/kg', rating: 4.0, location: 'Pune, MH', image: '../assets/images/product-placeholder.jpg' },
    { id: 9, title: 'Laptop Scrap', category: 'ewaste', price: 2200, unit: '/piece', rating: 4.7, location: 'Kolkata, WB', image: '../assets/images/product-placeholder.jpg' },
    { id: 10, title: 'Recycled Notebook Set', category: 'recycled', price: 249, unit: '', rating: 4.4, location: 'Surat, GJ', image: '../assets/images/product-placeholder.jpg' }
  ];

  // ---------- DOM Elements ----------
  const productGrid = document.getElementById('productGrid');
  const searchInput = document.getElementById('searchProduct');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const noResultsDiv = document.getElementById('noResults');

  // Create sort dropdown dynamically and insert after filter buttons
  const filterContainer = document.querySelector('.marketplace-filters .container > div:first-child');
  if (filterContainer) {
    const sortWrapper = document.createElement('div');
    sortWrapper.className = 'sort-wrapper';
    sortWrapper.style.cssText = 'display:flex; align-items:center; gap:0.5rem; margin-top:1rem; justify-content:center; flex-wrap:wrap;';
    sortWrapper.innerHTML = `
      <label for="sortSelect" style="font-weight:600; color:var(--text-dark);">Sort by:</label>
      <select id="sortSelect" style="padding:0.5rem 1rem; border:1px solid var(--border-light); border-radius:20px; background:white; cursor:pointer;">
        <option value="default">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating">Rating</option>
      </select>
    `;
    filterContainer.appendChild(sortWrapper);
  }

  const sortSelect = document.getElementById('sortSelect');

  // ---------- State ----------
  let activeCategory = 'all';
  let searchQuery = '';

  // ---------- Render Products ----------
  function renderProducts(items) {
    productGrid.innerHTML = '';
    if (items.length === 0) {
      noResultsDiv.style.display = 'block';
      return;
    }
    noResultsDiv.style.display = 'none';
    items.forEach(product => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.setAttribute('data-aos', 'fade-up');
      card.innerHTML = `
        <div class="product-img">
          <img src="${product.image}" alt="${product.title}">
        </div>
        <span class="category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
        <h3>${product.title}</h3>
        <div class="rating">
          ${generateStars(product.rating)}
          <span>(${product.rating})</span>
        </div>
        <p class="price">₹${product.price}${product.unit}</p>
        <p class="location"><i class="fas fa-map-marker-alt"></i> ${product.location}</p>
        <a href="#" class="btn btn-primary btn-sm">View Details</a>
      `;
      productGrid.appendChild(card);
    });
    // Refresh AOS for dynamically added elements
    if (typeof AOS !== 'undefined') AOS.refresh();
  }

  function generateStars(rating) {
    let stars = '';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    for (let i = 0; i < full; i++) stars += '<i class="fas fa-star"></i>';
    if (half) stars += '<i class="fas fa-star-half-alt"></i>';
    for (let i = 0; i < empty; i++) stars += '<i class="far fa-star"></i>';
    return stars;
  }

  // ---------- Filter & Sort ----------
  function getFilteredAndSortedProducts() {
    let filtered = products.filter(p => {
      const matchCategory = activeCategory === 'all' || p.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchSearch = !query || p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
      return matchCategory && matchSearch;
    });

    // Sorting
    const sortBy = sortSelect ? sortSelect.value : 'default';
    if (sortBy === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }

  function updateDisplay() {
    renderProducts(getFilteredAndSortedProducts());
  }

  // ---------- Event Listeners ----------
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    updateDisplay();
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      updateDisplay();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', updateDisplay);
  }

  // Initial render
  updateDisplay();
});