/**
 * SecurePay - Client-Side Form Validation & Sanitization
 * Mirrors server-side rules. Never trust client-only validation,
 * but provide instant UX feedback before the API call.
 */

const Validator = (() => {

  // ─── Sanitizers ──────────────────────────────────
  const sanitize = {
    /** Strip HTML tags and dangerous chars from a string */
    text(value) {
      return String(value)
        .replace(/[<>"'`]/g, '')
        .trim();
    },
    /** Normalize email */
    email(value) {
      return String(value).toLowerCase().trim();
    },
    /** Strip all non-numeric from an amount string */
    amount(value) {
      return String(value).replace(/[^0-9.]/g, '');
    }
  };

  // ─── Rules ───────────────────────────────────────
  const rules = {
    required(value, label = 'This field') {
      if (!value || String(value).trim() === '') return `${label} is required.`;
      return null;
    },
    email(value) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(value)) return 'Please enter a valid email address.';
      return null;
    },
    minLength(value, min, label = 'This field') {
      if (String(value).length < min) return `${label} must be at least ${min} characters.`;
      return null;
    },
    maxLength(value, max, label = 'This field') {
      if (String(value).length > max) return `${label} must not exceed ${max} characters.`;
      return null;
    },
    password(value) {
      if (String(value).length < 8)        return 'Password must be at least 8 characters.';
      if (!/[A-Z]/.test(value))             return 'Password must contain at least one uppercase letter.';
      if (!/[a-z]/.test(value))             return 'Password must contain at least one lowercase letter.';
      if (!/[0-9]/.test(value))             return 'Password must contain at least one number.';
      if (!/[^A-Za-z0-9]/.test(value))     return 'Password must contain at least one special character.';
      return null;
    },
    passwordMatch(value, match) {
      if (value !== match) return 'Passwords do not match.';
      return null;
    },
    amount(value) {
      const num = parseFloat(value);
      if (isNaN(num) || num <= 0) return 'Please enter a valid amount greater than 0.';
      if (num > 1_000_000)        return 'Amount cannot exceed KES 1,000,000 per transaction.';
      return null;
    },
    phone(value) {
      const re = /^(\+?254|0)[17]\d{8}$/;
      if (!re.test(value.replace(/\s/g, ''))) return 'Please enter a valid Kenyan phone number.';
      return null;
    },
    otp(value) {
      if (!/^\d{6}$/.test(value)) return 'OTP must be exactly 6 digits.';
      return null;
    }
  };

  // ─── Field-level validation ───────────────────────
  /**
   * Validate a single field and show/hide error message in DOM.
   * @param {HTMLElement} input - The input element
   * @param {Array}  validations - Array of error strings (null = no error)
   * @returns {boolean} true if valid
   */
  function validateField(input, validations) {
    const errorEl = document.getElementById(`${input.id}-error`);
    const firstError = validations.find(e => e !== null);
    if (firstError) {
      input.classList.add('error');
      input.classList.remove('success');
      if (errorEl) { errorEl.textContent = firstError; errorEl.classList.remove('hidden'); }
      return false;
    } else {
      input.classList.remove('error');
      input.classList.add('success');
      if (errorEl) { errorEl.textContent = ''; errorEl.classList.add('hidden'); }
      return true;
    }
  }

  /** Clear validation state from a field */
  function clearField(input) {
    input.classList.remove('error', 'success');
    const errorEl = document.getElementById(`${input.id}-error`);
    if (errorEl) { errorEl.textContent = ''; errorEl.classList.add('hidden'); }
  }

  // ─── Password Strength ────────────────────────────
  /**
   * Returns { score: 0-4, label: string, requirements: { ... } }
   */
  function getPasswordStrength(password) {
    const req = {
      length:  password.length >= 8,
      upper:   /[A-Z]/.test(password),
      lower:   /[a-z]/.test(password),
      number:  /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password)
    };
    const score = Object.values(req).filter(Boolean).length;
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Strong'];
    return { score, label: labels[score], requirements: req };
  }

  /**
   * Render password strength bars
   * @param {string} password
   * @param {string} barContainerId
   * @param {string} labelId
   */
  function renderPasswordStrength(password, barContainerId = 'strength-bars', labelId = 'strength-label') {
    const { score, label, requirements } = getPasswordStrength(password);
    const container = document.getElementById(barContainerId);
    const labelEl   = document.getElementById(labelId);
    const classMap  = { 1: 'weak', 2: 'fair', 3: 'good', 4: 'strong', 5: 'strong' };
    const cls = classMap[score] || '';

    if (container) {
      const bars = container.querySelectorAll('.strength-bar');
      bars.forEach((bar, i) => {
        bar.className = 'strength-bar';
        if (i < score) bar.classList.add(`active-${cls}`);
      });
    }

    if (labelEl) {
      labelEl.textContent = password ? label : '';
      labelEl.className   = `strength-label ${cls}`;
    }

    // Update requirement list items if present
    const reqMap = {
      'req-length': requirements.length,
      'req-upper':  requirements.upper,
      'req-lower':  requirements.lower,
      'req-number': requirements.number,
      'req-special': requirements.special
    };
    Object.entries(reqMap).forEach(([id, met]) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('met', met);
    });

    return { score, label, requirements };
  }

  // ─── Form-level validation helpers ───────────────
  const forms = {
    login(formEl) {
      const email    = formEl.querySelector('#email');
      const password = formEl.querySelector('#password');
      let valid = true;
      valid = validateField(email, [
        rules.required(email.value, 'Email'),
        rules.email(sanitize.email(email.value))
      ]) && valid;
      valid = validateField(password, [
        rules.required(password.value, 'Password')
      ]) && valid;
      return valid;
    },
    register(formEl) {
      const fullname  = formEl.querySelector('#fullname');
      const email     = formEl.querySelector('#email');
      const phone     = formEl.querySelector('#phone');
      const password  = formEl.querySelector('#password');
      const confirm   = formEl.querySelector('#confirm-password');
      let valid = true;

      valid = validateField(fullname, [rules.required(fullname.value, 'Full name'), rules.minLength(fullname.value, 3, 'Full name')]) && valid;
      valid = validateField(email,    [rules.required(email.value, 'Email'), rules.email(sanitize.email(email.value))]) && valid;
      valid = validateField(phone,    [rules.required(phone.value, 'Phone'), rules.phone(phone.value)]) && valid;
      valid = validateField(password, [rules.required(password.value, 'Password'), rules.password(password.value)]) && valid;
      valid = validateField(confirm,  [rules.required(confirm.value, 'Confirm password'), rules.passwordMatch(password.value, confirm.value)]) && valid;
      return valid;
    },
    sendMoney(formEl) {
      const recipient = formEl.querySelector('#recipient-email');
      const amount    = formEl.querySelector('#amount');
      let valid = true;
      valid = validateField(recipient, [rules.required(recipient.value, 'Recipient'), rules.email(sanitize.email(recipient.value))]) && valid;
      valid = validateField(amount,    [rules.required(amount.value, 'Amount'), rules.amount(sanitize.amount(amount.value))]) && valid;
      return valid;
    }
  };

  return { sanitize, rules, validateField, clearField, getPasswordStrength, renderPasswordStrength, forms };
})();
