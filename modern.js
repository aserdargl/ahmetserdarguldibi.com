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

const paperStyles = ['normal', 'aged', 'antique'];

function describePaper() {
  const names = document.documentElement.lang === 'tr'
    ? ['Normal', 'Hafif eskitilmiş', 'Antika']
    : ['Normal', 'Lightly aged', 'Antique'];
  paperToggle?.setAttribute('aria-description', names[paperStyles.indexOf(document.documentElement.dataset.paper)]);
}

function applyPaper(index) {
  document.documentElement.dataset.paper = paperStyles[index] || paperStyles[0];
  describePaper();
}

function restorePaper() {
  try { applyPaper(Number(localStorage.getItem(paperKey))); }
  catch { if (!document.documentElement.dataset.paper) applyPaper(0); }
}

restorePaper();
window.addEventListener('pageshow', event => {
  if (event.persisted) restorePaper();
});
paperToggle?.addEventListener('click', () => {
  const next = (paperStyles.indexOf(document.documentElement.dataset.paper) + 1) % paperStyles.length;
  applyPaper(next);
  try { localStorage.setItem(paperKey, String(next)); }
  catch { /* Switching still works on this page. */ }
});
