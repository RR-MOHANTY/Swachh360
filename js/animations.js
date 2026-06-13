/* =============================================
   SWACHH360 - ANIMATIONS.JS
   Initialize AOS (Animate On Scroll) library
   with custom settings.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize AOS with desired configuration
  AOS.init({
    // Global settings
    duration: 800,    // animation duration in ms
    easing: 'ease-in-out',
    once: true,       // whether animation should happen only once
    mirror: false,    // whether elements should animate out while scrolling past them
    offset: 50,       // offset (in px) from the original trigger point
  });

  // You can also add custom animation triggers here if needed
  // For now, AOS handles data-aos attributes automatically.
});