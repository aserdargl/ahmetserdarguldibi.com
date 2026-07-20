(() => {
  const selectors = {
    progress: ".scroll-progress span",
    reveal: ".reveal",
    menu: ".project-navigation",
    menuButton: ".menu-toggle",
    menuLinks: ".project-navigation a",
    year: "[data-current-year]"
  };
  const classes = { visible: "is-visible", open: "is-open" };
  const revealOptions = { root: null, rootMargin: "0px 0px -12%", threshold: 0.12 };
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  /** Updates the top reading-progress indicator. */
  const updateScrollProgress = () => {
    const progress = document.querySelector(selectors.progress);
    const available = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = available > 0 ? (window.scrollY / available) * 100 : 0;
    if (progress) progress.style.width = `${percentage}%`;
  };

  /** Applies subtle scroll-linked movement to the orbital scene. */
  const updateGlobeMotion = () => {
    if (motionQuery.matches) return;
    const movement = Math.min(window.scrollY * 0.08, 70);
    document.documentElement.style.setProperty("--globe-shift", `${movement}px`);
  };

  /** Reveals observed sections as they enter the viewport. */
  const revealEntries = (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add(classes.visible);
      observer.unobserve(entry.target);
    });
  };

  /** Initializes viewport-based content reveals. */
  const initializeReveals = () => {
    const elements = document.querySelectorAll(selectors.reveal);
    if (motionQuery.matches) return elements.forEach((element) => element.classList.add(classes.visible));
    const observer = new IntersectionObserver(revealEntries, revealOptions);
    elements.forEach((element) => observer.observe(element));
  };

  /** Closes the mobile navigation panel. */
  const closeNavigation = (button, menu) => {
    button.setAttribute("aria-expanded", "false");
    menu.classList.remove(classes.open);
  };

  /** Initializes the accessible mobile navigation. */
  const initializeNavigation = () => {
    const button = document.querySelector(selectors.menuButton);
    const menu = document.querySelector(selectors.menu);
    if (!button || !menu) return;
    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      menu.classList.toggle(classes.open, !isOpen);
    });
    document.querySelectorAll(selectors.menuLinks).forEach((link) => link.addEventListener("click", () => closeNavigation(button, menu)));
  };

  /** Writes the current year into the page footer. */
  const setCurrentYear = () => {
    const target = document.querySelector(selectors.year);
    if (target) target.textContent = String(new Date().getFullYear());
  };

  /** Handles lightweight scroll-linked effects in one animation frame. */
  const handleScroll = () => {
    window.requestAnimationFrame(() => {
      updateScrollProgress();
      updateGlobeMotion();
    });
  };

  initializeReveals();
  initializeNavigation();
  setCurrentYear();
  updateScrollProgress();
  window.addEventListener("scroll", handleScroll, { passive: true });
})();
