/* =============================================
   SWACHH360 - AUTH.JS (UPGRADED)
   Login & signup validation with error and
   success messages, vanilla JavaScript.
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  // ---------- Helper: Show error ----------
  function showError(input, message) {
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;
    formGroup.classList.add('invalid');
    // Find or create error message element
    let errorEl = formGroup.querySelector('.error-message');
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.className = 'error-message';
      formGroup.appendChild(errorEl);
    }
    errorEl.textContent = message;
    errorEl.style.display = 'block';
  }

  // ---------- Helper: Clear error ----------
  function clearError(input) {
    const formGroup = input.closest('.form-group');
    if (!formGroup) return;
    formGroup.classList.remove('invalid');
    const errorEl = formGroup.querySelector('.error-message');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.style.display = 'none';
    }
  }

  // ---------- Helper: Show global success message ----------
  function showSuccessMessage(form, message) {
    // Remove any existing success message
    const oldMsg = form.querySelector('.success-message');
    if (oldMsg) oldMsg.remove();

    const successEl = document.createElement('div');
    successEl.className = 'success-message';
    successEl.style.cssText = 'background:#f0fdf4; color:#15803D; padding:0.8rem; border-radius:8px; margin-bottom:1rem; font-weight:600;';
    successEl.textContent = message;
    form.prepend(successEl);
  }

  // ---------- Login Validation ----------
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const email = loginForm.querySelector('#email');
      const password = loginForm.querySelector('#password');

      // Clear previous errors
      [email, password].forEach(input => clearError(input));

      // Email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        showError(email, 'Email is required.');
        valid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        showError(email, 'Please enter a valid email.');
        valid = false;
      }

      // Password validation (minimum 6 characters)
      if (!password.value.trim()) {
        showError(password, 'Password is required.');
        valid = false;
      } else if (password.value.trim().length < 6) {
        showError(password, 'Password must be at least 6 characters.');
        valid = false;
      }

      if (valid) {
        showSuccessMessage(loginForm, 'Login successful! Redirecting...');
        // Here you would typically make an API call
      }
    });
  }

  // ---------- Signup Validation ----------
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const fullName = signupForm.querySelector('#fullName');
      const email = signupForm.querySelector('#email');
      const mobile = signupForm.querySelector('#mobile');
      const password = signupForm.querySelector('#password');
      const confirmPassword = signupForm.querySelector('#confirmPassword');

      // Clear errors
      [fullName, email, mobile, password, confirmPassword].forEach(input => clearError(input));

      // Full name
      if (!fullName.value.trim()) {
        showError(fullName, 'Full name is required.');
        valid = false;
      } else if (fullName.value.trim().length < 2) {
        showError(fullName, 'Name must be at least 2 characters.');
        valid = false;
      }

      // Email
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        showError(email, 'Email is required.');
        valid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        showError(email, 'Please enter a valid email.');
        valid = false;
      }

      // Mobile (Indian phone number: 10 digits, starting with 6-9)
      if (mobile.value.trim()) {
        const phonePattern = /^[6-9]\d{9}$/;
        if (!phonePattern.test(mobile.value.trim())) {
          showError(mobile, 'Please enter a valid 10-digit mobile number.');
          valid = false;
        }
      }

      // Password
      if (!password.value.trim()) {
        showError(password, 'Password is required.');
        valid = false;
      } else if (password.value.trim().length < 8) {
        showError(password, 'Password must be at least 8 characters.');
        valid = false;
      }

      // Confirm password match
      if (!confirmPassword.value.trim()) {
        showError(confirmPassword, 'Please confirm your password.');
        valid = false;
      } else if (password.value.trim() !== confirmPassword.value.trim()) {
        showError(confirmPassword, 'Passwords do not match.');
        valid = false;
      }

      if (valid) {
        showSuccessMessage(signupForm, 'Account created successfully! Please log in.');
        // Typically redirect or clear form
        signupForm.reset();
      }
    });
  }
});