// Light/dark mode. Loaded in <head> so the theme is set before the page is drawn.
// Light is the default; dark is used only after the visitor picks it with the toggle.
(function () {
  const KEY = 'theme';
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked */ }

  function apply(theme) {
    root.dataset.theme = theme;
    const button = document.getElementById('themeToggle');
    if (button) {
      const dark = theme === 'dark';
      button.textContent = dark ? '☀️' : '🌙';
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
    document.dispatchEvent(new Event('themechange'));
  }
  const current = () => saved === 'dark' ? 'dark' : 'light';

  apply(current());

  document.addEventListener('DOMContentLoaded', () => {
    apply(current());
    const button = document.getElementById('themeToggle');
    if (!button) return;
    button.addEventListener('click', () => {
      saved = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, saved); } catch (e) { /* storage blocked */ }
      apply(saved);
    });
  });
})();
