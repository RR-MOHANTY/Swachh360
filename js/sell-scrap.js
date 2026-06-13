/* =============================================
   SWACHH360 - SELL-SCRAP.JS
   Scrap rates loader, live earnings estimator,
   image preview, form validation, submission.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // ---------- DOM elements ----------
  const form = document.getElementById('sellScrapForm');
  const materialSelect = document.getElementById('material');
  const quantityInput = document.getElementById('quantity');
  const imageInput = document.getElementById('image');
  const modal = document.getElementById('success-modal');

  // ---------- Scrap rates (per kg or per piece) ----------
  const scrapRates = {
    plastic:     { unit: 'kg',  rate: 25 },
    paper:       { unit: 'kg',  rate: 15 },
    iron:        { unit: 'kg',  rate: 30 },
    steel:       { unit: 'kg',  rate: 40 },
    copper:      { unit: 'kg',  rate: 450 },
    aluminium:   { unit: 'kg',  rate: 100 },
    battery:     { unit: 'piece', rate: 200 },
    laptop:      { unit: 'piece', rate: 1200 },
    mobile:      { unit: 'piece', rate: 1500 },
    electronics: { unit: 'kg',  rate: 80 }
  };

  // ---------- Create estimate and image preview containers if needed ----------
  const quantityGroup = quantityInput.closest('.form-group');
  if (quantityGroup && !document.getElementById('estimateDisplay')) {
    const estDiv = document.createElement('div');
    estDiv.id = 'estimateDisplay';
    estDiv.style.cssText = 'margin-top: 0.5rem; font-weight: 600; color: #15803D;';
    quantityGroup.appendChild(estDiv);
  }

  const imageGroup = imageInput.closest('.form-group');
  if (imageGroup && !document.getElementById('imagePreview')) {
    const previewDiv = document.createElement('div');
    previewDiv.id = 'imagePreview';
    previewDiv.style.cssText = 'margin-top: 0.8rem; max-width: 200px;';
    imageGroup.appendChild(previewDiv);
  }

  const estDiv = document.getElementById('estimateDisplay');
  const previewDiv = document.getElementById('imagePreview');

  // ---------- Live estimate function ----------
  function updateEstimate() {
    const material = materialSelect.value;
    const qtyRaw = quantityInput.value.trim();

    if (!material || !qtyRaw) {
      if (estDiv) estDiv.textContent = '';
      return;
    }

    const qty = parseFloat(qtyRaw);
    if (isNaN(qty) || qty <= 0) {
      if (estDiv) estDiv.innerHTML = '<span style="color: red;">Please enter a valid quantity.</span>';
      return;
    }

    const rateInfo = scrapRates[material];
    if (!rateInfo) return;

    const total = qty * rateInfo.rate;
    const unit = rateInfo.unit === 'piece' ? 'pieces' : 'kg';
    if (estDiv) estDiv.textContent = `Estimated Value: ₹${total.toLocaleString('en-IN')} (${qty} ${unit} × ₹${rateInfo.rate}/${rateInfo.unit})`;
  }

  // ---------- Image preview ----------
  function previewImage(file) {
    if (!file) {
      previewDiv.innerHTML = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      previewDiv.innerHTML = `<img src="${e.target.result}" alt="Scrap preview" style="width:100%; border-radius:8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);"/>`;
    };
    reader.readAsDataURL(file);
  }

  // ---------- Event listeners ----------
  materialSelect.addEventListener('change', updateEstimate);
  quantityInput.addEventListener('input', updateEstimate);
  imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    previewImage(file);
  });

  // ---------- Form validation & submission ----------
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Custom phone validation (basic)
    const phone = form.querySelector('#phone').value.trim();
    const phonePattern = /^[6-9]\d{9}$/;
    if (!phonePattern.test(phone.replace(/[\s+-]/g, ''))) {
      alert('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    // Validate quantity numeric
    const qty = parseFloat(quantityInput.value.trim());
    if (isNaN(qty) || qty <= 0) {
      alert('Please enter a valid quantity.');
      return;
    }

    // If all valid
    if (form.checkValidity()) {
      modal.style.display = 'flex';
      // Reset form and preview
      form.reset();
      if (previewDiv) previewDiv.innerHTML = '';
      if (estDiv) estDiv.textContent = '';
    } else {
      form.reportValidity();
    }
  });

  // Expose close modal function globally (used by inline onclick in modal button)
  window.closeSellModal = function() {
    modal.style.display = 'none';
  };
});