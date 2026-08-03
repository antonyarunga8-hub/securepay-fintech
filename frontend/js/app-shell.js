/**
 * SecurePay - Shared App Shell
 * Renders the sidebar and topbar markup, then initialises all shared UI.
 * Include this script in every authenticated page BEFORE page-specific scripts.
 *
 * Usage:
 *   AppShell.render({ title: 'Dashboard', breadcrumb: 'Overview' });
 */

const AppShell = (() => {

  function navItem(href, icon, label, badge = '') {
    return `
      <a href="${href}" class="nav-item">
        <span class="nav-item-icon">${icon}</span>
        <span class="nav-item-label">${label}</span>
        ${badge ? `<span class="nav-item-badge">${badge}</span>` : ''}
      </a>`;
  }

  const icons = {
    dashboard: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    send:      `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
    bills:     `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    cards:     `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>`,
    history:   `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.32"/></svg>`,
    ai:        `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
    analytics: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
    business:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    security:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    api:       `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    profile:   `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    settings:  `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    logout:    `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    bell:      `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    menu:      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    chevron:   `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>`
  };

  function render({ title = 'SecurePay', breadcrumb = '' } = {}) {
    // Determine relative path depth
    const depth = window.location.pathname.split('/').filter(Boolean).length;
    const root  = depth >= 3 ? '../../' : depth === 2 ? '../' : '';
    const pagesRoot = depth >= 3 ? '../' : '';

    const user    = API?.UserStore?.get() || {};
    const initials = UI?.Format?.initials(user.full_name || user.name || 'U') || 'U';
    const name     = user.full_name || user.name || 'User';
    const role     = user.role ? (user.role.charAt(0).toUpperCase() + user.role.slice(1)) : 'User';

    const shell = `
      <!-- Mobile overlay -->
      <div id="sidebar-overlay" class="sidebar-overlay"></div>

      <!-- Sidebar -->
      <aside id="sidebar" class="sidebar">
        <div class="sidebar-logo">
          <div class="sidebar-logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
            </svg>
          </div>
          <span class="sidebar-logo-text">SecurePay</span>
        </div>

        <nav class="sidebar-nav">
          <div class="nav-section-label">Main</div>
          ${navItem(`${pagesRoot}pages/dashboard.html`,  icons.dashboard, 'Dashboard')}
          ${navItem(`${pagesRoot}pages/send-money.html`, icons.send,      'Send Money')}
          ${navItem(`${pagesRoot}pages/bills.html`,      icons.bills,     'Bill Payments')}
          ${navItem(`${pagesRoot}pages/cards.html`,      icons.cards,     'Cards & Currencies')}
          ${navItem(`${pagesRoot}pages/transactions.html`, icons.history, 'Transactions')}

          <div class="nav-section-label">AI & Insights</div>
          ${navItem(`${pagesRoot}pages/ai-insights.html`, icons.ai,        'AI Insights')}
          ${navItem(`${pagesRoot}pages/analytics.html`,   icons.analytics, 'Analytics')}

          <div class="nav-section-label">Business Suite</div>
          ${navItem(`${pagesRoot}pages/business.html`,    icons.business,  'Invoices & Payroll')}

          <div class="nav-section-label">Security & API</div>
          ${navItem(`${pagesRoot}pages/security-center.html`, icons.security, 'Security Shield')}
          ${navItem(`${pagesRoot}pages/developer-api.html`,    icons.api,      'Developer API')}

          <div class="nav-section-label">Account</div>
          ${navItem(`${pagesRoot}pages/profile.html`,  icons.profile,  'Profile')}
          ${navItem(`${pagesRoot}pages/settings.html`, icons.settings, 'Settings')}
        </nav>

        <a href="#" id="logout-nav" class="sidebar-user">
          <div class="avatar avatar-md" style="background:var(--primary);" data-user-initials>${initials}</div>
          <div class="sidebar-user-info">
            <div class="sidebar-user-name" data-user-name>${name}</div>
            <div class="sidebar-user-role" data-user-role>${role}</div>
          </div>
        </a>

        <div class="sidebar-toggle" id="sidebar-toggle" title="Collapse sidebar">
          ${icons.chevron}
        </div>
      </aside>

      <!-- Main Content -->
      <div class="main-content">
        <!-- Topbar -->
        <header class="topbar">
          <div class="topbar-left">
            <button id="hamburger-btn" class="topbar-icon-btn show-mobile-only" style="background:none;">
              ${icons.menu}
            </button>
            <span class="topbar-title">${title}</span>
            ${breadcrumb ? `<span class="topbar-breadcrumb">SecurePay / ${breadcrumb}</span>` : ''}
          </div>
          <div class="topbar-right">
            <a href="${pagesRoot}pages/notifications.html" class="topbar-icon-btn" title="Notifications" aria-label="Notifications">
              ${icons.bell}
              <span class="topbar-notif-dot"></span>
            </a>
            <a href="${pagesRoot}pages/profile.html">
              <div class="avatar avatar-md" style="cursor:pointer;" data-user-initials>${initials}</div>
            </a>
            <button id="logout-topbar" class="btn btn-outline btn-sm hide-mobile">Sign out</button>
          </div>
        </header>

        <!-- Page Content Slot -->
        <main class="page-content" id="page-content">
    `;

    document.body.insertAdjacentHTML('afterbegin', shell);

    // Close the main-content & app-shell wrapping divs at end of body
    document.body.insertAdjacentHTML('beforeend', `
        </main>
      </div>
    `);

    // Highlight active link matching current page
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-item').forEach(link => {
      const href = link.getAttribute('href')?.split('/').pop();
      if (href === currentPath) {
        link.classList.add('active');
      }
    });

    // Bind logout
    ['logout-nav', 'logout-topbar'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', async (e) => {
        e.preventDefault();
        if (confirm('Are you sure you want to sign out?')) {
          await API.Auth.logout();
        }
      });
    });

    UI.initSidebar();
    UI.populateUserInfo();
  }

  return { render };
})();

