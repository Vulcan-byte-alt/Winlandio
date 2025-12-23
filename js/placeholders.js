/**
 * Winlandia.io - Elegant SVG Placeholder Generator
 * Generates sophisticated grayscale placeholders for development
 */

(function() {
  'use strict';

  /**
   * Creates an elegant SVG placeholder
   * @param {number} width - Image width
   * @param {number} height - Image height
   * @param {string} text - Text to display (optional)
   * @returns {string} Data URI for SVG image
   */
  function createPlaceholder(width, height, text) {
    const ratio = `${width}×${height}`;
    const displayText = text || ratio;

    // Elegant grayscale gradient
    const svg = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#f5f5f5;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#e5e5e5;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="${width}" height="${height}" fill="url(#grad)"/>
        <text
          x="50%"
          y="50%"
          dominant-baseline="middle"
          text-anchor="middle"
          font-family="system-ui, -apple-system, sans-serif"
          font-size="16"
          font-weight="500"
          fill="#999999"
          letter-spacing="1px"
        >${displayText}</text>
      </svg>
    `;

    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg.trim());
  }

  /**
   * Replace all placeholder images on page load
   */
  function replacePlaceholders() {
    // Find all images with placeholder sources
    const placeholders = document.querySelectorAll('img[src^="assets/placeholder"]');

    placeholders.forEach(img => {
      const src = img.getAttribute('src');
      const alt = img.getAttribute('alt') || '';

      // Determine dimensions from context
      let width = 1200;
      let height = 720;
      let text = 'Winlandia.io';

      // Featured images
      if (src.includes('featured')) {
        width = 1200;
        height = 720;
        text = 'Featured Image';
      }
      // Regular article thumbnails
      else if (src.includes('placeholder-')) {
        width = 800;
        height = 480;
        text = 'Article Image';
      }
      // Related articles
      else if (src.includes('related')) {
        width = 800;
        height = 480;
        text = 'Related Article';
      }
      // Author avatars
      else if (src.includes('author')) {
        width = 112;
        height = 112;
        text = '';
        // Create circular avatar placeholder
        img.src = createAvatarPlaceholder(width, height, alt);
        return;
      }

      // Set the placeholder
      img.src = createPlaceholder(width, height, text);
    });
  }

  /**
   * Creates a circular avatar placeholder
   */
  function createAvatarPlaceholder(size, _, name) {
    const initials = name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);

    const svg = `
      <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="avatarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#1a365d;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#0f1f3d;stop-opacity:1" />
          </linearGradient>
        </defs>
        <circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="url(#avatarGrad)"/>
        <text
          x="50%"
          y="50%"
          dominant-baseline="middle"
          text-anchor="middle"
          font-family="system-ui, -apple-system, sans-serif"
          font-size="${size/3}"
          font-weight="600"
          fill="#ffffff"
          letter-spacing="1px"
        >${initials || 'MV'}</text>
      </svg>
    `;

    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg.trim());
  }

  // Run on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', replacePlaceholders);
  } else {
    replacePlaceholders();
  }

  // Expose for manual use
  window.WinlandiaPlaceholders = {
    create: createPlaceholder,
    createAvatar: createAvatarPlaceholder,
    replace: replacePlaceholders
  };
})();
