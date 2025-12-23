# Winlandia.io - Premium Editorial Redesign

A modern, lightweight, editorial-quality redesign for Winlandia.io—Finland's leading independent iGaming news and analysis platform.

## 🎯 Project Goals

- **Modern editorial aesthetic**: Premium typography and refined visual hierarchy
- **Performance-first**: Lightweight CSS, minimal JavaScript, fast load times
- **Credible journalism**: Design that conveys authority and trustworthiness
- **Mobile-optimized**: Responsive across all devices
- **Easy integration**: Clean, semantic HTML ready for CMS integration

## 📦 What's Included

### Design System
- **design-system.css** - Core design tokens, typography, utilities (20KB)
- **components.css** - Reusable UI components (25KB)
- **article.css** - Article-specific typography styles (8KB)

### Page Templates
- **index.html** - Homepage with featured articles, latest news, analysis
- **article.html** - Full article page with premium reading experience
- **category.html** - Category listing with pagination

### Documentation
- **INTEGRATION-GUIDE.md** - Comprehensive integration instructions
- **README.md** - This file

## 🚀 Quick Start

### View Templates

Simply open the HTML files in a modern browser:

```bash
# Open homepage
open index.html

# Open article page
open article.html

# Open category page
open category.html
```

### Deploy to Production

1. Upload all CSS files to your `/css/` directory
2. Integrate templates into your CMS (see INTEGRATION-GUIDE.md)
3. Optimize images and enable lazy loading
4. Minify CSS for production
5. Test performance with Lighthouse

## 🎨 Design Highlights

### Typography
- **Display**: Cinzel - Classical, authoritative headlines
- **Headings**: Cormorant Garamond - Editorial elegance
- **Body**: Lora - Readable, sophisticated serif
- **UI**: System fonts - Fast, native feel

### Color Palette
- **Monochrome-first**: Black, white, sophisticated grays
- **Accent**: Deep blue (#1a365d) for highlights
- **Editorial aesthetic**: Clean, minimal, focused on content

### Components
- Article cards (standard, featured, horizontal)
- Category badges
- Author bylines
- Pull quotes
- Key takeaway boxes
- Tags and pagination
- Newsletter signup
- Premium typography system

## ⚡ Performance

### Current Metrics
- **Total CSS**: ~53KB uncompressed (~12KB gzipped)
- **JavaScript**: <1KB (mobile menu only)
- **Fonts**: 3 families, optimized with `display=swap`
- **Target LCP**: <2.5s
- **Target CLS**: <0.1

### Optimization Opportunities
- Minify CSS: ~40% reduction
- Image optimization: WebP format
- Font subsetting: Load only required characters
- Critical CSS: Inline above-the-fold styles

## 📱 Browser Support

- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- iOS Safari (last 2 versions)
- Android Chrome (last 2 versions)

Uses modern CSS (Grid, Custom Properties) - IE11 not supported.

## 🛠️ Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox
- **JavaScript**: Vanilla JS (minimal)
- **Fonts**: Google Fonts
- **Dependencies**: None (framework-free)

## 📐 Design System

### Spacing Scale (8px base)
```
4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px, 96px, 128px
```

### Type Scale (Major Third - 1.25 ratio)
```
12px, 14px, 16px, 18px, 21px, 24px, 30px, 36px, 48px, 60px, 72px
```

### Breakpoints
```
sm: 640px   (large phones)
md: 768px   (tablets)
lg: 1024px  (desktops)
xl: 1280px  (large desktops)
```

## 📖 Documentation

See **INTEGRATION-GUIDE.md** for:
- Complete component reference
- CMS integration examples (WordPress, custom)
- Performance optimization guide
- Customization instructions
- Troubleshooting tips

## 🎯 Key Features

### Homepage
- Hero section with mission statement
- Featured article spotlight
- Latest news (3-column grid)
- Analysis section (2-column grid)
- Guides section
- Newsletter signup
- Comprehensive footer

### Article Page
- Premium editorial typography
- Drop cap on first paragraph
- Author byline with avatar
- Pull quotes and key takeaways
- Tag system
- Social sharing
- Related articles
- Reading time estimates

### Category Page
- Category description
- Featured article from category
- Article grid with pagination
- Consistent card system

## 🔧 Customization

All design tokens use CSS Custom Properties for easy theming:

```css
:root {
  --color-accent: #1a365d;
  --font-display: 'Cinzel', serif;
  --space-4: 1rem;
  /* ... and many more */
}
```

Change once in `design-system.css`, updates everywhere.

## 📄 License

This redesign is delivered as a client project for Winlandia.io.

## 🎉 Credits

**Design & Development**: Claude Sonnet 4.5
**Typography**: Google Fonts (Cinzel, Cormorant Garamond, Lora)
**Client**: Winlandia.io

---

**For integration support, see INTEGRATION-GUIDE.md**

**For questions about design decisions or customization, refer to the comprehensive guide.**
