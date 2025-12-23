/**
 * Winlandia.io - Dark Mode Toggle
 * Handles theme switching with localStorage persistence
 */

(function() {
  'use strict';

  const THEME_KEY = 'winlandia-theme';
  const THEME_LIGHT = 'light';
  const THEME_DARK = 'dark';

  /**
   * Get stored theme or default to light
   */
  function getStoredTheme() {
    return localStorage.getItem(THEME_KEY) || THEME_LIGHT;
  }

  /**
   * Set theme on document
   */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  /**
   * Toggle between light and dark themes
   */
  function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || THEME_LIGHT;
    const newTheme = currentTheme === THEME_LIGHT ? THEME_DARK : THEME_LIGHT;
    setTheme(newTheme);
  }

  /**
   * Initialize theme on page load
   */
  function initTheme() {
    // Set theme immediately to avoid flash
    const storedTheme = getStoredTheme();
    setTheme(storedTheme);

    // Add toggle button event listener
    const toggleButton = document.querySelector('.theme-toggle');
    if (toggleButton) {
      toggleButton.addEventListener('click', toggleTheme);

      // Add keyboard support
      toggleButton.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleTheme();
        }
      });
    }
  }

  // Initialize as early as possible
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
  } else {
    initTheme();
  }

  // Also set theme immediately in blocking script
  const storedTheme = localStorage.getItem(THEME_KEY) || THEME_LIGHT;
  document.documentElement.setAttribute('data-theme', storedTheme);
})();
