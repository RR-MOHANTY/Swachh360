/* =============================================
   SWACHH360 - LOCATOR.JS
   Recycling center locator: state/district 
   population, search, and dynamic rendering.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // ---------- States & Districts Data ----------
  const statesData = {
    "Andhra Pradesh": ["Anantapur", "Chittoor", "East Godavari", "Guntur", "Kadapa", "Krishna", "Kurnool", "Nellore", "Prakasam", "Srikakulam", "Visakhapatnam", "Vizianagaram", "West Godavari"],
    "Delhi": ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
    "Karnataka": ["Bengaluru Urban", "Bengaluru Rural", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
    "Maharashtra": ["Mumbai City", "Mumbai Suburban", "Pune", "Nagpur", "Thane"],
    "West Bengal": ["Kolkata", "North 24 Parganas", "South 24 Parganas", "Howrah"]
  };

  const stateSelect = document.getElementById('state');
  const districtSelect = document.getElementById('district');
  const cityInput = document.getElementById('city');
  const locatorForm = document.getElementById('locator-form');
  const centerResults = document.getElementById('center-results');

  // Sample centers (static)
  const centers = [
    { name: 'Green Earth Recyclers', address: '12, MG Road, Bengaluru, Karnataka - 560001', phone: '+91-9876543210', services: ['Plastic', 'Paper', 'Metal', 'E‑Waste'] },
    { name: 'Swachh Recycling Hub', address: '45, Lajpat Nagar, New Delhi - 110024', phone: '+91-9812345678', services: ['Glass', 'Batteries', 'Furniture'] },
    { name: 'Eco-Friendly Disposal Co.', address: '78, Salt Lake, Kolkata, West Bengal - 700091', phone: '+91-8334056789', services: ['Organic Waste', 'Cardboard', 'Appliances'] }
  ];

  // Populate state dropdown
  function populateStates() {
    if (!stateSelect) return;
    stateSelect.innerHTML = '<option value="">Select State</option>';
    Object.keys(statesData).forEach(state => {
      const option = document.createElement('option');
      option.value = state;
      option.textContent = state;
      stateSelect.appendChild(option);
    });
  }

  // Populate districts based on selected state
  function populateDistricts(state) {
    if (!districtSelect) return;
    districtSelect.innerHTML = '<option value="">Select District</option>';
    if (state && statesData[state]) {
      statesData[state].forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        districtSelect.appendChild(option);
      });
    }
  }

  // Render center cards
  function renderCenters(filteredCenters) {
    if (!centerResults) return;
    centerResults.innerHTML = '';
    if (filteredCenters.length === 0) {
      centerResults.innerHTML = '<p>No centers found matching your criteria.</p>';
      return;
    }
    filteredCenters.forEach(center => {
      const card = document.createElement('div');
      card.className = 'center-card';
      card.innerHTML = `
        <div class="center-icon"><i class="fas fa-recycle"></i></div>
        <div class="center-details">
          <h4>${center.name}</h4>
          <p class="address"><i class="fas fa-map-marker-alt"></i> ${center.address}</p>
          <p class="contact"><i class="fas fa-phone-alt"></i> ${center.phone}</p>
          <div class="services-tags">${center.services.map(s => `<span>${s}</span>`).join('')}</div>
          <a href="#" class="btn btn-outline btn-sm">Get Directions</a>
        </div>
      `;
      centerResults.appendChild(card);
    });
  }

  // Filter centers based on search criteria
  function filterCenters() {
    const state = stateSelect?.value || '';
    const district = districtSelect?.value || '';
    const city = cityInput?.value?.toLowerCase().trim() || '';
    return centers.filter(center => {
      const addr = center.address.toLowerCase();
      return (!state || addr.includes(state.toLowerCase())) &&
             (!district || addr.includes(district.toLowerCase())) &&
             (!city || addr.includes(city));
    });
  }

  // Event listeners
  if (stateSelect) {
    stateSelect.addEventListener('change', () => {
      populateDistricts(stateSelect.value);
      renderCenters(filterCenters());
    });
  }

  if (districtSelect) {
    districtSelect.addEventListener('change', () => {
      renderCenters(filterCenters());
    });
  }

  if (cityInput) {
    cityInput.addEventListener('input', () => {
      renderCenters(filterCenters());
    });
  }

  if (locatorForm) {
    locatorForm.addEventListener('submit', (e) => {
      e.preventDefault();
      renderCenters(filterCenters());
    });
  }

  // Initial setup
  populateStates();
  renderCenters(centers);
});