/**
 * SecurePay - UI Utilities
 * Toast notifications, loaders, modal management, animations, helpers.
 */

const UI = (() => {

  // ─── Toast Notifications ─────────────────────────
  const Toast = (() => {
    let container;

    function init() {
      container = document.getElementById('toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
      }
    }

    const icons = {
      success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
      error:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`,
      warning: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
      info:    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
    };

    const colors = { success: '#10b981', error: '#ef4444', warning: '#f59e0b', info: '#1a73e8' };

    function show(type = 'info', title, message = '', duration = 4000) {
      init();
      const toast = document.createElement('div');
      toast.className = `toast ${type}`;
      toast.innerHTML = `
        <div class="toast-icon" style="color: ${colors[type]}">${icons[type]}</div>
        <div class="toast-body">
          <div class="toast-title">${title}</div>
          ${message ? `<div class="toast-message">${message}</div>` : ''}
        </div>
        <button class="toast-close" aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      `;
      container.appendChild(toast);

      const close = () => {
        toast.style.animation = 'none';
        toast.style.opacity   = '0';
        toast.style.transform = 'translateX(110%)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 250);
      };
      toast.querySelector('.toast-close').addEventListener('click', close);
      if (duration > 0) setTimeout(close, duration);
    }

    return {
      success: (title, msg, d) => show('success', title, msg, d),
      error:   (title, msg, d) => show('error',   title, msg, d),
      warning: (title, msg, d) => show('warning', title, msg, d),
      info:    (title, msg, d) => show('info',    title, msg, d)
    };
  })();

  // ─── Button Loading State ─────────────────────────
  const Btn = {
    setLoading(btn, text = 'Processing...') {
      if (!btn) return;
      btn.disabled = true;
      btn.dataset.originalText = btn.innerHTML;
      btn.innerHTML = `<span class="btn-text">${text}</span>`;
      btn.classList.add('loading');
    },
    reset(btn) {
      if (!btn) return;
      btn.disabled = false;
      btn.classList.remove('loading');
      if (btn.dataset.originalText) btn.innerHTML = btn.dataset.originalText;
    }
  };

  // ─── Modal ───────────────────────────────────────
  const Modal = {
    open(modalId) {
      const modal = document.getElementById(modalId);
      if (!modal) return;
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      modal.querySelector('.modal-close')?.addEventListener('click', () => this.close(modalId));
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.close(modalId);
      });
    },
    close(modalId) {
      const modal = document.getElementById(modalId);
      if (!modal) return;
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  };

  // ─── Page Loader ─────────────────────────────────
  const PageLoader = {
    show() {
      let el = document.getElementById('page-loader');
      if (!el) {
        el = document.createElement('div');
        el.id = 'page-loader';
        el.style.cssText = `
          position:fixed;inset:0;background:rgba(255,255,255,0.85);
          display:flex;align-items:center;justify-content:center;
          z-index:9999;backdrop-filter:blur(4px);
        `;
        el.innerHTML = `<div class="spinner"></div>`;
        document.body.appendChild(el);
      }
      el.classList.remove('hidden');
    },
    hide() {
      const el = document.getElementById('page-loader');
      if (el) el.classList.add('hidden');
    }
  };

  // ─── Format Helpers ───────────────────────────────
  const Format = {
    currency(amount, currency = 'KES') {
      return new Intl.NumberFormat('en-KE', {
        style: 'currency',
        currency,
        minimumFractionDigits: 2
      }).format(amount);
    },
    date(isoString, opts = {}) {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-KE', {
        day: 'numeric', month: 'short', year: 'numeric', ...opts
      });
    },
    datetime(isoString) {
      const d = new Date(isoString);
      return d.toLocaleString('en-KE', {
        day: 'numeric', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    },
    timeAgo(isoString) {
      const seconds = Math.floor((Date.now() - new Date(isoString)) / 1000);
      if (seconds < 60)   return 'just now';
      if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
      if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
      return `${Math.floor(seconds / 86400)}d ago`;
    },
    initials(name) {
      return (name || '')
        .split(' ')
        .slice(0, 2)
        .map(w => w[0]?.toUpperCase() || '')
        .join('');
    },
    maskEmail(email) {
      const [user, domain] = (email || '').split('@');
      if (!user || !domain) return email;
      return `${user.slice(0, 2)}${'*'.repeat(Math.max(0, user.length - 2))}@${domain}`;
    },
    maskPhone(phone) {
      return String(phone).replace(/(\d{3})\d{4}(\d{3})/, '$1****$2');
    },
    transactionTitle(tx) {
      return tx.type === 'credit'
        ? `From ${tx.sender_name || 'Unknown'}`
        : `To ${tx.recipient_name || 'Unknown'}`;
    }
  };

  // ─── Auth Guard ───────────────────────────────────
  function requireAuth() {
    if (!API.Auth.isAuthenticated()) {
      window.location.href = '../index.html';
      return false;
    }
    return true;
  }

  // ─── Populate User Info in DOM ────────────────────
  function populateUserInfo() {
    const user = API.UserStore.get();
    if (!user) return;

    document.querySelectorAll('[data-user-name]').forEach(el => {
      el.textContent = user.full_name || user.name || 'User';
    });
    document.querySelectorAll('[data-user-email]').forEach(el => {
      el.textContent = user.email || '';
    });
    document.querySelectorAll('[data-user-initials]').forEach(el => {
      el.textContent = Format.initials(user.full_name || user.name || 'U');
    });
    document.querySelectorAll('[data-user-role]').forEach(el => {
      el.textContent = user.role ? (user.role.charAt(0).toUpperCase() + user.role.slice(1)) : 'User';
    });
  }

  // ─── Sidebar / Navigation ─────────────────────────
  function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebar-toggle');
    const overlay  = document.getElementById('sidebar-overlay');

    if (!sidebar) return;

    // Highlight active nav item
    const path = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-item').forEach(item => {
      const href = item.getAttribute('href')?.split('/').pop();
      if (href && href === path) item.classList.add('active');
    });

    // Desktop collapse toggle
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        localStorage.setItem('sp_sidebar_collapsed', sidebar.classList.contains('collapsed'));
      });

      // Restore preference
      if (localStorage.getItem('sp_sidebar_collapsed') === 'true') {
        sidebar.classList.add('collapsed');
      }
    }

    // Mobile open via hamburger
    const hamburger = document.getElementById('hamburger-btn');
    if (hamburger && overlay) {
      hamburger.addEventListener('click', () => {
        sidebar.classList.add('mobile-open');
        overlay.classList.add('visible');
      });
      overlay.addEventListener('click', () => {
        sidebar.classList.remove('mobile-open');
        overlay.classList.remove('visible');
      });
    }
  }

  // ─── Animate numbers (count up) ───────────────────
  function animateNumber(el, target, duration = 800, prefix = '', suffix = '') {
    const start  = 0;
    const step   = target / (duration / 16);
    let current  = start;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = `${prefix}${Number(current.toFixed(2)).toLocaleString('en-KE')}${suffix}`;
    }, 16);
  }

  // ─── OTP Input group handler ──────────────────────
  function initOtpInputs(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const inputs = container.querySelectorAll('.otp-input');
    inputs.forEach((input, idx) => {
      input.addEventListener('input', (e) => {
        const val = e.target.value.replace(/\D/g, '');
        input.value = val.slice(-1);
        if (val && idx < inputs.length - 1) inputs[idx + 1].focus();
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !input.value && idx > 0) inputs[idx - 1].focus();
      });
      input.addEventListener('paste', (e) => {
        const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/\D/g, '');
        if (pasted.length >= inputs.length) {
          [...inputs].forEach((inp, i) => { inp.value = pasted[i] || ''; });
          inputs[inputs.length - 1].focus();
          e.preventDefault();
        }
      });
    });

    function getValue() {
      return [...inputs].map(i => i.value).join('');
    }
    return { getValue };
  }

  // ─── Password visibility toggle ───────────────────
  function initPasswordToggles() {
    document.querySelectorAll('.input-icon-right[data-toggle-password]').forEach(btn => {
      const targetId = btn.dataset.togglePassword;
      const input    = document.getElementById(targetId);
      if (!input) return;
      btn.addEventListener('click', () => {
        const isText = input.type === 'text';
        input.type   = isText ? 'password' : 'text';
        btn.innerHTML = isText
          ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
          : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
      });
    });
  }

  return {
    Toast,
    Btn,
    Modal,
    PageLoader,
    Format,
    requireAuth,
    populateUserInfo,
    initSidebar,
    animateNumber,
    initOtpInputs,
    initPasswordToggles
  };
})();
