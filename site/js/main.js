/* M & D Lawn Care — main.js
   Mobile nav toggle, contact form validation, footer year. No dependencies. */

(function () {
  'use strict';

  /* ---- Mobile navigation toggle ---- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close the menu after tapping a link
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---- Footer year ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---- Contact form validation ---- */
  var form = document.getElementById('contact-form');
  if (!form) return;

  var validators = {
    name: function (v) {
      return v.trim().length >= 2 || 'Please enter your name.';
    },
    phone: function (v) {
      var digits = v.replace(/\D/g, '');
      return (digits.length >= 10 && digits.length <= 11) ||
        'Please enter a valid 10-digit phone number.';
    },
    email: function (v) {
      // Email is optional — only validate if something was typed
      if (v.trim() === '') return true;
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
        'Please enter a valid email address (or leave it blank).';
    },
    service: function (v) {
      return v !== '' || 'Please choose a service.';
    },
    message: function (v) {
      return v.trim().length >= 5 || 'Please tell us a little about the job.';
    }
  };

  function validateField(input) {
    var check = validators[input.name];
    if (!check) return true;

    var result = check(input.value);
    var field = input.closest('.form-field');
    var errorEl = field.querySelector('.field-error');

    if (result === true) {
      field.classList.remove('invalid');
      return true;
    }

    field.classList.add('invalid');
    if (errorEl) errorEl.textContent = result;
    return false;
  }

  // Validate on blur, clear errors as the user fixes them
  form.querySelectorAll('input, select, textarea').forEach(function (input) {
    input.addEventListener('blur', function () { validateField(input); });
    input.addEventListener('input', function () {
      if (input.closest('.form-field').classList.contains('invalid')) {
        validateField(input);
      }
    });
  });

  form.addEventListener('submit', function (e) {
    var allValid = true;
    var firstInvalid = null;

    form.querySelectorAll('input, select, textarea').forEach(function (input) {
      if (!validateField(input)) {
        allValid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (!allValid) {
      e.preventDefault();
      firstInvalid.focus();
      return;
    }

    // If the form has no backend wired up yet (action="#"), show a friendly
    // confirmation instead of navigating. Netlify Forms takes over once the
    // site is deployed there (see README).
    if (form.getAttribute('action') === '#') {
      e.preventDefault();
      var status = document.getElementById('form-status');
      if (status) {
        status.textContent =
          'Thanks! Your request was received. We’ll call you back within one business day — or call us now at (574) 453-0006.';
        status.classList.add('success');
        status.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    }
  });
})();
