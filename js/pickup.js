/* =============================================
   SWACHH360 - PICKUP.JS
   Pickup form validation, auto cost calculator,
   booking confirmation modal.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // DOM elements
  const form = document.getElementById('pickup-form');
  const wasteSelect = document.getElementById('wasteType');
  const frequencySelect = document.getElementById('frequency');
  const displayWaste = document.getElementById('displayWaste');
  const displayFrequency = document.getElementById('displayFrequency');
  const displayCost = document.getElementById('displayCost');
  const modal = document.getElementById('success-modal');

  // Pricing data
  const wastePrices = {
    plastic: 50,
    paper: 40,
    metal: 80,
    glass: 60,
    ewaste: 120,
    organic: 30,
    mixed: 100
  };

  const frequencyMultipliers = {
    'one-time': 1,
    daily: 20,
    weekly: 4,
    monthly: 1
  };

  // Calculate and update cost display
  function calculateCost() {
    const waste = wasteSelect.value;
    const freq = frequencySelect.value;

    if (waste && freq) {
      const basePrice = wastePrices[waste] || 0;
      const multiplier = frequencyMultipliers[freq] || 1;
      const total = basePrice * multiplier;

      displayWaste.textContent = wasteSelect.options[wasteSelect.selectedIndex].text;
      displayFrequency.textContent = frequencySelect.options[frequencySelect.selectedIndex].text;
      displayCost.textContent = total;
    } else {
      displayWaste.textContent = '—';
      displayFrequency.textContent = '—';
      displayCost.textContent = '0';
    }
  }

  // Attach event listeners
  wasteSelect.addEventListener('change', calculateCost);
  frequencySelect.addEventListener('change', calculateCost);

  // Form submission handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (form.checkValidity()) {
      // Show success modal
      modal.style.display = 'flex';

      // Reset form and cost display
      form.reset();
      displayWaste.textContent = '—';
      displayFrequency.textContent = '—';
      displayCost.textContent = '0';
    } else {
      // Trigger HTML5 validation UI
      form.reportValidity();
    }
  });

  // Modal close function (exposed globally for inline onclick)
  window.closeModal = function () {
    modal.style.display = 'none';
  };
});