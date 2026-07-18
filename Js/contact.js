// ==========================================================================
// contact.js — validates the contact form before "sending"
// Rules: no field may be empty, email must be a valid format,
// phone must contain digits only.
// ==========================================================================

const form = document.getElementById('contact-form');
const successMessage = document.getElementById('form-success');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\d+$/;

const validators = {
  name: (value) => (value.trim() === '' ? 'Please enter your name.' : ''),
  email: (value) => {
    if (value.trim() === '') return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(value.trim())) return 'Enter a valid email address, like name@example.com.';
    return '';
  },
  phone: (value) => {
    if (value.trim() === '') return 'Please enter your phone number.';
    if (!PHONE_PATTERN.test(value.trim())) return 'Phone number should contain digits only.';
    return '';
  },
  message: (value) => (value.trim() === '' ? 'Please add a short message.' : ''),
};

function showError(fieldName, message) {
  const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);
  const inputEl = form.elements[fieldName];
  if (!errorEl || !inputEl) return;
  errorEl.textContent = message;
  inputEl.classList.toggle('is-invalid', Boolean(message));
  inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function validateField(fieldName) {
  const value = form.elements[fieldName].value;
  const message = validators[fieldName](value);
  showError(fieldName, message);
  return message === '';
}

function validateAll() {
  return Object.keys(validators)
    .map((fieldName) => validateField(fieldName))
    .every(Boolean);
}

// Validate a field as soon as the person leaves it
Object.keys(validators).forEach((fieldName) => {
  form.elements[fieldName].addEventListener('blur', () => validateField(fieldName));
  form.elements[fieldName].addEventListener('input', () => {
    // Clear the error as soon as it's fixed, without waiting for blur
    if (form.elements[fieldName].classList.contains('is-invalid')) {
      validateField(fieldName);
    }
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  successMessage.textContent = '';

  if (!validateAll()) {
    form.querySelector('.is-invalid')?.focus();
    return;
  }

  // No backend is wired up yet — this is where you'd POST to a server
  // or email service. For now, confirm receipt and reset the form.
  successMessage.textContent = 'Thanks — your message has been noted. I\u2019ll reply soon.';
  form.reset();
});