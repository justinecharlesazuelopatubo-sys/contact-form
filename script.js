// ---------------------------------------------------------
// Simple Contact Form — validation + DOM manipulation
// ---------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('contact-form');
  const heading = document.getElementById('page-heading');
  const confirmation = document.getElementById('confirmation');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      message: 'Please enter your name.'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      message: 'Please enter a valid email address.'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      message: 'Please enter a message.'
    }
  };

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Clear an individual field's error state
  function clearFieldError(field) {
    field.input.classList.remove('field--invalid');
    field.error.textContent = '';
  }

  // Show an individual field's error state
  function showFieldError(field) {
    field.input.classList.add('field--invalid');
    field.error.textContent = field.message;
  }

  // Validate a single field, return true if valid
  function validateField(key) {
    const field = fields[key];
    const value = field.input.value.trim();

    if (value === '') {
      showFieldError(field);
      return false;
    }

    if (key === 'email' && !emailPattern.test(value)) {
      showFieldError(field);
      return false;
    }

    clearFieldError(field);
    return true;
  }

  // Validate on blur / input for immediate feedback
  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener('blur', () => validateField(key));
    fields[key].input.addEventListener('input', () => {
      if (fields[key].input.classList.contains('field--invalid')) {
        validateField(key);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Validate every field; collect overall result
    const results = Object.keys(fields).map((key) => validateField(key));
    const allValid = results.every(Boolean);

    if (!allValid) {
      confirmation.classList.remove('is-visible');
      confirmation.textContent = '';
      return;
    }

    const name = fields.name.input.value.trim();

    // --- Successful submission: DOM manipulation ---

    // 1. Confirmation message
    confirmation.textContent = `Thanks, ${name} — your message has been sent.`;
    confirmation.classList.add('is-visible');

    // 2. Change the page heading color after submission
    heading.textContent = 'Message Sent!';
    heading.style.color = '#ffd966';

    // 3. Reset the form fields, ready for a new message
    form.reset();
  });

});