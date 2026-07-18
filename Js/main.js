// ==========================================================================
// main.js — shared behavior for every page (nav toggle, active link)
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  markActiveNavLink();
});

/** Mobile nav: toggle the ledger-tab menu open/closed. */
function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.textContent = isOpen ? 'CLOSE' : 'MENU';
  });
}

/** Highlight the nav link matching the current page. */
function markActiveNavLink() {
  const links = document.querySelectorAll('.site-nav a');
  const current = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === current) {
      link.setAttribute('aria-current', 'page');
    }
  });
}