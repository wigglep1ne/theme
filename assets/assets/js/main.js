(() => {
  const root = document.documentElement;

  try {
    if (localStorage.getItem('theme') === 'dark') {
      root.classList.add('dark');
    }
  } catch {
    // Storage may be unavailable in private or restricted browsing contexts.
  }

  function updateThemeButton() {
    const button = document.querySelector('.theme-btn');
    if (button) {
      button.textContent = root.classList.contains('dark') ? '☀' : '☾';
    }
  }

  function initializeControls() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navigationMenu = document.querySelector('#primary-navigation');

    if (menuToggle && navigationMenu) {
      function setMenuOpen(isOpen) {
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? menuToggle.dataset.labelClose : menuToggle.dataset.labelOpen);
        navigationMenu.classList.toggle('is-open', isOpen);
      }

      menuToggle.addEventListener('click', () => {
        setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
      });

      navigationMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMenuOpen(false));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') setMenuOpen(false);
      });
    }

    const themeButton = document.querySelector('.theme-btn');
    if (themeButton) {
      themeButton.addEventListener('click', () => {
        root.classList.toggle('dark');
        try {
          localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
        } catch {
          // Keep the current theme for this page even if it cannot be persisted.
        }
        updateThemeButton();
      });
    }

    updateThemeButton();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeControls, { once: true });
  } else {
    initializeControls();
  }
})();
