const menuToggle = document.querySelector('.menu-toggle');
const mainNavigation = document.querySelector('#main-nav');

if (menuToggle && mainNavigation) {
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mainNavigation.classList.remove('is-open');
  };
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    mainNavigation.classList.toggle('is-open', !isOpen);
  });
  mainNavigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      menuToggle.focus();
    }
  });
}
const yearLabel = document.querySelector('#year');
if (yearLabel) yearLabel.textContent = String(new Date().getFullYear());

const paperToggle = document.querySelector('.paper-toggle');
const paperKey = 'asg.agedParchment';

function applyPaper(aged) {
  document.documentElement.toggleAttribute('data-aged-paper', aged);
  paperToggle?.setAttribute('aria-pressed', String(aged));
}

function restorePaper() {
  try { applyPaper(localStorage.getItem(paperKey) === '1'); }
  catch { /* Keep the current choice if storage is blocked. */ }
}

restorePaper();
window.addEventListener('pageshow', event => {
  if (event.persisted) restorePaper();
});
paperToggle?.addEventListener('click', () => {
  const aged = !document.documentElement.hasAttribute('data-aged-paper');
  applyPaper(aged);
  try { localStorage.setItem(paperKey, aged ? '1' : '0'); }
  catch { /* Switching still works on this page. */ }
});
